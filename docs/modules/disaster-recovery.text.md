# Disaster Recovery module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/disaster-recovery/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [disaster-recovery.md](disaster-recovery.md).

---

## Main path

## What can be lost · නැති වෙන්න පුළුවන් දේ

### 1. The whole castle is gone · මුළු castle එකම නැති වෙලා

**Watch:** A machine at the Main site breaks (“one machine broke…”). A spare takes over (“the spare took over ✓”), and Kai doesn’t notice a thing. But then water comes into the building (“under water ✗”). The Orders DB stood right there (“gone, too ✗”), and so did all the spares. The Front door can’t reach anybody (“shop not found ✗”). What’s left? In another town, there’s a copy (“last night’s copy ✓”), and a dry room with nothing in it (“empty, but dry”). How does that become a shop again?

**බලන්න:** Main site එකේ machine එකක් කැඩෙනවා (“machine එකක් කැඩුණා…”). අමතර එකක් වැඩේ බාරගන්නවා (“අමතර එක වැඩේ ගත්තා ✓”), Kai ට මුකුත් දැනෙන්නේ නැහැ. ඒත් ඊට පස්සේ building එකට වතුර එනවා (“වතුර යට ✗”). Orders DB එක තිබ්බෙත් එතනමයි (“ඒකත් නැහැ ✗”), අමතර machines ඔක්කොමත් එතන. Front door එකට කාවවත් අල්ලගන්න බැහැ (“shop එක නැහැ ✗”). මොනවද ඉතුරු? වෙන town එකක copy එකක් තියෙනවා (“ඊයේ රෑ copy එක ✓”), මුකුත් නැති, වේලිච්ච කාමරයකුත් තියෙනවා (“හිස්, ඒත් වේලිලා”). ඒකෙන් ආයෙත් shop එකක් හදාගන්නේ කොහොමද?

#### Beginner

**In simple words**

Oops, a tower’s fallen off the castle! Never mind, there are more blocks. Up it goes again. But then somebody tips over the paddling pool. Splash! The whole room’s under water. The castle’s gone, and so are all the spare blocks. What have you still got? A photo at Grandma’s house, and the building instructions.

**Like in real life**

A button’s come off your coat. That’s a pity. But it isn’t the same as the whole coat being gone.

**සරලව කිව්වොත්**

අයියෝ, castle එකේ tower එකක් වැටුණා! කමක් නැහැ, තව blocks තියෙනවා. ආයෙත් හදනවා. ඒත් ඊට පස්සේ කවුරුහරි වතුර pool එක පෙරළනවා. චොස්! මුළු කාමරේම වතුර යට. Castle එකත් නැහැ, ඉතුරු blocks ඔක්කොමත් නැහැ. තව මොනවද තියෙන්නේ? ආච්චිගේ ගෙදර තියෙන photo එකකුයි, හදන හැටි කියලා දෙන පොතයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Coat එකේ බොත්තමක් ගැලවුණා. ඒක කරදරයක් තමයි. ඒත් මුළු coat එකම නැති වෙනවා වගේ නෙවෙයි.

#### Advanced

**How it works**

- **A failure or a disaster?** If one machine breaks, a spare takes over. A disaster takes the whole place, together with its spares (general). See Redundancy.
- **It needn’t be a flood.** Large technical failures, attacks and mistakes count, too (AWS docs). In 2017, somebody at GitLab wanted to empty a folder on the second database server, but did it on the main one. After a second or two, about 300 GB were gone (GitLab).
- **A backup of the data is only one part.** Programs, settings and the way that machines are set up have to come back, too (AWS docs). And so do passwords, and people who know how (general).
- **What can you make again?** Programs are in the source code store, and machines can be bought. But an order exists only once, so it’s the first thing to protect (general).
- **Without any backup,** a shop that sold for 5.7 seconds lost all 285 orders (tried out).

**Example**

_What can’t be made again?_

```
const parts = [
  { what: "program", again: true },
  { what: "machine", again: true },
  { what: "orders", again: false },
];

// what can't be made again?
parts.filter((p) => !p.again)
  .map((p) => p.what); // ["orders"]
```

**මෙය වැඩ කරන හැටි**

- **Failure එකක්ද, disaster එකක්ද?** එක machine එකක් කැඩුණොත්, අමතර එකක් වැඩේ බාරගන්නවා. Disaster එකකදී මුළු තැනම, අමතර ඒවත් එක්කම නැති වෙනවා (general). Redundancy බලන්න.
- **ගංවතුරක්ම වෙන්න ඕනේ නැහැ:** ලොකු technical failures, attacks, වැරදි කියන ඒවත් ගණන් (AWS docs). 2017දී GitLab එකේ කෙනෙක් දෙවෙනි database server එකේ folder එකක් හිස් කරන්න ගිහින්, කළේ ප්‍රධාන එකේ. තත්පරයකින් දෙකකින් 300 GBක් විතර නැති වුණා (GitLab).
- **Data backup එක එක කොටසක් විතරයි:** Programs, settings, machines හදලා තියෙන විදිහත් ආපහු එන්න ඕනේ (AWS docs). Passwords, වැඩේ දන්න මිනිස්සුත් එහෙමයි (general).
- **ආයෙත් හදන්න පුළුවන් මොනවද?** Programs තියෙන්නේ source code store එකේ, machines සල්ලි දීලා ගන්න පුළුවන්. ඒත් order එකක් තියෙන්නේ එකයි, ඉතින් මුලින්ම ආරක්ෂා කරන්න ඕනේ ඒක (general).
- **Backup එකක් නැත්නම්:** තත්පර 5.7ක් විකුණපු shop එකක orders 285ම නැති වුණා (try කරලා බැලුවා).

**උදාහරණය**

_ආයෙත් හදන්න බැරි මොනවද?_

```
const parts = [
  { what: "program", again: true },
  { what: "machine", again: true },
  { what: "orders", again: false },
];

// what can't be made again?
parts.filter((p) => !p.again)
  .map((p) => p.what); // ["orders"]
```

_Words to know:_ Disaster, Disaster recovery (DR), Backup · _Message:_ Nobody’s answering

---

### 2. How much may you lose? · කොච්චර නැති වෙන්න පුළුවන්ද?

**Watch:** Every night, a copy of all orders goes to the Backup store (“copy from midnight”). At five in the afternoon, Kai orders a lamp (“Kai’s lamp: saved ✓”). At six, the Main site is gone (“gone ✗”). The copy’s still there, but it’s from midnight, so 18 hours are missing (“18 hours missing”). Nobody knows about the lamp any more (“what lamp? ✗”). So Mia decides how much may be lost next time (“5 minutes, no more”), and that’s how often it’s copied now (“copy every 5 min ✓”). When it happens again, Kai’s lamp is in the copy (“lamp: on its way ✓”).

**බලන්න:** හැමදාම රෑට orders ඔක්කොගෙම copy එකක් Backup store එකට යනවා (“රෑ 12ට ගත්ත copy එක”). හවස පහට Kai lamp එකක් order කරනවා (“Kai ගේ lamp: save ✓”). හයට Main site එක නැති වෙනවා (“නැති වුණා ✗”). Copy එක තාම තියෙනවා, ඒත් ඒක රෑ 12ට ගත්ත එකක්, ඉතින් පැය 18ක් නැහැ (“පැය 18ක් අඩුයි”). Lamp එක ගැන දැන් කවුරුත් දන්නේ නැහැ (“මොන lamp එකද? ✗”). ඉතින් ඊළඟ පාර කොච්චර නැති වුණාට කමක් නැද්ද කියලා Mia තීරණය කරනවා (“වැඩිම විනාඩි 5යි”), දැන් copy එක ගන්නෙත් ඒ තරම් නිතර (“විනාඩි 5න් 5ට copy ✓”). ආයෙත් ඒක වෙනකොට, Kai ගේ lamp එක copy එකේ තියෙනවා (“lamp එක එනවා ✓”).

#### Beginner

**In simple words**

Every evening, you take a photo of the castle. Today, you’ve built a dragon’s tower. And then, splash! You look at the photo. It’s from yesterday, and there’s no dragon’s tower on it. If you’d taken a photo every time you finished a tower, only the last one would be missing. So ask first: how much am I ready to build again?

**Like in real life**

You’re painting on a tablet, and the battery dies. When did you last tap on “Save”?

**සරලව කිව්වොත්**

හැමදාම හවසට ඔයා castle එකේ photo එකක් ගන්නවා. අද ඔයා dragon ගේ tower එක හැදුවා. ඊට පස්සේ, චොස්! ඔයා photo එක බලනවා. ඒක ඊයේ එකක්, ඒකේ dragon ගේ tower එක නැහැ. Tower එකක් හදලා ඉවර වෙන හැම පාරකම photo එකක් ගත්තා නම්, අඩු වෙන්නේ අන්තිම එක විතරයි. ඉතින් කලින්ම අහන්න: ආයෙත් හදන්න මම ලෑස්ති කොච්චරක්ද?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tablet එකේ චිත්‍රයක් අඳිනකොට battery එක බහිනවා. ඔයා අන්තිමට “Save” එබුවේ කවද්ද?

#### Advanced

**How it works**

- **RPO, the recovery point objective,** says how much time may lie between the last copy and the disaster. So it’s the most that you may lose, in minutes (AWS docs).
- **It’s a goal, and not a measurement.** The organization sets it (AWS docs), because it knows what an hour of orders is worth.
- **How often you copy decides** (AWS docs). 50 orders a second, and then everything’s gone. With a copy every 2.5 seconds, 39 and 38 orders were lost. With one every half second, it was 7 and 5. If each order was sent on at once, none was (tried out).
- **Add the time for copying.** A copy only counts when it’s arrived. If it starts every hour and takes ten minutes, you can lose 70 minutes (worked out).
- **Not everything needs the same goal.** Orders: a few minutes. Product photos: a day will do (general).

**Example**

_The most you can lose, in minutes_

```
// the most you can lose, in minutes
const worst = (every, takes) =>
  every + takes;

worst(24 * 60, 30); // 1470
worst(60, 10);      // 70
worst(5, 1);        // 6
// so 5 minutes at most needs
// a copy every 4 minutes
worst(4, 1);        // 5
```

**මෙය වැඩ කරන හැටි**

- **RPO එකෙන් (recovery point objective):** අන්තිම copy එකයි disaster එකයි අතර වැඩිම කොච්චර වෙලාවක් තියෙන්න පුළුවන්ද කියලා කියනවා. ඒ කියන්නේ වැඩිම නැති වෙන්න පුළුවන් ගාණ, විනාඩි වලින් (AWS docs).
- **ඒක goal එකක්, මැනපු ගාණක් නෙවෙයි:** ඒක තීරණය කරන්නේ shop එකේ අය (AWS docs), පැයක orders වල වටිනාකම දන්නේ එයාලා නිසා.
- **තීරණය වෙන්නේ copy කරන වාර ගාණෙන්:** ඒක AWS docs වලත් තියෙනවා. තත්පරේට orders 50ක් එනවා, ඊට පස්සේ ඔක්කොම නැති වෙනවා. තත්පර 2.5න් 2.5ට copy කළාම orders 39කුයි 38කුයි නැති වුණා. තත්පර භාගෙන් භාගෙට කළාම 7කුයි 5කුයි. හැම order එකක්ම එවෙලේම යැව්වම එකක්වත් නැති වුණේ නැහැ (try කරලා බැලුවා).
- **Copy කරන්න යන වෙලාවත් එකතු කරන්න:** Copy එකක් ගණන් ගන්නේ ඒක ගියාට පස්සේ. පැයකට සැරයක් පටන් අරන් විනාඩි දහයක් යනවා නම්, විනාඩි 70ක් නැති වෙන්න පුළුවන් (ගණන් හදලා).
- **ඔක්කොටම එකම goal එක ඕනේ නැහැ:** Orders වලට විනාඩි කීපයයි. Products වල photos වලට දවසක් වුණත් ඇති (general).

**උදාහරණය**

_වැඩිම නැති වෙන්න පුළුවන් විනාඩි ගාණ_

```
// the most you can lose, in minutes
const worst = (every, takes) =>
  every + takes;

worst(24 * 60, 30); // 1470
worst(60, 10);      // 70
worst(5, 1);        // 6
// so 5 minutes at most needs
// a copy every 4 minutes
worst(4, 1);        // 5
```

_Words to know:_ RPO (recovery point objective), Backup · _Message:_ A copy of all the orders

---

### 3. How long may it take? · කොච්චර වෙලා යන්න පුළුවන්ද?

**Watch:** The Main site is gone (“gone ✗”), but the copy is fine. So everything’s all right? Kai can’t buy anything (“closed. How long?”). First somebody has to notice, and decide (“30 min: what now?”). Then all the data has to be fetched (“2 h: fetching it all”). Then the shop is built up again (“1 h: building it up”), and somebody checks it (“30 min: checking it”). Now it’s open (“back at work after 4 h ✓”), and Kai buys the lamp (“ordered ✓”).

**බලන්න:** Main site එක නැති වෙලා (“නැති වුණා ✗”), ඒත් copy එක හොඳට තියෙනවා. එහෙනම් ඔක්කොම හරිද? Kai ට මුකුත් ගන්න බැහැ (“වහලා. කොච්චර වෙලා?”). මුලින්ම කවුරුහරි දැකලා තීරණයක් ගන්න ඕනේ (“විනාඩි 30: දැන් මොකද?”). ඊට පස්සේ data ඔක්කොම ගේන්න ඕනේ (“පැය 2: ඔක්කොම ගේනවා”). ඊට පස්සේ shop එක ආයෙත් හදනවා (“පැය 1: හදනවා”), කවුරුහරි ඒක බලනවා (“විනාඩි 30: බලනවා”). දැන් ඇරලා (“පැය 4කින් ආයෙත් වැඩ ✓”), Kai lamp එක ගන්නවා (“order කළා ✓”).

#### Beginner

**In simple words**

The photo’s still there. Hooray! But you can’t play in a photo. You’ve got to find blocks, carry them up the stairs, build, and see if the gate opens. “How long will it take?” ask the knights. They want to go to bed! So agree on it before anything happens: by dinner time, the castle’s up again.

**Like in real life**

Your ice cream’s fallen into the sand. There’s more at the kiosk, but you’ve still got to walk there and stand in line.

**සරලව කිව්වොත්**

Photo එක තාම තියෙනවා. හුරේ! ඒත් photo එකක් ඇතුළේ සෙල්ලම් කරන්න බැහැ. Blocks හොයලා, පඩිපෙළ දිගේ උඩට ගෙනිහින්, හදලා, gate එක ඇරෙනවද කියලා බලන්න ඕනේ. “කොච්චර වෙලා යනවද?” කියලා knights ලා අහනවා. එයාලට නිදාගන්න ඕනේ! ඉතින් මුකුත් වෙන්න කලින් කතා වෙලා තියාගන්න: රෑ කෑම වෙලාව වෙනකොට castle එක ආයෙත් හදලා ඉවරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Ice cream එක වැලි උඩ වැටුණා. කඩේ තව තියෙනවා, ඒත් එතනට ඇවිදලා, පෝලිමේ ඉන්න වෙනවා.

#### Advanced

**How it works**

- **RTO, the recovery time objective,** says how long it may take, at most, from the moment it stops until it works again (AWS docs).
- **The clock’s running before anybody does anything.** Noticing and deciding count, too (general). See Health Checks.
- **Checking can take longer than fetching.** For a million orders (55 MB), copying the file took 21 and 23 ms. The database’s check took 171 and 167 ms (tried out).
- **Large data takes its time.** 2 TB over a line with 1 Gbit/s take at least 4.4 hours. Then a goal of 4 hours can’t be met, however good the plan is (worked out).
- **It’s happened.** After its outage, GitLab needed about 18 hours only to copy the data back, because it was on slow disks (GitLab).
- **RPO and RTO are two different questions.** You can lose nothing and still be closed for a day (general).

**Example**

_Fetching 2 TB, and everything around it_

```
const hours = (tb, gbit) =>
  tb * 8000 / gbit / 3600;

hours(2, 1).toFixed(1);  // 4.4
hours(2, 10).toFixed(1); // 0.4

// decide, fetch, build, check
const total = (fetch) =>
  0.5 + fetch + 1 + 0.5;

total(hours(2, 1)).toFixed(1);  // 6.4
total(hours(2, 10)).toFixed(1); // 2.4
```

**මෙය වැඩ කරන හැටි**

- **RTO එකෙන් (recovery time objective):** නැවතුණු වෙලාවේ ඉඳන් ආයෙත් වැඩ කරනකම් වැඩිම කොච්චර වෙලා යන්න පුළුවන්ද කියලා කියනවා (AWS docs).
- **කවුරුත් මුකුත් කරන්න කලින්ම ඔරලෝසුව දුවනවා:** දකින එකයි, තීරණය කරන එකයි යන වෙලාවත් ගණන් (general). Health Checks බලන්න.
- **ගේනවට වඩා බලන්න වෙලා යන්න පුළුවන්:** Orders මිලියනයක (55 MB) file එක copy කරන්න ගියේ 21 msයි, 23 msයි. Database එකේ check එකට 171 msයි, 167 msයි (try කරලා බැලුවා).
- **Data ගොඩක් නම් වෙලා යනවා:** 2 TBක් 1 Gbit/s line එකකින් ගේන්න අඩුම පැය 4.4ක් යනවා. එතකොට plan එක කොච්චර හොඳ වුණත් පැය 4ක goal එකක් අල්ලන්න බැහැ (ගණන් හදලා).
- **ඇත්තටම වෙලා තියෙනවා:** Outage එකෙන් පස්සේ GitLab එකට data ආපහු copy කරන්න විතරක් පැය 18ක් විතර ගියා, ඒවා තිබ්බේ හෙමින් disks වල නිසා (GitLab).
- **RPO, RTO කියන්නේ ප්‍රශ්න දෙකක්:** මුකුත් නැති නොවී, දවසක් වහලා තියෙන්නත් පුළුවන් (general).

**උදාහරණය**

_2 TBක් ගේන එකයි, වටේ තියෙන වැඩයි_

```
const hours = (tb, gbit) =>
  tb * 8000 / gbit / 3600;

hours(2, 1).toFixed(1);  // 4.4
hours(2, 10).toFixed(1); // 0.4

// decide, fetch, build, check
const total = (fetch) =>
  0.5 + fetch + 1 + 0.5;

total(hours(2, 1)).toFixed(1);  // 6.4
total(hours(2, 10)).toFixed(1); // 2.4
```

_Words to know:_ RTO (recovery time objective), Restore · _Message:_ All the orders from the copy

---

## Backups you can trust · විශ්වාස කරන්න පුළුවන් backups

### 4. Keep one somewhere else · එකක් වෙන තැනක තියන්න

**Watch:** There’s a copy, but it’s in the same building (“backup: in the cellar”). Then the water comes (“under water ✗”). The Orders DB is gone (“gone, too ✗”), and so is the copy (“backup: wet, too ✗”). Kai’s order can’t be found anywhere (“what lamp? ✗”). From now on, each copy goes to the Backup store in another town (“far away and dry ✓”). When the water comes back, the Second site gets everything from there (“all orders are here ✓”), and Kai gets the lamp (“lamp: on its way ✓”).

**බලන්න:** Copy එකක් තියෙනවා, ඒත් තියෙන්නේ එකම building එකේ (“backup: බිම් මහලේ”). ඊට පස්සේ වතුර එනවා (“වතුර යට ✗”). Orders DB එක නැහැ (“ඒකත් නැහැ ✗”), copy එකත් නැහැ (“backup එකත් තෙමිලා ✗”). Kai ගේ order එක කොහෙවත් නැහැ (“මොන lamp එකද? ✗”). මෙතනින් පස්සේ හැම copy එකක්ම වෙන town එකක තියෙන Backup store එකට යනවා (“ඈතයි, වේලිලා ✓”). ආයෙත් වතුර එනකොට, Second site එකට ඔක්කොම එතනින් ලැබෙනවා (“orders ඔක්කොම මෙතන ✓”), Kai ට lamp එක ලැබෙනවා (“lamp එක එනවා ✓”).

#### Beginner

**In simple words**

You took a photo of the castle. Clever! And where did you put it? In the castle, under the king’s bed. Splash! Now the photo’s gone as well. So give one to Grandma. Grandma lives far away, and nobody’s paddling pool reaches that far.

**Like in real life**

The tin opener is inside the tin. It’s very safe there, and no use to anybody.

**සරලව කිව්වොත්**

ඔයා castle එකේ photo එකක් ගත්තා. දක්ෂයි! ඉතින් ඒක තිබ්බේ කොහෙද? Castle එක ඇතුළේ, රජ්ජුරුවන්ගේ ඇඳ යට. චොස්! දැන් photo එකත් නැහැ. ඉතින් එකක් ආච්චිට දෙන්න. ආච්චි ඉන්නේ ගොඩක් ඈත, කාගෙවත් වතුර pool එකක් එච්චර දුරට එන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tin එක අරින එක තියෙන්නේ tin එක ඇතුළේ. හරිම ආරක්ෂිතයි, ඒත් කාටවත් වැඩක් නැහැ.

#### Advanced

**How it works**

- **The 3-2-1 rule:** three copies of the data, on two kinds of storage, and one of them somewhere else. The original counts as one (general).
- **“Somewhere else” isn’t only a place.** Use another account, too. That helps if somebody gets into the shop’s own one (AWS docs). See the scenario “The locked files”.
- **Don’t just copy the database’s file.** We copied it 20 times while orders were changing, and all 20 copies were damaged. The database’s own backup worked 20 times out of 20 (tried out). SQLite explains why: such a copy can be partly old and partly new (SQLite docs).
- **Lock the contents.** A backup holds every customer’s address. So encrypt it (CISA), and keep the password for it somewhere else, too. If that’s lost, so is the backup (general).
- **The same region isn’t far away.** Two buildings in one town can have the same flood and the same power cut (general).

**Example**

_Three copies, two kinds, one far away_

```
const copies = [ // original included
  { on: "disk", at: "main site" },
  { on: "tape", at: "main site" },
  { on: "cloud", at: "far away" },
];
const kinds = (key) => new Set(
  copies.map((c) => c[key])).size;

copies.length >= 3; // true
kinds("on") >= 2;   // true
kinds("at") >= 2;   // true
```

**මෙය වැඩ කරන හැටි**

- **3-2-1 rule එක:** Data වල copies තුනක්, storage වර්ග දෙකක, එකක් වෙන තැනක. මුල් එකත් එකක් විදිහට ගණන් (general).
- **“වෙන තැනක්” කියන්නේ තැනක් විතරක් නෙවෙයි:** වෙන account එකකුත් පාවිච්චි කරන්න. කවුරුහරි shop එකේ account එකට ආවොත් ඒක උදව් වෙනවා (AWS docs). “Lock කරපු files” scenario එක බලන්න.
- **Database එකේ file එක නිකන්ම copy කරන්න එපා:** Orders වෙනස් වෙන අතරේ අපි ඒක 20 පාරක් copy කළා, copies 20ම කැඩිලා. Database එකේම backup එක 20න් 20ම හරි ගියා (try කරලා බැලුවා). ඒකට හේතුව SQLite කියනවා: එහෙම copy එකක කොටසක් පරණ, කොටසක් අලුත් වෙන්න පුළුවන් (SQLite docs).
- **ඇතුළේ තියෙන දේ lock කරන්න:** Backup එකක හැම customer කෙනෙක්ගේම address එක තියෙනවා. ඉතින් ඒක encrypt කරන්න (CISA), ඒකේ password එකත් වෙන තැනක තියන්න. ඒක නැති වුණොත් backup එකත් නැති වුණා වගේ (general).
- **එකම region එකේ තැනක් ඈත නැහැ:** එකම town එකේ buildings දෙකකට එකම ගංවතුරයි, එකම power cut එකයි එන්න පුළුවන් (general).

**උදාහරණය**

_Copies තුනක්, වර්ග දෙකක්, එකක් ඈත_

```
const copies = [ // original included
  { on: "disk", at: "main site" },
  { on: "tape", at: "main site" },
  { on: "cloud", at: "far away" },
];
const kinds = (key) => new Set(
  copies.map((c) => c[key])).size;

copies.length >= 3; // true
kinds("on") >= 2;   // true
kinds("at") >= 2;   // true
```

_Words to know:_ 3-2-1 rule, Offsite backup, Encryption at rest · _Message:_ A copy of all the orders

---

### 5. Try to rebuild it · ආයෙත් හදලා බලන්න

**Watch:** Every night, the Backup store says the same thing (“backup done ✓”). Everybody’s pleased, and nobody looks. Then the Orders DB is gone (“gone ✗”), and the copy is opened for the first time (“0 orders inside ✗”). Kai’s order is lost (“what lamp? ✗”). After that, Mia does it differently. Every week, the Second site builds a shop from the newest copy (“trying it out…”), counts the orders (“9,214 orders ✓”), and looks at how old the newest one is (“newest: 5 min old ✓”). Next time, it’s just one more try, and Kai’s order is there (“lamp: on its way ✓”).

**බලන්න:** හැමදාම රෑට Backup store එක කියන්නේ එකම දේ (“backup ඉවරයි ✓”). හැමෝම සතුටුයි, ඒත් කවුරුත් බලන්නේ නැහැ. ඊට පස්සේ Orders DB එක නැති වෙනවා (“නැති වුණා ✗”), පළවෙනි පාරට copy එක අරිනවා (“ඇතුළේ orders 0යි ✗”). Kai ගේ order එක නැති වෙලා (“මොන lamp එකද? ✗”). ඊට පස්සේ Mia ඒක වෙනස් විදිහකට කරනවා. හැම සතියකම Second site එක අලුත්ම copy එකෙන් shop එකක් හදනවා (“try කරලා බලනවා…”), orders ගණන් කරනවා (“orders 9,214යි ✓”), අලුත්ම එක කොච්චර පරණද කියලා බලනවා (“අලුත්ම එක: විනාඩි 5යි ✓”). ඊළඟ පාර ඒක තවත් එක try එකක් විතරයි, Kai ගේ order එක එතන තියෙනවා (“lamp එක එනවා ✓”).

#### Beginner

**In simple words**

Click! Every evening, the camera says: “Photo taken!” Then the castle’s gone, and you get out the photos. All black! The lens cap was on, all the time. And nobody ever looked. So every Sunday, build a tiny castle from the newest photo. If that works, it’s a good photo.

**Like in real life**

Before you go on the boat, you put on the life jacket once. In the water, it’s too late to find out that the strap’s missing.

**සරලව කිව්වොත්**

Click! හැමදාම හවසට camera එක කියනවා: “Photo එක ගත්තා!” ඊට පස්සේ castle එක නැති වෙලා, ඔයා photos එළියට ගන්නවා. ඔක්කොම කළුයි! මුල ඉඳන්ම camera එකේ මූඩිය දාලා. කවුරුත් කවදාවත් බැලුවේ නැහැ. ඉතින් හැම ඉරිදම අලුත්ම photo එකෙන් පුංචි castle එකක් හදලා බලන්න. ඒක හරි ගියොත්, photo එක හොඳයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බෝට්ටුවට නගින්න කලින් life jacket එක එක පාරක් ඇඳලා බලනවා. පටිය නැහැ කියලා වතුරෙදි දැනගත්තොත් පරක්කු වැඩියි.

#### Advanced

**How it works**

- **Nobody wants backups. What people want is a restore** (SRE book).
- **“Done” only means that a program has finished.** It says nothing about what’s in the file (general).
- **Which check finds a bad backup?** We made five: empty, cut in half, damaged inside, nine days old, and without any orders. “There’s a file” found none of them. “It isn’t empty” found one. The database’s own check found two, and called the empty file “ok”. Restoring it, counting, and looking at the newest order found all five (tried out).
- **It’s happened.** GitLab’s nightly backup used the wrong version of a program and stopped with an error. The storage was empty. The warnings had been sent by email, and were rejected (GitLab).
- **Let a machine do it,** all the time, and raise the alarm if it doesn’t report a success. You only know that you can restore something if you really do it (SRE book).
- **You get a real number, too:** how long a restore takes. Compare it with your RTO (general).

**Example**

_Three questions for every restored copy_

```
function look(copy) {
  if (!copy.opens) return "broken";
  if (copy.orders < 1000)
    return "too few";
  if (copy.age > 60) // minutes
    return "too old";
  return "good";
}
const ok = {
  opens: true, orders: 9214, age: 5 };

look(ok);                   // good
look({ ...ok, orders: 0 }); // too few
look({ ...ok, age: 900 });  // too old
```

**මෙය වැඩ කරන හැටි**

- **කාටවත් backups ඕනේ නැහැ:** මිනිස්සුන්ට ඕනේ restore එකක් (SRE book).
- **“ඉවරයි” කියන්නේ program එකක් ඉවර වුණා කියන එක විතරයි:** File එක ඇතුළේ මොනවද තියෙන්නේ කියලා ඒකෙන් මුකුත් කියවෙන්නේ නැහැ (general).
- **නරක backup එකක් අහු වෙන්නේ මොන check එකටද?** අපි පහක් හැදුවා: හිස් එකක්, භාගෙට කපපු එකක්, ඇතුළ කැඩිච්ච එකක්, දවස් නවයක් පරණ එකක්, orders නැති එකක්. “File එකක් තියෙනවා” කියන එකට එකක්වත් අහු වුණේ නැහැ. “හිස් නැහැ” කියන එකට එකයි. Database එකේම check එකට දෙකයි, හිස් file එකට ඒක කිව්වේ “ok” කියලා. Restore කරලා, ගණන් කරලා, අලුත්ම order එක බැලුවම පහම අහු වුණා (try කරලා බැලුවා).
- **ඇත්තටම වෙලා තියෙනවා:** GitLab එකේ හැමදාම රෑ ගන්න backup එක program එකේ වැරදි version එකක් පාවිච්චි කරලා, error එකක් ඇවිත් නැවතිලා. Storage එක හිස්. අනතුරු ඇඟවීම් email වලින් ගියා, ඒවා reject වුණා (GitLab).
- **ඒක machine එකකට දෙන්න:** දිගටම කරලා, හරි ගියා කියලා කිව්වේ නැත්නම් alarm එකක් දෙන්න ඕනේ. Restore කරන්න පුළුවන්ද කියලා දැනගන්න පුළුවන් ඇත්තටම කළොත් විතරයි (SRE book).
- **ඇත්ත ගාණකුත් ලැබෙනවා:** Restore එකකට කොච්චර වෙලා යනවද කියන එක. ඒක RTO එකත් එක්ක බලන්න (general).

**උදාහරණය**

_Restore කරපු හැම copy එකකටම ප්‍රශ්න තුනක්_

```
function look(copy) {
  if (!copy.opens) return "broken";
  if (copy.orders < 1000)
    return "too few";
  if (copy.age > 60) // minutes
    return "too old";
  return "good";
}
const ok = {
  opens: true, orders: 9214, age: 5 };

look(ok);                   // good
look({ ...ok, orders: 0 }); // too few
look({ ...ok, age: 900 });  // too old
```

_Words to know:_ Restore test, Restore, Integrity check · _Message:_ All the orders from the copy

---

## Getting going again · ආයෙත් පටන් ගන්න එක

### 6. Four ways to be ready · ලෑස්ති වෙන්න විදිහ හතරක්

**Watch:** How ready should the Second site be? There are four ways, and each one is faster than the one before it. With only a copy in the Backup store, it takes hours (“only a copy: hours”). If the data’s already there, it takes about half an hour (“data ready: 30 minutes”). If a small shop is always running there, it takes minutes (“small, but on: minutes”). And if both shops are always open, it hardly takes any time (“both open: seconds”). But that costs nearly twice as much (“paying for two shops”). Mia chooses the third way. Then the Main site is gone (“gone ✗”), the Front door sends everybody to the Second site (“now to the second site”), and Kai only waits for a few minutes (“ordered ✓”).

**බලන්න:** Second site එක කොච්චර ලෑස්ති වෙලා තියෙන්න ඕනේද? විදිහ හතරක් තියෙනවා, හැම එකක්ම කලින් එකට වඩා ඉක්මන්. Backup store එකේ copy එකක් විතරක් තියෙනවා නම් පැය ගණන් යනවා (“copy එකක් විතරයි: පැය”). Data දැනටමත් එතන නම් පැය භාගයක් විතර (“data තියෙනවා: විනාඩි 30”). පොඩි shop එකක් හැමදාම එතන දුවනවා නම් විනාඩි ටිකයි (“පොඩියට on: විනාඩි”). Shops දෙකම හැමදාම ඇරලා නම් වෙලාවක් යන්නේම නැති තරම් (“දෙකම ඇරලා: තත්පර”). ඒත් ඒකට දෙගුණයක් විතර සල්ලි යනවා (“shops දෙකකට ගෙවනවා”). Mia තුන්වෙනි විදිහ තෝරනවා. ඊට පස්සේ Main site එක නැති වෙනවා (“නැති වුණා ✗”), Front door එක හැමෝවම Second site එකට යවනවා (“දැන් second site එකට”), Kai ට ඉන්න වෙන්නේ විනාඩි කීපයයි (“order කළා ✓”).

#### Beginner

**In simple words**

The knights need a second castle. One: Grandma has a photo, and the blocks are still in the shop. Two: Grandma has a box with all the blocks. Three: Grandma has a small castle that’s already standing. Four: Grandma has one just as big as yours, and you play in both. With number four, the knights just walk across. But you need twice as many blocks!

**Like in real life**

A garden party, and it might rain. Do you know the phone number of a hall, or are the tables already set in there?

**සරලව කිව්වොත්**

Knights ලාට දෙවෙනි castle එකක් ඕනේ. එක: ආච්චි ළඟ photo එකක් තියෙනවා, blocks තාම කඩේ. දෙක: ආච්චි ළඟ blocks ඔක්කොම තියෙන පෙට්ටියක් තියෙනවා. තුන: ආච්චි ළඟ දැනටමත් හදපු පොඩි castle එකක් තියෙනවා. හතර: ආච්චි ළඟ ඔයාගේ එක තරමටම ලොකු එකක් තියෙනවා, ඔයා දෙකේම සෙල්ලම් කරනවා. හතරවෙනි එකේදී knights ලා නිකන්ම එහාට ඇවිදගෙන යනවා. ඒත් blocks දෙගුණයක් ඕනේ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වත්තේ party එකක්, ඒත් වහින්න පුළුවන්. Hall එකක phone number එක විතරක් දන්නවද, නැත්නම් එතන මේස දැනටමත් ලෑස්තිද?

#### Advanced

**How it works**

- **Backup and restore:** only the data is somewhere else. Everything else is built up after the disaster. It costs the least (AWS docs), and takes hours (general).
- **Pilot light:** the data’s already there and up to date, but the shop is switched off. So it can’t answer anybody until it’s switched on (AWS docs). That takes tens of minutes (general).
- **Warm standby:** a small shop is always running. It can answer at once, but not everybody, so it has to get bigger (AWS docs). That takes minutes (general).
- **Multi-site active/active:** both serve customers all the time. There’s hardly any wait, but it’s the most expensive and the most complicated (AWS docs).
- **The same order in a small test,** with a million orders: the first new order came after 377 and 361 ms with only a backup, after 179 and 182 ms with the data ready, and after 37 and 33 ms with a shop that was running (tried out). Real shops need longer, because machines, networks and people are involved.
- **Even the fourth way needs backups,** because deleted or damaged data is deleted or damaged at both sites (AWS docs).

**Example**

_The cheapest way that’s fast enough_

```
// name, minutes, price per month
// made-up numbers, cheapest first
const ways = [
  ["backup and restore", 240, 50],
  ["pilot light", 30, 300],
  ["warm standby", 5, 900],
  ["active/active", 0, 2000],
];
const cheapest = (rto) =>
  ways.find((w) => w[1] <= rto)[0];

cheapest(480); // backup and restore
cheapest(60);  // pilot light
cheapest(10);  // warm standby
```

**මෙය වැඩ කරන හැටි**

- **Backup and restore:** වෙන තැනක තියෙන්නේ data විතරයි. අනිත් ඔක්කොම හදන්නේ disaster එකට පස්සේ. අඩුම සල්ලි යන්නේ මේකට (AWS docs), ඒත් පැය ගණන් යනවා (general).
- **Pilot light:** Data දැනටමත් එතන, අලුත්ම විදිහට. ඒත් shop එක off කරලා. ඉතින් on කරනකම් කාටවත් උත්තර දෙන්න බැහැ (AWS docs). විනාඩි දහයෙන් දහයට ගණන් වෙලාවක් යනවා (general).
- **Warm standby:** පොඩි shop එකක් හැමදාම දුවනවා. එවෙලේම උත්තර දෙන්න පුළුවන්, ඒත් හැමෝටම නෙවෙයි, ඉතින් ලොකු වෙන්න ඕනේ (AWS docs). විනාඩි කීපයක් යනවා (general).
- **Multi-site active/active:** දෙකම හැම වෙලේම customers ලාට වැඩ කරනවා. ඉන්න වෙන්නේ නැති තරම්, ඒත් වියදම වැඩිම, සංකීර්ණම විදිහ මේක (AWS docs).
- **පොඩි test එකකත් පිළිවෙළ එකමයි:** Orders මිලියනයක් එක්ක, පළවෙනි අලුත් order එක ආවේ backup එකක් විතරක් තියෙනකොට 377 msයි 361 msයි. Data ලෑස්ති නම් 179 msයි 182 msයි. Shop එක දුවනවා නම් 37 msයි 33 msයි (try කරලා බැලුවා). ඇත්ත shops වලට ඊට වඩා වෙලා යනවා, machines, networks, මිනිස්සුත් ඉන්න නිසා.
- **හතරවෙනි විදිහටත් backups ඕනේ:** Delete වෙච්ච, නැත්නම් කැඩිච්ච data, sites දෙකේම එහෙම වෙන නිසා (AWS docs).

**උදාහරණය**

_ඇති තරම් ඉක්මන්, ලාබම විදිහ_

```
// name, minutes, price per month
// made-up numbers, cheapest first
const ways = [
  ["backup and restore", 240, 50],
  ["pilot light", 30, 300],
  ["warm standby", 5, 900],
  ["active/active", 0, 2000],
];
const cheapest = (rto) =>
  ways.find((w) => w[1] <= rto)[0];

cheapest(480); // backup and restore
cheapest(60);  // pilot light
cheapest(10);  // warm standby
```

_Words to know:_ Backup and restore, Pilot light, Warm standby, Multi-site active/active · _Message:_ One lamp, please

---

### 7. A plan, and practice · Plan එකකුයි, practice එකකුයි

**Watch:** In the middle of the night, the Main site is gone (“gone ✗”). The Second site is ready (“I’m ready…”), but nobody knows who may send the customers there (“who may switch over?”). And where are the instructions? (“the plan was in here ✗”). Kai waits (“still closed…”). The next day, Mia writes a new plan, and puts a copy somewhere else (“the plan’s here, too ✓”). On a quiet Tuesday, everybody practises (“practice: 3 steps wrong”), and once more (“practice: 40 minutes ✓”). Then it happens again. This time, it’s clear who decides (“Mia says: switch! ✓”), and Kai can buy the lamp (“ordered ✓”).

**බලන්න:** මහ රෑ Main site එක නැති වෙනවා (“නැති වුණා ✗”). Second site එක ලෑස්තියි (“මම ලෑස්තියි…”), ඒත් customers ලාව එතනට යවන්න පුළුවන් කාටද කියලා කවුරුත් දන්නේ නැහැ (“මාරු කරන්නේ කවුද?”). කරන හැටි ලියපු එක කෝ? (“plan එක තිබ්බේ මෙතන ✗”). Kai බලාගෙන ඉන්නවා (“තාම වහලා…”). පහුවදා Mia අලුත් plan එකක් ලියලා, copy එකක් වෙන තැනක තියනවා (“plan එක මෙතනත් ✓”). නිස්කලංක අඟහරුවාදාවක හැමෝම practice කරනවා (“practice: වැරදි 3යි”), ආයෙත් එක පාරක් (“practice: විනාඩි 40යි ✓”). ඊට පස්සේ ඒක ආයෙත් වෙනවා. මේ පාර තීරණය කරන්නේ කවුද කියලා පැහැදිලියි (“Mia: මාරු කරන්න! ✓”), Kai ට lamp එක ගන්න පුළුවන් (“order කළා ✓”).

#### Beginner

**In simple words**

Splash! Everybody shouts. You run for a towel. Your sister runs for a towel, too. And nobody rings Grandma! So now there’s a list on the kitchen door. One: towels, that’s you. Two: ring Grandma, that’s your sister. Three: carry blocks, that’s Dad. And on Sundays, you all play “Splash!”, but without any water.

**Like in real life**

Before a play, everybody rehearses. On the big night, you know where to stand.

**සරලව කිව්වොත්**

චොස්! හැමෝම කෑගහනවා. ඔයා තුවායක් ගේන්න දුවනවා. නංගිත් තුවායක් ගේන්න දුවනවා. ආච්චිට කවුරුත් call කරන්නේ නැහැ! ඉතින් දැන් කුස්සියේ දොරේ list එකක් තියෙනවා. එක: තුවා, ඒ ඔයා. දෙක: ආච්චිට call කරන එක, ඒ නංගි. තුන: blocks ගේන එක, ඒ තාත්තා. ඉරිදාට හැමෝම “චොස්!” සෙල්ලම කරනවා, ඒත් වතුර නැතුව.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නාට්‍යයකට කලින් හැමෝම practice කරනවා. ලොකු දවසේ තමන් හිටගන්න තැන හැමෝම දන්නවා.

#### Advanced

**How it works**

- **A runbook has all the steps in order,** so exact that somebody else can do it, tired, at three in the morning (general).
- **Write down who decides.** Switching over costs some time and some data, even if it was a false alarm. So often a person decides, and a machine does all the steps, like at the push of a button (AWS docs).
- **What comes first?** The shop needs a login and data, and both need a network. Start in that order, and leave the nice extras for later (general).
- **The plan mustn’t be lost, too.** Keep a copy on paper and one that works offline (CISA). That goes for passwords and phone numbers as well (general).
- **Practice pays off.** In 2011, Gmail lost a lot of mail, and got it back from tape. The team could say beforehand how long it would take, and was only a few hours out, because they’d practised it many times (SRE book).
- **After each practice, repair the plan.** Things change: last year’s server names are no help today (general).

**Example**

_What has to start first?_

```
const needs = {
  shop: ["data", "login"],
  login: ["network"],
  data: ["network"],
  network: [],
};
const order = [];
function start(part) {
  needs[part].forEach(start);
  if (!order.includes(part))
    order.push(part);
}
const all = start("shop");

order.join(", ");
// network, data, login, shop
```

**මෙය වැඩ කරන හැටි**

- **Runbook එකක හැම පියවරක්ම පිළිවෙළට තියෙනවා:** ඒක කොච්චර හරියටම ලියලාද කියනවා නම්, වෙන කෙනෙකුට, මහන්සි වෙලා, පාන්දර තුනට වුණත් කරන්න පුළුවන් (general).
- **තීරණය කරන්නේ කවුද කියලා ලියන්න:** බොරු alarm එකකට වුණත්, මාරු වුණොත් වෙලාවයි data ටිකකුයි නැති වෙනවා. ඉතින් ගොඩක් වෙලාවට තීරණය කරන්නේ කෙනෙක්, button එකක් එබුවා වගේ පියවර ඔක්කොම කරන්නේ machine එකක් (AWS docs).
- **මුලින්ම ඕනේ මොනවද?** Shop එකට login එකයි data යි ඕනේ, ඒ දෙකටම network එක ඕනේ. ඒ පිළිවෙළට පටන් ගන්න, ලස්සනට තියෙන අමතර දේවල් පස්සට තියන්න (general).
- **Plan එකත් නැති වෙන්න දෙන්න එපා:** කොළේක print කරපු එකකුයි, offline වැඩ කරන එකකුයි තියාගන්න (CISA). Passwords, phone numbers වලටත් එහෙමයි (general).
- **Practice එකෙන් ප්‍රයෝජන තියෙනවා:** 2011දී Gmail එකෙන් mails ගොඩක් නැති වුණා, ඒවා tape වලින් ආපහු ගත්තා. කොච්චර වෙලා යනවද කියලා team එක කලින්ම කිව්වා, වැරදුණේ පැය කීපයකින් විතරයි. එයාලා ඒක ගොඩක් පාරවල් practice කරලා තිබ්බ නිසා (SRE book).
- **හැම practice එකකටම පස්සේ plan එක හදන්න:** දේවල් වෙනස් වෙනවා: ගිය අවුරුද්දේ server නම් වලින් අද වැඩක් නැහැ (general).

**උදාහරණය**

_මුලින්ම පටන් ගන්න ඕනේ මොනවද?_

```
const needs = {
  shop: ["data", "login"],
  login: ["network"],
  data: ["network"],
  network: [],
};
const order = [];
function start(part) {
  needs[part].forEach(start);
  if (!order.includes(part))
    order.push(part);
}
const all = start("shop");

order.join(", ");
// network, data, login, shop
```

_Words to know:_ Runbook, Failover, Disaster recovery drill · _Message:_ Nobody’s answering

---

### 8. The way back home · ආපහු ගෙදර යන පාර

**Watch:** This time, it was only the power, and the Second site has been selling since yesterday (“selling since yesterday”). Now the lights are on again (“power’s back!”). Straight home, then? No! The Orders DB only knows the old orders (“I stop at order 300”). And order 301 exists twice, once from just before the power cut and once from the Second site (“two orders are 301 ✗”). So Mia gives each site a letter (“mine start with B ✓”). First, all the new orders are carried home (“carrying them home…”), until nothing’s missing (“all orders are here ✓”). Only then does the Front door switch back (“to the main site again”), and Kai’s lamp isn’t lost on the way (“lamp: on its way ✓”).

**බලන්න:** මේ පාර ගියේ current එක විතරයි, ඊයේ ඉඳන් විකුණන්නේ Second site එක (“ඊයේ ඉඳන් විකුණනවා”). දැන් light ආයෙත් පත්තු වෙලා (“current එක ආවා!”). එහෙනම් කෙළින්ම ගෙදර? නැහැ! Orders DB එක දන්නේ පරණ orders විතරයි (“මගේ අන්තිම එක 300”). Order 301 දෙපාරක් තියෙනවා, එකක් current එක යන්න පොඩ්ඩකට කලින් ආපු එක, අනික Second site එකේ එක (“301 orders දෙකක් ✗”). ඉතින් Mia හැම site එකකටම අකුරක් දෙනවා (“මගේ ඒවා B වලින් ✓”). මුලින්ම අලුත් orders ඔක්කොම ගෙදර ගෙනියනවා (“ගෙදර ගෙනියනවා…”), මුකුත් අඩු නැති වෙනකම් (“orders ඔක්කොම මෙතන ✓”). Front door එක ආපහු මාරු වෙන්නේ ඊට පස්සේ (“ආයෙත් main site එකට”), Kai ගේ lamp එක පාරේ නැති වෙන්නේ නැහැ (“lamp එක එනවා ✓”).

#### Beginner

**In simple words**

The room’s dry again. Let’s go home! But wait: at Grandma’s, you’ve built a new dragon’s tower. If you just run home and go on playing, it isn’t there. So first, take a photo at Grandma’s. Then build the dragon’s tower at home. And when nothing’s missing any more, Grandma puts the blocks away.

**Like in real life**

At the end of the holiday, you pack what you brought with you, and also the shells that you found there.

**සරලව කිව්වොත්**

කාමරේ ආයෙත් වේලිලා. ගෙදර යමු! ඒත් ඉන්න: ආච්චිගේ ගෙදරදී ඔයා අලුත් dragon tower එකක් හැදුවා. නිකන්ම ගෙදර දුවගෙන ගිහින් සෙල්ලම් කළොත්, ඒක එතන නැහැ. ඉතින් මුලින්ම ආච්චිගේ ගෙදරදී photo එකක් ගන්න. ඊට පස්සේ dragon tower එක ගෙදර හදන්න. මුකුත් අඩු නැති වුණාම තමයි ආච්චි blocks අස් කරන්නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නිවාඩුව ඉවර වෙනකොට, ගෙනාපු බඩු වගේම, එහෙදි අහුලගත්ත බෙල්ලොත් bag එකට දාගන්නවා.

#### Advanced

**How it works**

- **Going back is called failback.** It’s a move of its own, and needs a plan of its own (general).
- **The direction has turned round.** During the disaster, the Second site has the truth, and the Main site has to catch up. Whoever copies the wrong way round deletes the new orders (general).
- **The same number twice:** 20 orders hadn’t reached the second site yet, and both sites went on counting. 20 numbers were used twice, and only 280 of 300 orders got home. With a letter for each site, all 300 did (tried out).
- **GitLab made a gap instead.** Before opening again, it moved all counters up by 100,000, so that no number could come twice (GitLab).
- **Only one site may sell.** Make sure that the old one doesn’t wake up and take orders, too (general). See Redundancy.
- **There’s no hurry now.** Choose a quiet hour, and practise this way as well (general).

**Example**

_The same number twice, and with a letter_

```
// order 2 never reached site B
const a = { 1: "lamp", 2: "chair" };
const b = { 1: "lamp", 2: "clock" };
Object.values({ ...a, ...b })
  .join(", "); // lamp, clock

// with a letter for each site
const A = { a1: "lamp", a2: "chair" };
const B = { a1: "lamp", b1: "clock" };
Object.values({ ...A, ...B })
  .join(", "); // lamp, chair, clock
```

**මෙය වැඩ කරන හැටි**

- **ආපහු යන එකට කියන්නේ failback:** ඒකත් වෙනම මාරුවක්, ඒකටත් වෙනම plan එකක් ඕනේ (general).
- **දැන් යන පැත්ත අනිත් අතට හැරිලා:** Disaster එක අතරේ ඇත්ත තියෙන්නේ Second site එකේ, Main site එක ඒ තරමට එන්න ඕනේ. වැරදි පැත්තට copy කළොත් අලුත් orders මැකෙනවා (general).
- **එකම number එක දෙපාරක්:** Orders 20ක් තාම second site එකට ගිහින් නැහැ, sites දෙකම දිගටම ගණන් කළා. Numbers 20ක් දෙපාරක් පාවිච්චි වුණා, orders 300න් ගෙදර ආවේ 280යි. හැම site එකකටම අකුරක් දුන්නම 300ම ආවා (try කරලා බැලුවා).
- **GitLab එක කළේ පරතරයක් තියපු එක:** ආයෙත් අරින්න කලින් counters ඔක්කොම 100,000කින් උඩට ගෙනිච්චා, එකම number එක දෙපාරක් එන්න බැරි වෙන්න (GitLab).
- **විකුණන්න පුළුවන් එක site එකකට විතරයි:** පරණ එක ඇහැරිලා, ඒකත් orders ගන්නේ නැති වෙන්න බලාගන්න (general). Redundancy බලන්න.
- **දැන් හදිස්සියක් නැහැ:** සෙනඟ අඩු වෙලාවක් තෝරන්න, මේ පාරත් practice කරන්න (general).

**උදාහරණය**

_එකම number එක දෙපාරක්, අකුරක් එක්කත්_

```
// order 2 never reached site B
const a = { 1: "lamp", 2: "chair" };
const b = { 1: "lamp", 2: "clock" };
Object.values({ ...a, ...b })
  .join(", "); // lamp, clock

// with a letter for each site
const A = { a1: "lamp", a2: "chair" };
const B = { a1: "lamp", b1: "clock" };
Object.values({ ...A, ...B })
  .join(", "); // lamp, chair, clock
```

_Words to know:_ Failback, Failover, Split brain · _Message:_ The new orders, on their way home

---

## Scenarios

## Scenario: The locked files · Lock කරපු files

A stranger locks up the orders and wants money. Which copy is still safe?

නාඳුනන කෙනෙක් orders lock කරලා සල්ලි ඉල්ලනවා. තාම බේරිලා තියෙන්නේ මොන copy එකද?

### 1. Every copy within reach · හැම copy එකක්ම අතට ළඟ

**Watch:** A stranger has got into the Main site (“a stranger’s in here ✗”), and locks up all the orders (“locked. Pay up! ✗”). There are copies, luckily. But the Main site may delete them, so the stranger can as well (“all copies deleted ✗”). Kai can’t buy anything (“shop’s closed ✗”). At least Mia pulls out the plug to all the others at once, so that it doesn’t spread (“cut off from the rest”).

**බලන්න:** නාඳුනන කෙනෙක් Main site එකට ඇවිත් (“නාඳුනන කෙනෙක් ඇතුළේ ✗”), orders ඔක්කොම lock කරනවා (“lock කළා. ගෙවන්න! ✗”). වාසනාවට copies තියෙනවා. ඒත් Main site එකට ඒවා delete කරන්න පුළුවන්, ඉතින් ඒ කෙනාටත් පුළුවන් (“copies ඔක්කොම මැකුවා ✗”). Kai ට මුකුත් ගන්න බැහැ (“shop එක වහලා ✗”). අඩුම තරමේ Mia එවෙලේම අනිත් ඔක්කොම එක්ක තියෙන connection එක ගලවනවා, තව පැතිරෙන්නේ නැති වෙන්න (“අනිත් ඒවායින් වෙන් කළා”).

#### Beginner

**In simple words**

A cheeky raven has put your castle into a big box, and is sitting on the lid. “Bring me all your sweets, or you won’t get it back!” And the photo? It was hanging next to the castle, so the raven’s got that, too. A photo that the raven can reach doesn’t help you at all.

**Like in real life**

You hide your sweets from your brother, and then you tell him where they are.

**සරලව කිව්වොත්**

දඟකාර කපුටෙක් ඔයාගේ castle එක ලොකු පෙට්ටියකට දාලා, මූඩිය උඩ ඉඳගෙන ඉන්නවා. “ඔයාගේ sweets ඔක්කොම ගේන්න, නැත්නම් ආපහු දෙන්නේ නැහැ!” Photo එක? ඒක එල්ලලා තිබ්බේ castle එක ළඟමයි, ඉතින් ඒකත් කපුටා ගාව. කපුටාට අල්ලන්න පුළුවන් photo එකකින් ඔයාට වැඩක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Sweets මල්ලිගෙන් හංගනවා, ඊට පස්සේ හැංගුවේ කොහෙද කියලා මල්ලිටම කියනවා.

#### Advanced

**How it works**

- **Ransomware** makes files unreadable, and then somebody demands money (CISA).
- **It looks for the backups, too,** and tries to delete them or lock them up (CISA). So whatever the shop’s own account may delete isn’t safe (general).
- **First cut the affected machines off from the network,** so that it doesn’t spread (CISA).
- **Paying is no guarantee** that you’ll get your data back (general).
- **Report it and get help.** If data was taken, there may also be laws about whom you have to tell (CISA).

**Example**

_If the shop may delete its copies_

```
const shopMay = ["add", "delete"];
const copies = ["Mon", "Tue", "Wed"];

// a stranger has the shop's password
const left = (may) =>
  may.includes("delete")
    ? [] : copies;

left(shopMay).length; // 0
left(["add"]).length; // 3
```

**මෙය වැඩ කරන හැටි**

- **Ransomware:** Files කියවන්න බැරි කරලා, ඊට පස්සේ සල්ලි ඉල්ලනවා (CISA).
- **ඒක backups ත් හොයනවා:** ඒවා delete කරන්න, නැත්නම් lock කරන්න බලනවා (CISA). ඉතින් shop එකේ account එකට delete කරන්න පුළුවන් මුකුත් ආරක්ෂිත නැහැ (general).
- **මුලින්ම අහු වෙච්ච machines network එකෙන් වෙන් කරන්න:** එතකොට ඒක පැතිරෙන්නේ නැහැ (CISA).
- **ගෙව්වා කියලා සහතිකයක් නැහැ:** Data ආපහු ලැබෙයි කියලා විශ්වාස කරන්න බැහැ (general).
- **කියන්න, උදව් ගන්න:** Data අරන් ගිහින් නම්, කාටද කියන්න ඕනේ කියලා නීතිත් තියෙන්න පුළුවන් (CISA).

**උදාහරණය**

_Shop එකට copies delete කරන්න පුළුවන් නම්_

```
const shopMay = ["add", "delete"];
const copies = ["Mon", "Tue", "Wed"];

// a stranger has the shop's password
const left = (may) =>
  may.includes("delete")
    ? [] : copies;

left(shopMay).length; // 0
left(["add"]).length; // 3
```

_Words to know:_ Ransomware, Containment · _Message:_ Delete all the copies!

---

### 2. One copy that nobody can change · කාටවත් වෙනස් කරන්න බැරි copy එකක්

**Watch:** The same thing again. But now, the Main site can only add new copies (“adding: yes. Delete: no”). The orders are locked up (“locked. Pay up! ✗”). The stranger tries to delete the copies, and can’t (“not for 30 days ✓”). Mia doesn’t pay. At the Second site, everything’s built new, from a copy that’s older than the break-in (“clean and new ✓”). All the passwords are changed (“new passwords ✓”). Then Kai gets the lamp (“ordered ✓”).

**බලන්න:** ආයෙත් එකම දේ. ඒත් දැන් Main site එකට පුළුවන් අලුත් copies එකතු කරන්න විතරයි (“add: ඔව්. Delete: බැහැ”). Orders lock කරනවා (“lock කළා. ගෙවන්න! ✗”). ඒ කෙනා copies delete කරන්න හදනවා, ඒත් බැහැ (“දවස් 30ක් බැහැ ✓”). Mia ගෙවන්නේ නැහැ. Second site එකේ ඔක්කොම අලුතෙන් හදනවා, ඒ කෙනා එන්න කලින් ගත්ත copy එකකින් (“පිරිසිදුයි, අලුත් ✓”). Passwords ඔක්කොම මාරු කරනවා (“අලුත් passwords ✓”). ඊට පස්සේ Kai ට lamp එක ලැබෙනවා (“order කළා ✓”).

#### Beginner

**In simple words**

This time, the photo’s behind thick glass at Grandma’s. Everybody may put in a new one, but nobody can take one out. Not even you! “Bring me your sweets!” says the raven. “No, thank you,” you say, and start building. The raven sits on its box, and is rather bored.

**Like in real life**

A tattoo on Grandpa’s arm. You can put another one next to it, but you can’t rub it out.

**සරලව කිව්වොත්**

මේ පාර photo එක තියෙන්නේ ආච්චිගේ ගෙදර, මහත වීදුරුවක් පිටිපස්සේ. හැමෝටම අලුත් එකක් දාන්න පුළුවන්, ඒත් කාටවත් එකක් එළියට ගන්න බැහැ. ඔයාටවත් බැහැ! “ඔයාගේ sweets ගේන්න!” කියලා කපුටා කියනවා. “එපා, thank you,” කියලා ඔයා හදන්න පටන් ගන්නවා. කපුටා පෙට්ටිය උඩ ඉන්නවා, එයාට හරිම කම්මැලියි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සීයාගේ අතේ තියෙන tattoo එකක්. ඒ ළඟින් තව එකක් ගහන්න පුළුවන්, ඒත් මකන්න බැහැ.

#### Advanced

**How it works**

- **Immutable** means that the storage refuses to change or delete a copy until its time is up, no matter who asks (general). Some clouds offer that. But set it up carefully, because a mistake in it can get expensive (CISA).
- **Offline works, too:** what isn’t connected can’t be reached (CISA).
- **Which copy is clean?** The stranger may have been there for weeks before anybody noticed. So look for what they left behind before you use a copy (CISA), and take one from before it began.
- **Build the machines new from a clean template,** the most important ones first. Change the passwords, close the hole that the stranger came through, and only connect clean machines (CISA).

**Example**

_Locked for 30 days_

```
const today = 100;
const keep = 30; // days
const remove = (made) =>
  today - made < keep
    ? "refused" : "removed";

remove(99); // refused
remove(80); // refused
remove(60); // removed
```

**මෙය වැඩ කරන හැටි**

- **Immutable:** කාලේ ඉවර වෙනකම්, කවුරු ඉල්ලුවත්, copy එකක් වෙනස් කරන්න, delete කරන්න storage එක ඉඩ දෙන්නේ නැහැ (general). සමහර clouds වල ඒක තියෙනවා. ඒත් පරිස්සමෙන් හදන්න, ඒකේ වැරැද්දකට ගොඩක් සල්ලි යන්න පුළුවන් (CISA).
- **Offline ත් හරි:** Connect කරලා නැති දේකට කාටවත් එන්න බැහැ (CISA).
- **පිරිසිදු copy එක මොකක්ද?** කවුරුත් දකින්න කලින් ඒ කෙනා සති ගණන් ඇතුළේ ඉන්න ඇති. ඉතින් copy එකක් පාවිච්චි කරන්න කලින්, එයා දාලා ගිය දේවල් හොයන්න (CISA), ඒක පටන් ගන්න කලින් එකක් ගන්න.
- **Machines පිරිසිදු template එකකින් අලුතෙන් හදන්න:** වැදගත්ම ඒවා මුලින්. Passwords මාරු කරලා, ඒ කෙනා ආපු හිල වහලා, පිරිසිදු machines විතරක් connect කරන්න (CISA).

**උදාහරණය**

_දවස් 30කට lock කරලා_

```
const today = 100;
const keep = 30; // days
const remove = (made) =>
  today - made < keep
    ? "refused" : "removed";

remove(99); // refused
remove(80); // refused
remove(60); // removed
```

_Words to know:_ Immutable backup, Offline backup · _Message:_ No. This copy is locked

---

## Scenario: The mistake nobody noticed · කවුරුත් දැක්කේ නැති වැරැද්ද

The prices have been wrong for three weeks, and so are all the newer copies.

සති තුනක් තිස්සේ මිල වැරදියි, අලුත් copies ඔක්කොමත් වැරදියි.

### 1. Every new copy has it, too · හැම අලුත් copy එකකමත් ඒක තියෙනවා

**Watch:** A small change to the shop mixes up the prices (“lamp: 4 instead of 40”). Nobody notices. Every night, there’s a new copy (“copy done ✓”), and it’s kept for seven days. Three weeks later, Kai wonders (“a lamp for only 4?!”). Mia opens the copies, one by one (“7 copies, all wrong ✗”). The right prices aren’t in any of them.

**බලන්න:** Shop එකේ පොඩි වෙනසකින් මිල පැටලෙනවා (“lamp: 40 වෙනුවට 4යි”). කවුරුත් දකින්නේ නැහැ. හැමදාම රෑට අලුත් copy එකක් එනවා (“copy ඉවරයි ✓”), ඒක දවස් හතක් තියාගන්නවා. සති තුනකට පස්සේ Kai ට පුදුමයි (“lamp එකක් 4ටද?!”). Mia copies එකින් එක අරිනවා (“copies 7ම වැරදියි ✗”). හරි මිල ඒ එකකවත් නැහැ.

#### Beginner

**In simple words**

Somebody’s put the castle gate in upside down. Every evening, there’s a new photo, and the oldest one goes in the bin. After three weeks, a knight bumps into it. Ouch! “What did the gate look like before?” You look at all seven photos. It’s upside down in every one!

**Like in real life**

The kitchen clock is ten minutes slow. And you set all the other clocks by it.

**සරලව කිව්වොත්**

කවුරුහරි castle එකේ gate එක උඩු යටිකුරු කරලා හයි කරලා. හැමදාම හවසට අලුත් photo එකක් එනවා, පරණම එක කුණු කූඩෙට යනවා. සති තුනකට පස්සේ knight කෙනෙක් ඒකේ හැප්පෙනවා. අයියෝ! “Gate එක කලින් තිබ්බේ කොහොමද?” ඔයා photos හතම බලනවා. හැම එකේම උඩු යටිකුරුයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුස්සියේ ඔරලෝසුව විනාඩි දහයක් පහුයි. අනිත් ඔරලෝසු ඔක්කොම හැදුවෙත් ඒක බලලා.

#### Advanced

**How it works**

- **A backup copies mistakes as well,** because it copies everything (general).
- **A spare or a second site is no help here.** It gets the mistake as well, probably before you can stop it (SRE book). See Redundancy.
- **Retention** says how long copies are kept. It has to be longer than the time that you need to notice something. After 21 days, seven daily copies are all wrong (worked out).
- **Slow damage is the hardest kind.** At Google, some of it was only found after weeks or months. So many of its services keep backups for 30 to 90 days (SRE book).
- **It’s happened:** in 2012, a clean-up job at Google Music deleted about 600,000 songs by mistake. It came out a month later, because a user complained (SRE book).
- **Going far back needn’t cost much.** Keep 14 daily, 8 weekly and 12 monthly copies: that’s 34 copies, and they go back about a year (worked out).

**Example**

_Does any copy go back far enough?_

```
const wrongFor = 21; // days
const good = (ages) =>
  ages.filter((a) => a > wrongFor);

const daily = [1, 2, 3, 4, 5, 6, 7];
good(daily).length; // 0

const thin = [1, 2, 3, 7, 14, 28];
good(thin); // [28]
```

**මෙය වැඩ කරන හැටි**

- **Backup එකක් වැරදිත් copy කරනවා:** ඔක්කොම copy කරන නිසා (general).
- **මෙතනදී spare එකකින්, second site එකකින් වැඩක් නැහැ:** ඒවටත් වැරැද්ද යනවා, ගොඩක් වෙලාවට ඔයා නවත්තන්න කලින් (SRE book). Redundancy බලන්න.
- **Retention:** Copies කොච්චර කල් තියාගන්නවද කියන එක. මොකක්හරි දකින්න යන කාලෙට වඩා ඒක දිග වෙන්න ඕනේ. දවස් 21කට පස්සේ, දවසේ copies හතම වැරදියි (ගණන් හදලා).
- **අමාරුම හෙමින් වෙන හානිය:** Google එකේ සමහර ඒවා දැක්කේ සති, මාස ගණනකට පස්සේ. ඉතින් එයාලගේ services ගොඩක backups දවස් 30ත් 90ත් අතර තියාගන්නවා (SRE book).
- **ඇත්තටම වෙලා තියෙනවා:** 2012දී Google Music එකේ clean-up job එකක් වැරදිලා songs 600,000ක් විතර delete කළා. ඒක දැනගත්තේ මාසෙකට පස්සේ, user කෙනෙක් කිව්ව නිසා (SRE book).
- **ඈතට යන්න ගොඩක් වියදම් වෙන්න ඕනේ නැහැ:** දවසේ ඒවා 14ක්, සතියේ ඒවා 8ක්, මාසේ ඒවා 12ක් තියාගන්න: ඒ copies 34යි, අවුරුද්දක් විතර ආපස්සට යනවා (ගණන් හදලා).

**උදාහරණය**

_ඇති තරම් පරණ copy එකක් තියෙනවද?_

```
const wrongFor = 21; // days
const good = (ages) =>
  ages.filter((a) => a > wrongFor);

const daily = [1, 2, 3, 4, 5, 6, 7];
good(daily).length; // 0

const thin = [1, 2, 3, 7, 14, 28];
good(thin); // [28]
```

_Words to know:_ Retention, Data corruption · _Message:_ A lamp, for 4

---

### 2. Take back only what’s broken · කැඩිච්ච දේ විතරක් ආපහු ගන්න

**Watch:** Now Mia also keeps some older copies (“4 weeks old: lamp 40 ✓”). Should the whole copy go back? Then all orders since that day would be gone (“5,000 orders gone? ✗”). So the old copy is opened next to it, at the Second site (“just looking…”). Only the prices are taken from it (“40 prices repaired ✓”), and all the orders stay. The lamp costs 40 again (“lamp: 40. That’s fair ✓”).

**බලන්න:** දැන් Mia පරණ copies ටිකකුත් තියාගන්නවා (“සති 4ක් පරණ: lamp 40 ✓”). මුළු copy එකම ආපහු දාන්නද? එතකොට ඒ දවසේ ඉඳන් ආපු orders ඔක්කොම නැති වෙනවා (“orders 5,000ක් නැතිද? ✗”). ඉතින් පරණ copy එක අරින්නේ ඒ ළඟින්, Second site එකේ (“බලනවා විතරයි…”). ඒකෙන් ගන්නේ මිල විතරයි (“මිල 40ක් හැදුවා ✓”), orders ඔක්කොම එහෙමම තියෙනවා. Lamp එක ආයෙත් 40යි (“lamp: 40. හරි සාධාරණයි ✓”).

#### Beginner

**In simple words**

This time, there’s an older photo as well, and the gate’s the right way up. Do you tear down the whole castle and start again? No! Everything that you’ve built since then would be gone. You just look closely at the gate in the photo, and turn the gate round. Done!

**Like in real life**

Juice on one page of your exercise book. You copy that page from a friend, and not the whole book.

**සරලව කිව්වොත්**

මේ පාර පරණ photo එකකුත් තියෙනවා, ඒකේ gate එක හරි පැත්තට. මුළු castle එකම කඩලා ආයෙත් මුල ඉඳන් හදනවද? නැහැ! එතකොට ඊට පස්සේ හදපු ඔක්කොම නැති වෙනවා. Photo එකේ gate එක දිහා හොඳට බලලා, gate එක විතරක් හරවනවා. ඉවරයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Exercise book එකේ එක පිටුවකට juice වැටුණා. යාළුවාගෙන් copy කරගන්නේ ඒ පිටුව, මුළු පොතම නෙවෙයි.

#### Advanced

**How it works**

- **Don’t restore over the top.** Put the old copy next to it, compare, and take only what you need (general).
- **Everything or only the prices?** Restoring everything would have lost 5,000 orders. Taking only the prices repaired 40 of 40, and kept all 6,000 orders (tried out).
- **Find the cause, too.** As long as it isn’t repaired, everything can go wrong again tomorrow (SRE book).
- **Look at what followed from it, too:** bills and emails with the wrong price don’t repair themselves (general).
- **Two things make it easier next time:** things are only marked as deleted at first, often for 15 to 60 days. And a job checks every day if the data makes sense (SRE book).

**Example**

_The old price, and the new rug stays_

```
const old = { lamp: 40, cup: 8 };
const now = { lamp: 4, rug: 90 };

// the old price, if there was one
const price = (what) =>
  old[what] ?? now[what];

price("lamp"); // 40
price("rug");  // 90
```

**මෙය වැඩ කරන හැටි**

- **තියෙන එක උඩින් restore කරන්න එපා:** පරණ copy එක ළඟින් තියලා, දෙක බලලා, ඕනේ දේ විතරක් ගන්න (general).
- **ඔක්කොමද, මිල විතරද?** ඔක්කොම restore කළා නම් orders 5,000ක් නැති වෙනවා. මිල විතරක් ගත්තම 40න් 40ම හැදුණා, orders 6,000ම ඉතුරු වුණා (try කරලා බැලුවා).
- **හේතුවත් හොයන්න:** ඒක හදනකම්, හෙටත් ඔක්කොම ආයෙත් වරදින්න පුළුවන් (SRE book).
- **ඒකෙන් පස්සේ වෙච්ච දේවලුත් බලන්න:** වැරදි මිල තියෙන bills, emails තනියම හැදෙන්නේ නැහැ (general).
- **ඊළඟ පාර ලේසි වෙන දේවල් දෙකක්:** මුලින් delete කළා කියලා ලකුණු කරනවා විතරයි, ගොඩක් වෙලාවට දවස් 15ත් 60ත් අතර කාලෙකට. Data වල තේරුමක් තියෙනවද කියලා job එකක් හැමදාම බලනවා (SRE book).

**උදාහරණය**

_පරණ මිල එක්ක, අලුත් rug එකත් ඉතුරුයි_

```
const old = { lamp: 40, cup: 8 };
const now = { lamp: 4, rug: 90 };

// the old price, if there was one
const price = (what) =>
  old[what] ?? now[what];

price("lamp"); // 40
price("rug");  // 90
```

_Words to know:_ Soft delete, Data validation · _Message:_ Only the right prices

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                     | සිංහල                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                      | Client                                                                                                                             |
| Simple summary    | The knight who wants to go home. Is there a castle, or isn’t there?                                                                         | ගෙදර යන්න ඕනේ knight. Castle එකක් තියෙනවද, නැද්ද?                                                                                      |
| Like in real life | Like somebody who rings the bell, and waits to see if anybody opens.                                                                        | Bell එක ගහලා, කවුරුහරි දොර අරිනකම් ඉන්න කෙනෙක් වගේ.                                                                                       |
| What it does      | Sends Kai’s order; Shows if the shop’s open                                                                                                 | Kai ගේ order එක යවනවා; Shop එක ඇරලාද කියලා පෙන්නනවා                                                                                  |
| Talks to          | Front door                                                                                                                                  | Front door                                                                                                                         |
| Technical summary | The shop’s page on Kai’s phone. It only knows an address, and not which site answers.                                                       | Kai ගේ phone එකේ තියෙන shop එකේ page එක. දන්නේ address එකක් විතරයි, උත්තර දෙන්නේ මොන site එකද කියලා දන්නේ නැහැ.                             |
| How it works      | It sends each order to the shop’s address. After a switch, the same address leads to the other site, so nothing has to change on the phone. | හැම order එකක්ම යවන්නේ shop එකේ address එකට. මාරු වුණාට පස්සේ එකම address එකෙන් අනිත් site එකට යනවා, ඉතින් phone එකේ මුකුත් වෙනස් කරන්න ඕනේ නැහැ. |
| Responsibilities  | Send the order, with its order number; Say honestly if the shop can’t be reached                                                            | Order number එකත් එක්ක order එක යවන්න; Shop එකට යන්න බැරි නම් ඇත්තම කියන්න                                                                  |
| Inputs            | Kai’s taps; Answers from the shop                                                                                                           | Kai ගේ taps; Shop එකෙන් එන උත්තර                                                                                                     |
| Outputs           | Orders to the Front door                                                                                                                    | Front door එකට orders                                                                                                              |
| Examples          | shop not found ✗; lamp: on its way ✓                                                                                                        | shop එක නැහැ ✗; lamp එක එනවා ✓                                                                                                     |
| Advantages        | Needs no change when the shop moves                                                                                                         | Shop එක වෙන තැනකට ගියත් මුකුත් වෙනස් වෙන්නේ නැහැ                                                                                          |
| Limitations       | Can’t tell a short break from a disaster                                                                                                    | පොඩි නැවතීමකුයි, disaster එකකුයි වෙන් කරලා අඳුරන්න බැහැ                                                                                     |
| Technologies      | HTML, CSS and JavaScript                                                                                                                    |                                                                                                                                    |

### Front door (door)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | DNS                                                                                                                                                       | DNS                                                                                                                                       |
| Simple summary    | The signpost. It shows everybody the way to the castle that’s standing.                                                                                   | පාර පෙන්නන board එක. තාම තියෙන castle එකට යන පාර හැමෝටම පෙන්නනවා.                                                                            |
| Like in real life | Like a sign at the old shop: “We’ve moved, two streets on.”                                                                                               | පරණ කඩේ ගහලා තියෙන board එකක් වගේ: “අපි පාරවල් දෙකක් එහාට ගියා.”                                                                                |
| What it does      | Knows where the shop is right now; Sends everybody there                                                                                                  | Shop එක දැන් තියෙන්නේ කොහෙද කියලා දන්නවා; හැමෝවම එතනට යවනවා                                                                                    |
| Talks to          | Kai’s page; Main site; Second site                                                                                                                        | Kai’s page; Main site; Second site                                                                                                        |
| Technical summary | The shop’s address, which can point to either site. Some devices remember an old address for a while, so switching over isn’t instant for everybody.      | Shop එකේ address එක. ඒකෙන් ඕනේ site එකකට යවන්න පුළුවන්. සමහර devices පරණ address එක ටික වෙලාවක් මතක තියාගන්නවා, ඉතින් මාරුව හැමෝටම එකපාරට වෙන්නේ නැහැ. |
| How it works      | The shop’s name leads to one of the two sites. To switch over, somebody changes where it leads. How long the old answer is remembered depends on its TTL. | Shop එකේ නමෙන් යන්නේ sites දෙකෙන් එකකට. මාරු කරන්න නම්, ඒක යන තැන වෙනස් කරනවා. පරණ උත්තරේ කොච්චර වෙලා මතක තියාගන්නවද කියන එක TTL එකෙන් තීරණය වෙනවා.     |
| Responsibilities  | Send everybody to one site; Switch over when it’s decided; Work even if the Main site is gone                                                             | හැමෝවම එක site එකකට යවන්න; තීරණය කළාම මාරු කරන්න; Main site එක නැති වුණත් වැඩ කරන්න                                                               |
| Inputs            | Orders from browsers; The decision to switch over                                                                                                         | Browsers වලින් එන orders; මාරු කරන්න කියන තීරණය                                                                                                 |
| Outputs           | Orders to one of the sites                                                                                                                                | එක site එකකට orders                                                                                                                       |
| Examples          | now to the second site; Mia says: switch! ✓                                                                                                               | දැන් second site එකට; Mia: මාරු කරන්න! ✓                                                                                                     |
| Advantages        | One place to switch over for everybody                                                                                                                    | හැමෝවම මාරු කරන්න එක තැනයි                                                                                                                   |
| Limitations       | Old answers are remembered for a while                                                                                                                    | පරණ උත්තර ටික වෙලාවක් මතක තියෙනවා                                                                                                             |
| Technologies      | DNS, A global load balancer, A CDN                                                                                                                        |                                                                                                                                           |

### Main site (main)

|                   | English                                                                                                                                                        | සිංහල                                                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Region 1                                                                                                                                                       | Region 1                                                                                                                                                        |
| Simple summary    | The castle where everybody normally plays.                                                                                                                     | හැමෝම හැමදාම සෙල්ලම් කරන castle එක.                                                                                                                               |
| Like in real life | Like your own bedroom, with all your things in it.                                                                                                             | ඔයාගේ බඩු ඔක්කොම තියෙන ඔයාගේම කාමරේ වගේ.                                                                                                                           |
| What it does      | Sells lamps, day after day; Has spares for small breakdowns                                                                                                    | හැමදාම lamps විකුණනවා; පොඩි කැඩීම් වලට අමතර machines තියාගෙන ඉන්නවා                                                                                                    |
| Talks to          | Front door; Orders DB                                                                                                                                          | Front door; Orders DB                                                                                                                                           |
| Technical summary | A data centre or a cloud region with the whole shop in it, including its spares. In a disaster, all of that is gone at once.                                   | මුළු shop එකම, අමතර machines එක්කම තියෙන data centre එකක් නැත්නම් cloud region එකක්. Disaster එකකදී ඒ ඔක්කොම එකපාරට නැති වෙනවා.                                            |
| How it works      | It answers the orders and saves them in the Orders DB. Its spares help if a machine breaks. They don’t help if the building, the power or the account is gone. | Orders වලට උත්තර දීලා, ඒවා Orders DB එකේ save කරනවා. Machine එකක් කැඩුණොත් අමතර එකක් උදව් වෙනවා. Building එක, current එක, නැත්නම් account එක නැති වුණොත් නම් ඒකෙන් වැඩක් නැහැ. |
| Responsibilities  | Run the shop on normal days; Send copies away regularly; Only be able to add copies, and not to delete them                                                    | සාමාන්‍ය දවස් වල shop එක දුවවන්න; දිගටම copies වෙන තැනකට යවන්න; Copies එකතු කරන්න විතරක් පුළුවන් වෙන්න, delete කරන්න බැරි වෙන්න                                                  |
| Inputs            | Orders from the Front door                                                                                                                                     | Front door එකෙන් එන orders                                                                                                                                       |
| Outputs           | Answers for Kai; Saved orders                                                                                                                                  | Kai ට උත්තර; Save කරපු orders                                                                                                                                     |
| Examples          | the spare took over ✓; under water ✗                                                                                                                           | අමතර එක වැඩේ ගත්තා ✓; වතුර යට ✗                                                                                                                                   |
| Advantages        | Everything’s close together, so it’s quick                                                                                                                     | ඔක්කොම ළඟ ළඟ, ඉතින් ඉක්මන්                                                                                                                                           |
| Limitations       | Everything’s close together, so it can all go at once                                                                                                          | ඔක්කොම ළඟ ළඟ, ඉතින් එකපාරට නැති වෙන්නත් පුළුවන්                                                                                                                          |
| Technologies      | Containers, Virtual machines, A cloud region                                                                                                                   |                                                                                                                                                                 |

### Second site (second)

|                   | English                                                                                                                                            | සිංහල                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Kind              | Region 2                                                                                                                                           | Region 2                                                                                                              |
| Simple summary    | The corner at Grandma’s where a castle can stand, too.                                                                                             | ආච්චිගේ ගෙදර, castle එකක් හදන්න පුළුවන් මුල්ල.                                                                                 |
| Like in real life | Like a guest bed. You hardly need it, but one night you’re glad of it.                                                                             | අමුත්තන්ට තියෙන ඇඳක් වගේ. ඕනේ වෙන්නේ කලාතුරකින්, ඒත් එක රෑකට හරිම වටිනවා.                                                         |
| What it does      | Tries out the copies; Takes over if the Main site is gone                                                                                          | Copies try කරලා බලනවා; Main site එක නැති වුණොත් වැඩේ බාරගන්නවා                                                            |
| Talks to          | Front door; Backup store                                                                                                                           | Front door; Backup store                                                                                              |
| Technical summary | Another region, with a database of its own. How much is already running there decides how quickly it can take over, and what it costs.             | තමන්ගේම database එකක් තියෙන වෙන region එකක්. වැඩේ කොච්චර ඉක්මනට බාරගන්නවද, කීයක් යනවද කියන එක තීරණය වෙන්නේ දැනටමත් එතන දුවන දේ අනුව. |
| How it works      | It gets its data from the Backup store. Depending on the way that was chosen, it’s empty, switched off, running small, or as big as the Main site. | Data එන්නේ Backup store එකෙන්. තෝරගත්ත විදිහ අනුව මේක හිස්, off කරලා, පොඩියට දුවනවා, නැත්නම් Main site එක තරමටම ලොකුයි.             |
| Responsibilities  | Restore copies regularly, and check them; Take over within the RTO; Hand the new orders back afterwards                                            | දිගටම copies restore කරලා බලන්න; RTO එක ඇතුළත වැඩේ බාරගන්න; ඊට පස්සේ අලුත් orders ආපහු දෙන්න                                   |
| Inputs            | Copies from the Backup store; Orders after a switch                                                                                                | Backup store එකෙන් එන copies; මාරු කළාට පස්සේ එන orders                                                                  |
| Outputs           | Answers for Kai; New orders, to carry home                                                                                                         | Kai ට උත්තර; ගෙදර ගෙනියන්න අලුත් orders                                                                                    |
| Examples          | back at work after 4 h ✓; practice: 40 minutes ✓                                                                                                   | පැය 4කින් ආයෙත් වැඩ ✓; practice: විනාඩි 40යි ✓                                                                              |
| Advantages        | The same flood doesn’t reach it                                                                                                                    | එකම ගංවතුර මෙහාට එන්නේ නැහැ                                                                                             |
| Limitations       | Costs money every day, even when nothing happens                                                                                                   | මුකුත් වුණේ නැතත් හැමදාම සල්ලි යනවා                                                                                          |
| Technologies      | Another cloud region, Infrastructure as code                                                                                                       |                                                                                                                       |

### Orders DB (db)

|                   | English                                                                                                                                                 | සිංහල                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                | Database                                                                                                                    |
| Simple summary    | The big book with all the orders. There’s only one of it.                                                                                               | Orders ඔක්කොම තියෙන ලොකු පොත. තියෙන්නේ එකයි.                                                                                      |
| Like in real life | Like a diary. You can buy a new one, but not what you wrote in it.                                                                                      | Diary එකක් වගේ. අලුත් එකක් ගන්න පුළුවන්, ඒත් ලියපු දේවල් ගන්න බැහැ.                                                                      |
| What it does      | Keeps every order; Lets itself be copied                                                                                                                | හැම order එකක්ම තියාගන්නවා; තමන්ගේ copies හදන්න දෙනවා                                                                            |
| Talks to          | Main site; Backup store                                                                                                                                 | Main site; Backup store                                                                                                     |
| Technical summary | The only part that can’t be made again. So its copies decide how much is lost.                                                                          | ආයෙත් හදන්න බැරි එකම කොටස. ඉතින් කොච්චර නැති වෙනවද කියලා තීරණය වෙන්නේ මේකේ copies වලින්.                                                |
| How it works      | It saves every order, and makes a clean copy of itself for the Backup store, even while orders are coming in. A simple copy of its file can be damaged. | හැම order එකක්ම save කරලා, orders එන අතරෙත් Backup store එකට පිරිසිදු copy එකක් හදනවා. File එක නිකන්ම copy කළොත් ඒක කැඩිලා තියෙන්න පුළුවන්. |
| Responsibilities  | Keep the orders safe; Make copies as often as the RPO needs                                                                                             | Orders ආරක්ෂා කරන්න; RPO එකට ඕනේ තරම් නිතර copies හදන්න                                                                          |
| Inputs            | Orders to save                                                                                                                                          | Save කරන්න එන orders                                                                                                         |
| Outputs           | A yes for each saved order; Copies for the Backup store                                                                                                 | Save කරපු හැම order එකකටම හරි කියන එක; Backup store එකට copies                                                                 |
| Examples          | Kai’s lamp: saved ✓; I stop at order 300                                                                                                                | Kai ගේ lamp: save ✓; මගේ අන්තිම එක 300                                                                                        |
| Advantages        | One place that knows every order                                                                                                                        | හැම order එකක්ම දන්න එකම තැන                                                                                                  |
| Limitations       | What isn’t copied yet is lost with it                                                                                                                   | තාම copy කරලා නැති දේ මේකත් එක්කම නැති වෙනවා                                                                                    |
| Technologies      | PostgreSQL, MySQL, SQLite                                                                                                                               |                                                                                                                             |

### Backup store (store)

|                   | English                                                                                                                                                           | සිංහල                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Region 3                                                                                                                                                          | Region 3                                                                                                                        |
| Simple summary    | Grandma’s photo album, far away from any paddling pool.                                                                                                           | වතුර pools වලින් ඈත තියෙන, ආච්චිගේ photo album එක.                                                                                    |
| Like in real life | Like an album where you can add photos, but can’t tear any out.                                                                                                   | Photos අලවන්න පුළුවන්, ඒත් ඉරලා ගන්න බැරි album එකක් වගේ.                                                                               |
| What it does      | Keeps copies from many days; Hands one out when it’s needed                                                                                                       | දවස් ගොඩක copies තියාගන්නවා; ඕනේ වුණාම එකක් දෙනවා                                                                                    |
| Talks to          | Orders DB; Second site                                                                                                                                            | Orders DB; Second site                                                                                                          |
| Technical summary | Keeps copies from different days, in another place and under another account. Nobody should be able to change or delete them before their time is up.             | වෙනස් දවස් වල copies, වෙන තැනක, වෙන account එකක් යටතේ තියාගන්නවා. කාලේ ඉවර වෙනකම් කාටවත් ඒවා වෙනස් කරන්නවත්, delete කරන්නවත් බැරි වෙන්න ඕනේ.  |
| How it works      | The shop may only add copies. Each one is locked for a set time, and after that, old ones are thinned out: many from the last days, a few from the months before. | Shop එකට පුළුවන් copies එකතු කරන්න විතරයි. හැම එකක්ම යම් කාලෙකට lock වෙලා. ඊට පස්සේ පරණ ඒවා අඩු කරනවා: අන්තිම දවස් වලින් ගොඩක්, කලින් මාස වලින් ටිකක්. |
| Responsibilities  | Keep copies away from the Main site; Refuse to change or delete them; Keep some that go back far enough                                                           | Main site එකෙන් ඈත copies තියාගන්න; ඒවා වෙනස් කරන්න, delete කරන්න ඉඩ නොදෙන්න; ඇති තරම් පරණ copies ටිකකුත් තියාගන්න                            |
| Inputs            | Copies from the Orders DB                                                                                                                                         | Orders DB එකෙන් එන copies                                                                                                        |
| Outputs           | A copy to restore at the Second site                                                                                                                              | Second site එකේ restore කරන්න copy එකක්                                                                                           |
| Examples          | far away and dry ✓; not for 30 days ✓                                                                                                                             | ඈතයි, වේලිලා ✓; දවස් 30ක් බැහැ ✓                                                                                                    |
| Advantages        | Cheap, compared with a second shop                                                                                                                                | තව shop එකකට වඩා ගොඩක් ලාබයි                                                                                                      |
| Limitations       | A copy that nobody has restored is only a hope                                                                                                                    | කවුරුත් restore කරලා නැති copy එකක් බලාපොරොත්තුවක් විතරයි                                                                                 |
| Technologies      | Object storage with a lock, Tape, pgBackRest                                                                                                                      |                                                                                                                                 |

## Words to know

| Term                           | English                                                                            | සිංහල                                                                       |
| ------------------------------ | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Disaster                       | Something that takes a whole place at once, together with its spares.              | මුළු තැනක්ම, අමතර ඒවත් එක්කම, එකපාරට නැති කරන දෙයක්.                              |
| Disaster recovery (DR)         | Everything it takes to work again after a disaster, and the plan for it.           | Disaster එකකට පස්සේ ආයෙත් වැඩ කරන්න ඕනේ ඔක්කොමයි, ඒකට තියෙන plan එකයි.            |
| Backup                         | A copy of the data from earlier, kept so that you can go back to it.               | ආපහු යන්න පුළුවන් වෙන්න තියාගන්න, කලින් data වල copy එකක්.                            |
| RPO (recovery point objective) | The goal for how much may be lost at most, given as time since the last copy.      | වැඩිම කොච්චර නැති වෙන්න පුළුවන්ද කියන goal එක. කියන්නේ අන්තිම copy එකේ ඉඳන් ගිය වෙලාවෙන්. |
| RTO (recovery time objective)  | The goal for how long it may take, at most, until it works again.                  | ආයෙත් වැඩ කරනකම් වැඩිම කොච්චර වෙලා යන්න පුළුවන්ද කියන goal එක.                      |
| Restore                        | Making usable data out of a backup again.                                          | Backup එකකින් ආයෙත් පාවිච්චි කරන්න පුළුවන් data හදාගන්න එක.                           |
| 3-2-1 rule                     | Three copies, on two kinds of storage, and one of them somewhere else.             | Copies තුනක්, storage වර්ග දෙකක, එකක් වෙන තැනක.                                |
| Offsite backup                 | A backup in another place, so that the same disaster can’t reach it.               | එකම disaster එකට අහු වෙන්නේ නැති වෙන්න, වෙන තැනක තියෙන backup එකක්.              |
| Encryption at rest             | Stored data can’t be read without the right key.                                   | Save කරලා තියෙන data, හරි key එක නැතුව කියවන්න බැහැ.                            |
| Restore test                   | Restoring a backup just to see if it works, and how long it takes.                 | වැඩද, කොච්චර වෙලා යනවද කියලා බලන්නම backup එකක් restore කරන එක.                |
| Integrity check                | The database checks if its file is damaged. It doesn’t know if anything’s missing. | තමන්ගේ file එක කැඩිලාද කියලා database එක බලනවා. මොකක්හරි අඩුද කියලා ඒක දන්නේ නැහැ. |
| Backup and restore             | Only the data is somewhere else. The rest is built up after the disaster.          | වෙන තැනක තියෙන්නේ data විතරයි. ඉතුරු ඔක්කොම හදන්නේ disaster එකට පස්සේ.              |
| Pilot light                    | The data is ready at the second site, but the shop there is switched off.          | Second site එකේ data ලෑස්තියි, ඒත් එතන shop එක off කරලා.                       |
| Warm standby                   | A small shop is always running at the second site, and gets bigger if needed.      | Second site එකේ පොඩි shop එකක් හැමදාම දුවනවා, ඕනේ වුණාම ලොකු වෙනවා.             |
| Multi-site active/active       | Several sites serve customers all the time, so one can fail.                       | Sites කීපයක් හැම වෙලේම customers ලාට වැඩ කරනවා, ඉතින් එකක් නැති වුණාට කමක් නැහැ.   |
| Runbook                        | Instructions with every step in order, for work that has to go right.              | හරියටම වෙන්න ඕනේ වැඩකට, හැම පියවරක්ම පිළිවෙළට ලියපු instructions.                  |
| Failover                       | Switching over from a site or part that’s failed to one that works.                | Fail වෙච්ච site එකකින්, නැත්නම් කොටසකින්, වැඩ කරන එකකට මාරු වෙන එක.                |
| Disaster recovery drill        | Practising the plan on a normal day, the way you’d really do it.                   | සාමාන්‍ය දවසක, ඇත්තටම කරන විදිහටම plan එක practice කරන එක.                     |
| Failback                       | Going back to the main site when it works again.                                   | Main site එක ආයෙත් වැඩ කරනකොට ආපහු එතනට යන එක.                               |
| Split brain                    | Two sites both think that they’re in charge, and take orders separately.           | Sites දෙකම හිතන්නේ තමන් තමයි ප්‍රධාන එක කියලා, orders වෙන වෙනම ගන්නවා.            |
| Ransomware                     | Harmful software that makes files unreadable, so that somebody can demand money.   | Files කියවන්න බැරි කරලා, සල්ලි ඉල්ලන්න හදපු නරක software එකක්.                      |
| Containment                    | Cutting off what’s affected, so that the damage doesn’t spread.                    | හානිය පැතිරෙන්නේ නැති වෙන්න, අහු වෙච්ච ඒවා වෙන් කරන එක.                            |
| Immutable backup               | A copy that nobody can change or delete until its time is up.                      | කාලේ ඉවර වෙනකම් කාටවත් වෙනස් කරන්න, delete කරන්න බැරි copy එකක්.                  |
| Offline backup                 | A copy that isn’t connected to anything, so nobody can reach it from outside.      | මොකකටවත් connect කරලා නැති copy එකක්, ඉතින් එළියෙන් කාටවත් අල්ලන්න බැහැ.             |
| Retention                      | How long backups are kept before they’re deleted.                                  | Delete කරන්න කලින් backups කොච්චර කල් තියාගන්නවද කියන එක.                          |
| Data corruption                | The data’s still there, but it’s wrong or damaged.                                 | Data තාම තියෙනවා, ඒත් වැරදියි, නැත්නම් කැඩිලා.                                    |
| Soft delete                    | Only marking something as deleted at first, and really deleting it later.          | මුලින් delete කළා කියලා ලකුණු කරනවා විතරයි, ඇත්තටම delete කරන්නේ පස්සේ.               |
| Data validation                | A job that checks regularly if the stored data makes sense.                        | Save කරපු data වල තේරුමක් තියෙනවද කියලා නිතර බලන job එකක්.                        |

## Message captions

| Message       | English                            | සිංහල                       |
| ------------- | ---------------------------------- | -------------------------- |
| order         | One lamp, please                   | Lamp එකක් දෙන්න              |
| ordered       | Ordered!                           | Order කළා!                 |
| where-is-it   | Where’s my lamp?                   | මගේ lamp එක කෝ?            |
| on-its-way    | It’s on its way                    | ඒක එනවා                    |
| unknown       | I don’t know anything about a lamp | Lamp එකක් ගැන මම දන්නේ නැහැ  |
| not-found     | Nobody’s answering                 | කවුරුත් උත්තර දෙන්නේ නැහැ       |
| show-lamp     | Please show me the lamp            | Lamp එක පෙන්නන්න             |
| lamp-4        | A lamp, for 4                      | Lamp එකක්, 4යි               |
| lamp-40       | A lamp, for 40                     | Lamp එකක්, 40යි              |
| save-order    | Please write down this order       | මේ order එක ලියාගන්න         |
| saved         | It’s written down                  | ලියාගත්තා                    |
| copy          | A copy of all the orders           | Orders ඔක්කොගෙම copy එකක්    |
| restore       | All the orders from the copy       | Copy එකේ තියෙන orders ඔක්කොම |
| carry-home    | The new orders, on their way home  | ආපහු ගෙදර යන අලුත් orders     |
| old-prices    | Only the right prices              | හරි මිල විතරයි                 |
| locked-files  | Nobody can read this any more      | මේක දැන් කාටවත් කියවන්න බැහැ   |
| delete-copies | Delete all the copies!             | Copies ඔක්කොම delete කරන්න!  |
| refused       | No. This copy is locked            | බැහැ. මේ copy එක lock කරලා |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                  | සිංහල                   |
| --------------- | ------------------------ | ---------------------- |
| one-broke       | one machine broke…       | machine එකක් කැඩුණා…     |
| spare-took-over | the spare took over ✓    | අමතර එක වැඩේ ගත්තා ✓    |
| under-water     | under water ✗            | වතුර යට ✗               |
| gone-too        | gone, too ✗              | ඒකත් නැහැ ✗             |
| not-found       | shop not found ✗         | shop එක නැහැ ✗         |
| last-night      | last night’s copy ✓      | ඊයේ රෑ copy එක ✓       |
| empty-dry       | empty, but dry           | හිස්, ඒත් වේලිලා           |
| from-midnight   | copy from midnight       | රෑ 12ට ගත්ත copy එක     |
| lamp-saved      | Kai’s lamp: saved ✓      | Kai ගේ lamp: save ✓    |
| gone            | gone ✗                   | නැති වුණා ✗              |
| 18-missing      | 18 hours missing         | පැය 18ක් අඩුයි            |
| what-lamp       | what lamp? ✗             | මොන lamp එකද? ✗        |
| 5-at-most       | 5 minutes, no more       | වැඩිම විනාඩි 5යි           |
| every-5         | copy every 5 min ✓       | විනාඩි 5න් 5ට copy ✓      |
| on-its-way      | lamp: on its way ✓       | lamp එක එනවා ✓         |
| how-long        | closed. How long?        | වහලා. කොච්චර වෙලා?      |
| 30-what-now     | 30 min: what now?        | විනාඩි 30: දැන් මොකද?     |
| 2h-fetching     | 2 h: fetching it all     | පැය 2: ඔක්කොම ගේනවා     |
| 1h-building     | 1 h: building it up      | පැය 1: හදනවා           |
| 30-checking     | 30 min: checking it      | විනාඩි 30: බලනවා         |
| back-4h         | back at work after 4 h ✓ | පැය 4කින් ආයෙත් වැඩ ✓     |
| ordered         | ordered ✓                | order කළා ✓            |
| in-the-cellar   | backup: in the cellar    | backup: බිම් මහලේ        |
| wet-too         | backup: wet, too ✗       | backup එකත් තෙමිලා ✗     |
| far-and-dry     | far away and dry ✓       | ඈතයි, වේලිලා ✓           |
| all-orders-here | all orders are here ✓    | orders ඔක්කොම මෙතන ✓    |
| backup-done     | backup done ✓            | backup ඉවරයි ✓          |
| 0-inside        | 0 orders inside ✗        | ඇතුළේ orders 0යි ✗       |
| trying          | trying it out…           | try කරලා බලනවා…        |
| 9214-orders     | 9,214 orders ✓           | orders 9,214යි ✓        |
| newest-5        | newest: 5 min old ✓      | අලුත්ම එක: විනාඩි 5යි ✓     |
| only-copy       | only a copy: hours       | copy එකක් විතරයි: පැය     |
| data-ready      | data ready: 30 minutes   | data තියෙනවා: විනාඩි 30   |
| small-on        | small, but on: minutes   | පොඩියට on: විනාඩි         |
| both-open       | both open: seconds       | දෙකම ඇරලා: තත්පර        |
| paying-for-two  | paying for two shops     | shops දෙකකට ගෙවනවා     |
| to-second       | now to the second site   | දැන් second site එකට    |
| im-ready        | I’m ready…               | මම ලෑස්තියි…              |
| who-may         | who may switch over?     | මාරු කරන්නේ කවුද?         |
| plan-in-here    | the plan was in here ✗   | plan එක තිබ්බේ මෙතන ✗    |
| still-closed    | still closed…            | තාම වහලා…              |
| plan-here       | the plan’s here, too ✓   | plan එක මෙතනත් ✓        |
| 3-wrong         | practice: 3 steps wrong  | practice: වැරදි 3යි      |
| practice-40     | practice: 40 minutes ✓   | practice: විනාඩි 40යි ✓   |
| mia-switch      | Mia says: switch! ✓      | Mia: මාරු කරන්න! ✓       |
| since-yesterday | selling since yesterday  | ඊයේ ඉඳන් විකුණනවා         |
| power-back      | power’s back!            | current එක ආවා!        |
| stop-at-300     | I stop at order 300      | මගේ අන්තිම එක 300        |
| two-301         | two orders are 301 ✗     | 301 orders දෙකක් ✗      |
| mine-b          | mine start with B ✓      | මගේ ඒවා B වලින් ✓        |
| carrying        | carrying them home…      | ගෙදර ගෙනියනවා…          |
| to-main         | to the main site again   | ආයෙත් main site එකට     |
| stranger        | a stranger’s in here ✗   | නාඳුනන කෙනෙක් ඇතුළේ ✗     |
| locked          | locked. Pay up! ✗        | lock කළා. ගෙවන්න! ✗     |
| all-deleted     | all copies deleted ✗     | copies ඔක්කොම මැකුවා ✗   |
| shop-closed     | shop’s closed ✗          | shop එක වහලා ✗         |
| cut-off         | cut off from the rest    | අනිත් ඒවායින් වෙන් කළා      |
| add-only        | adding: yes. Delete: no  | add: ඔව්. Delete: බැහැ  |
| not-30-days     | not for 30 days ✓        | දවස් 30ක් බැහැ ✓         |
| clean-new       | clean and new ✓          | පිරිසිදුයි, අලුත් ✓           |
| new-passwords   | new passwords ✓          | අලුත් passwords ✓        |
| 4-instead-of-40 | lamp: 4 instead of 40    | lamp: 40 වෙනුවට 4යි      |
| copy-done       | copy done ✓              | copy ඉවරයි ✓            |
| only-4          | a lamp for only 4?!      | lamp එකක් 4ටද?!         |
| 7-wrong         | 7 copies, all wrong ✗    | copies 7ම වැරදියි ✗      |
| old-copy-40     | 4 weeks old: lamp 40 ✓   | සති 4ක් පරණ: lamp 40 ✓   |
| 5000-gone       | 5,000 orders gone? ✗     | orders 5,000ක් නැතිද? ✗  |
| just-looking    | just looking…            | බලනවා විතරයි…            |
| 40-repaired     | 40 prices repaired ✓     | මිල 40ක් හැදුවා ✓         |
| thats-fair      | lamp: 40. That’s fair ✓  | lamp: 40. හරි සාධාරණයි ✓ |
