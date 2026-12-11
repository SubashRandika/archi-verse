# Network Resilience module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/network-resilience/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [network-resilience.md](network-resilience.md).

---

## Main path

## The road · පාර

### 1. Connected, but not really · Connect වෙලා, ඒත් වැඩ නැහැ

**Watch:** Kai’s on a bus. The Wi-Fi sign is on (“connected ✓”), so Kai asks for the kettle (“still waiting…”). But nothing’s getting through, and the Shop server doesn’t hear a thing (“heard nothing”). So the page sends a tiny question, and only waits for two seconds. There’s no answer, and now it knows (“can’t reach the shop”).

**බලන්න:** Kai bus එකක යනවා. Wi-Fi ලකුණ පේනවා (“connect වුණා ✓”), ඉතින් Kai kettle එක ඉල්ලනවා (“තාම බලාගෙන…”). ඒත් මුකුත් යන්නේ නැහැ, Shop server එකට කිසිම දෙයක් ඇහෙන්නේ නැහැ (“මුකුත් ආවේ නැහැ”). ඉතින් page එක පොඩිම පොඩි ප්‍රශ්නයක් යවලා, තත්පර දෙකක් විතරක් ඉන්නවා. උත්තරයක් නැහැ, දැන් ඒක දන්නවා (“shop එකට යන්න බැහැ”).

#### Beginner

**In simple words**

You look out of the window. The road’s there! So off you go. But round the corner there’s a great big puddle, and nobody can get past. Seeing a road isn’t the same as getting there. The only way to find out is to try.

**Like in real life**

A phone that says it’s got a signal, but the message just won’t send.

**සරලව කිව්වොත්**

ජනේලෙන් එළිය බලනවා. පාර තියෙනවා! ඉතින් යන්න පටන් ගන්නවා. ඒත් වංගුවෙන් එහා ලොකුම ලොකු වතුර වලක්, කාටවත් යන්න බැහැ. පාරක් පෙනුණා කියලා, ඒකෙන් යන්න පුළුවන් කියන්න බැහැ. දැනගන්න නම්, ගිහින්ම බලන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Signal තියෙනවා කියලා පෙන්නන, ඒත් message එක යන්නේම නැති phone එකක්.

#### Advanced

**How it works**

- **navigator.onLine only knows about the phone.** false means that there’s no network. true doesn’t mean that the internet works, so MDN calls it “inherently unreliable”. With a server that never answered, it said true (tried out).
- **fetch() just waits.** After two seconds, it hadn’t given up (tried out). Set a limit (Request Cancellation).
- **So try it.** Ask your own server for something tiny. If it answers in time, the road’s open.
- **Check what came back.** On some Wi-Fi, a sign-in page answers instead of the shop (general).

**Example**

_Is the road open?_

```
async function canReachShop() {
  const signal =
    AbortSignal.timeout(2000);
  try {
    const r = await fetch("/ping",
      { cache: "no-store", signal });
    return r.status === 204;
  } catch {
    return false;
  }
}
```

**මෙය වැඩ කරන හැටි**

- **navigator.onLine දන්නේ phone එක ගැන විතරයි:** false කියන්නේ network එකක් නැහැ. true කියලා internet එක වැඩ කියන්න බැහැ, ඒකයි MDN ඒකට “inherently unreliable” කියන්නේ. උත්තරම නොදෙන server එකක් එක්කත් ඒක කිව්වේ true කියලා (try කරලා බැලුවා).
- **fetch() නිකම්ම බලාගෙන ඉන්නවා:** තත්පර දෙකකට පස්සෙත් ඒක අතහැරලා තිබ්බේ නැහැ (try කරලා බැලුවා). කාල සීමාවක් දාන්න (Request Cancellation).
- **ඉතින් යවලා බලන්න:** තමන්ගේම server එකෙන් පොඩි දෙයක් ඉල්ලන්න. වෙලාවට උත්තර ආවොත්, පාර ඇරලා.
- **ආවේ මොකක්ද කියලත් බලන්න:** සමහර Wi-Fi වල, shop එක වෙනුවට sign-in page එකක් උත්තර දෙනවා (general).

**උදාහරණය**

_පාර ඇරලද?_

```
async function canReachShop() {
  const signal =
    AbortSignal.timeout(2000);
  try {
    const r = await fetch("/ping",
      { cache: "no-store", signal });
    return r.status === 204;
  } catch {
    return false;
  }
}
```

_Words to know:_ Lie-fi, Captive portal · _Message:_ Are you there?

---

### 2. Long, narrow or bumpy · දිග, පටු, නැත්නම් වලවල්

**Watch:** Now the Wi-Fi works, but badly. First, it’s a long road: even one word takes a while (“long: 0.4 s for a word”). Then it’s a narrow one: words are fine, but a big photo takes ages (“narrow: 8 s for a photo”). And then it’s bumpy: something falls off on the way (“bumpy: one got lost”), and has to be sent again (“here at last ✓”).

**බලන්න:** දැන් Wi-Fi එක වැඩ, ඒත් හොඳට නෙවෙයි. මුලින්ම ඒක දිග පාරක්: එක වචනෙකටත් වෙලා යනවා (“දිගයි: වචනෙකට 0.4 s”). ඊට පස්සේ පටු පාරක්: වචන නම් හොඳට යනවා, ඒත් ලොකු photo එකකට ගොඩක් වෙලා යනවා (“පටුයි: photo එකට 8 s”). ඊට පස්සේ වලවල් තියෙන පාරක්: යන ගමන් එකක් වැටෙනවා (“වලවල්: එකක් වැටුණා”), ඒක ආයෙත් යවන්න වෙනවා (“අන්තිමට ආවා ✓”).

#### Beginner

**In simple words**

There are three sorts of bad road. A long one: even a tiny parcel takes ages to get there. A narrow one: tiny parcels are fine, but a piano gets stuck. And a bumpy one: things fall off the back, and somebody has to go back for them.

**Like in real life**

A drinking straw. A very long one is slow to start. A very thin one is fine for a sip, but not for a milkshake. And one with a hole in it drips.

**සරලව කිව්වොත්**

නරක පාරවල් ජාති තුනක් තියෙනවා. දිග එකක්: පොඩිම parcel එකටත් යන්න ගොඩක් වෙලා යනවා. පටු එකක්: පොඩි parcels නම් හොඳට යනවා, ඒත් piano එකක් හිරවෙනවා. වලවල් තියෙන එකක්: පිටිපස්සෙන් බඩු වැටෙනවා, කවුරුහරි ආපහු ගිහින් ඒවා ගේන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බොන straw එකක්. ගොඩක් දිග එකක් නම් උඩට එන්න වෙලා යනවා. ගොඩක් හීනි එකක් උගුරකට නම් හොඳයි, ඒත් milkshake එකකට බැහැ. හිලක් තියෙන එකක් නම් බේරෙනවා.

#### Advanced

**How it works**

- **Long is latency:** how long it takes to get there and back. With 400 ms of it, a 1 KB file took 421 ms (tried out). A faster line doesn’t make the road any shorter, and on most sites, this is the one that hurts (HPBN).
- **Narrow is bandwidth:** how much fits at once. At 1 Mbit/s, 1 KB took 87 ms, but 1 MB took 8 seconds (tried out).
- **Bumpy is packet loss.** What’s lost is sent again for you, but whatever’s behind it may have to wait (HTTP Protocol).
- **It changes all the time.** On a phone, a measurement is out of date within a second or so (HPBN). So don’t measure once and keep the answer.

**Example**

_A small file, and a big one_

```
                 1 KB    1 MB
long             0.4 s   1.2 s
narrow           0.1 s   8.1 s

long:   400 ms there and back
narrow: 1 Mbit/s
```

**මෙය වැඩ කරන හැටි**

- **දිග කියන්නේ latency:** ගිහින් එන්න යන වෙලාව. ඒක 400 ms වුණාම, 1 KB file එකකට 421 ms ගියා (try කරලා බැලුවා). Line එක වේගවත් කළාට පාර කෙටි වෙන්නේ නැහැ, sites ගොඩකට වැඩිපුරම බලපාන්නෙත් මේක (HPBN).
- **පටු කියන්නේ bandwidth:** එකපාර යවන්න පුළුවන් ප්‍රමාණය. 1 Mbit/s වලදී 1 KB එකකට 87 ms යි, ඒත් 1 MB එකකට තත්පර 8ක් ගියා (try කරලා බැලුවා).
- **වලවල් කියන්නේ packet loss:** නැති වුණ දේ ඔයා වෙනුවෙන් ආයෙත් යවනවා, ඒත් පිටිපස්සේ තියෙන ඒවාට ඉන්න වෙන්න පුළුවන් (HTTP Protocol).
- **ඒක හැම වෙලේම වෙනස් වෙනවා:** phone එකක මැනපු ගාණක් තත්පරයකින් විතර පරණ වෙනවා (HPBN). ඉතින් එක පාරක් මැනලා, ඒක තියාගන්න එපා.

**උදාහරණය**

_පොඩි file එකක්, ලොකු එකක්_

```
                 1 KB    1 MB
long             0.4 s   1.2 s
narrow           0.1 s   8.1 s

long:   400 ms there and back
narrow: 1 Mbit/s
```

_Words to know:_ Latency, Bandwidth, Packet loss · _Message:_ The big photo

---

## Ask for less · අඩුවෙන් ඉල්ලන්න

### 3. Fewer trips · ගමන් අඩු කරන්න

**Watch:** The page needs four things from the Shop server. It asks for one, waits for it, and only then asks for the next (“one by one: 1.7 s”). Then it tries again, and asks for all four at once (“four at once”). They all come back together (“together: 0.4 s ✓”).

**බලන්න:** Page එකට Shop server එකෙන් දේවල් හතරක් ඕනේ. එකක් ඉල්ලලා, ඒක එනකම් ඉඳලා, ඊට පස්සේ ඊළඟ එක ඉල්ලනවා (“එකින් එක: 1.7 s”). ඊට පස්සේ ආයෙත් බලනවා, මේ පාර හතරම එකපාර ඉල්ලලා (“හතරම එකපාර”). ඔක්කොම එකට එනවා (“එකට: 0.4 s ✓”).

#### Beginner

**In simple words**

You need milk, bread, eggs and jam. You could walk to the shop for the milk, and walk home. And then walk to the shop for the bread, and walk home… Or you could get it all in one go!

**Like in real life**

Telling the waiter everything you’d like, instead of calling them back four times.

**සරලව කිව්වොත්**

ඔයාට කිරි, පාන්, බිත්තර, jam ඕනේ. කිරි ගන්න කඩේට ඇවිදන් ගිහින්, ගෙදර එන්න පුළුවන්. ඊට පස්සේ පාන් ගන්න ආයෙත් ගිහින්, ගෙදර එන්න පුළුවන්… නැත්නම් ඔක්කොම එක ගමනකින් ගේන්න පුළුවන්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Waiter ට හතර පාරක් කතා කරන්නේ නැතුව, ඕනේ ඔක්කොම එකපාර කියන එක.

#### Advanced

**How it works**

- **Every trip is as long as the road.** With 400 ms there and back, four requests took 1.7 seconds one after another, and 0.4 together (tried out).
- **Look for staircases.** In DevTools’ Network panel, each request that waits for the one before it is a stair (general).
- **They’re easy to make:** a page loads a script, which loads the kettle, which loads its price. Or let one server ask the others (Backend for Frontend).
- **Together has limits.** Over HTTP/1.1, the browser sends about six at a time. Twenty took four trips’ time (tried out).

**Example**

_One by one, or together_

```
// ✗ one after another
const kettle = await get("/kettle");
const price = await get("/price");

// ✓ together
const [a, b, c, d] =
  await Promise.all([
    get("/kettle"), get("/price"),
    get("/stock"), get("/delivery"),
  ]);
```

**මෙය වැඩ කරන හැටි**

- **හැම ගමනක්ම පාරේ දිගමයි:** ගිහින් එන්න 400 ms යනකොට, requests හතරක් එකින් එක යැව්වම තත්පර 1.7ක් ගියා, එකට යැව්වම 0.4යි (try කරලා බැලුවා).
- **පඩිපෙළවල් හොයන්න:** DevTools වල Network panel එකේ, කලින් එක ඉවර වෙනකම් ඉන්න හැම request එකක්ම එක පඩියක් (general).
- **ඒවා හැදෙන එක ලේසියි:** page එකක් script එකක් ගේනවා, ඒකෙන් kettle එක ගේනවා, ඒකෙන් price එක ගේනවා. නැත්නම් අනිත් අයගෙන් අහන්න එක server එකකට කියන්න (Backend for Frontend).
- **එකට යවන එකටත් සීමාවක් තියෙනවා:** HTTP/1.1 වලදී browser එක යවන්නේ එකපාර හයක් විතර. විස්සකට ගමන් හතරක වෙලාව ගියා (try කරලා බැලුවා).

**උදාහරණය**

_එකින් එක, නැත්නම් එකට_

```
// ✗ one after another
const kettle = await get("/kettle");
const price = await get("/price");

// ✓ together
const [a, b, c, d] =
  await Promise.all([
    get("/kettle"), get("/price"),
    get("/stock"), get("/delivery"),
  ]);
```

_Words to know:_ Round trip, Request waterfall · _Message:_ Get the price

---

### 4. Pack light · බර අඩු කරන්න

**Watch:** On the narrow road, the Photo server sends a huge photo (“photo: 400 KB”), and Kai waits for it (“3.3 seconds…”). Next time, it sends one that’s the right size for a phone (“photo: 60 KB”), and it’s soon there (“0.5 seconds ✓”).

**බලන්න:** පටු පාරේ, Photo server එක ලොකුම ලොකු photo එකක් එවනවා (“photo: 400 KB”), Kai ඒක එනකම් ඉන්නවා (“තත්පර 3.3…”). ඊළඟ පාර phone එකකට හරියන size එකේ එකක් එවනවා (“photo: 60 KB”), ඒක ඉක්මනටම එනවා (“තත්පර 0.5 ✓”).

#### Beginner

**In simple words**

It’s a long walk home, so don’t carry the piano! Take the little toy piano instead. And if somebody says, “My arms are tired”, give them even less to carry.

**Like in real life**

Packing for a holiday. You take the tiny toothpaste.

**සරලව කිව්වොත්**

ගෙදරට ගොඩක් දුර ඇවිදින්න තියෙනවා, ඉතින් piano එක උස්සගෙන යන්න එපා! ඒ වෙනුවට පොඩි toy piano එක ගෙනියන්න. කවුරුහරි “මගේ අත් රිදෙනවා” කිව්වොත්, තවත් අඩුවෙන් දෙන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Trip එකකට bag එක ලෑස්ති කරන එක. ගෙනියන්නේ පොඩිම toothpaste එක.

#### Advanced

**How it works**

- **Send the size that’s needed.** At 1 Mbit/s, a 400 KB photo took 3.3 seconds, and a 60 KB one half a second (tried out). Image Optimization will show how.
- **Don’t fetch what nobody can see.** With loading="lazy", a photo far down the page wasn’t asked for (tried out).
- **Listen to “save data”.** Somebody who has switched it on is asking for less. It’s still experimental (MDN).
- **effectiveType is only a hint.** It’s a guess, from “slow-2g” to “4g”, and “4g” covers everything faster too. Firefox and Safari don’t have it (web.dev).

**Example**

_How much to send?_

```
const net = navigator.connection;
const type = net?.effectiveType ?? "";

if (net?.saveData ||
    type.includes("2g")) {
  showOnePhoto();
} else {
  showAllPhotos();
}
```

**මෙය වැඩ කරන හැටි**

- **ඕනේ size එකේ එක යවන්න:** 1 Mbit/s වලදී, 400 KB photo එකකට තත්පර 3.3ක් ගියා, 60 KB එකකට තත්පර බාගයයි (try කරලා බැලුවා). කරන විදිහ Image Optimization module එකේ තියෙයි.
- **කාටවත් නොපෙනෙන දේවල් ගේන්න එපා:** loading="lazy" දැම්මම, page එකේ ගොඩක් පහළ තියෙන photo එකක් ඉල්ලුවේ නැහැ (try කරලා බැලුවා).
- **“Save data” කිව්වොත් අහන්න:** ඒක on කරපු කෙනෙක් ඉල්ලන්නේ අඩුවෙන් එවන්න කියලා. මේක තාම experimental (MDN).
- **effectiveType කියන්නේ ඉඟියක් විතරයි:** ඒක “slow-2g” ඉඳන් “4g” වෙනකම් කරන අනුමානයක්, “4g” කිව්වම ඊට වඩා වේගවත් ඒවත් ඒකටම අයිතියි. Firefox සහ Safari වල මේක නැහැ (web.dev).

**උදාහරණය**

_කොච්චරක් යවන්නද?_

```
const net = navigator.connection;
const type = net?.effectiveType ?? "";

if (net?.saveData ||
    type.includes("2g")) {
  showOnePhoto();
} else {
  showAllPhotos();
}
```

_Words to know:_ Save-Data, Lazy loading · _Message:_ The small photo

---

### 5. Bread before toys · මුලින්ම පාන්, පස්සේ සෙල්ලම් බඩු

**Watch:** Everything’s on the narrow road at once: photos, reviews, and somewhere behind them, the price. Kai can’t buy anything (“price: stuck behind”). Then the page says what matters most (“price and Buy: first”), and Kai can buy straight away (“ready to buy ✓”). The photos come next (“photos: second”), and the reviews come when they come (“reviews: last”).

**බලන්න:** පටු පාරේ ඔක්කොම එකපාර: photos, reviews, ඒවා පිටිපස්සේ කොහේ හරි price එක. Kai ට මුකුත් ගන්න බැහැ (“price: හිරවෙලා”). ඊට පස්සේ වැදගත්ම දේ මොකක්ද කියලා page එක කියනවා (“price, Buy: මුලින්ම”), Kai ට එවෙලේම ගන්න පුළුවන් (“ගන්න ලෑස්තියි ✓”). ඊළඟට photos එනවා (“photos: දෙවෙනියට”), reviews එන වෙලාවක එනවා (“reviews: අන්තිමට”).

#### Beginner

**In simple words**

Your bag’s only small. So what goes in first? The bread, because everybody’s hungry! The toys can come home on the next trip.

**Like in real life**

An ambulance. All the cars move over, and let it go first.

**සරලව කිව්වොත්**

ඔයාගේ bag එක පොඩියි. ඉතින් මුලින්ම දාන්නේ මොනවද? පාන්, හැමෝටම බඩගිනියිනේ! සෙල්ලම් බඩු ඊළඟ ගමනේ ගේන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Ambulance එකක්. හැම වාහනේම අයින් වෙලා, ඒකට මුලින් යන්න දෙනවා.

#### Advanced

**How it works**

- **Everything shares one road.** A photo that nobody’s looking at slows down the price that everybody wants (general).
- **Tell the browser.** With fetchpriority="high", the last of twelve pictures was asked for third, instead of about eleventh (tried out). Chrome, Firefox and Safari all have it (web.dev).
- **Ask for the extras later,** once the important part is there (general).
- **Make the important part need nothing else.** If the price and the Buy button are in the page itself, they can’t be held up by a script (general). Core Web Vitals will show how to measure it.

**Example**

_What matters most?_

```
<img src="kettle.jpg"
  fetchpriority="high">

<img src="toaster.jpg"
  fetchpriority="low"
  loading="lazy">

fetch("/reviews",
  { priority: "low" });
```

**මෙය වැඩ කරන හැටි**

- **ඔක්කොම යන්නේ එක පාරේ:** කවුරුත් නොබලන photo එකක් නිසා, හැමෝටම ඕනේ price එක පරක්කු වෙනවා (general).
- **Browser එකට කියන්න:** fetchpriority="high" දැම්මම, pictures දොළහෙන් අන්තිම එක එකොළොස්වෙනියට විතර නෙවෙයි, තුන්වෙනියට ඉල්ලුවා (try කරලා බැලුවා). Chrome, Firefox, Safari තුනේම තියෙනවා (web.dev).
- **අමතර දේවල් පස්සේ ඉල්ලන්න:** වැදගත් කොටස ආවට පස්සේ (general).
- **වැදගත් කොටසට වෙන දෙයක් ඕනේ නොවෙන්න හදන්න:** price එකයි Buy button එකයි page එකේම තියෙනවා නම්, script එකකට ඒවා නවත්තන්න බැහැ (general). මනින විදිහ Core Web Vitals module එකේ තියෙයි.

**උදාහරණය**

_වැදගත්ම දේ මොකක්ද?_

```
<img src="kettle.jpg"
  fetchpriority="high">

<img src="toaster.jpg"
  fetchpriority="low"
  loading="lazy">

fetch("/reviews",
  { priority: "low" });
```

_Words to know:_ Fetch priority · _Message:_ The price

---

## Expect bumps · ගැස්සිලි වලට ලෑස්ති වෙන්න

### 6. One lost bag · කැඩුණ bag එකක්

**Watch:** The page asks all three servers. The kettle and its photos arrive, but the Reviews site is broken (“503 ✗”). The page gives up on everything (“nothing to show ✗”). Then it tries again, and treats each part separately. The Reviews site’s still broken, but now there’s a kettle to buy (“kettle ✓, reviews ✗”).

**බලන්න:** Page එක servers තුනෙන්ම ඉල්ලනවා. Kettle එකයි ඒකේ photos ටිකයි එනවා, ඒත් Reviews site එක කැඩිලා (“503 ✗”). Page එක ඔක්කොම අතහරිනවා (“මුකුත් නැහැ ✗”). ඊට පස්සේ ආයෙත් try කරනවා, මේ පාර හැම කොටසක්ම වෙන වෙනම. Reviews site එක තාම කැඩිලා, ඒත් දැන් ගන්න kettle එකක් තියෙනවා (“kettle ✓, reviews ✗”).

#### Beginner

**In simple words**

You’re carrying three bags home, and one of them splits. Do you throw the other two away? Of course not! You take them inside, and you say, “The apples got lost. Shall I go back for some more?”

**Like in real life**

A café that’s run out of soup doesn’t close. It just crosses out the soup.

**සරලව කිව්වොත්**

ඔයා bags තුනක් ගෙදර ගෙනියනවා, එකක් ඉරෙනවා. අනිත් දෙකත් විසි කරනවද? නැහැනේ! ඒ දෙක ගෙට අරන් ගිහින් කියනවා: “Apples ටික නැති වුණා. තව ටිකක් ගේන්න යන්නද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Soup ඉවර වුණා කියලා කඩයක් වහන්නේ නැහැ. Menu එකේ soup එක විතරක් කපනවා.

#### Advanced

**How it works**

- **Promise.all is all or nothing.** When one of four parts failed, the page had nothing to show. Promise.allSettled kept the other three (tried out).
- **Slow is broken, too.** allSettled waits for the slowest one, and one that never answered kept it waiting. With a limit of a second on each, it was done in a second (tried out).
- **Give each part its own message,** and its own “Try again” (general). Fallback UI and Graceful Degradation will go further.
- **Some parts you can’t do without.** If the price is missing, don’t sell the kettle (general).

**Example**

_Each part on its own_

```
async function get(url) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(1000),
  });
  if (!r.ok) throw Error(r.status);
  return r.json();
}

const [kettle, reviews] =
  await Promise.allSettled([
    get("/kettle"),
    get("https://reviews.example/7"),
  ]);
```

**මෙය වැඩ කරන හැටි**

- **Promise.all කියන්නේ ඔක්කොම, නැත්නම් මුකුත් නැහැ:** කොටස් හතරෙන් එකක් fail වුණාම, page එකට පෙන්නන්න මුකුත් තිබ්බේ නැහැ. Promise.allSettled අනිත් තුන තියාගත්තා (try කරලා බැලුවා).
- **හෙමින් කියන්නෙත් කැඩිලා කියන එකමයි:** allSettled හෙමින්ම එක එනකම් ඉන්නවා, උත්තරම නොදුන්න එකක් නිසා ඒකට දිගටම ඉන්න වුණා. හැම එකකටම තත්පරයක සීමාවක් දැම්මම, තත්පරයකින් ඉවරයි (try කරලා බැලුවා).
- **හැම කොටසකටම තමන්ගේම message එකක් දෙන්න:** තමන්ගේම “Try again” එකකුත් එක්ක (general). Fallback UI සහ Graceful Degradation modules වල තව විස්තර තියෙයි.
- **නැතුවම බැරි කොටසුත් තියෙනවා:** price එක නැත්නම්, kettle එක විකුණන්න එපා (general).

**උදාහරණය**

_හැම කොටසක්ම වෙන වෙනම_

```
async function get(url) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(1000),
  });
  if (!r.ok) throw Error(r.status);
  return r.json();
}

const [kettle, reviews] =
  await Promise.allSettled([
    get("/kettle"),
    get("https://reviews.example/7"),
  ]);
```

_Words to know:_ Partial failure · _Message:_ The Reviews site is broken

---

### 7. Carry on where you stopped · නැවතුණ තැනින්ම යන්න

**Watch:** Kai’s old kettle is broken, and the shop would like to see it. So Kai sends a video (“video: 5 MB”). It’s more than halfway when the bus goes into a tunnel (“tunnel ✗”). When it comes out, the page doesn’t start again. It asks how much got there (“3 MB so far”), and sends the rest (“only 2 MB to go”), until it’s all there (“5 MB: got it ✓”).

**බලන්න:** Kai ගේ පරණ kettle එක කැඩිලා, shop එකට ඒක බලන්න ඕනේ. ඉතින් Kai video එකක් යවනවා (“video: 5 MB”). බාගෙට වඩා ගියාට පස්සේ bus එක tunnel එකකට යනවා (“tunnel ✗”). එළියට ආවම page එක ආයෙත් මුල ඉඳන් යවන්නේ නැහැ. කොච්චර ගියාද කියලා අහලා (“දැනට 3 MB”), ඉතුරු ටික යවනවා (“තව 2 MB විතරයි”), ඔක්කොම යනකම් (“5 MB: ලැබුණා ✓”).

#### Beginner

**In simple words**

You’re halfway home with the shopping when it starts to rain, so you wait under a tree. When it stops, do you go all the way back to the shop, and start again? No! You carry on from the tree.

**Like in real life**

A bookmark. You don’t have to start the book again every night.

**සරලව කිව්වොත්**

ඔයා බඩුත් අරන් ගෙදර එනවා, බාගෙට එනකොට වැස්සක්, ඉතින් ගහක් යට ඉන්නවා. වැස්ස නැවතුණාම, ආපහු කඩේටම ගිහින් මුල ඉඳන් එනවද? නැහැ! ගහ ළඟ ඉඳන් දිගටම යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bookmark එකක්. හැමදාම රෑට පොත මුල ඉඳන් කියවන්න ඕනේ නැහැ.

#### Advanced

**How it works**

- **Send it in pieces.** A 5 MB video was cut off after 3. Starting again, 8 MB had to travel. In ten pieces, 5 did (tried out).
- **Ask the server how far it got.** It may have more than you think, because the answer can be what got lost (general).
- **For downloads, it’s built in.** Range asks for the rest, and the answer’s a 206 (MDN). For uploads, there’s a standard on the way, but it’s still a draft (IETF, November 2026).
- **Time the silence, not the whole trip.** A limit of 3 seconds cut off a slow download that was doing fine. A limit of 1.5 seconds with nothing new let it finish, and still noticed one that had stopped (tried out).

**Example**

_One piece at a time_

```
let at = await howMuchGotThere();

while (at < file.size) {
  const piece =
    file.slice(at, at + 500_000);
  at = await sendPiece(at, piece);
}
```

**මෙය වැඩ කරන හැටි**

- **කෑලි වලට කඩලා යවන්න:** 5 MB video එකක් 3 MB ගිහින් නැවතුණා. ආයෙත් මුල ඉඳන් යැව්වම 8 MB යන්න වුණා. කෑලි දහයකට කැඩුවම 5යි (try කරලා බැලුවා).
- **කොච්චර ආවද කියලා server එකෙන් අහන්න:** ඔයා හිතනවට වඩා ගිහින් තියෙන්න පුළුවන්, නැති වුණේ උත්තරය වෙන්නත් පුළුවන් නිසා (general).
- **Downloads වලට මේක දැනටමත් තියෙනවා:** Range එකෙන් ඉතුරු ටික ඉල්ලුවම, 206 එකක් එනවා (MDN). Uploads වලට standard එකක් එනවා, ඒත් ඒක තාම draft එකක් (IETF, 2026 නොවැම්බර්).
- **මුළු ගමන නෙවෙයි, නිශ්ශබ්දව ඉන්න වෙලාව මනින්න:** තත්පර 3ක සීමාවක් නිසා, හෙමින් ඒත් හොඳට ආපු download එකක් නැවතුණා. අලුත් මුකුත් නැති තත්පර 1.5ක සීමාවක් දැම්මම ඒක ඉවර වුණා, ඇත්තටම නැවතුණ එකකුත් අඳුරගත්තා (try කරලා බැලුවා).

**උදාහරණය**

_එක පාරකට එක කෑල්ලයි_

```
let at = await howMuchGotThere();

while (at < file.size) {
  const piece =
    file.slice(at, at + 500_000);
  at = await sendPiece(at, piece);
}
```

_Words to know:_ Resumable upload, Range request · _Message:_ A piece of Kai’s video

---

### 8. The road changes · පාර වෙනස් වෙනවා

**Watch:** Kai’s just opened another kettle when the bus stops, and Kai gets off. The Wi-Fi goes (“gone ✗”), and the request goes with it (“lost: try again”). But the phone finds another network (“connected ✓”). The page notices, and asks again that way (“here’s the kettle”). And here it is (“got it ✓”).

**බලන්න:** Kai තව kettle එකක් ඇරියා විතරයි, bus එක නවත්තනවා, Kai බහිනවා. Wi-Fi එක යනවා (“ගියා ✗”), request එකත් ඒකත් එක්කම යනවා (“නැති වුණා: ආයෙත්”). ඒත් phone එක වෙන network එකක් හොයාගන්නවා (“connect වුණා ✓”). Page එක ඒක දැනගෙන, ඒ පැත්තෙන් ආයෙත් ඉල්ලනවා (“මෙන්න kettle එක”). මෙන්න ඒක ආවා (“ලැබුණා ✓”).

#### Beginner

**In simple words**

Oh no, the road’s closed! But look, there’s a path across the field. So you go that way instead. You just have to notice, and set off again.

**Like in real life**

A satnav. You miss a turning, and it finds you another way.

**සරලව කිව්වොත්**

අයියෝ, පාර වහලා! ඒත් බලන්න, වෙල මැදින් අඩි පාරක් තියෙනවා. ඉතින් එහෙන් යනවා. පාර වහලා කියලා දැකලා, ආයෙත් යන්න පටන් ගත්තම ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

GPS එකක්. හැරෙන්න ඕනේ තැන මගහැරුණොත්, ඒක වෙන පාරක් හොයලා දෙනවා.

#### Advanced

**How it works**

- **Expect it.** On a phone, losing the network is normal, not an exception (HPBN).
- **What was on its way is lost.** The page gets an error, such as “Failed to fetch” (tried out). HTTP/3 can sometimes carry on (HTTP Protocol).
- **Listen for online, but don’t rely on it.** When the connections were cut, no event came at all (tried out). Try again when Kai comes back to the page, too.
- **Only repeat what’s safe.** Reading is. Buying needs an ID first (Idempotency).
- **Not all at once.** A whole bus comes out of the tunnel together, so wait a random moment (Retry and Exponential Backoff).

**Example**

_Notice, and try again_

```
function retry() {
  if (failed.size > 0) loadAgain();
}

addEventListener("online", retry);
document.addEventListener(
  "visibilitychange", () => {
    if (!document.hidden) retry();
  });
```

**මෙය වැඩ කරන හැටි**

- **මේක වෙයි කියලා හිතාගෙන ඉන්න:** phone එකක network එක නැති වෙන එක සාමාන්‍ය දෙයක්, කලාතුරකින් වෙන දෙයක් නෙවෙයි (HPBN).
- **යමින් තිබ්බ දේ නැති වෙනවා:** page එකට “Failed to fetch” වගේ error එකක් එනවා (try කරලා බැලුවා). HTTP/3 වලට සමහර වෙලාවට දිගටම යන්න පුළුවන් (HTTP Protocol).
- **online event එක අහගෙන ඉන්න, ඒත් ඒක විශ්වාස කරන්න එපා:** connections කැපුවම event එකක් ආවේම නැහැ (try කරලා බැලුවා). Kai page එකට ආපහු ආවමත් try කරන්න.
- **ආයෙත් කරන්නේ ආරක්ෂිත දේවල් විතරයි:** කියවන එක කමක් නැහැ. ගන්න එකට නම් මුලින් ID එකක් ඕනේ (Idempotency).
- **ඔක්කොම එකපාර එපා:** bus එකේ ඉන්න හැමෝම tunnel එකෙන් එකට එළියට එනවා, ඉතින් අහඹු වෙලාවක් ඉඳලා යවන්න (Retry and Exponential Backoff).

**උදාහරණය**

_දැනගෙන, ආයෙත් try කරන්න_

```
function retry() {
  if (failed.size > 0) loadAgain();
}

addEventListener("online", retry);
document.addEventListener(
  "visibilitychange", () => {
    if (!document.hidden) retry();
  });
```

_Words to know:_ Network handover · _Message:_ The error when the network goes

---

## Scenarios

## Scenario: Fast at the office · Office එකේ නම් වේගවත්

The page is quick where it’s made, and far too slow on the bus.

Page එක හදන තැන නම් වේගවත්, ඒත් bus එකේදී හරිම හෙමින්.

### 1. It’s fast for us · අපිට නම් වේගවත්

**Watch:** Today, Kai works for the shop, and tries the new page at the office (“office: 0.03 s ✓”). Everybody’s pleased. But on the bus, that same page is much too heavy (“long and narrow”), and most people give up (“17 seconds ✗”).

**බලන්න:** අද Kai වැඩ කරන්නේ shop එකේ, අලුත් page එක office එකේ ඉඳන් බලනවා (“office: 0.03 s ✓”). හැමෝටම සතුටුයි. ඒත් bus එකේදී, ඒ page එකම බර වැඩියි (“දිගයි, පටුයි”), ගොඩක් අය අතහරිනවා (“තත්පර 17 ✗”).

#### Beginner

**In simple words**

You try your new roller skates on the living room floor. They’re perfect! Then you take them out on the bumpy road, and, oh dear.

**Like in real life**

A raincoat that’s only ever been tried on indoors.

**සරලව කිව්වොත්**

අලුත් roller skates දෙක සාලේ පොළොවේ දාලා බලනවා. හරිම හොඳයි! ඊට පස්සේ වලවල් තියෙන පාරට ගෙනියනවා. අපොයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර ඇතුළේ විතරක් ඇඳලා බලපු raincoat එකක්.

#### Advanced

**How it works**

- **The page was the same.** Its 2 MB took 0.03 seconds with no limits, 2 on a good mobile network, and 17 on a bad one (tried out).
- **Yours is the best case:** a fast computer, a fast network, and a server that’s close by (general).
- **Averages hide it.** Look at your slowest visitors too (general).

**Example**

_The same page_

```
one page, 2 MB

the office          0.03 s
60 ms, 9 Mbit/s     2 s
400 ms, 1 Mbit/s   17 s
```

**මෙය වැඩ කරන හැටි**

- **Page එක එකමයි:** ඒකේ 2 MB එකට, සීමාවක් නැතුව තත්පර 0.03යි, හොඳ mobile network එකක 2යි, නරක එකක 17යි (try කරලා බැලුවා).
- **හොඳම තත්ත්වේ තියෙන්නේ ඔයාට:** වේගවත් computer එකක්, වේගවත් network එකක්, ළඟම තියෙන server එකක් (general).
- **සාමාන්‍ය ගාණෙන් මේක පේන්නේ නැහැ:** හෙමින්ම වැඩ කරන අයගේ ගණනුත් බලන්න (general).

**උදාහරණය**

_ඒ page එකම_

```
one page, 2 MB

the office          0.03 s
60 ms, 9 Mbit/s     2 s
400 ms, 1 Mbit/s   17 s
```

_Words to know:_ Latency, Bandwidth · _Message:_ The big photo

---

### 2. Try it in the rain · වැස්සේ බලන්න

**Watch:** Now Kai makes the office network slow on purpose (“slow, on purpose”), and sees what everybody else sees (“17 seconds”). So the page gets lighter (“2 MB → 300 KB”), and it’s ready for a real bus (“3 seconds ✓”).

**බලන්න:** දැන් Kai හිතලම office network එක හෙමින් කරනවා (“හිතලම හෙමින්”), අනිත් හැමෝම දකින දේ දකිනවා (“තත්පර 17”). ඉතින් page එක සැහැල්ලු කරනවා (“2 MB → 300 KB”), දැන් ඇත්ත bus එකකට ලෑස්තියි (“තත්පර 3 ✓”).

#### Beginner

**In simple words**

If you want to know whether your boots let the water in, don’t wait for a storm. Go and stand in a puddle!

**Like in real life**

A fire drill. You practise before there’s a fire.

**සරලව කිව්වොත්**

Boots දෙකට වතුර යනවද කියලා බලන්න, ලොකු වැස්සක් එනකම් ඉන්න ඕනේ නැහැ. ගිහින් වතුර වලක හිටගන්න!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fire drill එකක්. ගින්නක් එන්න කලින් පුරුදු වෙනවා.

#### Advanced

**How it works**

- **DevTools can slow your network down** (Chrome docs), and so can an automatic test. It makes the road long and narrow, but its lost packets are for video calls (WebRTC).
- **With 300 KB, it took 3.3 seconds** on the same bad network (tried out).
- **Fail the test if it’s too slow,** or it’ll creep back (general).
- **Simulated isn’t real.** Try a real phone on a real bus, and measure real visitors (general).

**Example**

_A slow network, on purpose_

```
// a Playwright test, in Chromium
const c = await page.context()
  .newCDPSession(page);

await c.send(
  "Network.emulateNetworkConditions",
  { offline: false, latency: 400,
    downloadThroughput: 125_000,
    uploadThroughput: 125_000 });
```

**මෙය වැඩ කරන හැටි**

- **DevTools වලට network එක හෙමින් කරන්න පුළුවන්:** ඒක Chrome docs කියනවා. Automatic test එකකටත් පුළුවන්. පාර දිග කරන්නත් පටු කරන්නත් පුළුවන්, ඒත් packets නැති කරන එක තියෙන්නේ video calls (WebRTC) වලට.
- **300 KB වලට තත්පර 3.3යි:** ඒ නරක network එකේම (try කරලා බැලුවා).
- **හෙමින් වැඩියි නම් test එක fail කරන්න:** නැත්නම් ටික ටික ආපහු බර වෙනවා (general).
- **බොරු එක ඇත්ත එකක් නෙවෙයි:** ඇත්ත bus එකක ඇත්ත phone එකකින් බලන්න, ඇත්තටම එන visitors ලගෙන් මනින්න (general).

**උදාහරණය**

_හිතලම හෙමින් කරපු network එකක්_

```
// a Playwright test, in Chromium
const c = await page.context()
  .newCDPSession(page);

await c.send(
  "Network.emulateNetworkConditions",
  { offline: false, latency: 400,
    downloadThroughput: 125_000,
    uploadThroughput: 125_000 });
```

_Words to know:_ Throttling · _Message:_ The small photo

---

## Scenario: The script that stopped the shop · Shop එක නවත්තපු script එක

Another company’s script doesn’t answer, and Kai sees a blank page.

වෙන company එකක script එකක් උත්තර දෙන්නේ නැහැ, Kai ට පේන්නේ හිස් page එකක්.

### 1. Waiting for somebody else · වෙන කෙනෙක් එනකම්

**Watch:** The Shop server sends the page (“here’s the page”). But its first line asks for a script from the Reviews site, and the Reviews site’s having a bad day (“no answer”). The browser waits for it before it shows anything. So Kai’s looking at nothing at all (“a blank page ✗”).

**බලන්න:** Shop server එක page එක එවනවා (“මෙන්න page එක”). ඒත් ඒකේ පළවෙනි line එකෙන් Reviews site එකෙන් script එකක් ඉල්ලනවා, Reviews site එකට අද නරක දවසක් (“උත්තරයක් නැහැ”). Browser එක මුකුත් පෙන්නන්න කලින් ඒක එනකම් ඉන්නවා. ඉතින් Kai ට පේන්නේ හිස් page එකක් (“හිස් page එකක් ✗”).

#### Beginner

**In simple words**

Dinner’s on the table! But nobody’s allowed to eat until Uncle comes, and Uncle’s bus is late. So everybody sits there, hungry, looking at the food.

**Like in real life**

A whole class that can’t set off, because one person’s lost a shoe.

**සරලව කිව්වොත්**

කෑම මේසේ ලෑස්තියි! ඒත් මාමා එනකම් කාටවත් කන්න දෙන්නේ නැහැ, මාමාගේ bus එකත් පරක්කුයි. ඉතින් හැමෝම බඩගින්නේ කෑම දිහා බලාගෙන ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක්කෙනෙක්ගේ සපත්තුවක් නැති වුණ නිසා, යන්න බැරිව ඉන්න මුළු පන්තියක්.

#### Advanced

**How it works**

- **A plain script makes the browser stop** reading the page until it’s arrived and run (MDN). It’s called parser blocking. With one that never answered, the page was still blank after three seconds (tried out).
- **You can’t mend it.** It’s another company’s server (general).
- **It’s quick when you test,** so nobody notices until it isn’t (general).

**Example**

_The first line of the page_

```
<head>
  <script src=
    "https://reviews.example/w.js">
  </script>
</head>
<h1>Kettle</h1>  <!-- not shown -->
```

**මෙය වැඩ කරන හැටි**

- **සාමාන්‍ය script එකක් browser එක නවත්තනවා:** ඒක ඇවිත් run වෙනකම් page එක කියවන්නේ නැහැ (MDN). මේකට කියන්නේ parser blocking කියලා. උත්තරම නොදුන්න එකක් එක්ක, තත්පර තුනකට පස්සෙත් page එක හිස් (try කරලා බැලුවා).
- **ඔයාට ඒක හදන්න බැහැ:** ඒක වෙන company එකක server එකක් (general).
- **ඔයා test කරනකොට වේගවත්:** ඉතින් හෙමින් වෙනකම් කාටවත් තේරෙන්නේ නැහැ (general).

**උදාහරණය**

_Page එකේ පළවෙනි line එක_

```
<head>
  <script src=
    "https://reviews.example/w.js">
  </script>
</head>
<h1>Kettle</h1>  <!-- not shown -->
```

_Words to know:_ Third-party script, Parser blocking · _Message:_ Get the reviews script

---

### 2. Start without them · ඒක නැතුව පටන් ගන්න

**Watch:** Now the page asks for the script, but doesn’t wait (“here’s the page”). Kai sees the kettle straight away, and can buy it (“kettle and Buy ✓”). The Reviews site still hasn’t answered (“still no answer”), and it doesn’t matter.

**බලන්න:** දැන් page එක script එක ඉල්ලනවා, ඒත් ඒක එනකම් ඉන්නේ නැහැ (“මෙන්න page එක”). Kai ට එවෙලේම kettle එක පේනවා, ගන්නත් පුළුවන් (“kettle එකයි Buy එකයි ✓”). Reviews site එක තාම උත්තර දීලා නැහැ (“තාම උත්තරයක් නැහැ”), ඒත් කමක් නැහැ.

#### Beginner

**In simple words**

Start eating! When Uncle comes, there’ll be a plate for him.

**Like in real life**

A train that leaves on time, even if somebody’s late.

**සරලව කිව්වොත්**

කන්න පටන් ගන්න! මාමා ආවම, මාමාට පිඟානක් තියලා තියෙනවනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුහරි පරක්කු වුණත්, වෙලාවට පිටත් වෙන කෝච්චියක්.

#### Advanced

**How it works**

- **async and defer both let the page show** (tried out), and web.dev says to use one of them for any script like this.
- **But defer still held up DOMContentLoaded, and async held up load** (tried out). Code of yours that waits for those wouldn’t start.
- **Added after load,** it held up nothing (tried out).
- **Or keep your own copy of it,** though it can go out of date (web.dev).

**Example**

_If the script never comes_

```
             page   ready   load
plain        no     no      no
defer        yes    no      no
async        yes    yes     no
after load   yes    yes     yes

ready = DOMContentLoaded
```

**මෙය වැඩ කරන හැටි**

- **async සහ defer දෙකෙන්ම page එක පේනවා:** ඒක try කරලා බැලුවා. මේ වගේ හැම script එකකටම දෙකෙන් එකක් දාන්න කියලා web.dev කියනවා.
- **ඒත් defer එකෙන් DOMContentLoaded නැවතුණා, async එකෙන් load නැවතුණා:** ඒකත් try කරලා බැලුවා. ඒවා එනකම් ඉන්න ඔයාගේ code එක පටන් ගන්නේ නැහැ.
- **load එකට පස්සේ දැම්මම:** මුකුත් නැවතුණේ නැහැ (try කරලා බැලුවා).
- **නැත්නම් තමන්ගේම copy එකක් තියාගන්න:** ඒත් ඒක පරණ වෙන්න පුළුවන් (web.dev).

**උදාහරණය**

_Script එක ආවේම නැත්නම්_

```
             page   ready   load
plain        no     no      no
defer        yes    no      no
async        yes    yes     no
after load   yes    yes     yes

ready = DOMContentLoaded
```

_Words to know:_ Third-party script · _Message:_ Get the reviews script

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                    | සිංහල                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web page                                                                                                                                   | Web page                                                                                                                                  |
| Simple summary    | Kai, who’s a long way from the shops, and has a lot to carry home.                                                                         | කඩවල් වලට ගොඩක් දුර, ගෙනියන්න බඩුත් ගොඩක් තියෙන Kai.                                                                                               |
| Like in real life | Like someone planning a shopping trip along a bumpy road.                                                                                  | වලවල් තියෙන පාරක, කඩේ යන ගමනක් plan කරන කෙනෙක් වගේ.                                                                                           |
| What it does      | Asks for what it needs; Shows what has arrived, even if some is missing                                                                    | ඕනේ දේවල් ඉල්ලනවා; සමහර ඒවා නැති වුණත්, ආපු ඒවා පෙන්නනවා                                                                                         |
| Talks to          | Bus Wi-Fi; Mobile network                                                                                                                  | Bus Wi-Fi; Mobile network                                                                                                                 |
| Technical summary | The kettle’s page, on Kai’s phone. It decides what to ask for, in what order, how long to wait, and what to show when something’s missing. | Kai ගේ phone එකේ තියෙන, kettle එකේ page එක. ඉල්ලන්නේ මොනවද, මොන පිළිවෙලටද, කොච්චර වෙලා ඉන්නවද, මොනවා හරි නැත්නම් පෙන්නන්නේ මොකක්ද කියලා තීරණය කරන්නේ මේක. |
| How it works      | It asks for the important parts first and together, sets a limit on each one, and tries again when the network comes back.                 | වැදගත් දේවල් මුලින්ම, එකට ඉල්ලනවා. හැම එකකටම කාල සීමාවක් දානවා. Network එක ආපහු ආවම ආයෙත් try කරනවා.                                                |
| Responsibilities  | Ask for little, in the right order; Cope when a part fails                                                                                 | අඩුවෙන්, හරි පිළිවෙලට ඉල්ලන්න; කොටසක් fail වුණත් වැඩ කරන්න                                                                                           |
| Inputs            | Answers from the three servers; Changes in the network                                                                                     | Servers තුනෙන් එන උත්තර; Network එකේ වෙනස්කම්                                                                                                  |
| Outputs           | Requests; Kai’s video, in pieces                                                                                                           | Requests; Kai ගේ video එක, කෑලි වලින්                                                                                                        |
| Examples          | ready to buy ✓; kettle ✓, reviews ✗                                                                                                        | ගන්න ලෑස්තියි ✓; kettle ✓, reviews ✗                                                                                                          |
| Advantages        | Useful even on a bad network                                                                                                               | නරක network එකක වුණත් ප්‍රයෝජනවත්                                                                                                             |
| Limitations       | Can’t tell a slow network from a broken one without trying                                                                                 | යවලා බලන්නේ නැතුව, හෙමින්ද කැඩිලද කියලා කියන්න බැහැ                                                                                               |
| Technologies      | Any modern browser                                                                                                                         |                                                                                                                                           |

### Bus Wi-Fi (wifi)

|                   | English                                                                                                                       | සිංහල                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Kind              | Network                                                                                                                       | Network                                                                                                               |
| Simple summary    | The bumpy road.                                                                                                               | වලවල් තියෙන පාර.                                                                                                        |
| Like in real life | Like a drinking straw that may be too long, too thin, or have a hole in it.                                                   | දිග වැඩි, හීනි වැඩි, නැත්නම් හිලක් තියෙන straw එකක් වගේ.                                                                         |
| What it does      | Carries everything there and back; Sometimes loses something                                                                  | ඔක්කොම එහාට මෙහාට ගෙනියනවා; සමහර වෙලාවට දෙයක් නැති කරගන්නවා                                                                |
| Talks to          | Kai’s page; Photo server; Shop server; Reviews site                                                                           | Kai’s page; Photo server; Shop server; Reviews site                                                                   |
| Technical summary | A network that’s slow, narrow or unreliable, and can be all three at once. It looks connected even when nothing gets through. | හෙමින්, පටු, නැත්නම් විශ්වාස කරන්න බැරි network එකක්. තුනම එකපාර වෙන්නත් පුළුවන්. මුකුත් යන්නේ නැති වුණත්, connect වෙලා වගේ පේනවා.           |
| How it works      | The phone is connected to the bus, and the bus to the internet. If the second part fails, the phone still looks connected.    | Phone එක bus එකට connect වෙලා, bus එක internet එකට connect වෙලා. දෙවෙනි කොටස කැඩුණත්, phone එකට පේන්නේ connect වෙලා කියලා. |
| Responsibilities  | Carry requests and answers                                                                                                    | Requests සහ උත්තර ගෙනියන්න                                                                                               |
| Inputs            | Requests from Kai’s page                                                                                                      | Kai’s page එකෙන් එන requests                                                                                           |
| Outputs           | Requests to the three servers                                                                                                 | Servers තුනට යන requests                                                                                               |
| Examples          | long: 0.4 s for a word; tunnel ✗                                                                                              | දිගයි: වචනෙකට 0.4 s; tunnel ✗                                                                                           |
| Advantages        | Often free                                                                                                                    | ගොඩක් වෙලාවට නොමිලේ                                                                                                     |
| Limitations       | Shared by the whole bus; Goes when Kai gets off                                                                               | මුළු bus එකම බෙදාගන්නවා; Kai බැස්සම නැති වෙනවා                                                                             |
| Technologies      | Wi-Fi                                                                                                                         |                                                                                                                       |

### Mobile network (mobile)

|                   | English                                                                                                                           | සිංහල                                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Kind              | Network                                                                                                                           | Network                                                                                                    |
| Simple summary    | The path across the field.                                                                                                        | වෙල මැදින් යන අඩි පාර.                                                                                        |
| Like in real life | Like the other way home, when the road’s closed.                                                                                  | පාර වහලා තියෙනකොට, ගෙදර යන අනිත් පාර වගේ.                                                                     |
| What it does      | Takes over when the Wi-Fi goes                                                                                                    | Wi-Fi එක ගියාම වැඩේ භාරගන්නවා                                                                                |
| Talks to          | Kai’s page; Shop server                                                                                                           | Kai’s page; Shop server                                                                                    |
| Technical summary | The network the phone moves to when the Wi-Fi goes. It gives the phone a different address, so connections have to be made again. | Wi-Fi එක ගියාම phone එක මාරු වෙන network එක. Phone එකට අලුත් address එකක් දෙන නිසා, connections ආයෙත් හදන්න වෙනවා. |
| How it works      | The phone moves over by itself. Requests that were on their way are usually lost, so the page has to ask again.                   | Phone එක ඉබේම මාරු වෙනවා. යමින් තිබ්බ requests ගොඩක් වෙලාවට නැති වෙනවා, ඉතින් page එකට ආයෙත් ඉල්ලන්න වෙනවා.            |
| Responsibilities  | Carry requests and answers, away from the bus                                                                                     | Bus එකෙන් එළියේදී requests සහ උත්තර ගෙනියන්න                                                                     |
| Inputs            | Requests from Kai’s page                                                                                                          | Kai’s page එකෙන් එන requests                                                                                |
| Outputs           | Requests to the Shop server                                                                                                       | Shop server එකට යන requests                                                                                |
| Examples          | connected ✓                                                                                                                       | connect වුණා ✓                                                                                              |
| Advantages        | Works in more places than the Wi-Fi                                                                                               | Wi-Fi එකට වඩා ගොඩක් තැන් වල වැඩ                                                                              |
| Limitations       | Can cost money; Changes from one moment to the next                                                                               | සල්ලි යන්න පුළුවන්; මොහොතෙන් මොහොතට වෙනස් වෙනවා                                                                    |
| Technologies      | 4G, 5G                                                                                                                            |                                                                                                            |

### Photo server (photos)

|                   | English                                                                                          | සිංහල                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| Kind              | Server for pictures                                                                              | Pictures වලට server එක                                           |
| Simple summary    | The shop with the heaviest things to carry.                                                      | බරම බඩු තියෙන කඩේ.                                                 |
| Like in real life | Like a piano shop that sells toy pianos too.                                                     | Toy pianos ත් විකුණන, piano කඩයක් වගේ.                               |
| What it does      | Has every photo, big and small                                                                   | හැම photo එකක්ම තියෙනවා, ලොකු පොඩි දෙකම                              |
| Talks to          | Bus Wi-Fi                                                                                        | Bus Wi-Fi                                                        |
| Technical summary | Serves the shop’s photos, usually from a CDN, in several sizes.                                  | Shop එකේ photos එක එක sizes වලින් දෙනවා, ගොඩක් වෙලාවට CDN එකකින්.     |
| How it works      | The page asks for the size it needs. A small photo can be a fraction of the weight of a big one. | Page එක ඕනේ size එක ඉල්ලනවා. පොඩි photo එකක බර, ලොකු එකකින් ටිකක් විතරයි. |
| Responsibilities  | Serve photos in the right size                                                                   | හරි size එකේ photos දෙන්න                                          |
| Inputs            | Requests for photos                                                                              | Photos වලට එන requests                                           |
| Outputs           | Photos                                                                                           | Photos                                                           |
| Examples          | photo: 400 KB; photo: 60 KB                                                                      | photo: 400 KB; photo: 60 KB                                      |
| Advantages        | Can send exactly what’s needed                                                                   | ඕනේ දේම යවන්න පුළුවන්                                                |
| Limitations       | Photos are often the heaviest part of a page                                                     | ගොඩක් වෙලාවට page එකක බරම කොටස photos                             |
| Technologies      | A CDN, or an image service                                                                       |                                                                  |

### Shop server (server)

|                   | English                                                                                                       | සිංහල                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                    | Web server                                                                          |
| Simple summary    | The shop with the bread.                                                                                      | පාන් තියෙන කඩේ.                                                                       |
| Like in real life | Like the shop you really can’t do without.                                                                    | නැතුවම බැරි කඩේ වගේ.                                                                  |
| What it does      | Has the kettle, its price and the Buy button; Receives Kai’s video                                            | Kettle එක, price එක, Buy button එක තියෙන්නේ මෙතන; Kai ගේ video එක ගන්නවා               |
| Talks to          | Bus Wi-Fi; Mobile network                                                                                     | Bus Wi-Fi; Mobile network                                                           |
| Technical summary | Serves the kettle, its price and the Buy button: the parts that the page can’t do without.                    | Kettle එක, ඒකේ price එක, Buy button එක දෙනවා. Page එකට නැතුවම බැරි කොටස් ඒවා.          |
| How it works      | It answers the page’s requests. It also keeps the pieces of a video as they arrive, and says how much it has. | Page එකේ requests වලට උත්තර දෙනවා. Video එකක කෑලි එනකොට තියාගෙන, කොච්චර ආවද කියලත් කියනවා. |
| Responsibilities  | Serve the important parts; Remember how far an upload got                                                     | වැදගත් කොටස් දෙන්න; Upload එකක් කොච්චර ආවද කියලා මතක තියාගන්න                               |
| Inputs            | Requests; Pieces of a video                                                                                   | Requests; Video එකක කෑලි                                                             |
| Outputs           | The kettle and its price; How much has arrived                                                                | Kettle එකයි ඒකේ price එකයි; කොච්චර ආවද කියන එක                                          |
| Examples          | price and Buy: first; 3 MB so far                                                                             | price, Buy: මුලින්ම; දැනට 3 MB                                                         |
| Advantages        | The shop’s own, so the shop can mend it                                                                       | Shop එකේම එකක්, ඉතින් shop එකටම හදාගන්න පුළුවන්                                            |
| Limitations       | Can’t make the road any better                                                                                | පාර හොඳ කරන්න බැහැ                                                                   |
| Technologies      | Any web server                                                                                                |                                                                                     |

### Reviews site (reviews)

|                   | English                                                                                                  | සිංහල                                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Kind              | Another company’s server                                                                                 | වෙන company එකක server එකක්                                                                                         |
| Simple summary    | Uncle, who’s nice to have, but sometimes late.                                                           | මාමා. ඉන්නවා නම් හොඳයි, ඒත් සමහර වෙලාවට පරක්කුයි.                                                                         |
| Like in real life | Like a guest. Dinner can start without one.                                                              | ගෙදරට එන අමුත්තෙක් වගේ. ඒ කෙනා නැතුවත් කෑම කන්න පුළුවන්.                                                                    |
| What it does      | Has what people say about the kettle                                                                     | Kettle එක ගැන කට්ටිය කියන දේවල් තියෙනවා                                                                                 |
| Talks to          | Bus Wi-Fi                                                                                                | Bus Wi-Fi                                                                                                          |
| Technical summary | Another company’s service. The shop can’t mend it or speed it up, so the page mustn’t depend on it.      | වෙන company එකක service එකක්. Shop එකට ඒක හදන්නවත් වේගවත් කරන්නවත් බැහැ, ඉතින් page එක ඒක උඩ රඳා පවතින්න හොඳ නැහැ.           |
| How it works      | The page loads its script or calls its API. If it’s slow or broken, the page should carry on without it. | Page එක ඒකේ script එක load කරනවා, නැත්නම් ඒකේ API එකට කතා කරනවා. ඒක හෙමින් නම්, කැඩිලා නම්, page එක ඒක නැතුව දිගටම යන්න ඕනේ. |
| Responsibilities  | Serve the reviews                                                                                        | Reviews දෙන්න                                                                                                       |
| Inputs            | Requests for reviews, or for its script                                                                  | Reviews වලට, නැත්නම් script එකට එන requests                                                                          |
| Outputs           | Reviews, a script or an error                                                                            | Reviews, script එකක්, නැත්නම් error එකක්                                                                               |
| Examples          | 503 ✗; still no answer                                                                                   | 503 ✗; තාම උත්තරයක් නැහැ                                                                                             |
| Advantages        | The shop doesn’t have to build it                                                                        | Shop එකට ඒක හදන්න ඕනේ නැහැ                                                                                          |
| Limitations       | Out of the shop’s control                                                                                | Shop එකට ඒක පාලනය කරන්න බැහැ                                                                                        |
| Technologies      | Third-party widgets and APIs                                                                             |                                                                                                                    |

## Words to know

| Term               | English                                                                       | සිංහල                                                                     |
| ------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Lie-fi             | A connection that looks as if it’s working, when nothing gets through.        | වැඩ කරනවා වගේ පේන, ඒත් මුකුත් යන්නේ නැති connection එකක්.                       |
| Captive portal     | The sign-in page that some Wi-Fi shows before it lets you onto the internet.  | Internet එකට යන්න දෙන්න කලින්, සමහර Wi-Fi පෙන්නන sign-in page එක.             |
| Latency            | How long it takes for a message to get there and back, however small it is.   | Message එකක් කොච්චර පොඩි වුණත්, ඒක ගිහින් එන්න යන වෙලාව.                          |
| Bandwidth          | How much a network can carry at once.                                         | Network එකකට එකපාර ගෙනියන්න පුළුවන් ප්‍රමාණය.                                  |
| Packet loss        | Little parts of a message going missing on the way, and being sent again.     | Message එකක පොඩි කෑලි යන ගමන් නැති වෙලා, ආයෙත් යවන්න වෙන එක.                   |
| Round trip         | The journey of a request to the server, and of its answer back.               | Request එකක් server එකට ගිහින්, උත්තරය ආපහු එන මුළු ගමන.                         |
| Request waterfall  | Requests that can’t start until the ones before them have finished.           | කලින් ඒවා ඉවර වෙනකම් පටන් ගන්න බැරි requests පෙළක්.                             |
| Save-Data          | A browser’s way of saying that this person would like less to download.       | මේ කෙනා අඩුවෙන් download කරන්න කැමතියි කියලා browser එක කියන විදිහ.               |
| Lazy loading       | Not fetching something until it’s nearly needed.                              | දෙයක් ඕනේ වෙන්න ළං වෙනකම්, ඒක ගේන්නේ නැතුව ඉන්න එක.                            |
| Fetch priority     | A hint that tells the browser which files matter more, and which matter less. | වැදගත් files මොනවද, එච්චර වැදගත් නැති ඒවා මොනවද කියලා browser එකට දෙන ඉඟියක්.   |
| Partial failure    | One part not working while the others do.                                     | අනිත් කොටස් වැඩ කරද්දි, එක කොටසක් වැඩ නොකරන එක.                                |
| Resumable upload   | An upload that carries on from where it was cut off.                          | නැවතුණ තැන ඉඳන් දිගටම යවන්න පුළුවන් upload එකක්.                                 |
| Range request      | A request for one part of a file, such as the rest of a download.             | File එකක කොටසක් විතරක් ඉල්ලන request එකක්, download එකක ඉතුරු ටික වගේ.           |
| Network handover   | A device moving from one network to another, such as from Wi-Fi to mobile.    | Device එකක් එක network එකකින් තව එකකට මාරු වෙන එක, Wi-Fi ඉඳන් mobile වලට වගේ. |
| Throttling         | Making a network slow on purpose, to see how a page copes.                    | Page එකක් වැඩ කරන විදිහ බලන්න, network එක හිතලම හෙමින් කරන එක.                  |
| Third-party script | A script on your page that comes from another company’s server.               | වෙන company එකක server එකකින් ඔයාගේ page එකට එන script එකක්.                |
| Parser blocking    | Making the browser stop reading the page until a script has arrived and run.  | Script එකක් ඇවිත් run වෙනකම්, page එක කියවන එක browser එක නවත්තන එක.           |

## Message captions

| Message      | English                            | සිංහල                        |
| ------------ | ---------------------------------- | --------------------------- |
| ping         | Are you there?                     | ඉන්නවද?                      |
| get-kettle   | Get the kettle                     | Kettle එක දෙන්න              |
| get-another  | Get another kettle                 | තව kettle එකක් දෙන්න          |
| get-price    | Get the price                      | Price එක දෙන්න               |
| get-stock    | Is it in stock?                    | Stock එකේ තියෙනවද?           |
| get-delivery | When can it be delivered?          | ගෙනත් දෙන්න පුළුවන් කවද්ද?        |
| get-photo    | Get the big photo                  | ලොකු photo එක දෙන්න           |
| get-small    | Get the small photo                | පොඩි photo එක දෙන්න           |
| get-reviews  | Get the reviews                    | Reviews දෙන්න                |
| get-script   | Get the reviews script             | Reviews script එක දෙන්න      |
| piece        | A piece of Kai’s video             | Kai ගේ video එකේ කෑල්ලක්      |
| how-much     | How much of the video did you get? | Video එකෙන් කොච්චර ආවද?       |
| so-far       | 3 MB so far                        | දැනට 3 MB                   |
| ok-kettle    | The kettle                         | Kettle එක                   |
| ok-price     | The price                          | Price එක                    |
| ok-stock     | Seven in stock                     | Stock එකේ හතක් තියෙනවා        |
| ok-delivery  | In two days                        | දවස් දෙකකින්                   |
| ok-reviews   | The reviews                        | Reviews ටික                  |
| ok-photo     | The big photo                      | ලොකු photo එක                |
| ok-small     | The small photo                    | පොඩි photo එක                |
| ok-page      | The kettle’s page                  | Kettle එකේ page එක          |
| broken       | The Reviews site is broken         | Reviews site එක කැඩිලා       |
| no-network   | The error when the network goes    | Network එක ගියාම එන error එක |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                 | සිංහල                 |
| ------------- | ----------------------- | -------------------- |
| connected     | connected ✓             | connect වුණා ✓        |
| waiting       | still waiting…          | තාම බලාගෙන…          |
| heard-nothing | heard nothing           | මුකුත් ආවේ නැහැ         |
| cant-reach    | can’t reach the shop    | shop එකට යන්න බැහැ    |
| long          | long: 0.4 s for a word  | දිගයි: වචනෙකට 0.4 s    |
| narrow        | narrow: 8 s for a photo | පටුයි: photo එකට 8 s   |
| bumpy         | bumpy: one got lost     | වලවල්: එකක් වැටුණා      |
| at-last       | here at last ✓          | අන්තිමට ආවා ✓          |
| one-by-one    | one by one: 1.7 s       | එකින් එක: 1.7 s        |
| four-at-once  | four at once            | හතරම එකපාර           |
| together      | together: 0.4 s ✓       | එකට: 0.4 s ✓         |
| photo-400     | photo: 400 KB           | photo: 400 KB        |
| three-secs    | 3.3 seconds…            | තත්පර 3.3…            |
| photo-60      | photo: 60 KB            | photo: 60 KB         |
| half-sec      | 0.5 seconds ✓           | තත්පර 0.5 ✓           |
| stuck-behind  | price: stuck behind     | price: හිරවෙලා        |
| first         | price and Buy: first    | price, Buy: මුලින්ම     |
| ready         | ready to buy ✓          | ගන්න ලෑස්තියි ✓          |
| second        | photos: second          | photos: දෙවෙනියට      |
| last          | reviews: last           | reviews: අන්තිමට       |
| broken        | 503 ✗                   | 503 ✗                |
| nothing       | nothing to show ✗       | මුකුත් නැහැ ✗           |
| kettle-ok     | kettle ✓, reviews ✗     | kettle ✓, reviews ✗  |
| video         | video: 5 MB             | video: 5 MB          |
| tunnel        | tunnel ✗                | tunnel ✗             |
| so-far        | 3 MB so far             | දැනට 3 MB            |
| to-go         | only 2 MB to go         | තව 2 MB විතරයි         |
| got-video     | 5 MB: got it ✓          | 5 MB: ලැබුණා ✓        |
| gone          | gone ✗                  | ගියා ✗                |
| lost          | lost: try again         | නැති වුණා: ආයෙත්        |
| heres-kettle  | here’s the kettle       | මෙන්න kettle එක       |
| got-kettle    | got it ✓                | ලැබුණා ✓              |
| office        | office: 0.03 s ✓        | office: 0.03 s ✓     |
| long-narrow   | long and narrow         | දිගයි, පටුයි             |
| seventeen-bad | 17 seconds ✗            | තත්පර 17 ✗            |
| on-purpose    | slow, on purpose        | හිතලම හෙමින්            |
| seventeen     | 17 seconds              | තත්පර 17              |
| lighter       | 2 MB → 300 KB           | 2 MB → 300 KB        |
| three         | 3 seconds ✓             | තත්පර 3 ✓             |
| heres-page    | here’s the page         | මෙන්න page එක         |
| no-answer     | no answer               | උත්තරයක් නැහැ          |
| blank         | a blank page ✗          | හිස් page එකක් ✗        |
| kettle-buy    | kettle and Buy ✓        | kettle එකයි Buy එකයි ✓ |
| still-none    | still no answer         | තාම උත්තරයක් නැහැ      |
