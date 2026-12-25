# Graceful Degradation module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/graceful-degradation/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [graceful-degradation.md](graceful-degradation.md).

---

## Main path

## What must stay on · නිවෙන්න බැරි දේවල්

### 1. All or nothing · ඔක්කොම, නැත්නම් මුකුත් නැහැ

**Watch:** It’s sale day, and Ideas is down (“down ✗”). The Shop API asks everybody, and one answer is missing, so it gives up (“one missing: stop ✗”). Kai gets an error page (“shop closed? ✗”), although Checkout is ready and has nothing to do (“open, but nobody comes”). The next time, the Shop API carries on without the ideas (“fine without ideas”), and Kai can buy the kettle (“kettle and Buy ✓”).

**බලන්න:** අද sale දවස, ඒත් Ideas වැඩ නැහැ (“වැඩ නැහැ ✗”). Shop API එක හැමෝගෙන්ම අහනවා, එක උත්තරයක් අඩුයි, ඉතින් ඒක අතාරිනවා (“එකක් අඩුයි: නවත්තනවා ✗”). Kai ට එන්නේ error page එකක් (“කඩේ වහලද? ✗”). ඒත් Checkout ලෑස්ති වෙලා නිකන් ඉන්නවා (“ඇරලා, කවුරුත් නැහැ”). ඊළඟ පාර Shop API එක ideas නැතුවම ඉස්සරහට යනවා (“ideas නැතත් කමක් නැහැ”), Kai ට kettle එක ගන්න පුළුවන් (“kettle එකයි Buy එකයි ✓”).

#### Beginner

**In simple words**

The power’s gone! There’s one small battery at home, and it can’t run everything. Do you sit in the dark because the TV won’t work? No! You plug in a lamp and the fridge, and you have a nice evening.

**Like in real life**

The lift is broken, but the library doesn’t close. It has stairs.

**සරලව කිව්වොත්**

Current එක ගියා! ගෙදර තියෙන්නේ පොඩි battery එකක් විතරයි, ඒකෙන් හැම දෙයක්ම වැඩ කරවන්න බැහැ. TV එක වැඩ නැහැ කියලා කළුවරේ ඉන්නවද? නැහැ! Lamp එකකුයි fridge එකයි plug කරලා, හවස සතුටින් ගත කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lift එක කැඩුණා කියලා library එක වහන්නේ නැහැ. පඩිපෙළක් තියෙනවනේ.

#### Advanced

**How it works**

- **Graceful degradation:** when a part fails, the rest does less, but it keeps doing what matters most.
- **“All or nothing” adds up the bad luck.** If a page needs five services, and each of them works 99.9 % of the time, all five work together only 99.5 % of the time. That’s about three and a half hours of errors a month, instead of 43 minutes (general).
- **Two questions for each part:** can people still do what they came for without it? And does the page know how to go on without it?
- **AWS uses the same example:** if one system behind a shop’s page fails, show everything else, and not an error page (AWS docs).
- **It’s not the same as a fallback.** Fallback UI is about what stands in the empty place. This module is about which places may be empty.

**Example**

_Must come, and may come_

```
// all or nothing
const [kettle, ideas] =
  await Promise.all([
    getKettle(), getIdeas()]);

// the kettle must come, the ideas may
const [kettle, ideas] =
  await Promise.all([
    getKettle(),
    getIdeas().catch(() => [])]);
```

**මෙය වැඩ කරන හැටි**

- **Graceful degradation කියන්නේ මේකටයි:** කොටසක් fail වුණාම ඉතුරු ටික කරන දේවල් අඩු වෙනවා, ඒත් වැදගත්ම දේ දිගටම කරනවා.
- **“ඔක්කොම, නැත්නම් මුකුත් නැහැ” කිව්වම අවාසනාවත් එකතු වෙනවා:** Page එකකට services පහක් ඕනේ, හැම එකක්ම වෙලාවෙන් 99.9 % ක් වැඩ කියලා හිතන්න. පහම එකට වැඩ කරන්නේ 99.5 % ක් විතරයි. ඒ කියන්නේ මාසෙකට errors විනාඩි 43ක් වෙනුවට පැය තුනහමාරක් විතර (general).
- **හැම කොටසක් ගැනම ප්‍රශ්න දෙකයි:** මේක නැතුව, මිනිස්සුන්ට ආපු වැඩේ කරගන්න පුළුවන්ද? මේක නැතුව ඉස්සරහට යන හැටි page එක දන්නවද?
- **AWS එකෙත් තියෙන්නේ මේ උදාහරණෙම:** Shop එකක page එකට ඕනේ එක system එකක් fail වුණොත්, error page එකක් නෙවෙයි, ඉතුරු ඔක්කොම පෙන්නන්න (AWS docs).
- **Fallback එකක් කියන්නේ වෙන දෙයක්:** Fallback UI module එකේ තියෙන්නේ හිස් තැනට දාන දේ ගැන. මේකේ තියෙන්නේ හිස් වෙන්න පුළුවන් තැන් මොනවද කියන එක.

**උදාහරණය**

_එන්නම ඕනේ එකයි, ආවොත් හොඳ එකයි_

```
// all or nothing
const [kettle, ideas] =
  await Promise.all([
    getKettle(), getIdeas()]);

// the kettle must come, the ideas may
const [kettle, ideas] =
  await Promise.all([
    getKettle(),
    getIdeas().catch(() => [])]);
```

_Words to know:_ Graceful degradation, Dependency · _Message:_ Out of order right now

---

### 2. The fridge before the TV · TV එකට කලින් fridge එක

**Watch:** On a quiet day, the shop’s people look at the page and ask one question (“what’s Kai here for?”). Kai is here to buy a kettle. So the Shop API and Checkout must always work (“must work”). The reviews help Kai to choose (“should work”). The ideas are nice (“nice to have”). They write it down, before anything’s broken (“the list, for later”).

**බලන්න:** සාමාන්‍ය දවසක shop එකේ අය page එක දිහා බලලා එක ප්‍රශ්නයක් අහනවා (“Kai ආවේ මොකටද?”). Kai ආවේ kettle එකක් ගන්න. ඉතින් Shop API එකයි Checkout එකයි හැම වෙලේම වැඩ කරන්න ඕනේ (“වැඩ කරන්නම ඕනේ”). තෝරගන්න reviews උදව් වෙනවා (“වැඩ කළොත් හොඳයි”). Ideas තිබ්බොත් ලස්සනයි (“තිබ්බොත් ලස්සනයි”). මුකුත් කැඩෙන්න කලින්ම මේ අය ඒක ලියලා තියාගන්නවා (“list එක, පස්සෙට”).

#### Beginner

**In simple words**

Before the next power cut, the family makes a list. The fridge? Yes, or the milk goes bad. A lamp? Yes, please. The TV? It can wait. It’s much easier to decide while the lights are still on!

**Like in real life**

A hospital’s emergency power. It’s for the operating room first, and not for the coffee machine.

**සරලව කිව්වොත්**

ඊළඟ පාර current එක යන්න කලින් ගෙදර අය list එකක් හදනවා. Fridge එක? ඕනේ, නැත්නම් කිරි නරක් වෙනවා. Lamp එකක්? ඕනේ. TV එක? ඒකට ඉන්න පුළුවන්. Lights පත්තු වෙලා තියෙද්දී තීරණය කරන එක ගොඩක් ලේසියි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්පිරිතාලෙක generator එක. ඒක මුලින්ම දෙන්නේ operating theatre එකට, coffee machine එකට නෙවෙයි.

#### Advanced

**How it works**

- **Start with the people, not with the services.** What did they come to do? Everything on that path must work, also the parts that nobody sees, like signing in (general).
- **It depends on the page.** Reviews are an extra next to the Buy button. On the page “My reviews”, they’re the main thing (general).
- **Decide before you need it.** You can only do less if you know which work can be left out (Google SRE). In the middle of an outage, everything looks important (general).
- **Google writes it on each request:** four levels, from the most critical to the one that may be dropped first (Google SRE).
- **If everything “must work”, there’s no list.** Ask what you’d switch off if you had to choose one thing now (general).

**Example**

_The list, made on a quiet day_

```
               without it…
price, Buy     no sale      must
signing in     no sale      must
reviews        harder       should
ideas          a bit dull   nice
3D kettle      a photo      nice
```

**මෙය වැඩ කරන හැටි**

- **පටන් ගන්න ඕනේ මිනිස්සුන්ගෙන්, services වලින් නෙවෙයි:** ඒ අය ආවේ මොකක් කරන්නද? ඒ පාරේ තියෙන හැම දෙයක්ම වැඩ කරන්න ඕනේ. Sign in වෙන එක වගේ කාටවත් නොපෙනෙන ඒවත් එහෙමයි (general).
- **ඒක page එක අනුව වෙනස් වෙනවා:** Buy button එක ළඟදී reviews කියන්නේ අමතර දෙයක්. “My reviews” page එකේදී ප්‍රධාන දේ ඒක තමයි (general).
- **ඕනේ වෙන්න කලින් තීරණය කරන්න:** අතාරින්න පුළුවන් වැඩ මොනවද කියලා දන්නවා නම් විතරයි, වැඩ අඩු කරන්න පුළුවන් (Google SRE). හැම දෙයක්ම කැඩිලා තියෙද්දී හැම එකක්ම වැදගත් වගේ පේනවා (general).
- **Google එකේ හැම request එකකම මේක ලියලා තියෙනවා:** Levels හතරක් තියෙනවා, වැදගත්ම එකේ ඉඳන් මුලින්ම අතාරින්න පුළුවන් එක වෙනකම් (Google SRE).
- **හැම දෙයක්ම “වැඩ කරන්නම ඕනේ” නම්, ඒක list එකක් නෙවෙයි:** දැන්ම එකක් නිවන්න වුණොත් නිවන්නේ මොකක්ද කියලා අහන්න (general).

**උදාහරණය**

_සාමාන්‍ය දවසක හදපු list එක_

```
               without it…
price, Buy     no sale      must
signing in     no sale      must
reviews        harder       should
ideas          a bit dull   nice
3D kettle      a photo      nice
```

_Words to know:_ Core feature · _Message:_ What must work, and what can wait

---

### 3. The hidden wire · හැංගිච්ච wire එක

**Watch:** Ideas doesn’t answer today (“no answer…”). It’s only nice to have, so nobody worries. Kai presses Buy (“pressed Buy”). But somebody once added a gift idea to the receipt. So Checkout asks Ideas, and waits (“waiting for Ideas…”). Kai can’t buy anything (“Buy is stuck ✗”). Then Checkout learns to wait for a moment only (“0.3 s, then go on”), and the kettle is sold without any ideas (“it’s mine ✓”).

**බලන්න:** අද Ideas එකෙන් උත්තරයක් නැහැ (“උත්තරයක් නැහැ…”). ඒක තිබ්බොත් ලස්සන දෙයක් විතරයි, ඉතින් කවුරුත් බය වෙන්නේ නැහැ. Kai Buy ඔබනවා (“Buy එබුවා”). ඒත් කවුරුහරි කාලෙකට කලින් receipt එකට තෑගි idea එකක් එකතු කරලා. ඉතින් Checkout එක Ideas එකෙන් අහලා, බලාගෙන ඉන්නවා (“Ideas එනකම් ඉන්නවා…”). Kai ට මුකුත් ගන්න බැහැ (“Buy එක හිර වුණා ✗”). ඊට පස්සේ Checkout එක පොඩ්ඩක් විතරක් ඉන්න ඉගෙනගන්නවා (“තත්පර 0.3යි, යනවා”). Ideas නැතුවම kettle එක විකිණෙනවා (“ඒක මගේ ✓”).

#### Beginner

**In simple words**

You switch off the TV to save the battery. Oh no, the lamp goes out as well! Somebody had plugged the lamp into the back of the TV. Nobody knew! So you give the lamp a plug of its own.

**Like in real life**

You can’t bake the cake because the recipe is on the phone, and the phone’s battery is empty.

**සරලව කිව්වොත්**

Battery එක ඉතුරු කරගන්න TV එක නිවනවා. අයියෝ, lamp එකත් නිවුණා! කවුරුහරි lamp එක TV එකේ පිටිපස්සට plug කරලා. කවුරුත් ඒක දැනගෙන හිටියේ නැහැ! ඉතින් lamp එකට තමන්ගේම plug එකක් දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cake එක හදන්න බැහැ. Recipe එක තියෙන්නේ phone එකේ, phone එකේ battery එක බැහැලා.

#### Advanced

**How it works**

- **A list isn’t enough.** The code decides what’s really needed. If Buy waits for an extra, then the extra is a must-have, whatever the list says.
- **Hard and soft.** With a hard dependency, you fail when it fails. With a soft one, you go on without it. The work is to turn hard ones into soft ones (AWS docs).
- **Being silent is worse than being down.** With Ideas down, Buy took 0.02 seconds. With Ideas silent, it took 5, although the error was caught. A limit of 0.3 seconds fixed it (tried out).
- **Test both.** Switch each extra off, and then let it never answer. The main thing must still work (Google SRE).
- **Even better:** sell the kettle first, and ask for the ideas afterwards (general).

**Example**

_Buy doesn’t wait for the ideas_

```
async function buy(order) {
  await pay(order); // must work

  const ideas = await getIdeas({
    signal: AbortSignal.timeout(300),
  }).catch(() => []); // may fail

  return { paid: true, ideas };
}
```

**මෙය වැඩ කරන හැටි**

- **List එකක් විතරක් මදි:** ඇත්තටම ඕනේ මොනවද කියලා තීරණය කරන්නේ code එක. Buy එක අමතර දෙයක් එනකම් ඉන්නවා නම්, list එකේ මොනවා තිබ්බත්, ඒක නැතුවම බැරි දෙයක්.
- **Hard සහ soft:** Hard dependency එකක් fail වුණාම ඔයාත් fail වෙනවා. Soft එකක් නම්, ඒක නැතුව ඉස්සරහට යනවා. කරන්න තියෙන්නේ hard ඒවා soft කරන එක (AWS docs).
- **උත්තරයක් නොදී ඉන්න එක, වැඩ නැති එකටත් වඩා නරකයි:** Ideas වැඩ නැති වෙලාවේ Buy එකට ගියේ තත්පර 0.02යි. Ideas උත්තර නොදී හිටපු වෙලාවේ තත්පර 5ක් ගියා, error එක අල්ලගෙන තිබ්බත්. තත්පර 0.3ක සීමාවක් දැම්මම ඒක හරි ගියා (try කරලා බැලුවා).
- **දෙකම test කරන්න:** හැම අමතර දෙයක්ම නිවලා බලන්න, ඊට පස්සේ උත්තර නොදෙන්න සලස්සලා බලන්න. ප්‍රධාන දේ එතකොටත් වැඩ කරන්න ඕනේ (Google SRE).
- **ඊටත් වඩා හොඳයි:** මුලින් kettle එක විකුණලා, ideas ඉල්ලන්න ඊට පස්සේ (general).

**උදාහරණය**

_Ideas එනකම් Buy එක ඉන්නේ නැහැ_

```
async function buy(order) {
  await pay(order); // must work

  const ideas = await getIdeas({
    signal: AbortSignal.timeout(300),
  }).catch(() => []); // may fail

  return { paid: true, ideas };
}
```

_Words to know:_ Hard dependency, Soft dependency, Timeout · _Message:_ What else would Kai like?

---

## Switching off · නිවන හැටි

### 4. One step down · එක පඩියක් පහළට

**Watch:** On a good day, Ideas picks something for Kai (“chosen for Kai ✓”). Then it gets slow (“too slow to choose”), and the Shop API takes what everybody likes (“popular ones, then”). Then Ideas goes down (“down ✗”), and the Shop API leaves the box out (“no ideas today”). Kai’s old phone can’t show the kettle in 3D, either, so it shows a photo (“a photo, not 3D”). But the Buy button was there all the time (“selling all the time ✓”).

**බලන්න:** හොඳ දවසක Ideas එක Kai ටම කියලා දේවල් තෝරනවා (“Kai ටම තෝරපුවා ✓”). ඊට පස්සේ ඒක හෙමින් වෙනවා (“තෝරන්න හෙමින් වැඩියි”), ඉතින් Shop API එක හැමෝම කැමති දේවල් ගන්නවා (“එහෙනම් ජනප්‍රිය ඒවා”). ඊළඟට Ideas වැඩ නැති වෙනවා (“වැඩ නැහැ ✗”), Shop API එක ඒ box එක දාන්නේම නැහැ (“අද ideas නැහැ”). Kai ගේ පරණ phone එකට kettle එක 3D වලින් පෙන්නන්නත් බැහැ, ඉතින් photo එකක් පෙන්නනවා (“3D නෙවෙයි, photo එකක්”). ඒත් Buy button එක මේ හැම වෙලේම තිබ්බා (“දිගටම විකුණනවා ✓”).

#### Beginner

**In simple words**

The battery’s getting weaker. First, you turn the big lamp down a little. Then you use the small one. And then a torch. It gets less bright each time, but it’s never quite dark.

**Like in real life**

No bus today? Then you cycle. A flat tyre? Then you walk. You still get to school.

**සරලව කිව්වොත්**

Battery එක බහිනවා. මුලින් ලොකු lamp එක පොඩ්ඩක් අඩු කරනවා. ඊට පස්සේ පොඩි එක ගන්නවා. ඊටත් පස්සේ torch එකක්. හැම පාරම එළිය ටිකක් අඩුයි, ඒත් සම්පූර්ණයෙන්ම කළුවර වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අද bus නැද්ද? Bicycle එකෙන් යනවා. Tyre එකේ හුලං නැද්ද? පයින් යනවා. කොහොමහරි ඉස්කෝලෙට යනවා.

#### Advanced

**How it works**

- **There’s more than “on” and “off”.** Give people something simpler that costs less, such as results that are less exact, but quick (Google SRE).
- **Each step down has to need less than the one before.** A spare that needs the same broken service is no spare: see “The understudy’s ill, too” in Fallback UI.
- **The browser can be the weak part.** Ask whether it can do something (MDN), and not which browser it is (general). With WebGL switched off, the test page showed the photo (tried out). This app does the same: without 3D, each lesson has a flat drawing (this app).
- **Down or up?** Graceful degradation starts with everything and takes things away. Progressive enhancement starts with the simple page and adds to it. They often go well together (MDN).
- **Keep the stairs short.** Every step has to be built and tested, and simple is easier to understand on a bad day (Google SRE).

**Example**

_Three steps, and what’s always there_

```
           ideas          kettle
all well   for Kai        in 3D
one down   popular ones   a photo
two down   none           its name

always:    the price and Buy
```

**මෙය වැඩ කරන හැටි**

- **තියෙන්නේ “on” සහ “off” විතරක් නෙවෙයි:** වියදම අඩු, සරල දෙයක් දෙන්න. උදාහරණයකට, එච්චර හරියටම නැති, ඒත් ඉක්මනට එන results (Google SRE).
- **පහළට යන හැම පඩියකටම, කලින් එකට වඩා අඩුවෙන් ඕනේ වෙන්න ඕනේ:** කැඩිච්ච service එකම ඕනේ වෙන spare එකක්, spare එකක් නෙවෙයි. Fallback UI module එකේ “වෙනුවට එන කෙනාටත් අසනීපයි” බලන්න.
- **දුර්වල තැන browser එක වෙන්නත් පුළුවන්:** ඒකට මේක කරන්න පුළුවන්ද කියලා අහන්න (MDN), ඒක මොන browser එකද කියලා නෙවෙයි (general). WebGL නිවලා බැලුවම test page එක photo එක පෙන්නුවා (try කරලා බැලුවා). මේ app එකත් ඒකම කරනවා: 3D නැත්නම්, හැම පාඩමකටම පැතලි චිත්‍රයක් තියෙනවා (මේ app එක).
- **පහළටද, උඩටද?** Graceful degradation පටන් ගන්නේ ඔක්කොම තියාගෙන, ඊට පස්සේ අයින් කරනවා. Progressive enhancement පටන් ගන්නේ සරල page එකෙන්, ඊට පස්සේ එකතු කරනවා. ගොඩක් වෙලාවට දෙක එකට හොඳට යනවා (MDN).
- **පඩි ගාණ අඩුවෙන් තියාගන්න:** හැම පඩියක්ම හදන්නත්, test කරන්නත් ඕනේ. නරක දවසක තේරුම් ගන්න ලේසි සරල දේවල් (Google SRE).

**උදාහරණය**

_පඩි තුනයි, හැමදාම තියෙන දේයි_

```
           ideas          kettle
all well   for Kai        in 3D
one down   popular ones   a photo
two down   none           its name

always:    the price and Buy
```

_Words to know:_ Degraded mode, Feature detection, Progressive enhancement · _Message:_ The kettle, and what’s popular

---

### 5. The switch on the wall · බිත්තියේ switch එක

**Watch:** The ideas come out wrong today, and slow the whole shop down (“kettle → 9 kettles?”, “everything’s slow”). Nothing is down, so nothing goes off by itself. Somebody at the shop turns a switch (“ideas: off”). The Shop API sees it a few seconds later, and stops asking (“OK, no ideas”). Now Ideas is off, but it isn’t broken (“off, on purpose”), and Kai’s page is quick again (“quick again ✓”).

**බලන්න:** අද ideas එන්නේ වැරදියට, ඒකෙන් මුළු shop එකම හෙමින් වෙනවා (“kettle → kettles 9ක්?”, “ඔක්කොම හෙමින්”). මුකුත් කැඩිලා නැහැ, ඉතින් මුකුත් තනියම නිවෙන්නෙත් නැහැ. Shop එකේ කවුරුහරි switch එකක් ඔබනවා (“ideas: off”). තත්පර කීපෙකට පස්සේ Shop API එක ඒක දැකලා, අහන එක නවත්තනවා (“හරි, ideas එපා”). දැන් Ideas නිවලා, ඒත් කැඩිලා නැහැ (“ඕනකමින්ම off”). Kai ගේ page එක ආයෙත් ඉක්මන් (“ආයෙත් ඉක්මන් ✓”).

#### Beginner

**In simple words**

The TV isn’t broken, but it’s eating the battery. So Mum walks over and switches it off. Click! She doesn’t have to call an electrician, and she doesn’t have to build a new house.

**Like in real life**

The red button on an escalator. Anybody can press it, and you don’t need a tool.

**සරලව කිව්වොත්**

TV එක කැඩිලා නැහැ, ඒත් ඒක battery එක කනවා. ඉතින් අම්මා ගිහින් ඒක නිවනවා. ටික්! Electrician කෙනෙක්ට කතා කරන්න ඕනේ නැහැ, අලුත් ගෙයක් හදන්න ඕනෙත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Escalator එකේ රතු button එක. ඕනේ කෙනෙක්ට ඔබන්න පුළුවන්, tools ඕනේ නැහැ.

#### Advanced

**How it works**

- **A kill switch** turns a feature off while the shop is running. It’s a kind of feature flag that stays for years, and nobody wants to make a new release first on a bad day (martinfowler.com). Feature Flags will show the other kinds.
- **People or machines?** Decide for each switch whether it goes off by itself, or whether somebody has to do it (Google SRE). Circuit Breaker has the kind that works by itself.
- **Switch the work off, not only the box.** If the page just hides the ideas, the servers still work them out (general).
- **Read it from memory.** Asking for the switches for each page meant 100 questions for 100 pages. With a copy that’s renewed every few seconds, there were none in between (tried out). So “off” takes a few seconds to arrive.

**Example**

_A switch that the server looks at_

```
let switches = { ideas: true };

// every 10 s, not for every page
setInterval(async () => {
  switches = await readSwitches();
}, 10_000);

const ideas = switches.ideas
  ? await getIdeas()
  : []; // nobody asks Ideas
```

**මෙය වැඩ කරන හැටි**

- **Kill switch එකක් කරන දේ:** Shop එක දුවද්දීම feature එකක් නිවනවා. ඒක අවුරුදු ගාණක් තියෙන feature flag ජාතියක්. නරක දවසක, මුලින් අලුත් release එකක් හදන්න කවුරුත් කැමති නැහැ (martinfowler.com). අනිත් ජාති Feature Flags module එකේ එයි.
- **මිනිස්සුද, machines ද?** හැම switch එකක් ගැනම තීරණය කරන්න: ඒක තනියම නිවෙනවද, නැත්නම් කවුරුහරි නිවන්න ඕනේද (Google SRE). තනියම වැඩ කරන ජාතිය Circuit Breaker module එකේ තියෙනවා.
- **Box එක විතරක් නෙවෙයි, වැඩේම නවත්තන්න:** Page එක ideas හැංගුවා විතරක් නම්, servers තාමත් ඒවා හොයනවා (general).
- **ඒක memory එකෙන් කියවන්න:** හැම page එකකටම switches ගැන අහද්දී, pages 100කට ප්‍රශ්න 100ක් ගියා. තත්පර කීපෙකට සැරයක් අලුත් වෙන copy එකක් තිබ්බම, අතරමැද එකක්වත් ගියේ නැහැ (try කරලා බැලුවා). ඉතින් “off” කියන එක යන්න තත්පර කීපයක් යනවා.

**උදාහරණය**

_Server එක බලන switch එකක්_

```
let switches = { ideas: true };

// every 10 s, not for every page
setInterval(async () => {
  switches = await readSwitches();
}, 10_000);

const ideas = switches.ideas
  ? await getIdeas()
  : []; // nobody asks Ideas
```

_Words to know:_ Kill switch, Feature flag · _Message:_ Ideas are off

---

### 6. Too much for the battery · Battery එකට දරන්න බැරි තරම්

**Watch:** The sale starts, and everybody comes at once (“1.4 × too much”). Everyone gets the full page, so everyone waits, and nearly all of it is too late (“48 of 599 sold ✗”, “still waiting ✗”). Then the shop tries it differently. When the line gets long, it leaves out the extras (“long line: no extras”). Ideas and Reviews have a rest (“off for now”). Now there’s time for everybody (“599 of 599 sold ✓”), and Kai has the kettle (“got it ✓”).

**බලන්න:** Sale එක පටන් ගන්නවා, හැමෝම එකපාර එනවා (“1.4 × වැඩ වැඩියි”). හැමෝටම සම්පූර්ණ page එක දෙනවා, ඉතින් හැමෝම බලාගෙන ඉන්නවා, ඔක්කොම වගේ පරක්කු වැඩියි (“599න් 48යි විකුණුවේ ✗”, “තාම ඉන්නවා ✗”). ඊට පස්සේ shop එක වෙන විදිහක් try කරනවා. Queue එක දිග වුණාම අමතර දේවල් අතාරිනවා (“queue දිගයි: extras නැහැ”). Ideas සහ Reviews විවේක ගන්නවා (“දැනට off”). දැන් හැමෝටම වෙලාව තියෙනවා (“599න් 599ම විකුණුවා ✓”), Kai ට kettle එක ලැබුණා (“ගත්තා ✓”).

#### Beginner

**In simple words**

All your friends come over, because you’re the one with the battery! If everybody plugs something in, it’s empty at once, and then nobody has any light. So you say: “Lamps only, please!” And there’s enough for all of them.

**Like in real life**

At lunchtime, the café sells only sandwiches and coffee. The line moves, and everybody gets something to eat.

**සරලව කිව්වොත්**

යාළුවෝ ඔක්කොම එනවා, battery එක තියෙන්නේ ඔයා ළඟ නිසා! හැමෝම මොනවහරි plug කළොත් ඒක එකපාර ඉවරයි, එතකොට කාටවත් එළියක් නැහැ. ඉතින් ඔයා කියනවා: “Lamps විතරයි හොඳේ!” එතකොට හැමෝටම ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දවල්ට café එක විකුණන්නේ sandwiches සහ coffee විතරයි. Queue එක ඉස්සරහට යනවා, හැමෝටම කන්න ලැබෙනවා.

#### Advanced

**How it works**

- **Two ways to do less:** load shedding turns some requests away. Graceful degradation makes each one cheaper (Google SRE).
- **What it did here:** with everything on, 48 of 599 purchases were in time. Turning away whoever came while the line was long saved 438. Leaving out the extras saved all 599 (simulated).
- **Only when it’s needed.** About half of the pages lost their extras, and the others had them (simulated).
- **Know when to start.** Watch something that grows early: how long the line is, how long answers take, or how busy the processor is (Google SRE).
- **Is it still too much?** Then say no to the least important requests first (Google SRE), and make sure that saying no costs very little (Amazon Builders’ Library). Timeout Handling and Rate Limiting have more on that.

**Example**

_The same minute, three ways (simulated)_

```
1.4 times too much work, 2 s limit

                    bought in time
everything on         48 of 599
turn people away     438 of 599
leave out extras     599 of 599
```

**මෙය වැඩ කරන හැටි**

- **වැඩ අඩු කරන විදිහ දෙකක්:** Load shedding එකෙන් requests සමහරක් හරවලා යවනවා. Graceful degradation එකෙන් හැම request එකකම වැඩේ අඩු කරනවා (Google SRE).
- **මෙතනදී වුණ දේ:** ඔක්කොම on තියෙද්දී, වෙලාවට ගත්තේ 599න් 48යි. Queue එක දිග වෙලාවට ආපු අය හරවලා යැව්වම 438ක් බේරුණා. අමතර දේවල් අතෑරියම 599ම බේරුණා (simulated).
- **ඕනේ වෙලාවට විතරයි:** Pages වලින් බාගෙක විතර අමතර දේවල් නැති වුණා, ඉතුරු ඒවායේ තිබ්බා (simulated).
- **පටන් ගන්න වෙලාව දැනගන්න:** කලින්ම වැඩි වෙන දෙයක් දිහා බලන්න: queue එකේ දිග, උත්තරයකට යන වෙලාව, නැත්නම් CPU එක කොච්චර busy ද කියලා (Google SRE).
- **තාමත් වැඩ වැඩියිද?** එහෙනම් අඩුවෙන්ම වැදගත් requests වලට මුලින්ම බැහැ කියන්න (Google SRE). බැහැ කියන එකට යන වැඩෙත් හරිම පොඩි වෙන්න ඕනේ (Amazon Builders’ Library). Timeout Handling සහ Rate Limiting modules වල තව විස්තර තියෙනවා.

**උදාහරණය**

_එකම විනාඩිය, විදිහ තුනකට (simulated)_

```
1.4 times too much work, 2 s limit

                    bought in time
everything on         48 of 599
turn people away     438 of 599
leave out extras     599 of 599
```

_Words to know:_ Overload, Load shedding, Queue · _Message:_ The kettle’s page, please

---

## Lights back on · ආයෙත් පත්තු කරන හැටි

### 7. Practise in the dark · කළුවරේ practice කරන්න

**Watch:** Ideas goes down (“down ✗”), but there’s a plan: the list of popular things. The Shop API reaches for it. Nobody has used it for a year, and it isn’t there any more (“list? it’s gone ✗”). Kai gets an error page after all (“error page ✗”). From now on, one page in a hundred uses the plan every day (“1 in 100, every day”). So somebody notices on a quiet Tuesday, and mends it (“list’s back ✓”). When Ideas goes down again, Kai can still buy (“kettle and Buy ✓”).

**බලන්න:** Ideas වැඩ නැති වෙනවා (“වැඩ නැහැ ✗”), ඒත් plan එකක් තියෙනවා: ජනප්‍රිය දේවල් list එක. Shop API එක ඒක ගන්න යනවා. අවුරුද්දක් තිස්සේ කවුරුත් ඒක පාවිච්චි කරලා නැහැ, දැන් ඒක එතන නැහැ (“list එක? ඒක නැහැ ✗”). අන්තිමට Kai ට එන්නේ error page එකක් (“error page එකක් ✗”). මෙතන ඉඳන්, හැමදාම pages සීයකින් එකක් මේ plan එක පාවිච්චි කරනවා (“හැමදාම, 100න් 1ක්”). ඉතින් කවුරුහරි නිස්කලංක අඟහරුවාදාවක ඒක දැකලා හදනවා (“list එක ආවා ✓”). Ideas ආයෙත් වැඩ නැති වුණාම, Kai ට ගන්න පුළුවන් (“kettle එකයි Buy එකයි ✓”).

#### Beginner

**In simple words**

There’s a torch in the drawer for the next power cut. The lights go out, you find the torch, and… its batteries are empty! So now, on the first Sunday of every month, the family has supper by torchlight. It’s fun, and the torch always works.

**Like in real life**

A fire drill at school. Everybody knows the way out, because they’ve walked it.

**සරලව කිව්වොත්**

ඊළඟ පාර current එක යන වෙලාවට, ලාච්චුවේ torch එකක් තියෙනවා. Lights නිවෙනවා, torch එක හොයාගන්නවා, ඒත්… ඒකේ batteries බැහැලා! ඉතින් දැන් හැම මාසෙම පළවෙනි ඉරිදා, ගෙදර අය රෑ කෑම කන්නේ torch එළියෙන්. ඒක විනෝදයි, torch එකත් හැම වෙලේම වැඩ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්කෝලේ fire drill එක. හැමෝම එළියට යන පාර දන්නවා, ඒකේ ඇවිදලා තියෙන නිසා.

#### Advanced

**How it works**

- **“The code path you never use is the code path that (often) doesn’t work”** (Google SRE).
- **So use it.** Regularly run a few servers close to their limit, only to exercise that path (Google SRE). You could also give the simple page to a small share of visits, or for an hour each month (general).
- **Put it in the tests, too:** each extra down, each extra silent, and all of them off (general).
- **Count how often it happens.** If the simple page is shown every day, then it isn’t an emergency any more, and something needs mending (general).
- **A spare plan can make it worse.** Around 2001, Amazon’s website had one for showing delivery times. When it was needed, no page loaded at all. Now Amazon hardly ever uses spare plans, and runs the ones it can’t do without as often as possible (Amazon Builders’ Library).
- **Leaving something out is the safest plan.** There’s nothing in it that can break (general).

**Example**

_A test with a silent extra_

```
test("Buy works without Ideas",
  async () => {
    ideas.neverAnswers();

    const order = await buy("kettle");

    expect(order.paid).toBe(true);
  });
```

**මෙය වැඩ කරන හැටි**

- **“කවදාවත් පාවිච්චි නොකරන code එක තමයි (ගොඩක් වෙලාවට) වැඩ නොකරන code එක”:** මේක තියෙන්නේ Google එකේ පොතේ (Google SRE).
- **ඉතින් ඒක පාවිච්චි කරන්න:** ඒ code එක දුවවන්නම කියලා, servers කීපයක් නිතර සීමාවට ළං කරලා දුවන්න (Google SRE). Visits වලින් පොඩි කොටසකට, නැත්නම් මාසෙකට පැයක්, සරල page එක දෙන්නත් පුළුවන් (general).
- **Tests වලටත් දාන්න:** හැම අමතර දෙයක්ම වැඩ නැතුව, හැම එකක්ම උත්තර නොදී, අන්තිමට ඔක්කොම එකපාර නිවලා (general).
- **කොච්චර වෙලාවක් වෙනවද කියලා ගණන් කරන්න:** සරල page එක හැමදාම පෙන්නනවා නම්, ඒක දැන් හදිසි දෙයක් නෙවෙයි. මොකක්හරි හදන්න ඕනේ (general).
- **Spare plan එකකින් වැඩේ තව නරක් වෙන්න පුළුවන්:** 2001 විතර Amazon website එකේ, බඩු එන්න යන කාලේ පෙන්නන්න එහෙම එකක් තිබ්බා. ඒක ඕනේ වුණ වෙලාවේ එක page එකක්වත් ආවේ නැහැ. දැන් Amazon එක spare plans පාවිච්චි කරන්නේ හරිම අඩුවෙන්. නැතුවම බැරි ඒවා පුළුවන් තරම් නිතර දුවනවා (Amazon Builders’ Library).
- **අයින් කරන එක තමයි ආරක්ෂිතම plan එක:** ඒකේ කැඩෙන්න දෙයක් නැහැ (general).

**උදාහරණය**

_උත්තර නොදෙන අමතර service එකක් එක්ක test එකක්_

```
test("Buy works without Ideas",
  async () => {
    ideas.neverAnswers();

    const order = await buy("kettle");

    expect(order.paid).toBe(true);
  });
```

_Words to know:_ Degraded mode · _Message:_ Sorry, something went wrong

---

### 8. One lamp at a time · එක lamp එක ගානේ

**Watch:** Ideas is well again (“back ✓”). Somebody switches it on for everybody at once (“ideas: on for all”). But its memory is empty, so each answer takes long, and it can’t keep up (“2,517 turned away ✗”). So they try again, bit by bit (“10 %, 20 %, 30 %…”), and Ideas remembers more and more (“keeping up ✓”). Kai sees them again (“ideas are back ✓”). But what about the reviews? They’ve been off since the sale (“still off?”). So that switch is turned back, too (“all on ✓”).

**බලන්න:** Ideas ආයෙත් හොඳයි (“ආයෙත් ආවා ✓”). කවුරුහරි ඒක හැමෝටම එකපාර on කරනවා (“ideas: හැමෝටම on”). ඒත් ඒකේ memory එක හිස්, ඉතින් හැම උත්තරේකටම ගොඩක් වෙලා යනවා, ඒකට කරගන්න බැහැ (“2,517ක් හරවලා යැව්වා ✗”). ඉතින් ටිකෙන් ටික ආයෙත් try කරනවා (“10 %, 20 %, 30 %…”), Ideas එකට මතක දේවල් ටිකෙන් ටික වැඩි වෙනවා (“කරගන්න පුළුවන් ✓”). Kai ට ආයෙත් ඒවා පේනවා (“ideas ආයෙත් ආවා ✓”). ඒත් reviews? ඒවා sale එකේ ඉඳන්ම off (“තාමත් off ද?”). ඉතින් ඒ switch එකත් ආයෙත් දානවා (“ඔක්කොම on ✓”).

#### Beginner

**In simple words**

The power’s back! If everybody in the street switches everything on at the same time, it may go out again. So: first the fridge, then the lamps, and then the TV. And don’t forget the clock in the kitchen. It’s still blinking!

**Like in real life**

After the flu, you don’t run a race on the first day. You go for a walk.

**සරලව කිව්වොත්**

Current එක ආවා! පාරේ ගෙවල් ඔක්කොම හැම දෙයක්ම එකපාර දැම්මොත්, ආයෙත් යන්න පුළුවන්. ඉතින් මුලින් fridge එක, ඊට පස්සේ lamps, ඊටත් පස්සේ TV එක. කුස්සියේ ඔරලෝසුව අමතක කරන්න එපා. ඒක තාම නිවි නිවී පත්තු වෙනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

උණ හැදිලා හොඳ වුණාම, පළවෙනි දවසෙම තරඟෙක දුවන්නේ නැහැ. පොඩ්ඩක් ඇවිදලා එනවා.

#### Advanced

**How it works**

- **A service that comes back is weak.** Its cache is empty, so every answer costs the full price. With everybody at once, it turned away 2,517 requests in the first 27 seconds. With a tenth more every 30 seconds, it turned away none (simulated).
- **Bring the load back gradually,** so that caches can fill up and connections can be made (Google SRE).
- **Is it really mended?** If the cause is still there, it starts all over again (Google SRE).
- **How does it end?** Find out before you need it: does the shop get out of its simple mode by itself, or does somebody have to do it (Google SRE)?
- **Nobody misses what’s quietly off.** Show every switch that’s off in one place, with a name and a date, and send a reminder (general). Some teams give their switches an expiry date (martinfowler.com).

**Example**

_What’s off, and how it comes back_

```
ideas     off since  10:04
          by         Mia
          because    wrong ideas
          look again 12:00

back:     10 % → 20 % → … → 100 %
          30 s each, stop if it’s slow
```

**මෙය වැඩ කරන හැටි**

- **ආයෙත් එන service එකක් දුර්වලයි:** ඒකේ cache එක හිස්, ඉතින් හැම උත්තරේකටම සම්පූර්ණ වැඩේ කරන්න වෙනවා. හැමෝම එකපාර ආවම, මුල් තත්පර 27 ඇතුළත requests 2,517ක් හරවලා යැව්වා. තත්පර 30කට සැරයක් දහයෙන් එකක් ගානේ වැඩි කළාම, එකක්වත් හැරෙව්වේ නැහැ (simulated).
- **Load එක ටිකෙන් ටික ගේන්න:** එතකොට caches පිරෙන්නත්, connections හැදෙන්නත් වෙලාව තියෙනවා (Google SRE).
- **ඇත්තටම හැදුවද?** හේතුව තාම තියෙනවා නම්, ඔක්කොම ආයෙත් මුල ඉඳන් වෙනවා (Google SRE).
- **මේක ඉවර වෙන්නේ කොහොමද?** ඕනේ වෙන්න කලින් හොයාගන්න: shop එක සරල විදිහෙන් තනියම එළියට එනවද, නැත්නම් කවුරුහරි ඒක කරන්න ඕනේද (Google SRE)?
- **සද්ද නැතුව off වෙලා තියෙන දේවල් කාටවත් මතක් වෙන්නේ නැහැ:** Off තියෙන හැම switch එකක්ම, නමකුයි දවසකුයි එක්ක, එක තැනක පෙන්නන්න. මතක් කරන message එකකුත් යවන්න (general). සමහර teams තමන්ගේ switches වලට expiry date එකක් දානවා (martinfowler.com).

**උදාහරණය**

_Off තියෙන දේ, ආයෙත් එන හැටි_

```
ideas     off since  10:04
          by         Mia
          because    wrong ideas
          look again 12:00

back:     10 % → 20 % → … → 100 %
          30 s each, stop if it’s slow
```

_Words to know:_ Cold cache, Ramp-up · _Message:_ Ideas are on

---

## Scenarios

## Scenario: The switch was in the dark · Switch එක තිබ්බේ කළුවරේ

The Switchboard breaks, and takes the whole shop with it.

Switchboard එක කැඩෙනවා, මුළු shop එකම ඒකත් එක්ක යනවා.

### 1. Nobody can find the switch · Switch එක හොයාගන්න බැහැ

**Watch:** The Switchboard itself is down (“down ✗”). The Shop API asks it before it makes a page, gets no answer, and stops (“no switches: stop ✗”). Checkout is well, and so is Ideas (“I’m well!”, “me too!”). But Kai gets an error page (“error page ✗”). The thing that was there to help has closed the shop.

**බලන්න:** Switchboard එකමයි වැඩ නැත්තේ (“වැඩ නැහැ ✗”). Shop API එක page එකක් හදන්න කලින් ඒකෙන් අහනවා, උත්තරයක් නැහැ, ඉතින් නවතිනවා (“switches නැහැ: නවතිනවා ✗”). Checkout හොඳින්, Ideas එකත් හොඳින් (“මම හොඳින්!”, “මමත්!”). ඒත් Kai ට එන්නේ error page එකක් (“error page එකක් ✗”). උදව් කරන්න තිබ්බ දේ කඩේම වැහුවා.

#### Beginner

**In simple words**

The lights go out. Where’s the torch? In the cupboard in the cellar. And where’s the switch for the cellar’s light? In the cellar. Oh dear!

**Like in real life**

The key to the first-aid box is locked in the first-aid box.

**සරලව කිව්වොත්**

Lights නිවෙනවා. Torch එක කෝ? යට කාමරේ කබඩ් එකේ. යට කාමරේ light එකේ switch එක කෝ? ඒකත් යට කාමරේ. අයියෝ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

First-aid පෙට්ටියේ යතුර තියෙන්නේ, වහපු first-aid පෙට්ටිය ඇතුළේ.

#### Advanced

**How it works**

- **The switches are a dependency, too,** and every page needs them. When they were asked for each time, every page failed with them (tried out).
- **One place for all servers** makes a change quick, but it can also make all of them fail together (Google SRE).
- **Can you still get in?** If the page with the switches needs the same sign-in or network as the shop, it goes down with the shop (general).

**Example**

_Every page needs the switches_

```
app.get("/kettle", async () => {
  // no answer? then no page
  const s = await readSwitches();

  const ideas = s.ideas
    ? await getIdeas()
    : [];
});
```

**මෙය වැඩ කරන හැටි**

- **Switches කියන්නෙත් dependency එකක්:** හැම page එකකටම ඒවා ඕනේ. හැම පාරම ඒවා ගැන අහද්දී, ඒවත් එක්කම හැම page එකක්ම fail වුණා (try කරලා බැලුවා).
- **Servers ඔක්කොටම එකම තැනක්:** වෙනසක් ඉක්මනට යනවා, ඒත් ඒකෙන් ඔක්කොම එකට fail වෙන්නත් පුළුවන් (Google SRE).
- **ඔයාට තාම ඇතුළට යන්න පුළුවන්ද?** Switches තියෙන page එකටත් shop එකේ sign-in එකම, නැත්නම් network එකම ඕනේ නම්, shop එකත් එක්කම ඒකත් යනවා (general).

**උදාහරණය**

_හැම page එකකටම switches ඕනේ_

```
app.get("/kettle", async () => {
  // no answer? then no page
  const s = await readSwitches();

  const ideas = s.ideas
    ? await getIdeas()
    : [];
});
```

_Words to know:_ Dependency, Kill switch · _Message:_ Which switches are on?

---

### 2. Remember where they were · තිබ්බ විදිහ මතක තියාගන්න

**Watch:** The Switchboard is down again (“down ✗”). This time, the Shop API remembers how the switches were (“as of 2 minutes ago”), and Kai gets the page (“kettle and Buy ✓”). Then a new copy of the Shop API starts, and has nothing to remember. It has a safe answer built in (“new here: no extras”), and people can still buy (“selling ✓”).

**බලන්න:** Switchboard එක ආයෙත් වැඩ නැහැ (“වැඩ නැහැ ✗”). මේ පාර switches තිබ්බ විදිහ Shop API එකට මතකයි (“විනාඩි 2කට කලින් ඒවා”), Kai ට page එක එනවා (“kettle එකයි Buy එකයි ✓”). ඊට පස්සේ Shop API එකේ අලුත් copy එකක් පටන් ගන්නවා, ඒකට මතක මුකුත් නැහැ. ඒක ඇතුළෙම ආරක්ෂිත උත්තරයක් තියෙනවා (“අලුත්: extras නැහැ”), මිනිස්සුන්ට තාමත් ගන්න පුළුවන් (“විකුණනවා ✓”).

#### Beginner

**In simple words**

You know your way around at home, even in the dark, because you remember where everything was. And a visitor? A visitor gets a torch at the door.

**Like in real life**

Traffic lights that are off. There’s a sign on the pole that still says who goes first.

**සරලව කිව්වොත්**

ගෙදර කළුවරේ වුණත් ඔයාට ඇවිදින්න පුළුවන්, හැම දෙයක්ම තිබ්බ තැන මතක නිසා. ඒත් ගෙදරට එන අමුත්තෙක්? එයාට දොර ළඟදීම torch එකක් දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Traffic lights නිවිලා. ඒත් මුලින් යන්න ඕනේ කවුද කියන board එකක් කණුවේ තියෙනවා.

#### Advanced

**How it works**

- **Keep the last good answer,** and don’t throw it away because a new one didn’t come (AWS docs). With the switches down, the pages came straight from memory (tried out).
- **Have an answer for the first start as well:** a list that comes with the code, is kept up to date, and is tested (AWS docs).
- **Choose the safe side for each switch.** For an extra, that’s usually “off”. For Buy, it’s “on” (general).
- **Say so in the log,** or nobody will know that the switches don’t work any more (general).

**Example**

_The last ones, or the safe ones_

```
const SAFE = { ideas: false };
let switches = SAFE;

async function refresh() {
  try {
    switches = await readSwitches();
  } catch (error) {
    report(error); // keep the old
  }
}
```

**මෙය වැඩ කරන හැටි**

- **අන්තිමට ආපු හොඳ උත්තරේ තියාගන්න:** අලුත් එකක් ආවේ නැහැ කියලා ඒක විසි කරන්න එපා (AWS docs). Switches වැඩ නැති වෙලාවේ pages ආවේ කෙළින්ම memory එකෙන් (try කරලා බැලුවා).
- **මුලින්ම පටන් ගන්න වෙලාවටත් උත්තරයක් තියාගන්න:** Code එකත් එක්කම එන list එකක්. ඒක අලුත් කර කර තියාගන්නත්, test කරන්නත් ඕනේ (AWS docs).
- **හැම switch එකකටම ආරක්ෂිත පැත්ත තෝරන්න:** අමතර දෙයකට නම් ගොඩක් වෙලාවට ඒක “off”. Buy එකට නම් “on” (general).
- **ඒක log එකේ කියන්න:** නැත්නම් switches දැන් වැඩ නැහැ කියලා කවුරුත් දන්නේ නැහැ (general).

**උදාහරණය**

_අන්තිම ඒවා, නැත්නම් ආරක්ෂිත ඒවා_

```
const SAFE = { ideas: false };
let switches = SAFE;

async function refresh() {
  try {
    switches = await readSwitches();
  } catch (error) {
    report(error); // keep the old
  }
}
```

_Words to know:_ Safe default · _Message:_ The kettle and the Buy button

---

## Scenario: On, off, on, off · On, off, on, off

One limit for both directions, so the ideas come and go all day.

පැති දෙකටම එක සීමාවයි, ඉතින් ideas දවස පුරාම එනවා, යනවා.

### 1. One limit for both · දෙකටම එක සීමාවයි

**Watch:** The shop has a rule: above 80 %, the ideas go off, and below 80 %, they come back. It gets busy (“95 %: ideas off”). Without them, there’s room again (“60 %: ideas on”). But with them, it’s too much (“95 %: ideas off”). So it goes on like that (“226 times an hour ✗”), and at Kai’s page, the box comes and goes (“there? gone? there? ✗”).

**බලන්න:** Shop එකේ නීතියක් තියෙනවා: 80 % ට උඩ ගියොත් ideas නිවෙනවා, 80 % ට අඩු වුණොත් ආයෙත් එනවා. දැන් busy වෙනවා (“95 %: ideas off”). ඒවා නැති වුණාම ආයෙත් ඉඩ තියෙනවා (“60 %: ideas on”). ඒත් ඒවා ආවම වැඩ වැඩියි (“95 %: ideas off”). ඔහොම දිගටම යනවා (“පැයට 226 පාරක් ✗”), Kai ගේ page එකේ box එක එනවා, යනවා (“තියෙනවා? නැහැ? ✗”).

#### Beginner

**In simple words**

The lamp says, “It’s dark, so I’ll go on.” Then it says, “It’s bright, so I’ll go off!” On, off, on, off, all night. Nobody can sleep!

**Like in real life**

A tap that’s always too hot or too cold, because you keep turning it.

**සරලව කිව්වොත්**

Lamp එක කියනවා, “කළුවරයි, මම පත්තු වෙන්නම්.” ඊට පස්සේ කියනවා, “එළියයි, මම නිවෙන්නම්!” රෑ පුරාම on, off, on, off. කාටවත් නිදාගන්න බැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම වෙලේම රත් වැඩි, නැත්නම් සීතල වැඩි tap එකක්, ඔයා ඒක කරකව කරකව ඉන්න නිසා.

#### Advanced

**How it works**

- **Switching off changes what you measure.** The ideas themselves are 35 of the 95 %. Without them, it looks as if the rush is over.
- **In an hour, the ideas were switched 226 times** (simulated).
- **Each time costs something:** empty caches, new connections, and a page that jumps (general).
- **A rule that’s too clever can go round in circles.** Have a quick way to turn the rule itself off (Google SRE).

**Example**

_One limit, two directions_

```
if (load > 80) ideas = false;
if (load < 80) ideas = true;

// 95 → off → 60 → on → 95 → off …
```

**මෙය වැඩ කරන හැටි**

- **නිවපු ගමන් ඔයා මනින දේත් වෙනස් වෙනවා:** 95 % න් 35ක්ම ideas. ඒවා නැති වුණාම පේන්නේ busy වෙලාව ඉවරයි වගේ.
- **පැයක් ඇතුළත ideas 226 පාරක් මාරු වුණා:** ඒක බැලුවේ පොඩි model එකකින් (simulated).
- **හැම පාරකටම වියදමක් තියෙනවා:** හිස් caches, අලුත් connections, උඩ පනින page එකක් (general).
- **දක්ෂ වැඩි නීතියක් රවුමේ කැරකෙන්න පුළුවන්:** නීතියම ඉක්මනට නිවන්න විදිහක් තියාගන්න (Google SRE).

**උදාහරණය**

_එක සීමාවයි, පැති දෙකයි_

```
if (load > 80) ideas = false;
if (load < 80) ideas = true;

// 95 → off → 60 → on → 95 → off …
```

_Words to know:_ Threshold · _Message:_ The kettle, with everything

---

### 2. Two limits · සීමා දෙකක්

**Watch:** Now there are two rules. Above 80 %, the ideas go off (“95 %: ideas off”). At 60 %, nothing happens (“60 %: still off”). They come back only when it’s really quiet (“under 45 %: ideas on”), and there’s room for them (“80 %, and it’s calm ✓”). Kai’s page doesn’t flicker any more (“nice and steady ✓”).

**බලන්න:** දැන් නීති දෙකක් තියෙනවා. 80 % ට උඩ ගියොත් ideas නිවෙනවා (“95 %: ideas off”). 60 % දී මුකුත් වෙන්නේ නැහැ (“60 %: තාමත් off”). ඒවා ආයෙත් එන්නේ ඇත්තටම නිස්කලංක වුණාම විතරයි (“45 %ට අඩුයි: ideas on”), එතකොට ඒවාට ඉඩ තියෙනවා (“80 %, නිස්කලංකයි ✓”). Kai ගේ page එකේ box එක දැන් එන්නේ යන්නේ නැහැ (“ලස්සනට තියෙනවා ✓”).

#### Beginner

**In simple words**

“I go on when it’s really dark,” says the lamp, “and off when it’s really bright. In between, I stay as I am.” And everybody sleeps well.

**Like in real life**

The heating comes on at 19 degrees, and goes off at 21.

**සරලව කිව්වොත්**

“මම පත්තු වෙන්නේ හොඳටම කළුවර වුණාම,” lamp එක කියනවා, “නිවෙන්නේ හොඳටම එළිය වුණාම. ඒ අතරමැද මම තියෙන විදිහටම ඉන්නවා.” හැමෝම හොඳට නිදාගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Heater එක අංශක 19 දී පත්තු වෙනවා, අංශක 21 දී නිවෙනවා.

#### Advanced

**How it works**

- **Off at 80, on at 45.** The gap has to be bigger than what the extras cost: 45 and 35 make 80.
- **The ideas were switched twice in that hour:** once off, and once on (simulated).
- **Waiting helps as well, but less.** With one limit and at least five minutes between two changes, it was 8 times (simulated).
- **Both came back for good at about the same time,** so nothing was lost by being patient (simulated).

**Example**

_A gap between off and on_

```
const COST = 35; // what ideas add

if (load > 80) {
  ideas = false;
} else if (load < 80 - COST) {
  ideas = true;
} // in between: leave it
```

**මෙය වැඩ කරන හැටි**

- **80 දී off, 45 දී on:** අතර තියෙන පරතරය, අමතර දේවල් වල වියදමට වඩා අඩු වෙන්න බැහැ: 45යි 35යි 80යි.
- **ඒ පැයේ ideas මාරු වුණේ දෙපාරයි:** එක පාරක් off, එක පාරක් on (simulated).
- **පොඩ්ඩක් ඉන්න එකත් උදව් වෙනවා, ඒත් අඩුවෙන්:** එක සීමාවක් තියාගෙන, මාරු කිරීම් දෙකක් අතර අඩුම විනාඩි පහක් තිබ්බම, 8 පාරක් වුණා (simulated).
- **විදිහ දෙකෙන්ම සම්පූර්ණයෙන් ආයෙත් ආවේ එකම වෙලාවට වගේ:** ඉතින් ඉවසපු නිසා මුකුත් නැති වුණේ නැහැ (simulated).

**උදාහරණය**

_Off සහ on අතර පරතරයක්_

```
const COST = 35; // what ideas add

if (load > 80) {
  ideas = false;
} else if (load < 80 - COST) {
  ideas = true;
} // in between: leave it
```

_Words to know:_ Hysteresis, Threshold · _Message:_ The kettle and the Buy button

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web page                                                                                                                                                  | Web page                                                                                                            |
| Simple summary    | The living room on the evening of the power cut. Is there a light, or isn’t there?                                                                        | Current එක ගිය හවස, ගෙදර සාලේ. එළියක් තියෙනවද, නැද්ද?                                                                    |
| Like in real life | Like a shop window: a few empty places are fine, as long as the door opens.                                                                               | Shop එකක window එක වගේ: දොර ඇරෙනවා නම්, හිස් තැන් කීපයක් තිබ්බට කමක් නැහැ.                                                   |
| What it does      | Shows the kettle and its price; Has the Buy button                                                                                                        | Kettle එකයි ඒකේ ගාණයි පෙන්නනවා; Buy button එක තියෙන්නේ මෙතන                                                              |
| Talks to          | Shop API                                                                                                                                                  | Shop API                                                                                                            |
| Technical summary | The kettle’s page. It has one job that must always work, which is buying, and extras that may be missing.                                                 | Kettle එකේ page එක. හැම වෙලේම වැඩ කරන්න ඕනේ එක වැඩක් තියෙනවා, ඒ තමයි ගන්න එක. අමතර දේවල් නැති වෙන්න පුළුවන්.                   |
| How it works      | It shows whatever the Shop API sends. If the ideas or the reviews are missing, it leaves their boxes out. If the browser can’t show 3D, it shows a photo. | Shop API එක එවන දේ මේකෙන් පෙන්නනවා. Ideas, reviews නැත්නම් ඒ boxes දාන්නේ නැහැ. Browser එකට 3D බැරි නම් photo එකක් පෙන්නනවා. |
| Responsibilities  | Work without any of the extras; Ask the browser what it can do, and choose                                                                                | අමතර දේවල් එකක්වත් නැතුව වැඩ කරන්න; Browser එකට පුළුවන් මොනවද කියලා අහලා තෝරන්න                                               |
| Inputs            | The page’s data, full or plain                                                                                                                            | Page එකේ data, සම්පූර්ණ නැත්නම් සරල                                                                                      |
| Outputs           | What Kai sees; Kai’s order                                                                                                                                | Kai ට පේන දේ; Kai ගේ order එක                                                                                       |
| Examples          | kettle and Buy ✓; a photo, not 3D                                                                                                                         | kettle එකයි Buy එකයි ✓; 3D නෙවෙයි, photo එකක්                                                                           |
| Advantages        | People can still do what they came for                                                                                                                    | මිනිස්සුන්ට ආපු වැඩේ තාමත් කරගන්න පුළුවන්                                                                                      |
| Limitations       | It’s a bit plainer on a bad day                                                                                                                           | නරක දවසක ටිකක් සරලයි                                                                                                   |
| Technologies      | HTML, CSS and JavaScript                                                                                                                                  |                                                                                                                     |

### Shop API (shop)

|                   | English                                                                                                                                     | සිංහල                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                  | Web server                                                                                                                   |
| Simple summary    | The grown-up who decides what gets plugged in.                                                                                              | Plug කරන්නේ මොනවද කියලා තීරණය කරන ලොකු කෙනා.                                                                                     |
| Like in real life | Like a cook who leaves out the parsley, and still brings you your supper.                                                                   | Salad එක නැති වුණත්, ඔයාට කෑම එක ගේන cook කෙනෙක් වගේ.                                                                            |
| What it does      | Puts the page together; Leaves out what can wait                                                                                            | Page එක එකතු කරලා හදනවා; ඉන්න පුළුවන් දේවල් අතාරිනවා                                                                                |
| Talks to          | Kai’s page; Switchboard; Checkout; Ideas; Reviews                                                                                           | Kai’s page; Switchboard; Checkout; Ideas; Reviews                                                                            |
| Technical summary | Puts the page together from several services. It knows which ones are optional, how long to wait for them, and when there’s too much work.  | Services කීපයකින් page එක එකතු කරලා හදනවා. නැතුව බැරි මොනවද, කොච්චර වෙලා ඉන්නවද, වැඩ වැඩි කොයි වෙලාවෙද කියලා මේක දන්නවා.                 |
| How it works      | It asks each service with a time limit. If an extra doesn’t answer, is switched off, or the line is too long, the page goes out without it. | හැම service එකකින්ම අහන්නේ කාල සීමාවක් එක්ක. අමතර දෙයක් උත්තර දෙන්නේ නැත්නම්, නිවලා නම්, නැත්නම් queue එක දිග වැඩි නම්, page එක යවන්නේ ඒක නැතුව. |
| Responsibilities  | Treat every extra as something that may be missing; Keep a copy of the switches in memory; Leave out the extras when the line gets long     | හැම අමතර දෙයක්ම නැති වෙන්න පුළුවන් දෙයක් විදිහට බලන්න; Switches වල copy එකක් memory එකේ තියාගන්න; Queue එක දිග වුණාම අමතර දේවල් අතාරින්න       |
| Inputs            | Requests from the page; The switches; Answers from the services                                                                             | Page එකෙන් එන requests; Switches; Services වලින් එන උත්තර                                                                        |
| Outputs           | A full page or a plain one                                                                                                                  | සම්පූර්ණ page එකක්, නැත්නම් සරල එකක්                                                                                                |
| Examples          | fine without ideas; long line: no extras                                                                                                    | ideas නැතත් කමක් නැහැ; queue දිගයි: extras නැහැ                                                                                  |
| Advantages        | One place decides what to leave out                                                                                                         | අතාරින්නේ මොනවද කියලා තීරණය කරන්නේ එක තැනකින්                                                                                       |
| Limitations       | Each way of leaving something out has to be tested                                                                                          | දෙයක් අතාරින හැම විදිහක්ම test කරන්න ඕනේ                                                                                           |
| Technologies      | Node.js, A Backend for Frontend, An API gateway                                                                                             |                                                                                                                              |

### Switchboard (switches)

|                   | English                                                                                                                 | සිංහල                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Feature switches                                                                                                        | Feature switches                                                                                                           |
| Simple summary    | The switches on the wall, one for each thing, and anybody can see which ones are off.                                   | බිත්තියේ තියෙන switches, එක දේකට එකක් ගානේ. Off මොනවද කියලා ඕනේ කෙනෙක්ට පේනවා.                                                    |
| Like in real life | Like the light switches in the hall, with a little label under each one.                                                | යට නම ලියපු light switches පේළියක් වගේ.                                                                                        |
| What it does      | Turns an extra off, or on again; Shows what’s off                                                                       | අමතර දෙයක් නිවනවා, ආයෙත් පත්තු කරනවා; Off තියෙන දේවල් පෙන්නනවා                                                                     |
| Talks to          | Shop API                                                                                                                | Shop API                                                                                                                   |
| Technical summary | Holds one switch for each optional feature, which people can turn while the shop is running. The Shop API keeps a copy. | නැතුව පුළුවන් හැම feature එකකටම switch එකක් මේකේ තියෙනවා. Shop එක දුවද්දීම මිනිස්සුන්ට ඒවා මාරු කරන්න පුළුවන්. Shop API එක copy එකක් තියාගන්නවා. |
| How it works      | Somebody changes a value, and every server reads it a few seconds later. No new release is needed.                      | කවුරුහරි value එකක් මාරු කරනවා, තත්පර කීපෙකට පස්සේ හැම server එකක්ම ඒක කියවනවා. අලුත් release එකක් ඕනේ නැහැ.                            |
| Responsibilities  | Say who switched something off, when and why; Turn features back on for a few people first                              | නිව්වේ කවුද, කවද්ද, ඇයි කියලා පෙන්නන්න; Features ආයෙත් දාද්දී මුලින් ටික දෙනෙක්ට දෙන්න                                                      |
| Inputs            | A change, made by a person                                                                                              | කෙනෙක් කරන වෙනසක්                                                                                                            |
| Outputs           | The value of each switch                                                                                                | හැම switch එකකම value එක                                                                                                   |
| Examples          | ideas: off; 10 %, 20 %, 30 %…                                                                                           | ideas: off; 10 %, 20 %, 30 %…                                                                                              |
| Advantages        | Works in seconds, and without a release                                                                                 | තත්පර කීපයකින් වැඩ, release එකක් ඕනේ නැහැ                                                                                       |
| Limitations       | It can break, too, so the servers must manage without it; A switch that’s off is easy to forget                         | මේකත් කැඩෙන්න පුළුවන්, ඉතින් servers වලට මේක නැතුව ඉන්න පුළුවන් වෙන්න ඕනේ; Off තියෙන switch එකක් අමතක වෙන්න ලේසියි                           |
| Technologies      | A feature flag service, A small table or file that every server reads                                                   |                                                                                                                            |

### Checkout (checkout)

|                   | English                                                                                                                     | සිංහල                                                                                          |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Kind              | Service                                                                                                                     | Service එකක්                                                                                   |
| Simple summary    | The fridge. It stays on, whatever happens.                                                                                  | Fridge එක. මොනවා වුණත් මේක on.                                                                  |
| Like in real life | Like the till in a shop: without it, nobody can take anything home.                                                         | Shop එකක cashier වගේ: එතන කවුරුත් නැත්නම්, කාටවත් මුකුත් ගෙදර ගෙනියන්න බැහැ.                             |
| What it does      | Sells the kettle                                                                                                            | Kettle එක විකුණනවා                                                                              |
| Talks to          | Shop API; Ideas                                                                                                             | Shop API; Ideas                                                                               |
| Technical summary | Sells the kettle. It’s on the path that must work, so it may not depend on anything optional.                               | Kettle එක විකුණනවා. මේක තියෙන්නේ වැඩ කරන්නම ඕනේ පාරේ, ඉතින් අමතර කිසිම දෙයක් මත රඳා පවතින්න බැහැ.         |
| How it works      | It takes the payment and writes down the order. Whatever isn’t needed for that has a short time limit, or comes afterwards. | සල්ලි අරගෙන order එක ලියාගන්නවා. ඒකට ඕනේ නැති දේවල් වලට කෙටි කාල සීමාවක් තියෙනවා, නැත්නම් ඒවා කරන්නේ පස්සේ. |
| Responsibilities  | Need as few other services as possible; Never wait long for an extra                                                        | පුළුවන් තරම් අඩු services ගාණක් ඕනේ වෙන්න; අමතර දෙයක් එනකම් වැඩි වෙලා ඉන්න එපා                           |
| Inputs            | An order                                                                                                                    | Order එකක්                                                                                     |
| Outputs           | Sold, or not sold                                                                                                           | විකුණුවා, නැත්නම් නැහැ                                                                             |
| Examples          | 0.3 s, then go on; 599 of 599 sold ✓                                                                                        | තත්පර 0.3යි, යනවා; 599න් 599ම විකුණුවා ✓                                                            |
| Advantages        | Works when nearly everything else is off                                                                                    | අනිත් ඔක්කොම වගේ off වෙලාවෙත් මේක වැඩ                                                             |
| Limitations       | If it’s down, there’s no simpler version: the shop can’t sell                                                               | මේක වැඩ නැත්නම් සරල විදිහක් නැහැ: shop එකට විකුණන්න බැහැ                                              |
| Technologies      | A service with its own database, A payment provider                                                                         |                                                                                               |

### Ideas (ideas)

|                   | English                                                                                                                                         | සිංහල                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service                                                                                                                                         | Service එකක්                                                                                                            |
| Simple summary    | The TV. Lovely to have, and the first to go off.                                                                                                | TV එක. තිබ්බොත් ලස්සනයි, ඒත් මුලින්ම නිවන්නේ මේක.                                                                                 |
| Like in real life | Like the music in a shop: nice, but nobody comes for it.                                                                                        | Shop එකක දාන music වගේ: ලස්සනයි, ඒත් කවුරුත් එන්නේ ඒකට නෙවෙයි.                                                                 |
| What it does      | Finds other things that Kai may like                                                                                                            | Kai කැමති වෙන්න පුළුවන් තව දේවල් හොයනවා                                                                                      |
| Talks to          | Shop API; Checkout                                                                                                                              | Shop API; Checkout                                                                                                     |
| Technical summary | Works out “You may also like” for each person. It’s a lot of work, and nobody comes to the shop for it.                                         | හැම කෙනෙක්ටම “You may also like” හොයලා දෙනවා. ඒක ලොකු වැඩක්, ඒත් කවුරුත් shop එකට එන්නේ ඒකට නෙවෙයි.                             |
| How it works      | It chooses products for each person, and remembers what it has worked out. When it starts with an empty memory, every answer takes much longer. | හැම කෙනෙක්ටම products තෝරනවා, හොයාගත්ත දේවල් මතක තියාගන්නවා. හිස් memory එකක් එක්ක පටන් ගත්තම, හැම උත්තරේකටම ගොඩක් වැඩි වෙලාවක් යනවා. |
| Responsibilities  | Have a cheaper version, such as what’s popular; Come back slowly after a break                                                                  | ජනප්‍රිය දේවල් වගේ, වියදම අඩු විදිහකුත් තියාගන්න; නැවතිලා ආයෙත් එද්දී හෙමින් එන්න                                                        |
| Inputs            | The person, and the product on the page                                                                                                         | කෙනාවයි, page එකේ තියෙන product එකයි                                                                                      |
| Outputs           | A few products                                                                                                                                  | Products කීපයක්                                                                                                          |
| Examples          | chosen for Kai ✓; off, on purpose                                                                                                               | Kai ටම තෝරපුවා ✓; ඕනකමින්ම off                                                                                            |
| Advantages        | Helps people to find things                                                                                                                     | දේවල් හොයාගන්න මිනිස්සුන්ට උදව් කරනවා                                                                                          |
| Limitations       | Costs a lot of work for each page                                                                                                               | හැම page එකකටම ලොකු වැඩක් යනවා                                                                                           |
| Technologies      | A recommendation service, A cache                                                                                                               |                                                                                                                        |

### Reviews (reviews)

|                   | English                                                                                        | සිංහල                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Kind              | Service                                                                                        | Service එකක්                                                                   |
| Simple summary    | The radio. You’d miss it, but you can do without it for an evening.                            | Radio එක. නැති වුණාම දැනෙනවා, ඒත් එක හවසකට නැතුව ඉන්න පුළුවන්.                        |
| Like in real life | Like a friend’s advice: good to have, and you can still decide without it.                     | යාළුවෙක්ගේ උපදෙසක් වගේ: තිබ්බොත් හොඳයි, නැතුවත් තීරණයක් ගන්න පුළුවන්.                        |
| What it does      | Tells Kai what other people think                                                              | අනිත් අය හිතන දේ Kai ට කියනවා                                                     |
| Talks to          | Shop API                                                                                       | Shop API                                                                      |
| Technical summary | Has the stars and the reviews. They help people to choose, and so they go off after the ideas. | තරුයි reviews ටිකයි තියෙන්නේ මේකේ. තෝරගන්න මේවා උදව් වෙනවා, ඉතින් නිවන්නේ ideas වලට පස්සේ. |
| How it works      | It sends the stars and a few reviews for one product, mostly from its cache.                   | එක product එකක තරුයි reviews කීපයකුයි යවනවා, ගොඩක් වෙලාවට cache එකෙන්.               |
| Responsibilities  | Answer quickly, or not at all                                                                  | ඉක්මනට උත්තර දෙන්න, නැත්නම් දෙන්නම එපා                                              |
| Inputs            | A product                                                                                      | Product එකක්                                                                   |
| Outputs           | Stars and reviews                                                                              | තරු සහ reviews                                                                 |
| Examples          | should work; off for now                                                                       | වැඩ කළොත් හොඳයි; දැනට off                                                       |
| Advantages        | Helps people to decide                                                                         | තීරණයක් ගන්න මිනිස්සුන්ට උදව් කරනවා                                                    |
| Limitations       | On the page “My reviews”, it isn’t an extra any more                                           | “My reviews” page එකේදී මේක අමතර දෙයක් නෙවෙයි                                    |
| Technologies      | A service with its own database, A cache                                                       |                                                                               |

## Words to know

| Term                    | English                                                                                               | සිංහල                                                                                       |
| ----------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Graceful degradation    | Doing less when something fails or there’s too much work, but still doing what matters most.          | මොකක්හරි fail වුණාම, නැත්නම් වැඩ වැඩි වුණාම, කරන දේවල් අඩු කරලා, වැදගත්ම දේ දිගටම කරන එක.             |
| Dependency              | Something that a part of the system needs from somewhere else.                                        | System එකේ කොටසකට වෙන තැනකින් ඕනේ වෙන දෙයක්.                                                  |
| Core feature            | What people came to do. If it doesn’t work, nothing else matters.                                     | මිනිස්සු ආපු වැඩේ. ඒක වැඩ නැත්නම්, අනිත් කිසිම දෙයකින් වැඩක් නැහැ.                                       |
| Hard dependency         | Something you can’t work without. When it fails, you fail, too.                                       | නැතුව වැඩ කරන්නම බැරි දෙයක්. ඒක fail වුණාම ඔයාත් fail වෙනවා.                                     |
| Soft dependency         | Something you’d like to have, but can work without.                                                   | තිබ්බොත් හොඳයි, ඒත් නැතුව වැඩ කරන්න පුළුවන් දෙයක්.                                                    |
| Timeout                 | The longest that you’ll wait for an answer before you go on without it.                               | උත්තරයක් නැතුව ඉස්සරහට යන්න කලින්, ඒක එනකම් ඉන්න දිගම කාලය.                                          |
| Degraded mode           | The simpler way of working, while something is broken or switched off.                                | මොකක්හරි කැඩිලා හරි නිවලා හරි තියෙද්දී, වැඩ කරන සරල විදිහ.                                            |
| Feature detection       | Asking the browser whether it can do something, before you use it.                                    | දෙයක් පාවිච්චි කරන්න කලින්, ඒක පුළුවන්ද කියලා browser එකෙන් අහන එක.                                    |
| Progressive enhancement | Starting with a simple page that works for everybody, and adding more where the browser can do it.    | හැමෝටම වැඩ කරන සරල page එකකින් පටන් අරගෙන, browser එකට පුළුවන් තැන් වල තව දේවල් එකතු කරන එක.        |
| Kill switch             | A switch that turns a feature off while the system is running.                                        | System එක දුවද්දීම feature එකක් නිවන switch එකක්.                                                |
| Feature flag            | A value that turns a feature on or off without a new release.                                         | අලුත් release එකක් නැතුව feature එකක් on හෝ off කරන value එකක්.                                  |
| Overload                | More work is coming in than can be done in time.                                                      | වෙලාවට කරන්න පුළුවන් ප්‍රමාණෙට වඩා වැඩ එන එක.                                                   |
| Load shedding           | Turning some requests away, so that the others can be finished in time.                               | ඉතුරු ඒවා වෙලාවට ඉවර කරන්න, requests සමහරක් හරවලා යවන එක.                                      |
| Queue                   | Work that’s waiting for its turn. The line, in this module.                                           | තමන්ගේ වාරේ එනකම් බලාගෙන ඉන්න වැඩ.                                                            |
| Cold cache              | A cache that’s still empty, so that every answer has to be worked out.                                | තාම හිස් cache එකක්, ඉතින් හැම උත්තරයක්ම මුල ඉඳන් හොයන්න වෙනවා.                                      |
| Ramp-up                 | Letting requests back in bit by bit, instead of all at once.                                          | Requests ඔක්කොම එකපාර නෙවෙයි, ටිකෙන් ටික ආයෙත් ඇතුළට ගන්න එක.                                      |
| Safe default            | The value that’s used when nobody can say what the real one is.                                       | ඇත්ත value එක කාටවත් කියන්න බැරි වෙලාවට පාවිච්චි කරන value එක.                                     |
| Threshold               | The limit at which something is switched on or off.                                                   | දෙයක් on හෝ off වෙන සීමාව.                                                                   |
| Hysteresis              | Two limits with a gap between them: one for off, and another for on. It stops things from flickering. | අතර පරතරයක් තියෙන සීමා දෙකක්: එකක් off වලට, අනිත් එක on වලට. දේවල් නිතර නිතර මාරු වෙන එක ඒකෙන් නවතිනවා. |

## Message captions

| Message      | English                             | සිංහල                              |
| ------------ | ----------------------------------- | --------------------------------- |
| get-page     | The kettle’s page, please           | Kettle එකේ page එක දෙන්න           |
| full-page    | The kettle, with everything         | Kettle එකයි, අනිත් ඔක්කොමයි            |
| popular-page | The kettle, and what’s popular      | Kettle එකයි, ජනප්‍රිය දේවලුයි          |
| plain-page   | The kettle and the Buy button       | Kettle එකයි, Buy button එකයි        |
| error-page   | Sorry, something went wrong         | සමාවෙන්න, මොකක්හරි වැරදුණා            |
| press-buy    | Buy the kettle                      | Kettle එක ගන්න                     |
| paid         | Sold!                               | විකුණුවා!                            |
| get-ideas    | What else would Kai like?           | Kai තව මොනවටද කැමති වෙන්නේ?         |
| ok-ideas     | A teapot, and two cups              | Teapot එකකුයි, cups දෙකකුයි           |
| wrong-ideas  | Kettles, kettles and more kettles   | Kettles, kettles, තවත් kettles     |
| get-reviews  | What do people think of the kettle? | Kettle එක ගැන මිනිස්සු මොකද හිතන්නේ?    |
| ok-reviews   | 4.6 stars, and the reviews          | තරු 4.6යි, reviews ටිකයි              |
| unavailable  | Out of order right now              | දැනට වැඩ නැහැ                     |
| list         | What must work, and what can wait   | වැඩ කරන්නම ඕනේ දේවල්, ඉන්න පුළුවන් දේවල් |
| get-switches | Which switches are on?              | On තියෙන්නේ මොන switches ද?         |
| switches-off | Ideas are off                       | Ideas off                         |
| switches-on  | Ideas are on                        | Ideas on                          |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                | සිංහල                    |
| -------------- | ---------------------- | ----------------------- |
| down           | down ✗                 | වැඩ නැහැ ✗              |
| one-missing    | one missing: stop ✗    | එකක් අඩුයි: නවත්තනවා ✗      |
| closed         | shop closed? ✗         | කඩේ වහලද? ✗             |
| nobody-comes   | open, but nobody comes | ඇරලා, කවුරුත් නැහැ         |
| fine-without   | fine without ideas     | ideas නැතත් කමක් නැහැ     |
| kettle-and-buy | kettle and Buy ✓       | kettle එකයි Buy එකයි ✓    |
| what-for       | what’s Kai here for?   | Kai ආවේ මොකටද?          |
| must           | must work              | වැඩ කරන්නම ඕනේ           |
| should         | should work            | වැඩ කළොත් හොඳයි           |
| nice           | nice to have           | තිබ්බොත් ලස්සනයි             |
| the-list       | the list, for later    | list එක, පස්සෙට          |
| no-answer      | no answer…             | උත්තරයක් නැහැ…            |
| pressed-buy    | pressed Buy            | Buy එබුවා                |
| waiting-ideas  | waiting for Ideas…     | Ideas එනකම් ඉන්නවා…       |
| stuck          | Buy is stuck ✗         | Buy එක හිර වුණා ✗         |
| short-wait     | 0.3 s, then go on      | තත්පර 0.3යි, යනවා         |
| mine           | it’s mine ✓            | ඒක මගේ ✓                |
| for-kai        | chosen for Kai ✓       | Kai ටම තෝරපුවා ✓         |
| too-slow       | too slow to choose     | තෝරන්න හෙමින් වැඩියි         |
| popular        | popular ones, then     | එහෙනම් ජනප්‍රිය ඒවා        |
| no-ideas       | no ideas today         | අද ideas නැහැ           |
| photo          | a photo, not 3D        | 3D නෙවෙයි, photo එකක්     |
| selling-always | selling all the time ✓ | දිගටම විකුණනවා ✓           |
| nine-kettles   | kettle → 9 kettles?    | kettle → kettles 9ක්?    |
| slow           | everything’s slow      | ඔක්කොම හෙමින්              |
| ideas-off      | ideas: off             | ideas: off              |
| ok-no-ideas    | OK, no ideas           | හරි, ideas එපා           |
| on-purpose     | off, on purpose        | ඕනකමින්ම off              |
| quick-again    | quick again ✓          | ආයෙත් ඉක්මන් ✓             |
| too-much       | 1.4 × too much         | 1.4 × වැඩ වැඩියි          |
| sold-48        | 48 of 599 sold ✗       | 599න් 48යි විකුණුවේ ✗        |
| still-waiting  | still waiting ✗        | තාම ඉන්නවා ✗             |
| no-extras      | long line: no extras   | queue දිගයි: extras නැහැ  |
| off-for-now    | off for now            | දැනට off                |
| sold-599       | 599 of 599 sold ✓      | 599න් 599ම විකුණුවා ✓       |
| got-it         | got it ✓               | ගත්තා ✓                  |
| list-gone      | list? it’s gone ✗      | list එක? ඒක නැහැ ✗      |
| error-page     | error page ✗           | error page එකක් ✗        |
| one-in-100     | 1 in 100, every day    | හැමදාම, 100න් 1ක්         |
| list-back      | list’s back ✓          | list එක ආවා ✓           |
| back           | back ✓                 | ආයෙත් ආවා ✓              |
| on-for-all     | ideas: on for all      | ideas: හැමෝටම on        |
| turned-away    | 2,517 turned away ✗    | 2,517ක් හරවලා යැව්වා ✗    |
| bit-by-bit     | 10 %, 20 %, 30 %…      | 10 %, 20 %, 30 %…       |
| keeping-up     | keeping up ✓           | කරගන්න පුළුවන් ✓            |
| ideas-back     | ideas are back ✓       | ideas ආයෙත් ආවා ✓        |
| still-off      | still off?             | තාමත් off ද?             |
| all-on         | all on ✓               | ඔක්කොම on ✓              |
| no-switches    | no switches: stop ✗    | switches නැහැ: නවතිනවා ✗ |
| well           | I’m well!              | මම හොඳින්!                |
| me-too         | me too!                | මමත්!                    |
| two-minutes    | as of 2 minutes ago    | විනාඩි 2කට කලින් ඒවා        |
| new-here       | new here: no extras    | අලුත්: extras නැහැ        |
| selling        | selling ✓              | විකුණනවා ✓                |
| 95-off         | 95 %: ideas off        | 95 %: ideas off         |
| 60-on          | 60 %: ideas on         | 60 %: ideas on          |
| 226-times      | 226 times an hour ✗    | පැයට 226 පාරක් ✗         |
| there-gone     | there? gone? there? ✗  | තියෙනවා? නැහැ? ✗         |
| 60-still-off   | 60 %: still off        | 60 %: තාමත් off          |
| 45-on          | under 45 %: ideas on   | 45 %ට අඩුයි: ideas on     |
| 80-calm        | 80 %, and it’s calm ✓  | 80 %, නිස්කලංකයි ✓         |
| steady         | nice and steady ✓      | ලස්සනට තියෙනවා ✓          |
