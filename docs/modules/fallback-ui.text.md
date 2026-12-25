# Fallback UI module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/fallback-ui/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [fallback-ui.md](fallback-ui.md).

---

## Main path

## While you wait · බලාගෙන ඉන්නකම්

### 1. A blank page · හිස් page එකක්

**Watch:** Kai opens the kettle’s page. The price and the ideas arrive quickly, but the reviews are slow today (“3 s today”). The page wants to show everything at once, so it shows nothing (“blank…”), and Kai thinks that it’s broken (“broken? bye ✗”). The next time, each box is shown as soon as it’s ready (“ready ✓”, “something to read ✓”).

**බලන්න:** Kai kettle එකේ page එක අරිනවා. ගාණයි ideas ටිකයි ඉක්මනට එනවා, ඒත් අද reviews හෙමින් (“අද තත්පර 3ක්”). Page එකට ඕනේ ඔක්කොම එකපාර පෙන්නන්න, ඉතින් මුකුත් පෙන්නන්නේ නැහැ (“හිස්…”). Kai හිතනවා ඒක කැඩිලා කියලා (“කැඩිලාද? යනවා ✗”). ඊළඟ පාර, හැම box එකක්ම ලෑස්ති වුණ ගමන් පෙන්නනවා (“ලෑස්තියි ✓”, “බලන්න දෙයක් තියෙනවා ✓”).

#### Beginner

**In simple words**

The school play starts at six, but one child is late. Do you keep the curtain closed until everybody’s there? The audience would go home! So you open it, and the ones who are ready begin.

**Like in real life**

A café that brings your drink straight away, and the cake when it’s ready.

**සරලව කිව්වොත්**

ඉස්කෝලේ නාට්‍යය පටන් ගන්නේ හයට, ඒත් එක ළමයෙක් පරක්කුයි. හැමෝම එනකම් තිරය වහගෙන ඉන්නවද? එහෙම වුණොත් බලන්න ආපු අය ගෙදර යනවා! ඉතින් තිරය අරිනවා, ලෑස්ති අය පටන් ගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බොන දේ එවෙලේම ගේන, cake එක ලෑස්ති වුණාම ගේන café එකක්.

#### Advanced

**How it works**

- **One wait for everything is as slow as the slowest part.** With one Suspense around three boxes, all of them appeared after 3.1 seconds. With one each, the price was there after 0.4, and the ideas after 0.7 (tried out).
- **A blank page looks broken.** People “may assume something is wrong and leave” (NN/g).
- **Keep what you already have.** The best loading states keep as much real content on screen as possible, and use a fallback only where data is still on its way (Next.js docs).
- **Don’t overdo it.** “Don’t put a Suspense boundary around every component” (React docs). Parts that belong together should arrive together.

**Example**

_One wait for each box_

```
<Price />

<Suspense fallback={<GreyIdeas />}>
  <Ideas />
</Suspense>

<Suspense fallback={<GreyReviews />}>
  <Reviews />
</Suspense>
```

**මෙය වැඩ කරන හැටි**

- **ඔක්කොමටම එක බලාගෙන ඉන්න එකක් නම්, වේගය හෙමින්ම කොටසේ වේගය:** Boxes තුනක් වටේ එක Suspense එකක් තිබ්බම, තුනම ආවේ තත්පර 3.1කින්. එකකට එක ගාණේ දැම්මම, ගාණ 0.4කින් ආවා, ideas 0.7කින් (try කරලා බැලුවා).
- **හිස් page එකක් කැඩිලා වගේ පේනවා:** මිනිස්සු “may assume something is wrong and leave” (NN/g).
- **දැනටමත් තියෙන දේ තියාගන්න:** හොඳම loading states වල, ඇත්ත content එකෙන් පුළුවන් තරම් screen එකේ තියෙනවා. Fallback එකක් දාන්නේ data තාම එන තැන්වලට විතරයි (Next.js docs).
- **ඕනෑවට වඩා කරන්න එපා:** “Don’t put a Suspense boundary around every component” (React docs). එකට ගැළපෙන කොටස් එකටම එන්න ඕනේ.

**උදාහරණය**

_හැම box එකකටම වෙනම_

```
<Price />

<Suspense fallback={<GreyIdeas />}>
  <Ideas />
</Suspense>

<Suspense fallback={<GreyReviews />}>
  <Reviews />
</Suspense>
```

_Words to know:_ Fallback, Suspense · _Message:_ The kettle costs €29

---

### 2. Save the seat · ඉඩ අල්ලලා තියන්න

**Watch:** Kai is about to press Buy (“about to press Buy”). At that very moment, the reviews arrive, and push everything down (“+300 px ✗”). Kai presses a review (“that wasn’t Buy! ✗”). The next time, a grey shape keeps the place free (“saved: 300 px”). The reviews arrive, and nothing moves (“pressed Buy ✓”).

**බලන්න:** Kai Buy ඔබන්නයි යන්නේ (“Buy ඔබන්න යනවා”). හරියටම ඒ වෙලාවේ reviews ඇවිත් ඔක්කොම පහළට තල්ලු කරනවා (“+300 px ✗”). Kai ට එබෙන්නේ review එකක් (“ඒක Buy නෙවෙයි! ✗”). ඊළඟ පාර, අළු පාට හැඩයක් ඒ ඉඩ අල්ලලා තියනවා (“ඉඩ තිබ්බා: 300 px”). Reviews එනවා, මුකුත් හෙල්ලෙන්නේ නැහැ (“Buy එබුවා ✓”).

#### Beginner

**In simple words**

Before the play, there’s tape on the stage. It shows where the table will go. So when they carry the table in, nobody has to jump out of the way!

**Like in real life**

A coat on a cinema seat, for a friend who’s buying popcorn.

**සරලව කිව්වොත්**

නාට්‍යය පටන් ගන්න කලින් වේදිකාවේ tape අලවලා තියෙනවා. මේසේ එන්නේ කොතනටද කියලා ඒකෙන් පේනවා. ඉතින් මේසේ ගේනකොට කාටවත් පැනලා අයින් වෙන්න ඕනේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Popcorn ගන්න ගිය යාළුවාට, cinema එකේ seat එකක් උඩ තියන coat එකක්.

#### Advanced

**How it works**

- **A page that jumps makes people press the wrong thing.** Without a placeholder, the Buy button moved by 300 pixels, and the tap landed on the reviews (tried out).
- **There’s a number for it:** Cumulative Layout Shift. 0.1 or less is good, and more than 0.25 is poor (web.dev).
- **The size matters more than the look.** With a placeholder that was too small, the button still moved by 200 pixels. With the right size, it didn’t move at all (tried out).
- **You don’t know the size?** Choose the most likely one, or put the late part further down the page (web.dev).
- **Skeleton or spinner?** NN/g prefers skeletons for a whole page, and spinners for a single part. Either way, save the space.

**Example**

_A grey shape of the right size_

```
function GreyReviews() {
  return (
    <div
      aria-hidden="true"
      style={{ minHeight: 300 }}
    />
  );
}
```

**මෙය වැඩ කරන හැටි**

- **Page එක පනිනකොට මිනිස්සුන්ට එබෙන්නේ වැරදි දේ:** Placeholder එකක් නැතුව Buy button එක pixels 300ක් පහළට ගියා, එබුවේ reviews උඩ (try කරලා බැලුවා).
- **ඒකට ගාණක් තියෙනවා:** Cumulative Layout Shift. 0.1 හෝ ඊට අඩු නම් හොඳයි, 0.25 ට වැඩි නම් නරකයි (web.dev).
- **පෙනුමට වඩා size එක වැදගත්:** Placeholder එක පොඩි වැඩි වුණාම, button එක තාම pixels 200ක් ගියා. හරි size එකෙන්, ඒක හෙල්ලුණේම නැහැ (try කරලා බැලුවා).
- **Size එක දන්නේ නැද්ද?** වෙන්න වැඩියෙන්ම ඉඩ තියෙන size එක තෝරන්න, නැත්නම් පරක්කු වෙන කොටස page එකේ පහළින් දාන්න (web.dev).
- **Skeleton එකක්ද, spinner එකක්ද?** NN/g කියන්නේ මුළු page එකකට skeletons, එක කොටසකට spinners කියලා. මොකක් වුණත්, ඉඩ අල්ලලා තියන්න.

**උදාහරණය**

_හරි size එකේ අළු හැඩයක්_

```
function GreyReviews() {
  return (
    <div
      aria-hidden="true"
      style={{ minHeight: 300 }}
    />
  );
}
```

_Words to know:_ Skeleton, Layout shift · _Message:_ 4.6 stars, and the reviews

---

### 3. Don’t flicker · දිලිසිලා යන්න දෙන්න එපා

**Watch:** Today, the reviews are very quick. But the grey shape still comes first, and is gone again at once (“grey for 0.05 s”). Kai sees a flash (“what was that?”). So the box waits a moment before it shows anything grey (“0.2 s: not yet”). The quick answer comes without a flash (“no flash ✓”). And when the reviews are slow, the grey shape still comes (“slow: grey now”).

**බලන්න:** අද reviews හරිම ඉක්මන්. ඒත් මුලින්ම එන්නේ අළු හැඩය, ඒක එවෙලේම නැති වෙනවා (“අළු: තත්පර 0.05යි”). Kai ට දිලිසිලා ගියා වගේ පේනවා (“ඒ මොකක්ද?”). ඉතින් box එක අළු පාට දෙයක් පෙන්නන්න කලින් පොඩ්ඩක් ඉන්නවා (“0.2 s: තාම එපා”). ඉක්මන් උත්තරේ දිලිසෙන්නේ නැතුව එනවා (“දිලිසුණේ නැහැ ✓”). Reviews හෙමින් වුණාම, අළු හැඩය තාමත් එනවා (“හෙමින්: දැන් අළු”).

#### Beginner

**In simple words**

If the curtain closes, and opens again straight away, everybody asks, “What happened?” For a tiny change, you just leave it open. You only close it when the change takes a while.

**Like in real life**

You don’t put up a “Back soon” sign to pick up a pencil.

**සරලව කිව්වොත්**

තිරය වැහිලා එවෙලේම ආයෙත් ඇරුණොත්, හැමෝම අහනවා “මොකද වුණේ?” කියලා. පොඩි වෙනසකට තිරය ඇරලම තියනවා. වහන්නේ වෙලා යන වෙනසකට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පැන්සලයක් අහුලන්න ගිහින් “දැන් එන්නම්” කියලා board එකක් දාන්නේ නැහැ නේ.

#### Advanced

**How it works**

- **Quick answers need no placeholder.** Under a second, it isn’t necessary, and one that flashes past is annoying (NN/g).
- **With your own state, wait before you show it.** With a delay of 0.2 seconds, an answer after 0.06 seconds came without any flash (tried out).
- **Suspense has a rule of its own.** It reveals content “at most once every 300ms” (React docs). So an answer after 0.06 seconds was shown after about 0.35. A delay inside the fallback made it worse: a flash of less than 0.1 seconds, and no quicker answer (tried out).
- **When you’re only refreshing, keep the old content.** A transition does that (React docs). The old reviews stayed on screen, and no placeholder was shown (tried out).

**Example**

_Refreshing without a placeholder_

```
const [busy, startTransition] =
  useTransition();

// the old reviews stay, until the
// new ones are here
startTransition(() => {
  setReviews(loadReviews());
});
```

**මෙය වැඩ කරන හැටි**

- **ඉක්මන් උත්තර වලට placeholder එකක් ඕනේ නැහැ:** තත්පරයකට අඩු නම් ඒක අවශ්‍ය නැහැ, දිලිසිලා යන එකක් කරදරයක් (NN/g).
- **තමන්ගේම state එකක් නම්, පෙන්නන්න කලින් ඉන්න:** තත්පර 0.2ක් ඉන්නකොට, තත්පර 0.06කින් ආපු උත්තරයක් දිලිසෙන්නේම නැතුව ආවා (try කරලා බැලුවා).
- **Suspense වලට තමන්ගේම rule එකක් තියෙනවා:** ඒක content පෙන්නන්නේ “at most once every 300ms” (React docs). ඉතින් තත්පර 0.06කින් ආපු උත්තරයක් පෙන්නුවේ 0.35කින් විතර. Fallback එක ඇතුළේ ඉන්න එකෙන් තව නරක වුණා: තත්පර 0.1කටත් අඩුවෙන් දිලිසුණා, උත්තරේ ඉක්මන් වුණේත් නැහැ (try කරලා බැලුවා).
- **Refresh කරනවා විතරක් නම්, පරණ content එක තියාගන්න:** Transition එකකින් ඒක වෙනවා (React docs). පරණ reviews screen එකේම තිබ්බා, placeholder එකක් ආවේ නැහැ (try කරලා බැලුවා).

**උදාහරණය**

_Placeholder එකක් නැතුව refresh කරන හැටි_

```
const [busy, startTransition] =
  useTransition();

// the old reviews stay, until the
// new ones are here
startTransition(() => {
  setReviews(loadReviews());
});
```

_Words to know:_ Flicker, Transition · _Message:_ 4.6 stars, and the reviews

---

## When it doesn’t come · ආවේ නැති වුණාම

### 4. Empty isn’t broken · හිස් කියන්නේ කැඩිලා නෙවෙයි

**Watch:** The kettle is new, and nobody has written a review (“200: none yet”). The box shows nothing at all (“(nothing)”). An hour later, the Reviews service breaks (“503 ✗”), and the box shows exactly the same. Kai can’t tell which it is (“none? or broken?”). Then the box says what it knows: first one (“none yet: be the first!”), and then the other (“couldn’t load ✗”).

**බලන්න:** Kettle එක අලුත්, තාම කවුරුත් review එකක් ලියලා නැහැ (“200: තාම නැහැ”). Box එකේ මුකුත්ම පේන්නේ නැහැ (“(මුකුත් නැහැ)”). පැයකට පස්සේ Reviews service එක කැඩෙනවා (“503 ✗”), box එකේ පේන්නේ ඒකමයි. මොකක්ද කියලා Kai ට කියන්න බැහැ (“නැද්ද? කැඩිලාද?”). ඊට පස්සේ box එක දන්න දේ කියනවා: මුලින් එකක් (“තාම නැහැ: මුලින්ම ලියන්න”), ඊට පස්සේ අනිත් එක (“ගන්න බැරි වුණා ✗”).

#### Beginner

**In simple words**

The stage is empty. Is the play over? Hasn’t it started? Or is somebody ill? You can’t tell! So somebody comes out, and says so.

**Like in real life**

An empty shelf. “Sold out” and “New ones on Friday” are two different signs.

**සරලව කිව්වොත්**

වේදිකාව හිස්. නාට්‍යය ඉවරද? තාම පටන් අරන් නැද්ද? නැත්නම් කාටහරි අසනීපද? කියන්න බැහැ! ඉතින් කවුරුහරි එළියට ඇවිත් ඒක කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හිස් රාක්කයක්. “ඉවරයි” කියන එකයි “සිකුරාදා අලුත් ඒවා” කියන එකයි boards දෙකක්.

#### Advanced

**How it works**

- **There are four states, not one:** loading, broken, empty and ready. Decide on all four before you build the last one (general).
- **Never turn an error into “nothing”.** A catch that returns an empty list tells Kai that nobody has reviewed the kettle, and that isn’t true (general).
- **fetch() doesn’t fail on a 503.** Look at response.ok, or a broken service looks like an odd answer (Network Resilience).
- **Don’t leave it empty.** That “creates confusion”. Say why there’s nothing, and what to do next (NN/g).

**Example**

_Four states, one after another_

```
if (loading) return <GreyReviews />;
if (error) return <CouldntLoad />;

if (reviews.length === 0)
  return <BeTheFirst />;

return <List items={reviews} />;
```

**මෙය වැඩ කරන හැටි**

- **States එකක් නෙවෙයි, හතරක් තියෙනවා:** loading, කැඩිලා, හිස්, ලෑස්තියි. අන්තිම එක හදන්න කලින් හතරම තීරණය කරන්න (general).
- **Error එකක් “මුකුත් නැහැ” කරන්න එපා:** හිස් list එකක් return කරන catch එකකින් Kai ට කියන්නේ කවුරුත් review කරලා නැහැ කියලා. ඒක ඇත්ත නෙවෙයි (general).
- **fetch() එක 503 එකකට fail වෙන්නේ නැහැ:** response.ok බලන්න. නැත්නම් කැඩිච්ච service එකක් අමුතු උත්තරයක් වගේ පේනවා (Network Resilience).
- **හිස්ව තියන්න එපා:** ඒකෙන් “creates confusion”. මුකුත් නැත්තේ ඇයි කියලයි, ඊළඟට කරන්න පුළුවන් දේයි කියන්න (NN/g).

**උදාහරණය**

_States හතර, එකින් එක_

```
if (loading) return <GreyReviews />;
if (error) return <CouldntLoad />;

if (reviews.length === 0)
  return <BeTheFirst />;

return <List items={reviews} />;
```

_Words to know:_ Empty state, Error state · _Message:_ No reviews yet

---

### 5. Say something useful · වැඩක් වෙන දෙයක් කියන්න

**Watch:** The Reviews service is still broken (“503 ✗”). The box shows what the program said (“Error: undefined ✗”), and Kai doesn’t know what to do (“can I still buy it? ✗”). Now the box says it in plain words (“no reviews right now”), and Kai knows that the rest works (“I can still buy it ✓”). Kai asks for another try. Only the reviews are asked for again, and this time, they come (“4.6 stars ✓”).

**බලන්න:** Reviews service එක තාම කැඩිලා (“503 ✗”). Program එක කියපු දේ box එකේ පේනවා (“Error: undefined ✗”), මොකද කරන්නේ කියලා Kai දන්නේ නැහැ (“තාම ගන්න පුළුවන්ද? ✗”). දැන් box එක ඒක සරලව කියනවා (“දැනට reviews නැහැ”), ඉතුරු ටික වැඩ කියලා Kai දන්නවා (“තාම ගන්න පුළුවන් ✓”). Kai ආයෙත් try කරනවා. ආයෙත් ඉල්ලන්නේ reviews විතරයි, මේ පාර ඒවා එනවා (“තරු 4.6 ✓”).

#### Beginner

**In simple words**

“Technical fault in sector seven!” Nobody in the audience knows what that means. “Our king has a cold. The play goes on, and he’ll be back on Friday.” Now everybody knows!

**Like in real life**

“Lift out of order. The stairs are on your left.”

**සරලව කිව්වොත්**

“හත්වෙනි අංශයේ තාක්ෂණික දෝෂයක්!” බලන්න ආපු කාටවත් ඒක තේරෙන්නේ නැහැ. “අපේ රජාට හෙම්බිරිස්සාව. නාට්‍යය දිගටම යනවා, එයා සිකුරාදා එනවා.” දැන් හැමෝම දන්නවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“Lift එක වැඩ නැහැ. පඩිපෙළ වම් පැත්තේ.”

#### Advanced

**How it works**

- **Three things:** what happened, what to do now (NN/g), and what still works (general). “An error occurred” says none of them.
- **No codes, and no blame** (NN/g). GOV.UK’s pages don’t say “500”, or “We are experiencing technical difficulties”, either. Put the details in the log.
- **“Try again” belongs to the box.** It asks for that part only, and the rest of the page stays as it is (general).
- **One press is enough.** Ignore the next ones while it’s working, but don’t use disabled for that: the keyboard lost its place. With aria-disabled, it didn’t (tried out). Retry and Exponential Backoff has the rest.

**Example**

_Words that help, and a way on_

```
<p>
  We can’t show the reviews right now.
  You can still buy the kettle.
</p>
<button
  aria-disabled={busy}
  onClick={() => busy || tryAgain()}
>
  Try again
</button>
```

**මෙය වැඩ කරන හැටි**

- **කියන්න ඕනේ දේවල් තුනයි:** මොකද වුණේ, දැන් මොකද කරන්නේ (NN/g), තාම වැඩ කරන්නේ මොනවද (general). “An error occurred” කිව්වම ඒ එකක්වත් කියවෙන්නේ නැහැ.
- **Codes එපා, දොස් කියන්නත් එපා:** NN/g කියන්නෙත් ඒකමයි. GOV.UK pages වල “500” කියන්නෙත් නැහැ, “We are experiencing technical difficulties” කියන්නෙත් නැහැ. විස්තර log එකට දාන්න.
- **“Try again” එක අයිති box එකට:** ආයෙත් ඉල්ලන්නේ ඒ කොටස විතරයි, page එකේ ඉතුරු ටික තිබ්බ විදිහටම තියෙනවා (general).
- **එක පාරක් එබුවම ඇති:** වැඩේ වෙනකම් ඊළඟ ඒවා ගණන් ගන්න එපා. ඒත් ඒකට disabled පාවිච්චි කරන්න එපා: keyboard එකේ තැන නැති වුණා. aria-disabled එක්ක එහෙම වුණේ නැහැ (try කරලා බැලුවා). ඉතුරු ටික Retry and Exponential Backoff module එකේ.

**උදාහරණය**

_උදව් වෙන වචනයි, ඉස්සරහට යන විදිහකුයි_

```
<p>
  We can’t show the reviews right now.
  You can still buy the kettle.
</p>
<button
  aria-disabled={busy}
  onClick={() => busy || tryAgain()}
>
  Try again
</button>
```

_Words to know:_ Error state · _Message:_ Out of order right now

---

### 6. The understudy · වෙනුවට එන කෙනා

**Watch:** The Reviews service is down for the evening (“down ✗”). The page still has yesterday’s reviews, and shows them with their date (“from yesterday: 4.6”). The Shop API can’t work out ideas for Kai, so it sends what everybody likes (“popular today”). Then the price goes missing as well. The box shows an old one (“€29, or was it? ✗”), and that’s a promise the shop may not be able to keep. So it says that it doesn’t know (“no price: can’t buy yet”).

**බලන්න:** අද රෑ Reviews service එක වැඩ නැහැ (“වැඩ නැහැ ✗”). Page එකේ තාම ඊයේ reviews තියෙනවා, ඒවා දවසත් එක්ක පෙන්නනවා (“ඊයේ ඒවා: 4.6”). Kai ට ගැළපෙන ideas හොයන්න Shop API එකට බැහැ, ඉතින් හැමෝම කැමති දේවල් එවනවා (“අද ජනප්‍රිය ඒවා”). ඊට පස්සේ ගාණත් නැති වෙනවා. Box එක පරණ ගාණක් පෙන්නනවා (“€29, එහෙමද? ✗”). ඒක shop එකට තියාගන්න බැරි වෙන්න පුළුවන් පොරොන්දුවක්. ඉතින් දන්නේ නැහැ කියලා කියනවා (“ගාණ නැහැ: ගන්න බැහැ”).

#### Beginner

**In simple words**

The king has a cold, so another child plays the king. That’s an understudy. It isn’t quite the same, but it’s still a good evening! But nobody should pretend to be your doctor. For some jobs, you wait for the real one.

**Like in real life**

A supply teacher can read you a story, but can’t write your school report.

**සරලව කිව්වොත්**

රජාට හෙම්බිරිස්සාව, ඉතින් වෙන ළමයෙක් රජා වෙනවා. ඒක හරියටම එකම දේ නෙවෙයි, ඒත් තාම හොඳ නාට්‍යයක්! ඒත් කවුරුත් ඔයාගේ doctor වගේ රඟපාන්න හොඳ නැහැ. සමහර වැඩ වලට ඇත්ත කෙනා එනකම්ම ඉන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Teacher වෙනුවට එන කෙනෙක්ට ඔයාට කතාවක් කියවන්න පුළුවන්, ඒත් ඔයාගේ school report එක ලියන්න බැහැ.

#### Advanced

**How it works**

- **From best to worst:** older data with its date, something general, plain words, and nothing at all (general). Circuit Breaker has the same list, seen from the server.
- **Say that it’s a stand-in.** “From yesterday” is honest. Without the date, it’s just wrong (general).
- **Never guess** a price, the stock, a balance, or whether somebody is allowed to do something (general).
- **Is the main thing missing?** Then don’t offer the button. Without a price, there’s nothing to buy (general).

**Example**

_Who may stand in for whom_

```
                may show instead
reviews         yesterday’s + date
ideas           what’s popular
photo           a grey shape + text

price           nothing: say so
stock           nothing: say so
```

**මෙය වැඩ කරන හැටි**

- **හොඳම එකේ ඉඳන් නරකම එකට:** දවසත් එක්ක පරණ data, හැමෝටම හරි යන දෙයක්, සරල වචන, මුකුත්ම නැති එක (general). Circuit Breaker module එකේ මේ list එකම තියෙනවා, server එකේ පැත්තෙන්.
- **වෙනුවට දාපු එකක් කියලා කියන්න:** “ඊයේ ඒවා” කියන එක අවංකයි. දවස නැත්නම්, ඒක වැරදියි (general).
- **අනුමාන කරන්නම එපා:** ගාණක්, stock එක, balance එකක්, නැත්නම් කාටහරි දෙයක් කරන්න අවසර තියෙනවද කියලා (general).
- **ප්‍රධාන දේම නැද්ද?** එහෙනම් button එක දෙන්න එපා. ගාණක් නැත්නම්, ගන්න දෙයක් නැහැ (general).

**උදාහරණය**

_කාට වෙනුවට කවුද_

```
                may show instead
reviews         yesterday’s + date
ideas           what’s popular
photo           a grey shape + text

price           nothing: say so
stock           nothing: say so
```

_Words to know:_ Stale data · _Message:_ What everybody likes

---

## The show goes on · නාට්‍යය දිගටම යනවා

### 7. How big is the hole? · හිල කොච්චර ලොකුද?

**Watch:** A review has no name in it, and the Reviews box breaks while it’s being drawn (“crashed ✗”). Nobody has planned for that, so the whole page disappears (“all gone ✗”). Then there’s a safety net around the whole page. Now Kai gets a message, but still no kettle (“sorry, no page”). Then each box gets a net of its own (“net: just this box”), and only the reviews are missing (“kettle ✓, reviews ✗”).

**බලන්න:** එක review එකක නමක් නැහැ, ඉතින් අඳිනකොටම Reviews box එක කැඩෙනවා (“කැඩුණා ✗”). ඒකට කවුරුත් ලෑස්ති වෙලා නැහැ, ඉතින් මුළු page එකම නැති වෙනවා (“ඔක්කොම ගියා ✗”). ඊට පස්සේ මුළු page එක වටේම safety net එකක් දානවා. දැන් Kai ට message එකක් එනවා, ඒත් තාම kettle එක නැහැ (“සමාවෙන්න, page නැහැ”). ඊට පස්සේ හැම box එකකටම තමන්ගේම net එකක් දානවා (“net: මේ box එකට විතරයි”), දැන් නැත්තේ reviews විතරයි (“kettle ✓, reviews ✗”).

#### Beginner

**In simple words**

A lamp breaks in the middle of the play. Do you switch off every light in the school? No! Only that corner of the stage goes dark, and the play goes on.

**Like in real life**

A blown fuse. The kitchen’s dark, but you can still read in bed.

**සරලව කිව්වොත්**

නාට්‍යය මැදදී එක light එකක් කැඩෙනවා. ඉස්කෝලේ lights ඔක්කොම නිවනවද? නැහැ! අඳුරු වෙන්නේ වේදිකාවේ ඒ මුල්ල විතරයි, නාට්‍යය දිගටම යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fuse එකක් ගියාම kitchen එක අඳුරුයි, ඒත් ඇඳේ ඉඳන් පොතක් කියවන්න තාම පුළුවන්.

#### Advanced

**How it works**

- **With no net, one box takes everything with it.** React removes what’s on the screen (React docs). When the reviews broke, even the title was gone (tried out).
- **One net around the boxes** kept the title, and lost the price and the ideas. One net for each lost only the reviews (tried out).
- **Put a net where a part makes sense on its own.** Around every button is too much. If the price breaks, the Buy button should go with it (general).
- **An error goes up to the closest net** (React docs). Error Boundaries will show how they work, and what they don’t catch.

**Example**

_A net for the reviews alone_

```
<Price />

<SafetyNet fallback={<NoReviews />}>
  <Suspense
    fallback={<GreyReviews />}
  >
    <Reviews />
  </Suspense>
</SafetyNet>
```

**මෙය වැඩ කරන හැටි**

- **Net එකක් නැත්නම්, එක box එකක් එක්ක ඔක්කොම යනවා:** React screen එකේ තියෙන දේ අයින් කරනවා (React docs). Reviews කැඩුණාම title එකත් ගියා (try කරලා බැලුවා).
- **Boxes වටේ එක net එකක් දැම්මම:** title එක ඉතුරු වුණා, ගාණයි ideas ටිකයි ගියා. එකකට එක ගාණේ දැම්මම නැති වුණේ reviews විතරයි (try කරලා බැලුවා).
- **තනියම තේරුමක් තියෙන කොටසක් වටේ net එකක් දාන්න:** හැම button එකක් වටේම දාන එක වැඩියි. ගාණ කැඩුණොත්, Buy button එකත් ඒකත් එක්කම යන්න ඕනේ (general).
- **Error එකක් උඩට යන්නේ ළඟම net එකට:** ඒ ළඟම net එකෙන් තමයි ඒක අල්ලන්නේ (React docs). Nets වැඩ කරන හැටියි, අල්ලන්නේ නැති දේවලුයි Error Boundaries module එකේ එනවා.

**උදාහරණය**

_Reviews වලට විතරක් net එකක්_

```
<Price />

<SafetyNet fallback={<NoReviews />}>
  <Suspense
    fallback={<GreyReviews />}
  >
    <Reviews />
  </Suspense>
</SafetyNet>
```

_Words to know:_ Error boundary · _Message:_ A review without a name

---

### 8. Tell everybody · හැමෝටම කියන්න

**Watch:** Mia is shopping, too. Mia can’t see the screen, so the phone reads the page out loud. Mia asks for another try, the button disappears, and it goes quiet (“…? ✗”). The reviews have arrived (“4.6 stars”), but nobody has told Mia. The next time, the page says what it’s doing (“says: loading reviews”). When they’re there, it says that, too (“says: reviews are here”), and Mia is still in the right place (“Mia’s here ✓”).

**බලන්න:** Mia ත් shopping කරනවා. Mia ට screen එක පේන්නේ නැහැ, ඉතින් phone එක page එක සද්දෙන් කියවනවා. Mia ආයෙත් try කරනවා, button එක නැති වෙනවා, මුකුත්ම ඇහෙන්නේ නැහැ (“…? ✗”). Reviews ඇවිත් (“තරු 4.6”), ඒත් කවුරුත් Mia ට කියලා නැහැ. ඊළඟ පාර page එක කරන දේ කියනවා (“කියනවා: reviews එනවා”). ඒවා ආවම ඒකත් කියනවා (“කියනවා: reviews ආවා”), Mia ඉන්නෙත් හරි තැනම (“Mia මෙතන ✓”).

#### Beginner

**In simple words**

Somebody in the audience can’t see the stage. When the king falls over, everybody laughs, and they don’t know why. So a friend whispers, “The king fell over!”

**Like in real life**

A bus that says the name of the next stop out loud.

**සරලව කිව්වොත්**

බලන්න ආපු කෙනෙක්ට වේදිකාව පේන්නේ නැහැ. රජා වැටුණාම හැමෝම හිනා වෙනවා, ඒත් ඒ කෙනා ඇයි කියලා දන්නේ නැහැ. ඉතින් යාළුවෙක් කනට කරලා කියනවා, “රජා වැටුණා!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඊළඟ නැවතුමේ නම සද්දෙන් කියන bus එකක්.

#### Advanced

**How it works**

- **Say it without moving anybody.** Put short news into an element with role="status". A screen reader waits until the user pauses, and then reads it out (MDN). WCAG asks for this, in 4.1.3 (W3C).
- **The element has to be there first.** Put it on the page empty, and then change its text (MDN).
- **Say when it’s over, too.** If “Loading” just disappears, people who can’t see it don’t know that (W3C).
- **A button that disappears takes the keyboard’s place with it.** After “Try again” was removed, nothing had the focus any more. Moving it to the heading “Reviews” fixed that (tried out).
- **Hide the grey shapes** from screen readers with aria-hidden, and say “Loading reviews” once (general).

**Example**

_Say it, and keep the place_

```
<p role="status">{news}</p>

// in place of the button that’s gone
// <h2 ref={heading} tabIndex={-1}>
heading.current.focus();
```

**මෙය වැඩ කරන හැටි**

- **කාවවත් එහා මෙහා නොකර කියන්න:** කෙටි අලුත් දේවල් role="status" තියෙන element එකකට දාන්න. Screen reader එකක් user නවතිනකම් ඉඳලා ඒක කියවනවා (MDN). WCAG 4.1.3 වලත් මේක ඉල්ලනවා (W3C).
- **Element එක කලින්ම තියෙන්න ඕනේ:** ඒක හිස්ව page එකට දාලා, පස්සේ text එක වෙනස් කරන්න (MDN).
- **ඉවර වුණාමත් කියන්න:** “Loading” එක නිකන්ම නැති වුණොත්, ඒක පේන්නේ නැති අය ඒක දන්නේ නැහැ (W3C).
- **නැති වෙන button එකක් එක්ක keyboard එකේ තැනත් යනවා:** “Try again” එක අයින් වුණාට පස්සේ, focus එක කොහෙවත් තිබ්බේ නැහැ. “Reviews” heading එකට ගෙනිච්චම ඒක හරි ගියා (try කරලා බැලුවා).
- **අළු හැඩ හංගන්න:** aria-hidden එකෙන් screen readers වලට ඒවා හංගලා, “Loading reviews” කියලා එක පාරක් කියන්න (general).

**උදාහරණය**

_කියන්න, තැනත් තියාගන්න_

```
<p role="status">{news}</p>

// in place of the button that’s gone
// <h2 ref={heading} tabIndex={-1}>
heading.current.focus();
```

_Words to know:_ Live region, Focus · _Message:_ Try again

---

## Scenarios

## Scenario: The understudy’s ill, too · වෙනුවට එන කෙනාටත් අසනීපයි

The fallback needs the same broken service, and the whole page disappears.

Fallback එකටත් ඕනේ කැඩිච්ච service එකමයි, ඉතින් මුළු page එකම නැති වෙනවා.

### 1. It needs the same help · ඒකටත් ඕනේ එකම උදව්ව

**Watch:** The Reviews service is down (“down ✗”). The box has a stand-in ready: the shop’s best reviews. But they come from the same service (“plan B: best reviews”). So the stand-in breaks as well (“plan B broke, too ✗”), and with nothing left to catch it, the whole page disappears (“all gone ✗”).

**බලන්න:** Reviews service එක වැඩ නැහැ (“වැඩ නැහැ ✗”). Box එකට වෙනුවට දාන්න දෙයක් ලෑස්තියි: shop එකේ හොඳම reviews. ඒත් ඒවා එන්නෙත් ඒ service එකෙන්මයි (“plan B: හොඳම reviews”). ඉතින් ඒකත් කැඩෙනවා (“plan B එකත් කැඩුණා ✗”). ඒක අල්ලන්න මුකුත් නැති නිසා, මුළු page එකම නැති වෙනවා (“ඔක්කොම ගියා ✗”).

#### Beginner

**In simple words**

The king has a cold. The understudy steps in, and sneezes! They’d shared a cup.

**Like in real life**

A torch for when the lights go out, that has to be plugged in.

**සරලව කිව්වොත්**

රජාට හෙම්බිරිස්සාව. වෙනුවට එන කෙනා වේදිකාවට ඇවිත්, කිඹුහුමක් යනවා! දෙන්නම බීලා තියෙන්නේ එකම cup එකෙන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Current ගියාම ගන්න තියෙන, ඒත් plug කරන්න ඕනේ torch එකක්.

#### Advanced

**How it works**

- **A fallback is code, too, and it can break.** When it did, React removed the whole page (tried out).
- **Look at what it needs.** The same service, the same network and the same data will fail together (general).
- **Even its code can be missing.** A fallback that had to be downloaded first took the page down as well, because the server didn’t answer (tried out).

**Example**

_Two plans, one service_

```
plan A   reviews    Reviews service ✗
plan B   best ones  Reviews service ✗
plan C   (none)     → no page at all
```

**මෙය වැඩ කරන හැටි**

- **Fallback එකත් code, ඉතින් ඒකත් කැඩෙන්න පුළුවන්:** එහෙම වුණාම React මුළු page එකම අයින් කළා (try කරලා බැලුවා).
- **ඒකට ඕනේ මොනවද කියලා බලන්න:** එකම service එක, එකම network එක, එකම data නම්, කැඩෙන්නෙත් එකටමයි (general).
- **ඒකේ code එකත් නැති වෙන්න පුළුවන්:** මුලින්ම download කරන්න ඕනේ fallback එකකිනුත් page එක වැටුණා, server එක උත්තර දුන්නේ නැති නිසා (try කරලා බැලුවා).

**උදාහරණය**

_Plans දෙකයි, service එකයි_

```
plan A   reviews    Reviews service ✗
plan B   best ones  Reviews service ✗
plan C   (none)     → no page at all
```

_Words to know:_ Fallback, Error boundary · _Message:_ The shop’s best reviews, please

---

### 2. One that needs nothing · මුකුත් ඕනේ නැති එකක්

**Watch:** Now there’s one more stand-in under the others: a few plain words that are already on the page (“plan C: plain words”). The Reviews service is still down (“down ✗”), so plan B breaks again. But this time, the words are there (“no reviews right now”), and so is the kettle (“kettle ✓”).

**බලන්න:** දැන් අනිත් ඒවට යටින් තව එකක් තියෙනවා: දැනටමත් page එකේ තියෙන සරල වචන ටිකක් (“plan C: සරල වචන”). Reviews service එක තාම වැඩ නැහැ (“වැඩ නැහැ ✗”), ඉතින් plan B ආයෙත් කැඩෙනවා. ඒත් මේ පාර වචන ටික තියෙනවා (“දැනට reviews නැහැ”), kettle එකත් තියෙනවා (“kettle ✓”).

#### Beginner

**In simple words**

If everybody has a cold, somebody comes out and tells the story. For that, you don’t need a costume.

**Like in real life**

A candle. It works without electricity.

**සරලව කිව්වොත්**

හැමෝටම හෙම්බිරිස්සාව නම්, කවුරුහරි එළියට ඇවිත් කතාව කියනවා. ඒකට ඇඳුම් ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉටිපන්දමක්. ඒකට current ඕනේ නැහැ.

#### Advanced

**How it works**

- **The last fallback should need nothing:** no request, no data, no extra download (general).
- **A net under the net** caught both kinds of broken fallback, and the price stayed on the page (tried out).
- **Try it out.** Block the service in the browser’s developer tools, and look at the page (general).

**Example**

_A net under the net_

```
<SafetyNet fallback={<PlainWords />}>
  <SafetyNet
    fallback={<BestReviews />}
  >
    <Reviews />
  </SafetyNet>
</SafetyNet>
```

**මෙය වැඩ කරන හැටි**

- **අන්තිම fallback එකට මුකුත් ඕනේ වෙන්න හොඳ නැහැ:** request එකක් එපා, data එපා, අමුතුවෙන් download එකක් එපා (general).
- **Net එකට යටින් net එකක්:** කැඩිච්ච fallback වර්ග දෙකම අල්ලගත්තා, ගාණ page එකේම තිබ්බා (try කරලා බැලුවා).
- **Try කරලා බලන්න:** Browser එකේ developer tools වලින් service එක block කරලා, page එක දිහා බලන්න (general).

**උදාහරණය**

_Net එකට යටින් net එකක්_

```
<SafetyNet fallback={<PlainWords />}>
  <SafetyNet
    fallback={<BestReviews />}
  >
    <Reviews />
  </SafetyNet>
</SafetyNet>
```

_Words to know:_ Fallback · _Message:_ A few plain words

---

## Scenario: Nobody noticed · කවුරුත් දැක්කේ නැහැ

The fallback looks so good that the reviews stay broken for a week.

Fallback එක හොඳ වැඩියි, ඉතින් reviews සතියක්ම කැඩිලා තියෙනවා.

### 1. A week without reviews · Reviews නැති සතියක්

**Watch:** The Reviews service breaks on Monday (“down since Monday ✗”). The box is polite, and just hides (“hidden”). The page looks fine (“looks fine ✓”), so nobody complains. By Friday, it’s still broken (“nobody told us”).

**බලන්න:** සඳුදා Reviews service එක කැඩෙනවා (“සඳුදා ඉඳන් වැඩ නැහැ ✗”). Box එක හරිම විනීතයි, ඉතින් නිකන්ම හැංගෙනවා (“හැංගුණා”). Page එක හොඳට පේනවා (“හොඳට පේනවා ✓”), ඉතින් කවුරුත් මුකුත් කියන්නේ නැහැ. සිකුරාදා වෙනකොටත් ඒක කැඩිලා (“කවුරුත් කිව්වේ නැහැ”).

#### Beginner

**In simple words**

The understudy is so good that nobody notices. And nobody asks why the king hasn’t been to school for a week!

**Like in real life**

A smoke alarm without a battery. It’s lovely and quiet.

**සරලව කිව්වොත්**

වෙනුවට එන කෙනා හරිම දක්ෂයි, ඉතින් කවුරුත් වෙනසක් දකින්නේ නැහැ. සතියක්ම රජා ඉස්කෝලේ ආවේ නැත්තේ ඇයි කියලා කවුරුත් අහන්නෙත් නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Battery එක නැති smoke alarm එකක්. හරිම නිශ්ශබ්දයි.

#### Advanced

**How it works**

- **A good fallback hides the problem** from the people who should fix it, too (general).
- **The server may not know.** If the box broke while it was being drawn, every request was answered with a 200 (general).
- **“No complaints” isn’t a measurement.** Most people just leave (general).

**Example**

_What the shop’s charts say_

```
           Mon   Tue   Wed   Thu
errors       0     0     0     0
fallbacks    ?     ?     ?     ?
```

**මෙය වැඩ කරන හැටි**

- **හොඳ fallback එකක් ප්‍රශ්නේ හංගනවා:** ඒක හදන්න ඕනේ අයගෙනුත් (general).
- **Server එක නොදන්නවා වෙන්න පුළුවන්:** Box එක කැඩුණේ අඳිනකොට නම්, හැම request එකකටම උත්තරේ 200 (general).
- **“කවුරුත් මුකුත් කිව්වේ නැහැ” කියන්නේ මැනලා බැලුවා කියන එක නෙවෙයි:** ගොඩක් අය නිකන්ම යනවා (general).

**උදාහරණය**

_Shop එකේ charts කියන දේ_

```
           Mon   Tue   Wed   Thu
errors       0     0     0     0
fallbacks    ?     ?     ?     ?
```

_Words to know:_ Fallback · _Message:_ Out of order right now

---

### 2. Ring the bell · සීනුව ගහන්න

**Watch:** Now, every time a box has to use its fallback, the page says so (“fallback: reported”). The Shop API counts them (“412 today: alarm!”). Somebody looks, and mends the service on the same day (“mended ✓”), and Kai can read the reviews again (“4.6 stars ✓”).

**බලන්න:** දැන් box එකකට fallback එක ගන්න වෙන හැම පාරම, page එක ඒක කියනවා (“fallback එක: කිව්වා”). Shop API එක ඒවා ගණන් කරනවා (“අද 412යි: alarm!”). කවුරුහරි බලලා, එදාම service එක හදනවා (“හැදුවා ✓”), Kai ට ආයෙත් reviews කියවන්න පුළුවන් (“තරු 4.6 ✓”).

#### Beginner

**In simple words**

The understudy goes on stage, and somebody rings the king’s mum. “Is he all right? Shall we bring some soup?”

**Like in real life**

The light in a car that says you’re on the reserve tank.

**සරලව කිව්වොත්**

වෙනුවට එන කෙනා වේදිකාවට යනවා, කවුරුහරි රජාගේ අම්මාට call එකක් ගන්නවා. “එයාට දැන් හොඳද? අපි සුප් ටිකක් ගේන්නද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එකේ තෙල් ඉවර වෙන්න ළඟයි කියලා පත්තු වෙන light එක.

#### Advanced

**How it works**

- **Report every fallback, not only every error.** React tells you about each error that a net has caught, with onCaughtError (tried out). GOV.UK says, log all of them, and fix them as quickly as possible.
- **Count them, and set an alarm** on the share of pages that needed one (general).
- **Don’t send private things** along, such as names or what somebody typed (general).
- **Logging, Metrics and Observability** will go further.

**Example**

_Tell the shop about it_

```
createRoot(element, {
  onCaughtError(error) {
    navigator.sendBeacon(
      "/fallbacks",
      error.name,
    );
  },
});
```

**මෙය වැඩ කරන හැටි**

- **Errors විතරක් නෙවෙයි, හැම fallback එකක්ම report කරන්න:** Net එකක් අල්ලගත්තු හැම error එකක්ම onCaughtError එකෙන් React කියනවා (try කරලා බැලුවා). GOV.UK කියන්නේ ඔක්කොම log කරලා, පුළුවන් ඉක්මනින් හදන්න කියලා.
- **ගණන් කරලා, alarm එකක් දාන්න:** Fallback එකක් ඕනේ වුණේ pages කීයකටද කියන ගාණට (general).
- **පෞද්ගලික දේවල් යවන්න එපා:** නම් වගේ, නැත්නම් කවුරුහරි type කරපු දේවල් වගේ (general).
- **තව දේවල්:** Logging, Metrics සහ Observability modules වල එනවා.

**උදාහරණය**

_ඒ ගැන shop එකට කියන්න_

```
createRoot(element, {
  onCaughtError(error) {
    navigator.sendBeacon(
      "/fallbacks",
      error.name,
    );
  },
});
```

_Words to know:_ Error boundary · _Message:_ A box had to use its fallback

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                       | සිංහල                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web page                                                                                                                      | Web page                                                                                                                          |
| Simple summary    | The whole stage, as the audience sees it.                                                                                     | බලන්න ආපු අයට පේන විදිහට, මුළු වේදිකාවම.                                                                                                 |
| Like in real life | Like a stage where some of the actors may be late.                                                                            | සමහර නළුවෝ පරක්කු වෙන්න පුළුවන් වේදිකාවක් වගේ.                                                                                             |
| What it does      | Shows the boxes; Goes on when one of them is missing                                                                          | Boxes පෙන්නනවා; එකක් නැති වුණත් දිගටම යනවා                                                                                              |
| Talks to          | Price box; You may also like; Reviews box                                                                                     | Price box; You may also like; Reviews box                                                                                         |
| Technical summary | The kettle’s page. It decides which parts wait for each other, and how much disappears when one of them breaks.               | Kettle එකේ page එක. මොන කොටස් එකිනෙකා එනකම් ඉන්නවද, එකක් කැඩුණාම කොච්චරක් නැති වෙනවද කියලා තීරණය කරන්නේ මේක.                                  |
| How it works      | Each box gets its own Suspense for waiting, and its own error boundary for breaking. What’s outside them stays on the screen. | හැම box එකකටම බලාගෙන ඉන්න තමන්ගේම Suspense එකකුයි, කැඩුණාම ගන්න තමන්ගේම error boundary එකකුයි තියෙනවා. ඒවාට පිටින් තියෙන දේ screen එකේම තියෙනවා. |
| Responsibilities  | Show each part as soon as it’s ready; Say out loud what has changed                                                           | හැම කොටසක්ම ලෑස්ති වුණ ගමන් පෙන්නන්න; වෙනස් වුණ දේ සද්දෙන් කියන්න                                                                              |
| Inputs            | What each box draws                                                                                                           | හැම box එකක්ම අඳින දේ                                                                                                               |
| Outputs           | A page that can be used, even with a box missing                                                                              | Box එකක් නැති වුණත් පාවිච්චි කරන්න පුළුවන් page එකක්                                                                                          |
| Examples          | something to read ✓; kettle ✓, reviews ✗                                                                                      | බලන්න දෙයක් තියෙනවා ✓; kettle ✓, reviews ✗                                                                                           |
| Advantages        | One slow or broken part doesn’t stop the rest                                                                                 | හෙමින් හෝ කැඩිච්ච එක කොටසකින් ඉතුරු ටික නවතින්නේ නැහැ                                                                                        |
| Limitations       | Without a net, one broken box takes everything with it                                                                        | Net එකක් නැත්නම්, කැඩිච්ච එක box එකක් එක්ක ඔක්කොම යනවා                                                                                    |
| Technologies      | React, Any other UI library                                                                                                   |                                                                                                                                   |

### Price box (price)

|                   | English                                                                                             | සිංහල                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Kind              | UI component                                                                                        | UI component එකක්                                                                     |
| Simple summary    | The part of the play that you can’t do without.                                                     | නාට්‍යයේ නැතුවම බැරි කොටස.                                                              |
| Like in real life | Like a doctor: nobody else should pretend to be one.                                                | Doctor කෙනෙක් වගේ: වෙන කවුරුත් ඒ වගේ රඟපාන්න හොඳ නැහැ.                                    |
| What it does      | Shows the price; Has the Buy button                                                                 | ගාණ පෙන්නනවා; Buy button එක තියෙන්නේ මෙතන                                               |
| Talks to          | Kai’s page; Shop API                                                                                | Kai’s page; Shop API                                                                 |
| Technical summary | The price and the Buy button. It has no stand-in, because a guessed price would be a false promise. | ගාණයි Buy button එකයි. මේකට වෙනුවට දාන්න දෙයක් නැහැ, අනුමාන කරපු ගාණක් බොරු පොරොන්දුවක් වෙන නිසා. |
| How it works      | It asks the Shop API for the price. Without one, it says so, and doesn’t offer the button.          | Shop API එකෙන් ගාණ අහනවා. ගාණක් නැත්නම් ඒක කියනවා, button එක දෙන්නේ නැහැ.                  |
| Responsibilities  | Show the real price, or say that there isn’t one                                                    | ඇත්ත ගාණ පෙන්නන්න, නැත්නම් නැහැ කියලා කියන්න                                                 |
| Inputs            | The price, from the Shop API                                                                        | Shop API එකෙන් එන ගාණ                                                                 |
| Outputs           | A price, and a Buy button                                                                           | ගාණකුයි Buy button එකකුයි                                                                |
| Examples          | ready ✓; no price: can’t buy yet                                                                    | ලෑස්තියි ✓; ගාණ නැහැ: ගන්න බැහැ                                                          |
| Advantages        | Never promises what the shop can’t keep                                                             | Shop එකට තියාගන්න බැරි පොරොන්දු දෙන්නේ නැහැ                                                |
| Limitations       | When it’s missing, nobody can buy                                                                   | මේක නැති වුණාම කාටවත් ගන්න බැහැ                                                          |
| Technologies      | A UI component                                                                                      |                                                                                      |

### You may also like (ideas)

|                   | English                                                                                                     | සිංහල                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                | UI component එකක්                                                                             |
| Simple summary    | A little dance in the interval. Nice, but the play works without it.                                        | විවේකයේ තියෙන පොඩි නැටුමක්. ලස්සනයි, ඒත් නැතුවත් නාට්‍යය යනවා.                                          |
| Like in real life | Like a song that somebody else can sing just as well.                                                       | වෙන කෙනෙක්ටත් ඒ තරම්ම හොඳට කියන්න පුළුවන් සින්දුවක් වගේ.                                                 |
| What it does      | Shows other things that Kai might like                                                                      | Kai කැමති වෙන්න පුළුවන් තව දේවල් පෙන්නනවා                                                           |
| Talks to          | Kai’s page; Shop API                                                                                        | Kai’s page; Shop API                                                                         |
| Technical summary | Ideas for Kai. If there are none for Kai, what’s popular will do.                                           | Kai ට ideas. Kai ට කියලා ඒවා නැත්නම්, ජනප්‍රිය ඒවා ඇති.                                            |
| How it works      | It asks the Shop API for ideas. The answer says who they’re for, so that the box can use the right heading. | Shop API එකෙන් ideas ඉල්ලනවා. ඒවා කාටද කියලා උත්තරේ තියෙනවා, ඉතින් box එකට හරි heading එක දාන්න පුළුවන්. |
| Responsibilities  | Show ideas, or something general instead                                                                    | Ideas පෙන්නන්න, නැත්නම් හැමෝටම හරි යන දෙයක් පෙන්නන්න                                                 |
| Inputs            | Ideas, from the Shop API                                                                                    | Shop API එකෙන් එන ideas                                                                       |
| Outputs           | A few products                                                                                              | Products කීපයක්                                                                                |
| Examples          | popular today                                                                                               | අද ජනප්‍රිය ඒවා                                                                                |
| Advantages        | Easy to replace, and harmless when it’s gone                                                                | වෙනුවට දෙයක් දාන්න ලේසියි, නැති වුණත් කරදරයක් නැහැ                                                    |
| Limitations       | General ideas are less useful than Kai’s own                                                                | හැමෝටම දාන ideas, Kai ට හොයපු ඒවා තරම් හොඳ නැහැ                                                |
| Technologies      | A UI component                                                                                              |                                                                                              |

### Reviews box (reviews)

|                   | English                                                                                                                                   | සිංහල                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                                              | UI component එකක්                                                                                                           |
| Simple summary    | The king, who’s often late, and has a cold.                                                                                               | නිතරම පරක්කු වෙන, හෙම්බිරිස්සාව තියෙන රජා.                                                                                         |
| Like in real life | Like an actor who needs an understudy.                                                                                                    | වෙනුවට කෙනෙක් ඕනේ නළුවෙක් වගේ.                                                                                                 |
| What it does      | Shows what other people think; Says so when it can’t                                                                                      | අනිත් අය හිතන දේ පෙන්නනවා; බැරි වුණාම ඒක කියනවා                                                                                   |
| Talks to          | Kai’s page; Reviews service; Shop API                                                                                                     | Kai’s page; Reviews service; Shop API                                                                                      |
| Technical summary | What other people think of the kettle. It can be loading, empty, broken or ready, and has to look different each time.                    | Kettle එක ගැන අනිත් අය හිතන දේ. මේක loading, හිස්, කැඩිලා, ලෑස්ති වෙන්න පුළුවන්, හැම එකක්ම වෙනස් විදිහකට පේන්න ඕනේ.                         |
| How it works      | While it waits, Suspense shows a placeholder of the right size. If it breaks, an error boundary shows a few plain words, and “Try again”. | බලාගෙන ඉන්නකම් Suspense හරි size එකේ placeholder එකක් පෙන්නනවා. කැඩුණොත් error boundary එකක් සරල වචන ටිකකුයි “Try again” එකයි පෙන්නනවා. |
| Responsibilities  | Tell its four states apart; Report every fallback                                                                                         | States හතර වෙන් කරලා පෙන්නන්න; හැම fallback එකක්ම report කරන්න                                                                  |
| Inputs            | Reviews, from the Reviews service                                                                                                         | Reviews service එකෙන් එන reviews                                                                                            |
| Outputs           | Reviews, a stand-in, or plain words                                                                                                       | Reviews, වෙනුවට දෙයක්, නැත්නම් සරල වචන                                                                                         |
| Examples          | none yet: be the first!; from yesterday: 4.6                                                                                              | තාම නැහැ: මුලින්ම ලියන්න; ඊයේ ඒවා: 4.6                                                                                          |
| Advantages        | Can be asked for again on its own                                                                                                         | මේක විතරක් ආයෙත් ඉල්ලන්න පුළුවන්                                                                                                   |
| Limitations       | Depends on a service that’s often late                                                                                                    | නිතරම පරක්කු වෙන service එකක් උඩ රඳා පවතිනවා                                                                                    |
| Technologies      | A UI component, Suspense, An error boundary                                                                                               |                                                                                                                            |

### Shop API (api)

|                   | English                                                                                                                 | සිංහල                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                              | Web server                                                                                    |
| Simple summary    | The people behind the stage who hand out the costumes.                                                                  | වේදිකාව පිටිපස්සේ ඉඳන් ඇඳුම් දෙන අය.                                                                 |
| Like in real life | Like somebody who also counts how often the understudy had to help.                                                     | වෙනුවට කෙනෙක් කී පාරක් ආවද කියලත් ගණන් කරන කෙනෙක් වගේ.                                                |
| What it does      | Knows the price; Has ideas for Kai                                                                                      | ගාණ දන්නවා; Kai ට ideas දෙනවා                                                                  |
| Talks to          | Price box; You may also like; Reviews box                                                                               | Price box; You may also like; Reviews box                                                     |
| Technical summary | Has the price and the ideas. In “Nobody noticed”, it also counts the fallbacks.                                         | ගාණයි ideas ටිකයි තියෙන්නේ මේකේ. “කවුරුත් දැක්කේ නැහැ” scenario එකේ fallbacks ගණන් කරන්නෙත් මේක.          |
| How it works      | It answers each box separately. If it can’t work out ideas for Kai, it sends what’s popular, and says so in the answer. | හැම box එකකටම වෙන වෙනම උත්තර දෙනවා. Kai ට ideas හොයන්න බැරි නම් ජනප්‍රිය ඒවා යවලා, ඒක උත්තරේම කියනවා. |
| Responsibilities  | Answer each box on its own; Count the fallbacks, and raise an alarm                                                     | හැම box එකකටම වෙනම උත්තර දෙන්න; Fallbacks ගණන් කරලා alarm එක ගහන්න                                |
| Inputs            | Requests from the boxes; Reports of fallbacks                                                                           | Boxes වලින් එන requests; Fallbacks ගැන reports                                                  |
| Outputs           | The price; Ideas                                                                                                        | ගාණ; Ideas                                                                                    |
| Examples          | 412 today: alarm!                                                                                                       | අද 412යි: alarm!                                                                               |
| Advantages        | Can see what no single page can: how often it happens                                                                   | එක page එකකට නොපෙනෙන දේ පේනවා: කී පාරක් වෙනවද කියලා                                              |
| Limitations       | Knows only about the fallbacks that are reported                                                                        | දන්නේ report කරපු fallbacks ගැන විතරයි                                                            |
| Technologies      | Node.js, Any web server                                                                                                 |                                                                                               |

### Reviews service (service)

|                   | English                                                                                                                                     | සිංහල                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Kind              | Web service                                                                                                                                 | Web service                                                                                    |
| Simple summary    | The king’s family. When they’re late, so is the king.                                                                                       | රජාගේ ගෙදර අය. ඒ අය පරක්කු නම්, රජාත් පරක්කුයි.                                                       |
| Like in real life | Like a friend who’s fun, but never on time.                                                                                                 | හරිම හොඳ, ඒත් කවදාවත් වෙලාවට එන්නේ නැති යාළුවෙක් වගේ.                                                 |
| What it does      | Keeps the reviews                                                                                                                           | Reviews තියාගන්නවා                                                                               |
| Talks to          | Reviews box                                                                                                                                 | Reviews box                                                                                    |
| Technical summary | Has the reviews. It’s a separate service, so it can be slow or broken while the shop is fine.                                               | Reviews තියෙන්නේ මේකේ. මේක වෙනම service එකක්, ඉතින් shop එක හොඳට තියෙද්දිත් මේක හෙමින් වෙන්න, කැඩෙන්න පුළුවන්. |
| How it works      | It answers with the reviews, with an empty list if there are none, or with a 503 when it’s out of order. Those are three different answers. | Reviews එක්ක උත්තර දෙනවා, මුකුත් නැත්නම් හිස් list එකක් දෙනවා, වැඩ නැත්නම් 503 එකක් දෙනවා. ඒ උත්තර තුනක්.      |
| Responsibilities  | Say clearly whether there are none, or it’s broken                                                                                          | Reviews නැද්ද, කැඩිලාද කියලා පැහැදිලිව කියන්න                                                         |
| Inputs            | Requests from the Reviews box                                                                                                               | Reviews box එකෙන් එන requests                                                                   |
| Outputs           | Reviews, an empty list, or an error                                                                                                         | Reviews, හිස් list එකක්, නැත්නම් error එකක්                                                          |
| Examples          | 200: none yet; 503 ✗                                                                                                                        | 200: තාම නැහැ; 503 ✗                                                                           |
| Advantages        | When it breaks, the shop can still sell                                                                                                     | මේක කැඩුණත් shop එකට විකුණන්න පුළුවන්                                                                  |
| Limitations       | Anything else that uses it breaks at the same time                                                                                          | මේක පාවිච්චි කරන අනිත් දේවලුත් එකටම කැඩෙනවා                                                           |
| Technologies      | Any web service                                                                                                                             |                                                                                                |

## Words to know

| Term           | English                                                                                       | සිංහල                                                                                |
| -------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Fallback       | What’s shown instead, when the real thing isn’t there.                                        | ඇත්ත දේ නැති වුණාම, ඒ වෙනුවට පෙන්නන දේ.                                                  |
| Suspense       | The part of React that shows a fallback while something is still loading.                     | දෙයක් තාම load වෙනකොට fallback එකක් පෙන්නන React කොටස.                                 |
| Skeleton       | Grey shapes that show where the content will be, before it’s there.                           | Content එක එන්න කලින්, ඒක එන්නේ කොතනටද කියලා පෙන්නන අළු හැඩ.                               |
| Layout shift   | When something on the page moves, although nobody asked it to.                                | කවුරුත් නොකිව්වත්, page එකේ දෙයක් එහා මෙහා වෙන එක.                                         |
| Flicker        | Something that appears, and is gone again before you can read it.                             | ඇවිත්, කියවන්නත් කලින් නැති වෙන දෙයක්.                                                       |
| Transition     | In React, an update that isn’t urgent. The old content stays until the new one is ready.      | React වල හදිසි නැති update එකක්. අලුත් එක ලෑස්ති වෙනකම් පරණ content එක තියෙනවා.               |
| Empty state    | What’s shown when everything worked, and there’s simply nothing there yet.                    | ඔක්කොම හරියට වුණා, ඒත් තාම මුකුත් නැහැ කියන වෙලාවට පෙන්නන දේ.                                |
| Error state    | What’s shown when something went wrong.                                                       | මොකක්හරි වැරදුණාම පෙන්නන දේ.                                                            |
| Stale data     | Data that was right a while ago, and may not be right any more.                               | ටික වෙලාවකට කලින් හරි වෙලා තිබ්බ, දැන් වැරදි වෙන්න පුළුවන් data.                                |
| Error boundary | A React component that catches an error inside it, and shows a fallback instead of that part. | තමන් ඇතුළේ වෙන error එකක් අල්ලගෙන, ඒ කොටස වෙනුවට fallback එකක් පෙන්නන React component එකක්. |
| Live region    | A place on the page whose changes a screen reader reads out loud.                             | වෙනස් වුණාම screen reader එකක් සද්දෙන් කියවන, page එකේ තැනක්.                              |
| Focus          | The place on the page where the keyboard is right now.                                        | දැන් keyboard එක තියෙන, page එකේ තැන.                                                 |

## Message captions

| Message     | English                              | සිංහල                           |
| ----------- | ------------------------------------ | ------------------------------ |
| open        | Here’s your place on the page        | මෙන්න page එකේ ඔයාගේ තැන        |
| drawn       | Here’s what to show                  | මෙන්න පෙන්නන්න ඕනේ දේ             |
| grey        | A grey shape, to save the place      | ඉඩ අල්ලලා තියන අළු හැඩයක්          |
| words       | A few plain words                    | සරල වචන ටිකක්                    |
| old-reviews | Yesterday’s reviews, with their date | දවසත් එක්ක, ඊයේ reviews          |
| press-buy   | Buy the kettle                       | Kettle එක ගන්න                  |
| again       | Try again                            | ආයෙත් try කරන්න                  |
| get-price   | What does the kettle cost?           | Kettle එක කීයද?                 |
| get-ideas   | What else might Kai like?            | Kai තව මොනවටද කැමති වෙන්නේ?      |
| get-reviews | What do people think of the kettle?  | Kettle එක ගැන මිනිස්සු මොකද හිතන්නේ? |
| get-best    | The shop’s best reviews, please      | Shop එකේ හොඳම reviews දෙන්න     |
| report      | A box had to use its fallback        | Box එකකට fallback එක ගන්න වුණා   |
| ok-price    | The kettle costs €29                 | Kettle එක €29යි                 |
| ok-ideas    | Ideas for Kai                        | Kai ට ideas                    |
| popular     | What everybody likes                 | හැමෝම කැමති දේවල්                |
| ok-reviews  | 4.6 stars, and the reviews           | තරු 4.6යි, reviews ටිකයි           |
| ok-none     | No reviews yet                       | තාම reviews නැහැ               |
| no-name     | A review without a name              | නමක් නැති review එකක්             |
| unavailable | Out of order right now               | දැනට වැඩ නැහැ                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                 | සිංහල                 |
| ------------- | ----------------------- | -------------------- |
| slow-today    | 3 s today               | අද තත්පර 3ක්           |
| blank         | blank…                  | හිස්…                  |
| bye           | broken? bye ✗           | කැඩිලාද? යනවා ✗       |
| ready         | ready ✓                 | ලෑස්තියි ✓              |
| something     | something to read ✓     | බලන්න දෙයක් තියෙනවා ✓   |
| about-to      | about to press Buy      | Buy ඔබන්න යනවා        |
| pushed        | +300 px ✗               | +300 px ✗            |
| not-buy       | that wasn’t Buy! ✗      | ඒක Buy නෙවෙයි! ✗      |
| saved         | saved: 300 px           | ඉඩ තිබ්බා: 300 px      |
| pressed-buy   | pressed Buy ✓           | Buy එබුවා ✓           |
| flash         | grey for 0.05 s         | අළු: තත්පර 0.05යි       |
| what-was-that | what was that?          | ඒ මොකක්ද?             |
| not-yet       | 0.2 s: not yet          | 0.2 s: තාම එපා       |
| no-flash      | no flash ✓              | දිලිසුණේ නැහැ ✓         |
| grey-now      | slow: grey now          | හෙමින්: දැන් අළු         |
| none-yet      | 200: none yet           | 200: තාම නැහැ        |
| nothing       | (nothing)               | (මුකුත් නැහැ)           |
| unavailable   | 503 ✗                   | 503 ✗                |
| which         | none? or broken?        | නැද්ද? කැඩිලාද?        |
| be-first      | none yet: be the first! | තාම නැහැ: මුලින්ම ලියන්න  |
| couldnt-load  | couldn’t load ✗         | ගන්න බැරි වුණා ✗        |
| undefined     | Error: undefined ✗      | Error: undefined ✗   |
| can-i         | can I still buy it? ✗   | තාම ගන්න පුළුවන්ද? ✗     |
| not-now       | no reviews right now    | දැනට reviews නැහැ    |
| can-buy       | I can still buy it ✓    | තාම ගන්න පුළුවන් ✓       |
| stars         | 4.6 stars ✓             | තරු 4.6 ✓             |
| down          | down ✗                  | වැඩ නැහැ ✗           |
| yesterday     | from yesterday: 4.6     | ඊයේ ඒවා: 4.6         |
| popular       | popular today           | අද ජනප්‍රිය ඒවා        |
| old-price     | €29, or was it? ✗       | €29, එහෙමද? ✗        |
| no-price      | no price: can’t buy yet | ගාණ නැහැ: ගන්න බැහැ   |
| crashed       | crashed ✗               | කැඩුණා ✗              |
| all-gone      | all gone ✗              | ඔක්කොම ගියා ✗          |
| sorry         | sorry, no page          | සමාවෙන්න, page නැහැ   |
| own-net       | net: just this box      | net: මේ box එකට විතරයි |
| only-reviews  | kettle ✓, reviews ✗     | kettle ✓, reviews ✗  |
| silence       | …? ✗                    | …? ✗                 |
| stars-quiet   | 4.6 stars               | තරු 4.6               |
| says-loading  | says: loading reviews   | කියනවා: reviews එනවා  |
| says-here     | says: reviews are here  | කියනවා: reviews ආවා   |
| mia-here      | Mia’s here ✓            | Mia මෙතන ✓           |
| plan-b        | plan B: best reviews    | plan B: හොඳම reviews |
| plan-b-broke  | plan B broke, too ✗     | plan B එකත් කැඩුණා ✗   |
| plan-c        | plan C: plain words     | plan C: සරල වචන      |
| kettle        | kettle ✓                | kettle ✓             |
| since-monday  | down since Monday ✗     | සඳුදා ඉඳන් වැඩ නැහැ ✗  |
| hidden        | hidden                  | හැංගුණා               |
| looks-fine    | looks fine ✓            | හොඳට පේනවා ✓         |
| nobody-told   | nobody told us          | කවුරුත් කිව්වේ නැහැ       |
| reported      | fallback: reported      | fallback එක: කිව්වා    |
| alarm         | 412 today: alarm!       | අද 412යි: alarm!      |
| repaired      | mended ✓                | හැදුවා ✓              |
