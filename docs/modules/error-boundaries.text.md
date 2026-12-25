# Error Boundaries module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/error-boundaries/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [error-boundaries.md](error-boundaries.md).

---

## Main path

## The net · Net එක

### 1. One fall, and the show’s over · එක වැටීමයි, show එක ඉවරයි

**Watch:** One review has no name in it, and the Reviews box breaks while it’s being drawn (“broke ✗”). The error goes up through the page, and nobody has hung up a net (“no net yet”). So React takes everything away, and Kai sees an empty page (“all white ✗”). Even the price is gone, and there was nothing wrong with it (“but I was fine!”).

**බලන්න:** එක review එකක නමක් නැහැ, ඉතින් අඳිනකොටම Reviews box එක කැඩෙනවා (“කැඩුණා ✗”). Error එක page එක දිගේ උඩට යනවා, ඒත් කවුරුත් net එකක් එල්ලලා නැහැ (“තාම net එකක් නැහැ”). ඉතින් React ඔක්කොම අයින් කරනවා, Kai ට පේන්නේ හිස් page එකක් (“ඔක්කොම සුදුයි ✗”). ගාණත් නැහැ, ඒකේ කිසිම වැරැද්දක් තිබ්බේ නැහැ (“ඒත් මම හොඳින්!”).

#### Beginner

**In simple words**

High up in the circus tent, an artist falls. There’s no net! So everybody stops, the lights go on, and the whole show is over. Even the clowns have to go home, and they didn’t do anything wrong.

**Like in real life**

One broken bulb on an old string of fairy lights, and all of them go out.

**සරලව කිව්වොත්**

සර්කස් එකේ උඩ ඉඳන් artist කෙනෙක් වැටෙනවා. යට net එකක් නැහැ! ඉතින් හැමෝම නවතිනවා, lights දානවා, මුළු show එකම ඉවරයි. Clowns ලටත් ගෙදර යන්න වෙනවා, ඒ අය කිසිම වැරැද්දක් කළේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ වෙසක් bulb වැලක එක bulb එකක් පිච්චුණාම, ඔක්කොම නිවෙනවා.

#### Advanced

**How it works**

- **An error while drawing removes everything.** By default, React takes its whole UI off the screen (React docs). With one broken box, even the title was gone (tried out).
- **That’s on purpose.** A page that’s half broken can be worse than none, for example with the wrong amount next to “Pay” (general).
- **React tries twice.** The broken box was drawn a second time before React gave up (tried out).
- **“While drawing” is more than it sounds.** An error in an effect, or in data that’s read with use(), counts as well (tried out). A click doesn’t: that’s step 4.

**Example**

_One broken box, and what’s left_

```
<Title />
<Price />
<Reviews />   // throws an error

// what’s left on the page:
<div id="root"></div>
```

**මෙය වැඩ කරන හැටි**

- **අඳිනකොට error එකක් ආවොත් ඔක්කොම යනවා:** සාමාන්‍යයෙන් React මුළු UI එකම screen එකෙන් අයින් කරනවා (React docs). එක box එකක් කැඩුණාම title එකත් ගියා (try කරලා බැලුවා).
- **ඒක හිතලා කරපු දෙයක්:** බාගෙට කැඩිච්ච page එකක්, page එකක් නැති එකටත් වඩා නරක වෙන්න පුළුවන්. උදාහරණයකට “Pay” ළඟ වැරදි ගාණක් තියෙනවා නම් (general).
- **React දෙපාරක් try කරනවා:** අතාරින්න කලින්, කැඩිච්ච box එක තව පාරක් ඇන්දා (try කරලා බැලුවා).
- **“අඳිනකොට” කියන එකට තව දේවල් අයිතියි:** Effect එකක එන error එකකුත්, use() එකෙන් කියවන data වල එන error එකකුත් ඒකට අයිතියි (try කරලා බැලුවා). Click එකක් අයිති නැහැ. ඒක පියවර 4 එකේ.

**උදාහරණය**

_Box එකක් කැඩුණාම ඉතුරු වෙන දේ_

```
<Title />
<Price />
<Reviews />   // throws an error

// what’s left on the page:
<div id="root"></div>
```

_Words to know:_ Render, Uncaught error · _Message:_ An error, on its way up

---

### 2. Hang up a net · Net එකක් එල්ලන්න

**Watch:** Now there’s a net around the reviews (“net’s up ✓”). The Reviews box breaks again (“broke ✗”). The net has two jobs. First, it shows something else (“1. show other words”). Then it writes down what happened (“2. write it down”). Kai still has the kettle (“kettle ✓, reviews ✗”).

**බලන්න:** දැන් reviews වටේ net එකක් තියෙනවා (“net එක එල්ලුවා ✓”). Reviews box එක ආයෙත් කැඩෙනවා (“කැඩුණා ✗”). Net එකට වැඩ දෙකක් තියෙනවා. මුලින්ම, ඒ වෙනුවට වෙන දෙයක් පෙන්නනවා (“1. වෙන වචන පෙන්නනවා”). ඊට පස්සේ වුණ දේ ලියාගන්නවා (“2. ලියාගන්නවා”). Kai ට තාම kettle එක තියෙනවා (“kettle ✓, reviews ✗”).

#### Beginner

**In simple words**

Now there’s a net under the trapeze. The artist falls, bounces, and waves! The show goes on. And somebody writes in a little book who fell, and where.

**Like in real life**

The rails on a bunk bed. You can roll over, and you don’t fall out.

**සරලව කිව්වොත්**

දැන් යට net එකක් තියෙනවා. Artist වැටෙනවා, උඩ පනිනවා, අත වනනවා! Show එක දිගටම යනවා. වැටුණේ කවුද, කොතනදිද කියලා කවුරුහරි පොඩි පොතක ලියාගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තට්ටු ඇඳේ උඩ තියෙන වැට. පෙරළුණත් බිමට වැටෙන්නේ නැහැ.

#### Advanced

**How it works**

- **Two methods, two jobs.** getDerivedStateFromError chooses what to show, and should do nothing else. componentDidCatch is the place to report the error (React docs).
- **It has to be a class.** There’s no way to write one as a function yet. Write it once, and use it everywhere, or take the react-error-boundary library (React docs).
- **It catches everything below it,** however deep (React docs). The rest of the page stayed as it was (tried out).
- **It isn’t try and catch.** A try around \<Reviews /> catches nothing, because React draws the box later (general).

**Example**

_A whole error boundary_

```
class Net extends Component {
  state = { error: null };

  static getDerivedStateFromError(e) {
    return { error: e };
  }
  componentDidCatch(e, info) {
    report(e, info.componentStack);
  }
  render() {
    return this.state.error
      ? this.props.fallback
      : this.props.children;
  }
}
```

**මෙය වැඩ කරන හැටි**

- **Methods දෙකයි, වැඩ දෙකයි:** පෙන්නන්නේ මොකක්ද කියලා තෝරන්නේ getDerivedStateFromError. ඒකෙන් වෙන මුකුත් කරන්න හොඳ නැහැ. Error එක report කරන්නේ componentDidCatch එකෙන් (React docs).
- **ඒක class එකක් වෙන්නම ඕනේ:** තාම function එකක් විදිහට ලියන්න බැහැ. එක පාරක් ලියලා හැමතැනම පාවිච්චි කරන්න, නැත්නම් react-error-boundary library එක ගන්න (React docs).
- **ඒකට යටින් තියෙන ඔක්කොම අල්ලනවා:** කොච්චර යටින් තිබ්බත් (React docs). Page එකේ ඉතුරු ටික තිබ්බ විදිහටම තිබ්බා (try කරලා බැලුවා).
- **ඒක try-catch එකක් නෙවෙයි:** \<Reviews /> වටේ try එකක් දැම්මත් මුකුත් අල්ලන්නේ නැහැ, React box එක අඳින්නේ පස්සේ නිසා (general).

**උදාහරණය**

_සම්පූර්ණ error boundary එකක්_

```
class Net extends Component {
  state = { error: null };

  static getDerivedStateFromError(e) {
    return { error: e };
  }
  componentDidCatch(e, info) {
    report(e, info.componentStack);
  }
  render() {
    return this.state.error
      ? this.props.fallback
      : this.props.children;
  }
}
```

_Words to know:_ Error boundary, Fallback, Component stack · _Message:_ A few plain words

---

### 3. The closest net · ළඟම net එක

**Watch:** There are two nets now. The Reviews box breaks (“broke ✗”), and the closest net catches it (“caught ✓”). The other one has nothing to do (“not my turn”). The next time, the Reviews net’s own words break (“my words broke ✗”). It can’t catch itself, so the Page net has to do it (“then I’ll catch it”), and Kai gets a message in place of the whole page (“sorry, no page”).

**බලන්න:** දැන් nets දෙකක් තියෙනවා. Reviews box එක කැඩෙනවා (“කැඩුණා ✗”), ළඟම net එක ඒක අල්ලනවා (“ඇල්ලුවා ✓”). අනිත් එකට වැඩක් නැහැ (“මගේ වාරේ නෙවෙයි”). ඊළඟ පාර Reviews net එකේ වචනත් කැඩෙනවා (“මගේ වචනත් කැඩුණා ✗”). ඒකට තමන්වම අල්ලගන්න බැහැ, ඉතින් Page net එකට ඒක කරන්න වෙනවා (“එහෙනම් මම අල්ලන්නම්”). මුළු page එක වෙනුවටම Kai ට message එකක් එනවා (“සමාවෙන්න, page නැහැ”).

#### Beginner

**In simple words**

There’s a small net up high, and a big one near the floor. If you fall, the small one catches you. But if the small net tears, you fall into the big one. That’s why the big one is there!

**Like in real life**

If your cup leaks, it’s the saucer that keeps the table dry.

**සරලව කිව්වොත්**

උඩ පොඩි net එකක් තියෙනවා, බිම ළඟ ලොකු එකක් තියෙනවා. වැටුණොත් පොඩි එක අල්ලගන්නවා. ඒත් පොඩි එක ඉරුණොත්, වැටෙන්නේ ලොකු එකට. ලොකු එක තියෙන්නේ ඒකට තමයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cup එක leak වුණාම, මේසේ තෙමෙන්නේ නැතුව බේරගන්නේ saucer එක.

#### Advanced

**How it works**

- **An error goes up to the closest net,** and stops there (Next.js docs). The one above it wasn’t even told (tried out).
- **A net can’t catch itself** (React docs). When a fallback broke, the next net up caught that, and replaced the title as well (tried out).
- **And the first error was lost.** Only the fallback’s error was reported (tried out). So keep fallbacks simple.
- **Pass on what isn’t yours.** If a net throws the error again while it’s drawing, the next one gets it (tried out). In Next.js, redirect() and notFound() work by throwing. Its own catchError lets them through (Next.js docs), so your net should, too.

**Example**

_Passing an error on_

```
// in the net’s render()
const { error } = this.state;

if (error && !isMine(error)) {
  throw error; // to the next net
}
```

**මෙය වැඩ කරන හැටි**

- **Error එකක් උඩට යන්නේ ළඟම net එකට:** එතනින් නවතිනවා (Next.js docs). ඊට උඩ තියෙන එකට ඒ ගැන කියවුණේවත් නැහැ (try කරලා බැලුවා).
- **Net එකකට තමන්වම අල්ලගන්න බැහැ:** React docs වල මේක තියෙනවා. Fallback එක කැඩුණාම, ඊට උඩ net එක ඒක අල්ලගත්තා. ඒ එක්කම title එකත් නැති වුණා (try කරලා බැලුවා).
- **මුල් error එක නැති වුණා:** Report වුණේ fallback එකේ error එක විතරයි (try කරලා බැලුවා). ඉතින් fallbacks සරලව තියාගන්න.
- **ඔයාගේ නොවෙන ඒවා උඩට යවන්න:** Net එකක් අඳිනකොට error එක ආයෙත් throw කළොත්, ඊළඟ net එකට ඒක යනවා (try කරලා බැලුවා). Next.js වල redirect() සහ notFound() වැඩ කරන්නේ throw කරලා. Next.js එකේම catchError එක ඒවාට යන්න දෙනවා (Next.js docs), ඉතින් ඔයාගේ net එකත් එහෙම කරන්න ඕනේ.

**උදාහරණය**

_Error එකක් උඩට යවන හැටි_

```
// in the net’s render()
const { error } = this.state;

if (error && !isMine(error)) {
  throw error; // to the next net
}
```

_Words to know:_ Error boundary, Fallback · _Message:_ An error, on its way up

---

## What it misses · ඒකට අහු නොවෙන දේවල්

### 4. The popcorn seller · Popcorn විකුණන කෙනා

**Watch:** Kai presses Buy (“pressed Buy”), and the button’s code breaks (“the click broke ✗”). The page is still there, and the net has seen nothing (“nobody fell”). So Kai waits, and wonders (“did it work?”). The next time, the button catches its own error, and says so (“couldn’t add it”). Now Kai knows what to do (“ok, once more ✓”).

**බලන්න:** Kai Buy ඔබනවා (“Buy එබුවා”), button එකේ code එක කැඩෙනවා (“click එක කැඩුණා ✗”). Page එක තාම තියෙනවා, net එක මුකුත් දැක්කේ නැහැ (“කවුරුත් වැටුණේ නැහැ”). ඉතින් Kai කල්පනා කර කර බලාගෙන ඉන්නවා (“ඒක හරි ගියාද?”). ඊළඟ පාර button එක තමන්ගේ error එක තමන්ම අල්ලගෙන, ඒක කියනවා (“දාන්න බැරි වුණා”). දැන් මොකද කරන්නේ කියලා Kai දන්නවා (“හරි, තව පාරක් ✓”).

#### Beginner

**In simple words**

The popcorn seller drops the whole tray. Does the net help? No, it only hangs under the trapeze! So the seller has to say it: “Oops! Wait a moment, I’ll get you a new one.”

**Like in real life**

A seat belt helps in the car, but not when you trip on the stairs.

**සරලව කිව්වොත්**

Popcorn විකුණන කෙනාගේ අතින් මුළු tray එකම වැටෙනවා. Net එකෙන් උදව්වක් තියෙනවද? නැහැ, ඒක තියෙන්නේ උඩ පැද්දෙන අයට යටින් විතරයි! ඉතින් එයාම කියන්න ඕනේ: “අයියෝ! පොඩ්ඩක් ඉන්න, මම අලුත් එකක් ගේන්නම්.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Seat belt එක car එකේදී උදව් වෙනවා, ඒත් පඩිපෙළේ ලිස්සුණාම නැහැ.

#### Advanced

**How it works**

- **Nets catch drawing, not clicks** (React docs). When a click broke, the page stayed as it was, and neither the net nor React’s own reports heard of it. Only the browser did (tried out).
- **That makes sense.** What’s on the screen is still right, so there’s no reason to take it away (general).
- **Catch it where it happens,** and show it next to the button. With try and a state update, the message was there, and nothing else changed (tried out).
- **Don’t forget await.** Without it, the error comes after the try is over, and nobody catches it (general).

**Example**

_A button that says what went wrong_

```
async function buy() {
  setProblem(null);
  try {
    await addToBasket("kettle");
  } catch {
    setProblem("We couldn’t add it.");
  }
}
```

**මෙය වැඩ කරන හැටි**

- **Nets අල්ලන්නේ අඳින ඒවා, clicks නෙවෙයි:** React docs වල මේක තියෙනවා. Click එකක් කැඩුණාම page එක තිබ්බ විදිහටම තිබ්බා. Net එකටවත් React එකේ reports වලටවත් ඒක ආරංචි වුණේ නැහැ. දැක්කේ browser එක විතරයි (try කරලා බැලුවා).
- **ඒකේ තේරුමක් තියෙනවා:** Screen එකේ තියෙන දේ තාම හරි, ඉතින් ඒක අයින් කරන්න හේතුවක් නැහැ (general).
- **වෙන තැනම අල්ලගන්න:** ඒක button එක ළඟම පෙන්නන්න. try එකකුයි state update එකකුයි දැම්මම message එක ආවා, වෙන මුකුත් වෙනස් වුණේ නැහැ (try කරලා බැලුවා).
- **await අමතක කරන්න එපා:** ඒක නැත්නම් error එක එන්නේ try එක ඉවර වුණාට පස්සේ, කවුරුත් ඒක අල්ලන්නේ නැහැ (general).

**උදාහරණය**

_වැරදුණ දේ කියන button එකක්_

```
async function buy() {
  setProblem(null);
  try {
    await addToBasket("kettle");
  } catch {
    setProblem("We couldn’t add it.");
  }
}
```

_Words to know:_ Event handler, State · _Message:_ Buy the kettle

---

### 5. After the show · Show එකට පස්සේ

**Watch:** The Reviews box is on the page, and asks for some more reviews (“drawn ✓”). The answer is an error, and it comes late (“late error ✗”). The net thinks that its work is done (“show’s over, gone”), and Kai goes on waiting (“still loading?”). The next time, the box throws the late error to its net (“net, catch this!”). The net catches it (“caught ✓”), and Kai knows (“ok, no reviews ✓”).

**බලන්න:** Reviews box එක page එකේ තියෙනවා, ඒක තව reviews ටිකක් ඉල්ලනවා (“ඇන්දා ✓”). උත්තරේ error එකක්, ඒක එන්නෙත් පරක්කු වෙලා (“පරක්කු error ✗”). Net එක හිතන්නේ තමන්ගේ වැඩේ ඉවරයි කියලා (“show ඉවරයි, ගියා”). Kai දිගටම බලාගෙන ඉන්නවා (“තාම එනවද?”). ඊළඟ පාර box එක පරක්කු වෙලා ආපු error එක net එකට විසි කරනවා (“net, මේක අල්ලන්න!”). Net එක ඒක අල්ලනවා (“ඇල්ලුවා ✓”), Kai ටත් දැන් තේරෙනවා (“හරි, reviews නැහැ ✓”).

#### Beginner

**In simple words**

The show’s over, and the net is packed away. Then somebody climbs up to fetch a hat, and slips! Nobody’s there to catch them. So before you climb, you call, “Could you hold the net, please?”

**Like in real life**

A lifeguard who’s already gone home.

**සරලව කිව්වොත්**

Show එක ඉවරයි, net එකත් අකුලලා. එතකොට කවුරුහරි තොප්පියක් ගන්න උඩට නගිනවා, ලිස්සනවා! අල්ලගන්න කවුරුත් නැහැ. ඉතින් නගින්න කලින් කෑගහනවා, “Net එක අල්ලගෙන ඉන්නවද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර ගිහින් ඉවර lifeguard කෙනෙක්.

#### Advanced

**How it works**

- **Late code isn’t caught:** timers, and answers that come later (React docs). The box just stayed as it was. The browser saw an error event for the timer, and unhandledrejection for the promise (tried out).
- **Read the data with use(),** and a failed promise goes to the net by itself (tried out).
- **Or start the work in a transition** (React docs). Only startTransition from useTransition does this. The one that’s imported directly has no component, so no net can catch its errors (React docs, tried out).
- **Or throw it from a state update,** as in the example. The net caught it (tried out). The react-error-boundary library has showBoundary for this (its README).

**Example**

_Handing a late error to the net_

```
const [, setState] = useState();

try {
  await loadMore();
} catch (error) {
  setState(() => {
    throw error; // to the net
  });
}
```

**මෙය වැඩ කරන හැටි**

- **පස්සේ දුවන code අල්ලන්නේ නැහැ:** timers, පස්සේ එන උත්තර වගේ (React docs). Box එක තිබ්බ විදිහටම තිබ්බා. Timer එකට error event එකකුයි, promise එකට unhandledrejection එකකුයි browser එකට ආවා (try කරලා බැලුවා).
- **Data කියවන්නේ use() එකෙන් නම්:** කැඩිච්ච promise එකක් තනියම net එකට යනවා (try කරලා බැලුවා).
- **නැත්නම් වැඩේ transition එකක් ඇතුළේ පටන් ගන්න:** React docs වල මේක තියෙනවා. ඒත් ඒක වෙන්නේ useTransition එකෙන් එන startTransition එකෙන් විතරයි. කෙළින්ම import කරන එකට component එකක් නැහැ, ඉතින් ඒකේ errors කිසිම net එකකට අල්ලන්න බැහැ (React docs, try කරලා බැලුවා).
- **නැත්නම් state update එකක් ඇතුළෙන් throw කරන්න:** උදාහරණේ තියෙන්නේ ඒක. Net එක ඒක ඇල්ලුවා (try කරලා බැලුවා). react-error-boundary library එකේ මේකට showBoundary තියෙනවා (ඒකේ README එක).

**උදාහරණය**

_පරක්කු වෙලා ආපු error එකක් net එකට දෙන හැටි_

```
const [, setState] = useState();

try {
  await loadMore();
} catch (error) {
  setState(() => {
    throw error; // to the net
  });
}
```

_Words to know:_ Promise, Transition · _Message:_ Out of order right now

---

### 6. Behind the curtain · තිරයෙන් එහා පැත්තේ

**Watch:** The Shop server draws the page first, and sends it to Kai. The reviews break while it’s drawing (“broke back here ✗”). There are no nets on the server, so it sends a grey shape in their place (“grey for now”). Kai’s browser tries to draw the reviews again (“trying again…”), and this time, it works (“4.6 stars ✓”). The net wasn’t needed (“not needed”), and Kai hasn’t noticed a thing (“all fine ✓”).

**බලන්න:** මුලින්ම page එක ඇඳලා Kai ට එවන්නේ Shop server එක. ඒක අඳිනකොට reviews කැඩෙනවා (“මෙහේදී කැඩුණා ✗”). Server එකේ nets නැහැ, ඉතින් ඒ වෙනුවට අළු හැඩයක් එවනවා (“දැනට අළු”). Kai ගේ browser එක reviews ආයෙත් අඳින්න බලනවා (“ආයෙත් try කරනවා…”), මේ පාර ඒක හරි යනවා (“තරු 4.6 ✓”). Net එක ඕනේ වුණේ නැහැ (“ඕනේ වුණේ නැහැ”), Kai මුකුත් දැක්කෙත් නැහැ (“ඔක්කොම හොඳයි ✓”).

#### Beginner

**In simple words**

The clowns practise behind the curtain, and one of them falls over. Nobody in the audience sees it! There’s just a sign, “Clown coming soon”. Then the clown runs out, tries again, and it works.

**Like in real life**

The first pancake went wrong in the kitchen. You only get to see the second one.

**සරලව කිව්වොත්**

Clowns ලා තිරයෙන් එහා පැත්තේ practice කරනවා, එක්කෙනෙක් වැටෙනවා. බලන්න ආපු කවුරුත් ඒක දකින්නේ නැහැ! තියෙන්නේ “Clown දැන් එනවා” කියලා board එකක් විතරයි. ඊට පස්සේ clown එළියට දුවගෙන ඇවිත් ආයෙත් try කරනවා, ඒක හරි යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුල් pancake එක kitchen එකේදී කැඩුණා. ඔයා දකින්නේ දෙවෙනි එක විතරයි.

#### Advanced

**How it works**

- **Nets don’t work on the server** (React docs). Ours wasn’t even asked (tried out).
- **Suspense does the job there.** React finds the closest one, sends its fallback, and tries again in the browser (React docs). When that worked, only onRecoverableError heard about it (tried out).
- **If it breaks in the browser as well,** the closest net catches it (React docs, tried out).
- **Without a Suspense, there was no page at all:** the server had nothing to send (tried out).
- **Next.js hides the details.** In production, the browser gets a general message and a digest, a number that you can look up in the server’s log (Next.js docs).

**Example**

_One for the server, one for the browser_

```
// breaks in the browser: the net
<Net fallback={<NoReviews />}>

  {/* breaks on the server: grey */}
  <Suspense fallback={<Grey />}>
    <Reviews />
  </Suspense>

</Net>
```

**මෙය වැඩ කරන හැටි**

- **Nets server එකේ වැඩ කරන්නේ නැහැ:** React docs වල මේක තියෙනවා. අපේ net එකෙන් ඇහුවෙවත් නැහැ (try කරලා බැලුවා).
- **එහේදී ඒ වැඩේ කරන්නේ Suspense:** React ළඟම තියෙන Suspense එක හොයාගෙන, ඒකේ fallback එක යවලා, browser එකේදී ආයෙත් try කරනවා (React docs). ඒක හරි ගියාම, ඒ ගැන ආරංචි වුණේ onRecoverableError එකට විතරයි (try කරලා බැලුවා).
- **Browser එකේදීත් කැඩුණොත්:** ළඟම net එක ඒක අල්ලනවා (React docs, try කරලා බැලුවා).
- **Suspense එකක් නැතුව page එකක්ම ආවේ නැහැ:** server එකට යවන්න දෙයක් තිබ්බේ නැහැ (try කරලා බැලුවා).
- **Next.js විස්තර හංගනවා:** Production එකේදී browser එකට එන්නේ පොදු message එකකුයි digest එකකුයි. Digest එක කියන්නේ server එකේ log එකේ හොයාගන්න පුළුවන් අංකයක් (Next.js docs).

**උදාහරණය**

_Server එකට එකක්, browser එකට එකක්_

```
// breaks in the browser: the net
<Net fallback={<NoReviews />}>

  {/* breaks on the server: grey */}
  <Suspense fallback={<Grey />}>
    <Reviews />
  </Suspense>

</Net>
```

_Words to know:_ Server-side rendering, Suspense · _Message:_ The page, drawn on the server

---

## Back on the trapeze · ආයෙත් උඩට

### 7. Climb up again · ආයෙත් උඩට නගින්න

**Watch:** Kai has written half a review (“typed half a review”) when the Reviews box breaks (“broke ✗”). Kai asks for another try. The net forgets the fall (“forgotten, go on!”), and the box is drawn from the beginning (“good as new ✓”). But Kai’s words were in the box, and they’re gone (“my words are gone ✗”). The next time, the page keeps them outside the net (“I’ve got the words”), and they’re still there after another try (“my words are here ✓”).

**බලන්න:** Kai review එකකින් බාගයක් type කරලා (“බාගයක් type කළා”), එතකොටම Reviews box එක කැඩෙනවා (“කැඩුණා ✗”). Kai ආයෙත් try කරනවා. Net එක වැටීම අමතක කරනවා (“අමතකයි, යන්න!”), box එක මුල ඉඳන් අඳිනවා (“අලුත් එකක් වගේ ✓”). ඒත් Kai ලියපු වචන තිබ්බේ box එක ඇතුළේ, ඒවා නැහැ (“මගේ වචන නැහැ ✗”). ඊළඟ පාර page එක ඒවා net එකෙන් එළියේ තියාගන්නවා (“වචන මගේ ළඟ”), ආයෙත් try කළාට පස්සෙත් ඒවා තියෙනවා (“මගේ වචන තියෙනවා ✓”).

#### Beginner

**In simple words**

The artist climbs up and starts again, from the very beginning. But the juggling balls are all over the floor! Next time, a friend holds the balls. Then nothing’s lost.

**Like in real life**

If you turn a game off and on again, it works, but you’re back at level one. Unless you saved it.

**සරලව කිව්වොත්**

Artist ආයෙත් උඩට නැගලා, මුල ඉඳන්ම පටන් ගන්නවා. ඒත් උඩ දාන බෝල ටික බිම පුරාම විසිරිලා! ඊළඟ පාර යාළුවෙක් බෝල ටික අල්ලගෙන ඉන්නවා. එතකොට මුකුත් නැති වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Game එකක් off කරලා on කළාම වැඩ කරනවා, ඒත් ආයෙත් level 1 ඉඳන්. Save කළා නම් එහෙම නැහැ.

#### Advanced

**How it works**

- **A net stays down until you tell it.** It remembers the error in its state, so “Try again” has to clear that (tried out).
- **Everything inside starts from nothing.** The text that was typed inside the net was gone, and a field outside it kept its text (tried out).
- **If the reason is still there, it falls again.** The net caught the same error a second time (tried out).
- **Drawing again isn’t asking again.** In Next.js, reset() only draws, and retry() also fetches the data again. In most cases, you want retry() (Next.js docs). The scenario “Try again, and again” shows why.

**Example**

_What the button does_

```
// in the net
tryAgain = () => {
  this.props.onTryAgain?.();
  this.setState({ error: null });
};

<button onClick={this.tryAgain}>
  Try again
</button>
```

**මෙය වැඩ කරන හැටි**

- **ඔයා කියනකම් net එක fallback එකේම ඉන්නවා:** Error එක ඒකේ state එකේ මතක තියාගෙන ඉන්නවා, ඉතින් “Try again” එකෙන් ඒක අයින් කරන්න ඕනේ (try කරලා බැලුවා).
- **ඇතුළේ ඔක්කොම මුල ඉඳන් පටන් ගන්නවා:** Net එක ඇතුළේ type කරපු ඒවා නැති වුණා, එළියේ තිබ්බ field එකක ඒවා තිබ්බා (try කරලා බැලුවා).
- **හේතුව තාම තියෙනවා නම් ආයෙත් වැටෙනවා:** Net එක ඒ error එකම දෙවෙනි පාරටත් ඇල්ලුවා (try කරලා බැලුවා).
- **ආයෙත් අඳින එක, ආයෙත් අහන එක නෙවෙයි:** Next.js වල reset() කරන්නේ අඳින එක විතරයි, retry() එක data ආයෙත් ගේනවත් එක්ක. ගොඩක් වෙලාවට ඕනේ retry() (Next.js docs). ඒ ඇයි කියලා “ආයෙත්, ආයෙත්” scenario එකෙන් පේනවා.

**උදාහරණය**

_Button එක කරන දේ_

```
// in the net
tryAgain = () => {
  this.props.onTryAgain?.();
  this.setState({ error: null });
};

<button onClick={this.tryAgain}>
  Try again
</button>
```

_Words to know:_ State, Error boundary · _Message:_ Try again

---

### 8. Who saw it? · ඒක දැක්කේ කවුද?

**Watch:** The Reviews box breaks (“broke ✗”), and the net catches it (“caught ✓”). Kai’s page looks all right (“looks fine”), and nobody in the shop knows (“heard nothing”). The next time, the net tells the shop (“caught, and told”). The broken click is reported as well (“not caught, but told”). Now the shop has both, and can put them right (“2 to repair ✓”).

**බලන්න:** Reviews box එක කැඩෙනවා (“කැඩුණා ✗”), net එක ඒක අල්ලනවා (“ඇල්ලුවා ✓”). Kai ගේ page එක හොඳට පේනවා (“හොඳට පේනවා”), shop එකේ කවුරුත් ඒ ගැන දන්නේ නැහැ (“මුකුත් ඇහුණේ නැහැ”). ඊළඟ පාර net එක ඒක shop එකට කියනවා (“ඇල්ලුවා, කිව්වා”). කැඩිච්ච click එක ගැනත් කියනවා (“ඇල්ලුවේ නෑ, ඒත් කිව්වා”). දැන් දෙකම shop එක දන්නවා, හදන්නත් පුළුවන් (“හදන්න 2ක් ✓”).

#### Beginner

**In simple words**

The net caught the artist, and everybody claps. But why did the artist fall? The rope is nearly through! If nobody says so, the next one falls, too. So you always tell the person who mends the ropes.

**Like in real life**

You tell the caretaker about the broken swing, even if nobody was hurt.

**සරලව කිව්වොත්**

Net එක artist ව ඇල්ලුවා, හැමෝම අත්පුඩි ගහනවා. ඒත් වැටුණේ ඇයි? ලණුව කැඩෙන්නයි යන්නේ! කවුරුත් කිව්වේ නැත්නම්, ඊළඟ කෙනත් වැටෙනවා. ඉතින් හැම පාරම ලණු හදන කෙනාට කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාටවත් තුවාල වුණේ නැතත්, ඔන්චිල්ලාව කැඩිලා කියලා ඒක බලාගන්න කෙනාට කියනවා.

#### Advanced

**How it works**

- **A caught error is quiet.** In production, it never gets to the browser’s error event (React docs, tried out). By default, React only writes it to Kai’s own console (React docs).
- **React has three reports,** set up where the page starts: onCaughtError, onUncaughtError and onRecoverableError (React docs). All three were called (tried out).
- **Clicks and late code need two more:** the browser’s error and unhandledrejection events (MDN, tried out).
- **Report each one once.** componentDidCatch and onCaughtError were both called for the same error (tried out). Choose one of them.
- **The component stack says where,** but production builds shorten the names. Keep the source maps, and let your error tool read them (general).

**Example**

_Five places to listen_

```
createRoot(element, {
  onCaughtError: report,
  onUncaughtError: report,
  onRecoverableError: report,
}).render(<Shop />);

// clicks and late code
window.addEventListener(
  "error", reportEvent);
window.addEventListener(
  "unhandledrejection", reportEvent);
```

**මෙය වැඩ කරන හැටි**

- **අල්ලගත්තු error එකක් නිශ්ශබ්දයි:** Production එකේදී ඒක browser එකේ error event එකට එන්නේම නැහැ (React docs, try කරලා බැලුවා). සාමාන්‍යයෙන් React ඒක ලියන්නේ Kai ගේම console එකේ විතරයි (React docs).
- **React එකේ reports තුනක් තියෙනවා:** Page එක පටන් ගන්න තැන දාන්න: onCaughtError, onUncaughtError සහ onRecoverableError (React docs). තුනම ආවා (try කරලා බැලුවා).
- **Clicks වලටයි පස්සේ දුවන code වලටයි තව දෙකක් ඕනේ:** browser එකේ error සහ unhandledrejection events (MDN, try කරලා බැලුවා).
- **එකක් එක පාරක් report කරන්න:** එකම error එකට componentDidCatch එකයි onCaughtError එකයි දෙකම ආවා (try කරලා බැලුවා). එකක් තෝරගන්න.
- **කොතනද කියලා component stack එකෙන් කියවෙනවා:** ඒත් production build එකේදී නම් කෙටි වෙනවා. Source maps තියාගෙන, ඔයාගේ error tool එකට ඒවා කියවන්න දෙන්න (general).

**උදාහරණය**

_අහගෙන ඉන්න තැන් පහක්_

```
createRoot(element, {
  onCaughtError: report,
  onUncaughtError: report,
  onRecoverableError: report,
}).render(<Shop />);

// clicks and late code
window.addEventListener(
  "error", reportEvent);
window.addEventListener(
  "unhandledrejection", reportEvent);
```

_Words to know:_ Component stack, Uncaught error, Source map · _Message:_ Something broke, and here’s where

---

## Scenarios

## Scenario: Try again, and again · ආයෙත්, ආයෙත්

The failed answer was kept, so another try never asks the server.

කැඩිච්ච උත්තරේ තියාගත්තා, ඉතින් ආයෙත් try කළත් server එකෙන් අහන්නේ නැහැ.

### 1. It remembers the fall · ඒකට වැටීම මතකයි

**Watch:** The Shop server is down for a moment (“down ✗”), and the Reviews box keeps the answer that it got (“kept: 503 ✗”). The net shows its words (“sorry, no reviews”). A minute later, the server’s back (“back ✓”). Kai asks for another try, but the box only looks at the old answer (“still 503 ✗”). Nobody has asked the server (“nobody asked me”), so it doesn’t matter how often Kai tries (“it never works ✗”).

**බලන්න:** Shop server එක පොඩි වෙලාවකට වැඩ නැහැ (“වැඩ නැහැ ✗”). Reviews box එක ආපු උත්තරේ තියාගන්නවා (“තියාගත්තා: 503 ✗”). Net එක එයාගේ වචන පෙන්නනවා (“සමාවෙන්න, reviews නැහැ”). විනාඩියකින් server එක ආයෙත් වැඩ (“ආයෙත් වැඩ ✓”). Kai ආයෙත් try කරනවා, ඒත් box එක බලන්නේ පරණ උත්තරේ විතරයි (“තාම 503 ✗”). කවුරුත් server එකෙන් ඇහුවේ නැහැ (“මගෙන් ඇහුවේ නැහැ”), ඉතින් Kai කී පාරක් try කළත් වැඩක් නැහැ (“කවදාවත් හරියන්නේ නෑ ✗”).

#### Beginner

**In simple words**

The artist fell because the lamp was off. The lamp’s been on again for ages, but the artist still has both eyes shut. “It’s dark! I can’t jump!”

**Like in real life**

Calling the shop again and again, when all you hear is yesterday’s message on your own phone.

**සරලව කිව්වොත්**

Artist වැටුණේ light එක නිවිලා තිබ්බ නිසා. දැන් light එක පත්තු වෙලා ගොඩක් වෙලා, ඒත් artist තාම ඇස් දෙකම වහගෙන. “කළුවරයි! මට පනින්න බැහැ!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Shop එකට ආයෙ ආයෙත් call කරනවා, ඒත් ඇහෙන්නේ ඔයාගේම phone එකේ තියෙන ඊයේ message එක.

#### Advanced

**How it works**

- **Remembering is on purpose.** The box reads the same promise each time it’s drawn. Without that, it would ask the server again on every drawing (general).
- **But it remembers failures, too.** The server was well again, and “Try again” failed at once, without a single new request (tried out).
- **lazy() does the same** with code that couldn’t be downloaded (tried out).

**Example**

_It keeps the failed answer, too_

```
let kept;

function loadReviews() {
  kept ??= fetchReviews();
  return kept; // even if it failed
}
```

**මෙය වැඩ කරන හැටි**

- **මතක තියාගන්නේ හිතලාමයි:** අඳින හැම පාරම box එක කියවන්නේ එකම promise එක. එහෙම නැත්නම් අඳින හැම පාරම server එකෙන් ආයෙත් අහයි (general).
- **ඒත් කැඩිච්ච ඒවත් මතක තියාගන්නවා:** Server එක හොඳ වෙලා තිබ්බේ, ඒත් “Try again” එක එවෙලේම කැඩුණා. අලුත් request එකක්වත් ගියේ නැහැ (try කරලා බැලුවා).
- **lazy() කරන්නෙත් ඒකමයි:** download කරගන්න බැරි වුණ code එක්ක (try කරලා බැලුවා).

**උදාහරණය**

_කැඩිච්ච උත්තරෙත් තියාගන්නවා_

```
let kept;

function loadReviews() {
  kept ??= fetchReviews();
  return kept; // even if it failed
}
```

_Words to know:_ Promise, State · _Message:_ Out of order right now

---

### 2. Forget it first · මුලින්ම ඒක අමතක කරන්න

**Watch:** The Reviews box still has the old answer (“kept: 503 ✗”). Kai asks for another try, and this time, the box throws the old answer away first (“thrown away”). It asks the server again (“asked again ✓”), and here are the reviews (“4.6 stars ✓”). Kai’s happy (“it works ✓”).

**බලන්න:** Reviews box එකේ තාම තියෙන්නේ පරණ උත්තරේ (“තියාගත්තා: 503 ✗”). Kai ආයෙත් try කරනවා, මේ පාර box එක මුලින්ම පරණ උත්තරේ විසි කරනවා (“විසි කළා”). ඊට පස්සේ server එකෙන් ආයෙත් අහනවා (“ආයෙත් ඇහුවා ✓”), මෙන්න reviews (“තරු 4.6 ✓”). Kai ට සතුටුයි (“වැඩ කරනවා ✓”).

#### Beginner

**In simple words**

“Open your eyes!” calls the clown. The artist looks. “Oh, it’s light!” And jumps.

**Like in real life**

To see today’s weather, you turn the page of the calendar first.

**සරලව කිව්වොත්**

“ඇස් අරින්න!” clown කෑගහනවා. Artist බලනවා. “ආ, එළියයි නේ!” ඊට පස්සේ පනිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අද දවස බලන්න කලින්, calendar එකේ ඊයේ පිටුව ඉරලා දානවා.

#### Advanced

**How it works**

- **Clear the failed answer first, and then the net.** The server got a second request, and the reviews came (tried out).
- **This app does it, too.** Each lesson is downloaded when you open it. If that fails, “Try again” forgets the failed download first (this app).
- **In Next.js, retry() does both** (Next.js docs).

**Example**

_Forget, and then try again_

```
function forgetReviews() {
  kept = undefined;
}

<Net onTryAgain={forgetReviews}>
  <Reviews />
</Net>
```

**මෙය වැඩ කරන හැටි**

- **මුලින්ම කැඩිච්ච උත්තරේ අයින් කරන්න, ඊට පස්සේ net එක:** Server එකට දෙවෙනි request එකක් ආවා, reviews ත් ආවා (try කරලා බැලුවා).
- **මේ app එකත් ඒක කරනවා:** හැම පාඩමක්ම download වෙන්නේ ඔයා ඒක අරිනකොට. ඒක බැරි වුණොත්, “Try again” එක මුලින්ම කැඩිච්ච download එක අමතක කරනවා (මේ app එක).
- **Next.js වල retry() එකෙන් දෙකම වෙනවා:** ඒකත් මුලින් data ගේනවා (Next.js docs).

**උදාහරණය**

_අමතක කරලා, ආයෙත් try කරන හැටි_

```
function forgetReviews() {
  kept = undefined;
}

<Net onTryAgain={forgetReviews}>
  <Reviews />
</Net>
```

_Words to know:_ Promise · _Message:_ What do people think of the kettle?

---

## Scenario: The error that came along · එක්කම ආපු error එක

Kai opens another product, and the old error is still there.

Kai වෙන product එකක් අරිනවා, ඒත් පරණ error එක තාම එතන.

### 1. Another page, the same error · වෙන page එකක්, ඒ error එකමයි

**Watch:** The kettle’s reviews break (“kettle: broke ✗”), and the net shows its words (“sorry, no reviews”). Kai opens the teapot’s page (“now the teapot”). Its reviews are fine (“teapot: all fine”), but the net is still showing the same words (“still no reviews ✗”). Kai can’t see why (“here, too?”).

**බලන්න:** Kettle එකේ reviews කැඩෙනවා (“kettle: කැඩුණා ✗”), net එක එයාගේ වචන පෙන්නනවා (“සමාවෙන්න, reviews නැහැ”). Kai teapot එකේ page එක අරිනවා (“දැන් teapot එක”). ඒකේ reviews හොඳයි (“teapot: හොඳයි”), ඒත් net එක තාම පෙන්නන්නේ ඒ වචනමයි (“තාම reviews නැහැ ✗”). ඇයි කියලා Kai ට තේරෙන්නේ නැහැ (“මෙතනත්?”).

#### Beginner

**In simple words**

One artist fell, so the clown holds up a sign: “No trapeze today”. The next artist is ready, and doing very well! But the clown is still holding up the sign.

**Like in real life**

The “Wet paint” sign that’s still on the bench a week later.

**සරලව කිව්වොත්**

එක artist කෙනෙක් වැටුණා, ඉතින් clown “අද trapeze නැහැ” කියලා board එකක් උස්සගෙන ඉන්නවා. ඊළඟ artist ලෑස්තියි, හරිම දක්ෂයි! ඒත් clown තාම board එක උස්සගෙන.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සතියකට පස්සෙත් bench එකේ තියෙන “තෙත paint” board එක.

#### Advanced

**How it works**

- **It’s the same net.** As long as a component stays in the same place, React keeps its state (general). So the net still remembers the kettle’s error, and the teapot’s reviews weren’t drawn at all (tried out).
- **It looks as if everything’s broken,** although only one product is (general).

**Example**

_One net for every product_

```
// kettle → teapot:
// same place, same net, same state
<Net fallback={<NoReviews />}>
  <Reviews of={product} />
</Net>
```

**මෙය වැඩ කරන හැටි**

- **ඒ net එකමයි:** Component එකක් එකම තැන තියෙනකම්, React ඒකේ state එක තියාගන්නවා (general). ඉතින් net එකට තාම kettle එකේ error එක මතකයි, teapot එකේ reviews ඇන්දෙවත් නැහැ (try කරලා බැලුවා).
- **ඔක්කොම කැඩිලා වගේ පේනවා:** ඇත්තටම කැඩිලා තියෙන්නේ එක product එකක් විතරයි (general).

**උදාහරණය**

_හැම product එකටම එක net එකක්_

```
// kettle → teapot:
// same place, same net, same state
<Net fallback={<NoReviews />}>
  <Reviews of={product} />
</Net>
```

_Words to know:_ State, Error boundary · _Message:_ Show me the teapot

---

### 2. A new net for each page · හැම page එකකටම අලුත් net එකක්

**Watch:** The kettle’s reviews break again (“kettle: broke ✗”), and Kai opens the teapot’s page (“now the teapot”). This time, it gets a net of its own (“new net: teapot”), and that one hasn’t seen anything break. The reviews are drawn (“4.8 stars ✓”), and Kai can read them (“there they are ✓”).

**බලන්න:** Kettle එකේ reviews ආයෙත් කැඩෙනවා (“kettle: කැඩුණා ✗”), Kai teapot එකේ page එක අරිනවා (“දැන් teapot එක”). මේ පාර ඒකට තමන්ගේම net එකක් ලැබෙනවා (“අලුත් net: teapot”), ඒක තාම මුකුත් කැඩෙනවා දැකලා නැහැ. Reviews අඳිනවා (“තරු 4.8 ✓”), Kai ට ඒවා කියවන්න පුළුවන් (“මෙන්න තියෙනවා ✓”).

#### Beginner

**In simple words**

Each artist gets a new sign, and a new sign is empty. So the show goes on.

**Like in real life**

A clean plate for each course.

**සරලව කිව්වොත්**

හැම artist කෙනෙක්ටම අලුත් board එකක්, අලුත් board එකේ මුකුත් ලියලා නැහැ. ඉතින් show එක යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම කෑමකටම අලුත් පිඟානක්.

#### Advanced

**How it works**

- **Give the net a key.** With another key, React makes a new net, and the teapot’s page was drawn (tried out).
- **Everything inside starts from nothing, too,** so put the key on a small net, and not around the whole page (general).
- **Others do it for you:** catchError in Next.js clears the error when you go to another page (Next.js docs), and react-error-boundary has resetKeys for this (its README).

**Example**

_Another product, another net_

```
<Net
  key={product.id}
  fallback={<NoReviews />}
>
  <Reviews of={product} />
</Net>
```

**මෙය වැඩ කරන හැටි**

- **Net එකට key එකක් දෙන්න:** Key එක වෙනස් වුණාම React අලුත් net එකක් හදනවා. Teapot එකේ page එක ඇන්දා (try කරලා බැලුවා).
- **ඇතුළේ ඔක්කොමත් මුල ඉඳන් පටන් ගන්නවා:** ඉතින් key එක දාන්න පොඩි net එකකට, මුළු page එක වටේම නෙවෙයි (general).
- **අනිත් අය ඒක ඔයාට කරලා දෙනවා:** වෙන page එකකට ගියාම Next.js එකේ catchError එක error එක අයින් කරනවා (Next.js docs). react-error-boundary එකේ මේකට resetKeys තියෙනවා (ඒකේ README එක).

**උදාහරණය**

_වෙන product එකක්, වෙන net එකක්_

```
<Net
  key={product.id}
  fallback={<NoReviews />}
>
  <Reviews of={product} />
</Net>
```

_Words to know:_ Key, State · _Message:_ 4.8 stars, and the reviews

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                         | සිංහල                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Kind              | Web page                                                                                                                        | Web page                                                                                                    |
| Simple summary    | The ring, as the audience sees it.                                                                                              | බලන්න ආපු අයට පේන විදිහට, සර්කස් එකේ මැද.                                                                         |
| Like in real life | Like a circus that can go on without one of its acts.                                                                           | එක item එකක් නැතුවත් දිගටම යන්න පුළුවන් සර්කස් එකක් වගේ.                                                               |
| What it does      | Shows the kettle; Holds all the boxes and nets                                                                                  | Kettle එක පෙන්නනවා; Boxes ඔක්කොමයි nets ඔක්කොමයි තියෙන්නේ මේකේ                                                     |
| Talks to          | Page net                                                                                                                        | Page net                                                                                                    |
| Technical summary | The kettle’s page in Kai’s browser. React removes all of it when an error gets to the top without being caught.                 | Kai ගේ browser එකේ තියෙන kettle එකේ page එක. කවුරුත් අල්ලන්නේ නැතුව error එකක් උඩටම ආවොත්, React මේ ඔක්කොම අයින් කරනවා. |
| How it works      | The page is a tree of components. An error goes up the tree, from the part that broke towards the page, until a net catches it. | Page එක කියන්නේ components ගහක්. කැඩිච්ච තැන ඉඳන් page එක පැත්තට, net එකකට අහු වෙනකම් error එකක් උඩට යනවා.            |
| Responsibilities  | Keep what the user typed outside the nets                                                                                       | User type කරපු දේවල් nets වලින් එළියේ තියාගන්න                                                                     |
| Inputs            | What the boxes and nets draw                                                                                                    | Boxes සහ nets අඳින දේවල්                                                                                      |
| Outputs           | What Kai sees                                                                                                                   | Kai ට පේන දේ                                                                                                |
| Examples          | kettle ✓, reviews ✗; all white ✗                                                                                                | kettle ✓, reviews ✗; ඔක්කොම සුදුයි ✗                                                                            |
| Advantages        | With nets, one broken part doesn’t end the show                                                                                 | Nets තියෙනවා නම්, එක තැනක් කැඩුණා කියලා show එක ඉවර වෙන්නේ නැහැ                                                   |
| Limitations       | Without a net, one broken part takes everything with it                                                                         | Net එකක් නැත්නම්, කැඩිච්ච එක තැනක් එක්ක ඔක්කොම යනවා                                                                 |
| Technologies      | React                                                                                                                           |                                                                                                             |

### Page net (page-net)

|                   | English                                                                                                                            | සිංහල                                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Kind              | Error boundary                                                                                                                     | Error boundary                                                                                                       |
| Simple summary    | The big net near the floor. It catches whatever the small one lets through.                                                        | බිම ළඟ තියෙන ලොකු net එක. පොඩි එකෙන් බේරිලා එන ඔක්කොම අල්ලනවා.                                                               |
| Like in real life | Like the saucer under a cup.                                                                                                       | Cup එකකට යටින් තියෙන saucer එක වගේ.                                                                                     |
| What it does      | Catches what nobody else has caught; Says sorry in place of the whole page                                                         | වෙන කවුරුත් නොඅල්ලපු ඒවා අල්ලනවා; මුළු page එක වෙනුවට සමාව ඉල්ලනවා                                                             |
| Talks to          | Kai’s page; Price box; Reviews net                                                                                                 | Kai’s page; Price box; Reviews net                                                                                   |
| Technical summary | An error boundary around the whole page. It’s the last one before React removes everything, so its fallback has to be very simple. | මුළු page එක වටේම තියෙන error boundary එක. React ඔක්කොම අයින් කරන්න කලින් තියෙන අන්තිම එක, ඉතින් ඒකේ fallback එක හරිම සරල වෙන්න ඕනේ. |
| How it works      | It gets the errors that no closer net has caught, and those that a closer net has passed on or made itself.                        | ළඟ net එකක් අල්ලන්නේ නැති errors, ළඟ net එකක් උඩට යවපු errors, ඒකේම වෙන errors මේකට එනවා.                                  |
| Responsibilities  | Show something that needs no data; Offer a way to go on                                                                            | Data ඕනේ නැති දෙයක් පෙන්නන්න; ඉස්සරහට යන්න විදිහක් දෙන්න                                                                       |
| Inputs            | Errors from the page that nobody has caught yet                                                                                    | තාම කවුරුත් නොඅල්ලපු, page එකේ errors                                                                                     |
| Outputs           | A message in place of the page                                                                                                     | Page එක වෙනුවට message එකක්                                                                                            |
| Examples          | not my turn; then I’ll catch it                                                                                                    | මගේ වාරේ නෙවෙයි; එහෙනම් මම අල්ලන්නම්                                                                                      |
| Advantages        | There’s never an empty page while it holds                                                                                         | මේක තියෙනකම් හිස් page එකක් එන්නේ නැහැ                                                                                     |
| Limitations       | When it’s needed, the whole page is gone; It can’t catch its own errors                                                            | මේක ඕනේ වෙනවා කියන්නේ මුළු page එකම ගිහින්; තමන්ගේ errors අල්ලගන්න බැහැ                                                        |
| Technologies      | An error boundary, error.js in Next.js                                                                                             |                                                                                                                      |

### Price box (price)

|                   | English                                                                                                         | සිංහල                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                    | UI component එකක්                                                                                |
| Simple summary    | The popcorn seller: busy, useful, and not on the trapeze.                                                       | Popcorn විකුණන කෙනා: හරිම වැඩයි, ඒත් උඩ පැද්දෙන්නේ නැහැ.                                               |
| Like in real life | Like somebody who has to say “oops” without any help.                                                           | කාගෙවත් උදව් නැතුව “අයියෝ” කියන්න ඕනේ කෙනෙක් වගේ.                                                      |
| What it does      | Shows the price; Has the Buy button                                                                             | ගාණ පෙන්නනවා; Buy button එක තියෙන්නේ මෙතන                                                          |
| Talks to          | Page net; Shop server                                                                                           | Page net; Shop server                                                                           |
| Technical summary | The price and the Buy button. What breaks here is a click, and no boundary catches that.                        | ගාණයි Buy button එකයි. මෙතන කැඩෙන්නේ click එකක්, ඒක කිසිම boundary එකක් අල්ලන්නේ නැහැ.                   |
| How it works      | The button’s code runs after the drawing is done. It catches its own errors, and shows them next to the button. | Button එකේ code එක දුවන්නේ ඇඳලා ඉවර වුණාට පස්සේ. ඒක තමන්ගේ errors තමන්ම අල්ලගෙන, button එක ළඟ පෙන්නනවා. |
| Responsibilities  | Catch what goes wrong in a click; Say it where Kai is looking                                                   | Click එකකදී වැරදෙන දේ අල්ලගන්න; Kai බලාගෙන ඉන්න තැනම ඒක කියන්න                                        |
| Inputs            | Clicks on Buy                                                                                                   | Buy clicks                                                                                      |
| Outputs           | A message next to the button; A report to the shop                                                              | Button එක ළඟ message එකක්; Shop එකට report එකක්                                                   |
| Examples          | couldn’t add it                                                                                                 | දාන්න බැරි වුණා                                                                                    |
| Advantages        | The rest of the page stays as it is                                                                             | Page එකේ ඉතුරු ටික තිබ්බ විදිහටම තියෙනවා                                                                |
| Limitations       | Each button has to do it for itself                                                                             | හැම button එකක්ම මේක තමන්ම කරගන්න ඕනේ                                                              |
| Technologies      | A UI component, try and catch                                                                                   |                                                                                                 |

### Reviews net (reviews-net)

|                   | English                                                                                                                                                                            | සිංහල                                                                                                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Error boundary                                                                                                                                                                     | Error boundary                                                                                                                                                                                 |
| Simple summary    | The small net, right under the trapeze.                                                                                                                                            | උඩ පැද්දෙන අයට කිට්ටුවෙන්ම තියෙන පොඩි net එක.                                                                                                                                                         |
| Like in real life | Like the rails on a bunk bed.                                                                                                                                                      | තට්ටු ඇඳක තියෙන වැට වගේ.                                                                                                                                                                          |
| What it does      | Catches the Reviews box when it falls; Writes down what happened                                                                                                                   | Reviews box එක වැටුණාම අල්ලනවා; වුණ දේ ලියාගන්නවා                                                                                                                                                   |
| Talks to          | Page net; Reviews box; Shop server                                                                                                                                                 | Page net; Reviews box; Shop server                                                                                                                                                             |
| Technical summary | An error boundary around the reviews only. It remembers the error in its state until somebody clears it.                                                                           | Reviews වටේ විතරක් තියෙන error boundary එක. කවුරුහරි අයින් කරනකම් error එක ඒකේ state එකේ මතක තියාගන්නවා.                                                                                                  |
| How it works      | getDerivedStateFromError puts the error into its state, and it draws the fallback. componentDidCatch reports the error. Clearing the state, or a new key, draws the reviews again. | getDerivedStateFromError එකෙන් error එක state එකට දානවා, එතකොට fallback එක අඳිනවා. componentDidCatch එකෙන් error එක report කරනවා. State එක අයින් කළාම, නැත්නම් අලුත් key එකක් දුන්නාම, reviews ආයෙත් අඳිනවා. |
| Responsibilities  | Show other words when the reviews break; Report each error once                                                                                                                    | Reviews කැඩුණාම වෙන වචන පෙන්නන්න; හැම error එකක්ම එක පාරක් report කරන්න                                                                                                                              |
| Inputs            | Errors from the Reviews box                                                                                                                                                        | Reviews box එකෙන් එන errors                                                                                                                                                                     |
| Outputs           | A fallback, and a button for another try                                                                                                                                           | Fallback එකකුයි, ආයෙත් try කරන button එකකුයි                                                                                                                                                        |
| Examples          | caught ✓; forgotten, go on!                                                                                                                                                        | ඇල්ලුවා ✓; අමතකයි, යන්න!                                                                                                                                                                           |
| Advantages        | Only the reviews are missing, and the kettle stays                                                                                                                                 | නැති වෙන්නේ reviews විතරයි, kettle එක තියෙනවා                                                                                                                                                       |
| Limitations       | Doesn’t see clicks, late code or the server                                                                                                                                        | Clicks, පස්සේ දුවන code, server එක මේකට පේන්නේ නැහැ                                                                                                                                               |
| Technologies      | An error boundary, The react-error-boundary library                                                                                                                                |                                                                                                                                                                                                |

### Reviews box (reviews)

|                   | English                                                                                                                                    | සිංහල                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                                               | UI component එකක්                                                                                                      |
| Simple summary    | The artist on the trapeze. Very good, but falls now and then.                                                                              | උඩ පැද්දෙන artist. හරිම දක්ෂයි, ඒත් ඉඳලා හිටලා වැටෙනවා.                                                                     |
| Like in real life | Like somebody brave, who’s glad about the net.                                                                                             | Net එකක් තියෙන එකට සතුටු වෙන නිර්භීත කෙනෙක් වගේ.                                                                              |
| What it does      | Shows what other people think                                                                                                              | අනිත් අය හිතන දේ පෙන්නනවා                                                                                                 |
| Talks to          | Reviews net; Shop server                                                                                                                   | Reviews net; Shop server                                                                                              |
| Technical summary | The part that breaks: while it’s being drawn, later, or on the server.                                                                     | කැඩෙන කොටස: අඳිනකොට, ඊට පස්සේ, නැත්නම් server එකේදී.                                                                       |
| How it works      | It reads the reviews from a promise. If that fails, or a review isn’t what it expects, it throws an error, and the closest net catches it. | Reviews කියවන්නේ promise එකකින්. ඒක කැඩුණොත්, නැත්නම් review එකක් හිතපු විදිහට නැත්නම්, error එකක් throw කරනවා, ළඟම net එක ඒක අල්ලනවා. |
| Responsibilities  | Hand late errors to the net; Forget a failed answer before another try                                                                     | පරක්කු වෙලා එන errors net එකට දෙන්න; ආයෙත් try කරන්න කලින් කැඩිච්ච උත්තරේ අමතක කරන්න                                             |
| Inputs            | Reviews, from the Shop server                                                                                                              | Shop server එකෙන් එන reviews                                                                                           |
| Outputs           | The reviews, or an error                                                                                                                   | Reviews, නැත්නම් error එකක්                                                                                              |
| Examples          | broke ✗; net, catch this!                                                                                                                  | කැඩුණා ✗; net, මේක අල්ලන්න!                                                                                              |
| Advantages        | Can be drawn again on its own                                                                                                              | මේක විතරක් ආයෙත් අඳින්න පුළුවන්                                                                                               |
| Limitations       | What was typed inside it is lost when it’s drawn again                                                                                     | ආයෙත් අඳිනකොට, ඇතුළේ type කරපු දේවල් නැති වෙනවා                                                                             |
| Technologies      | A UI component, Suspense                                                                                                                   |                                                                                                                       |

### Shop server (server)

|                   | English                                                                                                                                      | සිංහල                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                   | Web server                                                                                                                       |
| Simple summary    | The people behind the curtain. They also keep the book of who fell.                                                                          | තිරයෙන් එහා පැත්තේ අය. වැටුණේ කවුද කියලා ලියන පොත තියෙන්නෙත් මේ අය ළඟ.                                                                     |
| Like in real life | Like the person who mends the ropes, once somebody has told them.                                                                            | කවුරුහරි කිව්වම ලණු හදන කෙනා වගේ.                                                                                                      |
| What it does      | Has the reviews; Draws the first page; Collects the reports                                                                                  | Reviews තියෙන්නේ මෙතන; මුල් page එක අඳිනවා; Reports එකතු කරනවා                                                                         |
| Talks to          | Price box; Reviews box; Reviews net                                                                                                          | Price box; Reviews box; Reviews net                                                                                              |
| Technical summary | It has the data, draws the first version of the page, and collects the error reports.                                                        | Data තියෙන්නේ මේකේ. Page එක මුලින්ම අඳින්නෙත්, error reports එකතු කරන්නෙත් මේක.                                                             |
| How it works      | While it draws the page, error boundaries don’t work. React sends the fallback of the closest Suspense instead, and the browser tries again. | මේක page එක අඳිනකොට error boundaries වැඩ කරන්නේ නැහැ. ඒ වෙනුවට React ළඟම Suspense එකේ fallback එක යවනවා, browser එක ආයෙත් try කරනවා. |
| Responsibilities  | Log errors with a number that the browser gets, too; Count the reports                                                                       | Browser එකටත් යන අංකයක් එක්ක errors log කරන්න; Reports ගණන් කරන්න                                                                      |
| Inputs            | Requests from the boxes; Error reports                                                                                                       | Boxes වලින් එන requests; Error reports                                                                                             |
| Outputs           | The first page; Reviews                                                                                                                      | මුල් page එක; Reviews                                                                                                              |
| Examples          | broke back here ✗; 2 to repair ✓                                                                                                             | මෙහේදී කැඩුණා ✗; හදන්න 2ක් ✓                                                                                                         |
| Advantages        | Sees what no single page can see                                                                                                             | එක page එකකට නොපෙනෙන දේවල් මේකට පේනවා                                                                                             |
| Limitations       | Only knows about errors that somebody reports                                                                                                | දන්නේ කවුරුහරි report කරපු errors ගැන විතරයි                                                                                            |
| Technologies      | Node.js, Any other server that runs React                                                                                                    |                                                                                                                                  |

## Words to know

| Term                  | English                                                                                                                         | සිංහල                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Render                | React works out what a component looks like. This text calls it drawing.                                                        | Component එකක් පේන්න ඕනේ හැටි React හොයාගන්න එක. මේ පාඩමේ ඒකට කියන්නේ අඳිනවා කියලා.                                     |
| Uncaught error        | An error that nothing in the code has caught.                                                                                   | Code එකේ කිසිම තැනකින් අල්ලගත්තේ නැති error එකක්.                                                                       |
| Error boundary        | A React component that catches an error from the parts inside it, and shows a fallback in their place. The net, in this module. | තමන් ඇතුළේ තියෙන කොටස් වල error එකක් අල්ලගෙන, ඒවා වෙනුවට fallback එකක් පෙන්නන React component එකක්. මේ module එකේ net එක. |
| Fallback              | What you show in place of the real thing, when it isn’t there.                                                                  | ඇත්ත දේ නැති වුණාම, ඒ වෙනුවට පෙන්නන දේ.                                                                              |
| Component stack       | A list that says which component broke, and which ones it was inside.                                                           | කැඩුණේ මොන component එකද, ඒක තිබ්බේ මොනවා ඇතුළේද කියලා පෙන්නන list එකක්.                                               |
| Event handler         | Code that runs when somebody does something, such as clicking a button.                                                         | Button එකක් click කරනවා වගේ, කවුරුහරි දෙයක් කළාම දුවන code.                                                           |
| State                 | What a component remembers from one drawing to the next.                                                                        | එක පාරක් ඇඳලා ඊළඟ පාර අඳිනකම්, component එකක් මතක තියාගන්න දේ.                                                        |
| Promise               | A stand-in for an answer that comes later. It may also fail.                                                                    | පස්සේ එන උත්තරයක් වෙනුවට තියෙන දෙයක්. ඒක කැඩෙන්නත් පුළුවන්.                                                                |
| Transition            | An update in React that isn’t urgent. The old content stays until the new one is ready.                                         | React වල හදිසි නැති update එකක්. අලුත් එක ලෑස්ති වෙනකම් පරණ content එක තියෙනවා.                                           |
| Server-side rendering | The server draws the page first, so that the browser has something to show at once.                                             | මුලින්ම server එක page එක අඳිනවා, එතකොට browser එකට එවෙලේම පෙන්නන්න දෙයක් තියෙනවා.                                      |
| Suspense              | A React component that shows a fallback while something inside it isn’t ready.                                                  | ඇතුළේ දෙයක් තාම ලෑස්ති නැති වෙලාවට fallback එකක් පෙන්නන React component එකක්.                                           |
| Source map            | A file that leads from the shortened code back to the code that you wrote.                                                      | කෙටි කරපු code එකේ ඉඳන්, ඔයා ලියපු code එකට පාර පෙන්නන file එකක්.                                                      |
| Key                   | A name for a component. When it changes, React throws the old one away, and makes a new one.                                    | Component එකකට දෙන නමක්. ඒක වෙනස් වුණාම React පරණ එක විසි කරලා අලුත් එකක් හදනවා.                                        |

## Message captions

| Message     | English                               | සිංහල                           |
| ----------- | ------------------------------------- | ------------------------------ |
| fell        | An error, on its way up               | උඩට යන error එකක්               |
| words       | A few plain words                     | සරල වචන ටිකක්                    |
| drawn       | Here’s what to show                   | මෙන්න පෙන්නන්න ඕනේ දේ             |
| open        | Start again, from the beginning       | මුල ඉඳන් ආයෙත් පටන් ගන්න            |
| open-teapot | Show me the teapot                    | Teapot එක පෙන්නන්න               |
| press-buy   | Buy the kettle                        | Kettle එක ගන්න                  |
| again       | Try again                             | ආයෙත් try කරන්න                  |
| get-reviews | What do people think of the kettle?   | Kettle එක ගැන මිනිස්සු මොකද හිතන්නේ? |
| get-more    | Some more reviews, please             | තව reviews ටිකක් දෙන්න            |
| get-teapot  | What do people think of the teapot?   | Teapot එක ගැන මිනිස්සු මොකද හිතන්නේ? |
| ok-reviews  | 4.6 stars, and the reviews            | තරු 4.6යි, reviews ටිකයි           |
| ok-teapot   | 4.8 stars, and the reviews            | තරු 4.8යි, reviews ටිකයි           |
| no-name     | A review without a name               | නමක් නැති review එකක්             |
| unavailable | Out of order right now                | දැනට වැඩ නැහැ                  |
| first-page  | The page, drawn on the server         | Server එකේදී ඇඳපු page එක        |
| grey        | A grey shape, in place of the reviews | Reviews වෙනුවට අළු හැඩයක්         |
| report      | Something broke, and here’s where     | මොකක්හරි කැඩුණා, මෙන්න තැන         |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English              | සිංහල                  |
| --------------- | -------------------- | --------------------- |
| broke           | broke ✗              | කැඩුණා ✗               |
| no-net          | no net yet           | තාම net එකක් නැහැ      |
| all-white       | all white ✗          | ඔක්කොම සුදුයි ✗           |
| was-fine        | but I was fine!      | ඒත් මම හොඳින්!           |
| net-up          | net’s up ✓           | net එක එල්ලුවා ✓        |
| other-words     | 1. show other words  | 1. වෙන වචන පෙන්නනවා    |
| write-down      | 2. write it down     | 2. ලියාගන්නවා           |
| only-reviews    | kettle ✓, reviews ✗  | kettle ✓, reviews ✗   |
| caught          | caught ✓             | ඇල්ලුවා ✓               |
| not-mine        | not my turn          | මගේ වාරේ නෙවෙයි        |
| my-words        | my words broke ✗     | මගේ වචනත් කැඩුණා ✗      |
| catch-it        | then I’ll catch it   | එහෙනම් මම අල්ලන්නම්       |
| no-page         | sorry, no page       | සමාවෙන්න, page නැහැ    |
| pressed-buy     | pressed Buy          | Buy එබුවා              |
| click-broke     | the click broke ✗    | click එක කැඩුණා ✗      |
| nobody-fell     | nobody fell          | කවුරුත් වැටුණේ නැහැ       |
| did-it-work     | did it work?         | ඒක හරි ගියාද?           |
| couldnt-add     | couldn’t add it      | දාන්න බැරි වුණා          |
| once-more       | ok, once more ✓      | හරි, තව පාරක් ✓         |
| drawn           | drawn ✓              | ඇන්දා ✓                |
| late-error      | late error ✗         | පරක්කු error ✗          |
| gone            | show’s over, gone    | show ඉවරයි, ගියා        |
| still-loading   | still loading?       | තාම එනවද?             |
| catch-this      | net, catch this!     | net, මේක අල්ලන්න!       |
| no-reviews-ok   | ok, no reviews ✓     | හරි, reviews නැහැ ✓    |
| back-here       | broke back here ✗    | මෙහේදී කැඩුණා ✗         |
| grey-now        | grey for now         | දැනට අළු               |
| trying-again    | trying again…        | ආයෙත් try කරනවා…       |
| stars           | 4.6 stars ✓          | තරු 4.6 ✓              |
| not-needed      | not needed           | ඕනේ වුණේ නැහැ          |
| all-fine        | all fine ✓           | ඔක්කොම හොඳයි ✓          |
| half-typed      | typed half a review  | බාගයක් type කළා        |
| forgotten       | forgotten, go on!    | අමතකයි, යන්න!           |
| good-as-new     | good as new ✓        | අලුත් එකක් වගේ ✓         |
| words-gone      | my words are gone ✗  | මගේ වචන නැහැ ✗        |
| got-words       | I’ve got the words   | වචන මගේ ළඟ            |
| words-here      | my words are here ✓  | මගේ වචන තියෙනවා ✓      |
| looks-fine      | looks fine           | හොඳට පේනවා            |
| heard-nothing   | heard nothing        | මුකුත් ඇහුණේ නැහැ         |
| caught-told     | caught, and told     | ඇල්ලුවා, කිව්වා           |
| not-caught-told | not caught, but told | ඇල්ලුවේ නෑ, ඒත් කිව්වා     |
| to-repair       | 2 to repair ✓        | හදන්න 2ක් ✓             |
| down            | down ✗               | වැඩ නැහැ ✗            |
| kept            | kept: 503 ✗          | තියාගත්තා: 503 ✗        |
| sorry           | sorry, no reviews    | සමාවෙන්න, reviews නැහැ |
| back            | back ✓               | ආයෙත් වැඩ ✓            |
| still-503       | still 503 ✗          | තාම 503 ✗             |
| nobody-asked    | nobody asked me      | මගෙන් ඇහුවේ නැහැ        |
| never-works     | it never works ✗     | කවදාවත් හරියන්නේ නෑ ✗    |
| thrown-away     | thrown away          | විසි කළා                |
| asked-again     | asked again ✓        | ආයෙත් ඇහුවා ✓           |
| it-works        | it works ✓           | වැඩ කරනවා ✓           |
| kettle-broke    | kettle: broke ✗      | kettle: කැඩුණා ✗       |
| now-teapot      | now the teapot       | දැන් teapot එක         |
| teapot-fine     | teapot: all fine     | teapot: හොඳයි          |
| still-none      | still no reviews ✗   | තාම reviews නැහැ ✗    |
| here-too        | here, too?           | මෙතනත්?                |
| new-net         | new net: teapot      | අලුත් net: teapot       |
| teapot-stars    | 4.8 stars ✓          | තරු 4.8 ✓              |
| there-they-are  | there they are ✓     | මෙන්න තියෙනවා ✓         |
