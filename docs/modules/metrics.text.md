# Metrics module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/metrics/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [metrics.md](metrics.md).

---

## Main path

## Counting · ගණන් කරන එක

### 1. How many? · කීයක්ද?

**Watch:** The holidays are over, and everybody orders pictures (“everybody at once!”). Print server 1 writes a note about each order (“one note per order”). Mia only wants to know how many there were, and has to go through all the notes (“counting 100,000 notes…”). So from now on, both servers simply count (“one more ✓”). The Metrics store only has to fetch the numbers (“just two numbers ✓”), and Mia knows straight away (“100,000 today ✓”).

**බලන්න:** නිවාඩුව ඉවරයි, හැමෝම photos order කරනවා (“හැමෝම එකපාර!”). Print server 1 හැම order එකක් ගැනම note එකක් ලියනවා (“order එකකට note එකක්”). Mia ට දැනගන්න ඕනේ ගාණ විතරයි, ඒත් notes ඔක්කොම බලන්න වෙනවා (“notes 100,000ක් ගණන්…”). ඉතින් දැන් ඉඳන් servers දෙකම කරන්නේ ගණන් කරන එක විතරයි (“තව එකක් ✓”). Metrics store එකට ගේන්න තියෙන්නේ numbers දෙකයි (“numbers දෙකයි ✓”), Mia එවෙලේම දැනගන්නවා (“අද 100,000යි ✓”).

#### Beginner

**In simple words**

You’ve got a lemonade stand. How many cups have you sold? You could draw a picture of everybody who comes: one with a hat, one with a dog, one with a very long beard. How nice! But in the evening, you have to count all the pictures. This is easier: for each cup, a marble goes into the jar. Clack! Only the beard, you can’t see that in a marble.

**Like in real life**

The turnstile at the swimming pool counts everybody who comes in. It doesn’t ask for their names.

**සරලව කිව්වොත්**

ඔයාට lemonade කඩයක් තියෙනවා. කෝප්ප කීයක් විකුණුවද? එන හැමෝගෙම පින්තූරයක් අඳින්න පුළුවන්: එකෙක්ට තොප්පියක්, තව එකෙක්ට බල්ලෙක්, තව එකෙක්ට හරිම දිග රැවුලක්. හරි ලස්සනයි! ඒත් හවසට ඒ පින්තූර ඔක්කොම ගණන් කරන්න වෙනවා. මේක ලේසියි: හැම කෝප්පෙකටම එක marble එකක් බෝතලේට. ටික්! ඒත් අර රැවුල නම් marble එකක පේන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Swimming pool එකේ කැරකෙන gate එක, ඇතුළට එන හැමෝම ගණන් කරනවා. කාගෙවත් නම අහන්නේ නැහැ.

#### Advanced

**How it works**

- **A metric is a number over time,** put together from many single events (OpenTelemetry).
- **It hardly grows when more happens.** The notes about 100,000 orders were 11.8 MB. The numbers about them were 766 bytes for each visit (tried out).
- **Counting is cheap.** The program adds 1 in its memory. In Java, that takes 12 to 17 nanoseconds (Prometheus).
- **What gets lost is the single case.** Why was Kai’s order late? For that, you need a log or a trace (general). See Logging and Observability.
- **A time series** is one number with all its values, each with a time (OpenTelemetry).
- **You have to decide beforehand.** A metric only counts what you’ve told it to count (general).

**Example**

_What a count can say, and what it can’t_

```
const orders = [
  { by: "Kai", ok: true },
  { by: "Ana", ok: true },
  { by: "Ben", ok: false },
];
const count = { all: 0, failed: 0 };
orders.forEach((order) => {
  count.all++;
  if (!order.ok) count.failed++;
});

count; // { all: 3, failed: 1 }
// whose order failed? It can't say
```

**මෙය වැඩ කරන හැටි**

- **Metric එකක් කියන්නේ වෙලාවත් එක්ක යන number එකක්:** ඒක හැදෙන්නේ events ගොඩක් එකතු වෙලා (OpenTelemetry).
- **වැඩ වැඩි වුණා කියලා ඒක ලොකු වෙන්නේ නැති තරම්:** Orders 100,000ක් ගැන notes 11.8 MBක් වුණා. ඒවා ගැන numbers, එක visit එකකට 766 bytes විතරයි (try කරලා බැලුවා).
- **ගණන් කරන එකට මහන්සියක් නැහැ:** Program එක memory එකේ තියෙන ගාණට 1ක් එකතු කරනවා. Java වල ඒකට යන්නේ nanoseconds 12ත් 17ත් අතර (Prometheus).
- **නැති වෙන්නේ එක සිද්ධියක විස්තරේ:** Kai ගේ order එක පරක්කු වුණේ ඇයි? ඒකට log එකක් නැත්නම් trace එකක් ඕනේ (general). Logging, Observability බලන්න.
- **Time series එකක් කියන්නේ එක number එකක්, ඒකේ values ඔක්කොම එක්ක:** හැම value එකකටම වෙලාවකුත් තියෙනවා (OpenTelemetry).
- **කලින්ම තීරණය කරන්න ඕනේ:** Metric එකක් ගණන් කරන්නේ ඔයා ගණන් කරන්න කියපු දේ විතරයි (general).

**උදාහරණය**

_ගාණකින් කියන්න පුළුවන් දේ, බැරි දේ_

```
const orders = [
  { by: "Kai", ok: true },
  { by: "Ana", ok: true },
  { by: "Ben", ok: false },
];
const count = { all: 0, failed: 0 };
orders.forEach((order) => {
  count.all++;
  if (!order.ok) count.failed++;
});

count; // { all: 3, failed: 1 }
// whose order failed? It can't say
```

_Words to know:_ Metric, Event, Time series · _Message:_ Here are my numbers

---

### 2. The jar only gets fuller · බෝතලේ පිරෙනවා විතරයි

**Watch:** Print server 1 counts its orders, and the Metrics store looks in regularly (“first 300, now 500”). So Mia can see how much is going on (“200 more ✓”). Then Print server 1 starts again, and its number does, too (“restarted: back to 0”). At the next visit, the number’s smaller than before (“80? It was 500!”), and Mia’s a bit puzzled (“minus 420 orders?! ✗”). But this number can only grow. If it’s smaller, it must have started again (“a new jar: plus 80 ✓”). Now it’s right again (“80 more ✓”).

**බලන්න:** Print server 1 තමන්ගේ orders ගණන් කරනවා, Metrics store එක වරින් වර ඇවිත් බලනවා (“කලින් 300, දැන් 500”). ඉතින් කොච්චර වැඩ තියෙනවද කියලා Mia ට පේනවා (“තව 200ක් ✓”). ඊට පස්සේ Print server 1 restart වෙනවා, ඒකේ ගාණත් මුල ඉඳන් (“restart වුණා: ආයෙත් 0”). ඊළඟ පාර එනකොට ගාණ කලින්ටත් වඩා අඩුයි (“80? තිබුණේ 500නේ!”), Mia ට ටිකක් අමුතුයි (“orders -420ක්?! ✗”). ඒත් මේ ගාණට පුළුවන් වැඩි වෙන්න විතරයි. අඩු වුණා නම්, ඒක මුල ඉඳන් පටන් අරන් (“අලුත් බෝතලේ: තව 80 ✓”). දැන් ආයෙත් හරි (“තව 80ක් ✓”).

#### Beginner

**In simple words**

Every quarter of an hour, your aunt comes to look at the jar. 30 marbles. Next time, 50. So you’ve sold 20 cups! The time after that, only 8. Huh? Did somebody bring back 42 cups of lemonade? Yuck, no! The dog knocked the jar over, and you started again with an empty one. So 8 new cups.

**Like in real life**

The number of kilometres in the car only ever goes up. You look at it before the trip and after it, and then you know how far it was.

**සරලව කිව්වොත්**

විනාඩි පහළොවෙන් පහළොවට නැන්දා ඇවිත් බෝතලේ බලනවා. Marbles 30යි. ඊළඟ පාර 50යි. ඒ කියන්නේ කෝප්ප 20ක් විකුණලා! ඊටත් පස්සේ 8යි. ආ? කවුරුහරි lemonade කෝප්ප 42ක් ආපහු ගෙනාවද? ඡී, නැහැ! බල්ලා බෝතලේ පෙරළලා, ඔයා හිස් එකකින් ආයෙත් පටන් ගත්තා. ඉතින් අලුත් කෝප්ප 8යි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එකේ kilometres ගාණ යන්නේ උඩට විතරයි. Trip එකට කලිනුයි පස්සෙනුයි ඒක බැලුවම, කොච්චර දුරක් ගියාද කියලා දන්නවා.

#### Advanced

**How it works**

- **A counter only goes up,** or back to zero when the program starts again (Prometheus).
- **The number itself says little.** What’s interesting is how fast it grows: the rate, such as orders per second (Prometheus).
- **A restart is noticed.** If the value’s smaller than before, it started again. rate and increase in Prometheus take care of that (Prometheus).
- **A little gets lost all the same.** The counter stood at 300, 500, 80 and 180. The last minus the first is −120. With the restart taken care of, it’s 380. Really, it was 405, because the 25 orders just before the restart were never fetched (tried out).
- **So don’t write bills with it.** What increase says is partly an estimate, too, and not always a whole number (Prometheus). Exact amounts belong in the database (general).
- **With several servers, work out the rate first, and then add up.** Otherwise, nobody notices when one of them starts again (Prometheus).

**Example**

_A restart is not a loss_

```
const seen = [300, 500, 80, 180];
const growth = (a, b) =>
  b < a ? b : b - a;

seen.at(-1) - seen[0]; // -120
seen.slice(1).reduce((sum, now, i) =>
  sum + growth(seen[i], now), 0);
// 380 = 200 + 80 + 100
```

**මෙය වැඩ කරන හැටි**

- **Counter එකක් යන්නේ උඩට විතරයි:** නැත්නම් program එක ආයෙ පටන් ගත්තම බිංදුවට (Prometheus).
- **ගාණෙන්ම කියවෙන දේ අඩුයි:** වැදගත් වෙන්නේ ඒක වැඩි වෙන වේගේ: rate එක, උදාහරණයක් විදිහට තත්පරේට orders කීයද කියන එක (Prometheus).
- **Restart එකක් අහු වෙනවා:** Value එක කලින්ට වඩා අඩු නම්, ඒක මුල ඉඳන් පටන් අරන්. Prometheus වල rate, increase කියන දෙක ඒක බලාගන්නවා (Prometheus).
- **ඒත් ටිකක් නැති වෙනවා:** Counter එකේ තිබුණේ 300, 500, 80, 180. අන්තිම එකෙන් මුල් එක අඩු කළාම −120යි. Restart එකත් බලලා හැදුවම 380යි. ඇත්තටම 405යි, restart එකට ටිකකට කලින් ආපු orders 25 කවුරුත් අරන් ගියේ නැති නිසා (try කරලා බැලුවා).
- **ඉතින් මේකෙන් බිල් ලියන්න එපා:** increase එකෙන් කියන ගාණත් ටිකක් estimate එකක්, හැම වෙලේම සම්පූර්ණ number එකක් නෙවෙයි (Prometheus). හරියටම ඕනේ ගණන් තියෙන්න ඕනේ database එකේ (general).
- **Servers කීපයක් නම්, මුලින් rate එක, ඊට පස්සේ එකතු කරන එක:** නැත්නම් එකක් restart වුණාම කවුරුත් දන්නේ නැහැ (Prometheus).

**උදාහරණය**

_Restart එකක් කියන්නේ අඩු වීමක් නෙවෙයි_

```
const seen = [300, 500, 80, 180];
const growth = (a, b) =>
  b < a ? b : b - a;

seen.at(-1) - seen[0]; // -120
seen.slice(1).reduce((sum, now, i) =>
  sum + growth(seen[i], now), 0);
// 380 = 200 + 80 + 100
```

_Words to know:_ Counter, Rate, Counter reset · _Message:_ 80 orders since the restart

---

### 3. Up and down · උඩටයි පහළටයි

**Watch:** At Print server 2, orders are waiting in line (“3 waiting”). The Metrics store looks in, and writes that down (“right now: 3”). It’s hardly gone when lots of orders come at once (“40 waiting!”), and Kai has to wait (“still printing…”). A moment later, it’s over (“0 waiting”). The Metrics store comes back, and sees nothing (“right now: 0”). So Mia doesn’t know that anything happened (“all quiet?”). From now on, Print server 2 remembers the longest line as well (“longest line: 40 ✓”), and Mia sees the rush (“there was a rush ✓”).

**බලන්න:** Print server 2 එකේ orders පෝලිමේ ඉන්නවා (“පෝලිමේ 3යි”). Metrics store එක ඇවිත් බලලා, ඒක ලියාගන්නවා (“දැන්: 3යි”). ඒක ගියා විතරයි, orders ගොඩක් එකපාර එනවා (“පෝලිමේ 40යි!”), Kai ට බලන් ඉන්න වෙනවා (“තාම print වෙනවා…”). ටිකකින් ඒක ඉවරයි (“පෝලිමේ 0යි”). Metrics store එක ආයෙ එනවා, මුකුත් පේන්නේ නැහැ (“දැන්: 0යි”). ඉතින් මොකක්හරි වුණා කියලා Mia දන්නේ නැහැ (“නිශ්ශබ්දයි නේද?”). දැන් ඉඳන් Print server 2 දිගම පෝලිමත් මතක තියාගන්නවා (“දිගම පෝලිම: 40යි ✓”), Mia ට ඒ සෙනග පේනවා (“සෙනගක් ඇවිත් ✓”).

#### Beginner

**In simple words**

How many children are waiting in line? Marbles are no good for that, because the children go away again. So your aunt counts heads: three. A quarter of an hour later: nobody. “Quiet today,” she writes. But in between, the whole football team was there, and they were very, very thirsty!

**Like in real life**

You look out of the window twice, and both times, it’s dry. But the washing on the line is soaking wet.

**සරලව කිව්වොත්**

පෝලිමේ ළමයි කීදෙනෙක් ඉන්නවද? ඒකට marbles හරියන්නේ නැහැ, ළමයි ආයෙත් යනවනේ. ඉතින් නැන්දා ඔළු ගණන් කරනවා: තුනයි. විනාඩි පහළොවකට පස්සේ: කවුරුත් නැහැ. “අද නිශ්ශබ්දයි” කියලා ලියනවා. ඒත් ඒ අතරේ මුළු football team එකම ඇවිත් හිටියා, හරිම තිබහෙන්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දෙපාරක් ජනේලෙන් එළිය බලනවා, දෙපාරම වැස්සක් නැහැ. ඒත් වැලේ තියෙන රෙදි තෙත බේරෙනවා.

#### Advanced

**How it works**

- **A gauge can go up and down:** temperature, memory in use, the length of a line (Prometheus).
- **It’s a snapshot.** A line of 40 came up for 0.2 seconds, 25 and 26 times in half a minute. With a visit every 2 seconds, 3 and 0 of 15 visits saw one (tried out).
- **Remember the longest line** since the last visit. Then all 15 visits knew about it (tried out). If several visitors come, keep it for a fixed time instead, or the first one takes it away from the others (general).
- **Or use a counter as well,** and count everybody who had to wait. A counter misses nothing between two visits (general).
- **rate is for counters.** For a gauge, it takes each step down for a restart (Prometheus).
- **Think before you add up.** Two lines make one long line. Two temperatures don’t make a hotter one (general).

**Example**

_What two visits see, and what they miss_

```
const line = [3, 40, 9, 0, 0, 2, 40];
// a visit at every fourth value
const seen = line.filter(
  (_, i) => i % 4 === 0);

Math.max(...seen); // 3
Math.max(...line); // 40
```

**මෙය වැඩ කරන හැටි**

- **Gauge එකකට උඩටත් පහළටත් යන්න පුළුවන්:** උෂ්ණත්වය, පාවිච්චි වෙන memory, පෝලිමක දිග (Prometheus).
- **ඒක photo එකක් වගේ, ඒ මොහොත විතරයි:** 40ක පෝලිමක් තත්පර 0.2කට ආවා, තත්පර 30කට 25 පාරකුයි 26 පාරකුයි. තත්පර 2න් 2ට visit කළාම, visits 15න් ඒක දැක්කේ 3යි, අනිත් පාර 0යි (try කරලා බැලුවා).
- **අන්තිම visit එකෙන් පස්සේ දිගම පෝලිම මතක තියාගන්න:** එතකොට visits 15ම ඒක දැනගත්තා (try කරලා බැලුවා). කීපදෙනෙක් එනවා නම්, ඒක ස්ථිර වෙලාවකට තියාගන්න. නැත්නම් මුලින් එන එක්කෙනා ඒක අනිත් අයට නැති කරනවා (general).
- **නැත්නම් counter එකකුත් තියාගන්න:** බලන් ඉන්න වුණ හැමෝම ගණන් කරන්න. Visits දෙකක් අතරේ වුණත් counter එකකට මුකුත් මග ඇරෙන්නේ නැහැ (general).
- **rate තියෙන්නේ counters වලට:** Gauge එකක් පහළට යන හැම පාරම ඒක හිතන්නේ restart එකක් කියලා (Prometheus).
- **එකතු කරන්න කලින් හිතන්න:** පෝලිම් දෙකක් එකතු කළාම එක දිග පෝලිමක්. උෂ්ණත්ව දෙකක් එකතු කළාට වඩා රස්නේ වෙන්නේ නැහැ (general).

**උදාහරණය**

_Visits දෙකකට පේන දේ, මග ඇරෙන දේ_

```
const line = [3, 40, 9, 0, 0, 2, 40];
// a visit at every fourth value
const seen = line.filter(
  (_, i) => i % 4 === 0);

Math.max(...seen); // 3
Math.max(...line); // 40
```

_Words to know:_ Gauge, Snapshot, Peak · _Message:_ Nobody’s waiting, but there were 40

---

## Measuring well · හොඳට මනින එක

### 4. How long does it take? · කොච්චර වෙලා යනවද?

**Watch:** Kai’s pictures are taking ages (“still printing…”). Mia looks at the average, and that’s fine (“average: 0.14 s”). But at Print server 2, some orders take much longer (“this one: 2 s”). They’re hidden behind all the quick ones (“so who’s waiting?”). So both servers now sort the times into boxes (“quick, medium, slow ✓”). The Metrics store fetches how many are in each box (“slow: 6 in 100”), and now Mia can see them, too (“there they are ✓”).

**බලන්න:** Kai ගේ photos වලට හරියට වෙලා යනවා (“තාම print වෙනවා…”). Mia සාමාන්‍යය බලනවා, ඒක හොඳයි (“සාමාන්‍යය: 0.14 s”). ඒත් Print server 2 එකේ සමහර orders වලට ගොඩක් වෙලා යනවා (“මේකට 2 s ගියා”). ඉක්මන් ඒවා ගොඩට ඒවා හැංගිලා (“බලන් ඉන්නේ කවුද?”). ඉතින් දැන් servers දෙකම වෙලාවල් පෙට්ටි වලට දානවා (“ඉක්මන්, මැද, හෙමින් ✓”). හැම පෙට්ටියකම කීයක් තියෙනවද කියලා Metrics store එක ගේනවා (“හෙමින්: 100න් 6යි”), දැන් Mia ටත් ඒවා පේනවා (“ආ, මෙන්න ✓”).

#### Beginner

**In simple words**

How long do the children have to wait? You put out three jars: “quick”, “all right” and “ages”. After each cup, a marble goes into the right one. In the evening, “quick” is nearly full. But there are six marbles in “ages”! With one number for everybody, nobody would have noticed. Except for six very thirsty children.

**Like in real life**

Two people and one pizza. On average, each of them had half of it. But one had the whole pizza, and the other one’s still hungry.

**සරලව කිව්වොත්**

ළමයින්ට කොච්චර වෙලා බලන් ඉන්න වෙනවද? ඔයා බෝතල් තුනක් තියනවා: “ඉක්මන්”, “කමක් නැහැ”, “හුඟාක් වෙලා”. හැම කෝප්පෙකටම පස්සේ marble එකක් හරි බෝතලේට. හවස වෙනකොට “ඉක්මන්” බෝතලේ පිරෙන්න ළඟයි. ඒත් “හුඟාක් වෙලා” බෝතලේ marbles හයක්! හැමෝටම එක number එකක් තිබුණා නම් කවුරුත් දන්නේ නැහැ. හරිම තිබහෙන් ඉන්න ළමයි හයදෙනා ඇරෙන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දෙන්නයි, pizza එකයි. සාමාන්‍යයක් විදිහට එක්කෙනෙක් බාගෙ ගාණේ කෑවා. ඒත් එක්කෙනෙක් මුළු එකම කෑවා, අනිත් එක්කෙනා තාම බඩගින්නේ.

#### Advanced

**How it works**

- **A histogram counts into boxes,** called buckets: how many took at most 0.1 seconds, how many at most 0.5, and so on (Prometheus).
- **The average hides the slow ones.** Of 10,000 orders, 6 in 100 were slow. The average was 144 and 148 ms, and the one in the middle took 52 ms. But 95 in 100 were only finished after 1.2 seconds (tried out). For percentiles, see Timeout Handling.
- **A percentile from boxes is an estimate.** It can be off by as much as the box is wide (Prometheus). Really, 99 in 100 were finished after 1,957 and 1,977 ms. The boxes said 2,247 and 2,255 (tried out).
- **Put an edge where your goal is.** If “at most half a second” is your goal, you need a box that ends there. Then the share is exact (Prometheus): 93.75% and 93.40%, just like in the full list (tried out).
- **In Prometheus, each box also contains the smaller ones.** Its edge is in the label le, for “less than or equal” (Prometheus).
- **There are other kinds:** summaries work out the percentile in the program itself, and newer (“native”) histograms choose their boxes by themselves. If your program can use those, Prometheus recommends them (Prometheus).

**Example**

_Three boxes, and the average_

```
const times =
  [40, 60, 90, 300, 2100];
const edges = [100, 500, 2500];
const boxes = edges.map((edge) =>
  times.filter((t) => t <= edge)
    .length);

boxes;                   // [3, 4, 5]
boxes[1] / times.length; // 0.8
// 80% took at most half a second
times.reduce((a, b) => a + b) / 5;
// 518, the average. Nobody took that
```

**මෙය වැඩ කරන හැටි**

- **Histogram එකක් පෙට්ටි වලට ගණන් කරනවා:** ඒවට කියන්නේ buckets කියලා: තත්පර 0.1ක් හෝ අඩුවෙන් ගියේ කීයටද, 0.5ක් හෝ අඩුවෙන් ගියේ කීයටද වගේ (Prometheus).
- **සාමාන්‍යය හෙමින් ඒවා හංගනවා:** Orders 10,000න්, 100කට 6ක් හෙමින්. සාමාන්‍යය 144 ms, 148 ms වුණා, හරි මැද එකට ගියේ 52 ms. ඒත් 100න් 95ක් ඉවර වුණේ තත්පර 1.2කින් පස්සේ (try කරලා බැලුවා). Percentiles ගැන Timeout Handling බලන්න.
- **පෙට්ටි වලින් ගන්න percentile එකක් estimate එකක් විතරයි:** ඒකේ වැරදීම පෙට්ටියේ පළල තරම් වෙන්න පුළුවන් (Prometheus). ඇත්තටම 100න් 99ක් ඉවර වුණේ 1,957 ms, 1,977 ms වලින්. පෙට්ටි වලින් කිව්වේ 2,247යි 2,255යි (try කරලා බැලුවා).
- **ඔයාගේ goal එක තියෙන තැනින් පෙට්ටියක් ඉවර කරන්න:** Goal එක “වැඩිම තත්පර බාගයයි” නම්, එතනින් ඉවර වෙන පෙට්ටියක් ඕනේ. එතකොට කොටස හරියටම එනවා (Prometheus): 93.75%යි 93.40%යි, මුළු list එකේ වගේම (try කරලා බැලුවා).
- **Prometheus වල හැම පෙට්ටියකම ඊට පුංචි ඒවත් තියෙනවා:** පෙට්ටිය ඉවර වෙන තැන තියෙන්නේ le කියන label එකේ, ඒ කියන්නේ “less than or equal” (Prometheus).
- **තව වර්ගත් තියෙනවා:** Summaries percentile එක program එක ඇතුළේම හදනවා, අලුත් (“native”) histograms පෙට්ටි තමන්ම තෝරගන්නවා. ඔයාගේ program එකට පුළුවන් නම් ඒවා ගන්න කියලා Prometheus කියනවා (Prometheus).

**උදාහරණය**

_පෙට්ටි තුනකුයි, සාමාන්‍යයයි_

```
const times =
  [40, 60, 90, 300, 2100];
const edges = [100, 500, 2500];
const boxes = edges.map((edge) =>
  times.filter((t) => t <= edge)
    .length);

boxes;                   // [3, 4, 5]
boxes[1] / times.length; // 0.8
// 80% took at most half a second
times.reduce((a, b) => a + b) / 5;
// 518, the average. Nobody took that
```

_Words to know:_ Histogram, Bucket, Percentile · _Message:_ How many orders are in each box

---

### 5. A jar for each kind · හැම වර්ගෙකටම බෝතලයක්

**Watch:** Some orders go wrong (“3 in 100 fail”). But which ones? One single number can’t say (“which ones?”). So both servers now count each kind on its own (“photos, posters ✓”). That’s only a few more numbers (“8 numbers, not 1 ✓”), and Mia sees at once what’s wrong (“only the posters ✓”). There’s new paper for the big printer, and Kai’s poster turns out well (“my poster’s here ✓”).

**බලන්න:** සමහර orders වරදිනවා (“100න් 3ක් fail”). ඒත් මොන ඒවද? එක number එකකට ඒක කියන්න බැහැ (“මොන ඒවද?”). ඉතින් දැන් servers දෙකම හැම වර්ගයක්ම වෙන වෙනම ගණන් කරනවා (“photos, posters ✓”). වැඩි වෙන්නේ numbers ටිකයි (“එකක් නෙවෙයි, 8යි ✓”), වැරැද්ද මොකක්ද කියලා Mia ට එවෙලේම පේනවා (“posters විතරයි ✓”). ලොකු printer එකට අලුත් කොළ දානවා, Kai ගේ poster එක ලස්සනට එනවා (“මගේ poster එක ආවා ✓”).

#### Beginner

**In simple words**

Three children say “yuck!” today. Which lemonade was it? There’s lemon, and there’s raspberry, but you’ve only got one jar for “yuck”. So you put out more jars: “lemon, yum”, “lemon, yuck”, “raspberry, yum” and “raspberry, yuck”. In the evening, you know: it’s the raspberry! Somebody took the salt instead of the sugar.

**Like in real life**

In the kitchen drawer, there’s a place for forks, one for knives, and one for spoons.

**සරලව කිව්වොත්**

අද ළමයි තුන්දෙනෙක් “ඡී!” කිව්වා. ඒ මොන lemonade එකටද? දෙහි තියෙනවා, raspberry තියෙනවා, ඒත් “ඡී” වලට තියෙන්නේ එක බෝතලයයි. ඉතින් තව බෝතල් තියනවා: “දෙහි, රසයි”, “දෙහි, ඡී”, “raspberry, රසයි”, “raspberry, ඡී”. හවසට දන්නවා: raspberry එක තමයි! කවුරුහරි සීනි වෙනුවට ලුණු දාලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Kitchen එකේ ලාච්චුවේ ගෑරුප්පු වලට තැනක්, පිහි වලට තැනක්, හැඳි වලට තැනක් තියෙනවා.

#### Advanced

**How it works**

- **A label is a name with a value,** such as kind="poster". Each combination of labels is a time series of its own (Prometheus).
- **They multiply:** 2 servers × 2 kinds × 2 results make 8 numbers (worked out).
- **Good labels have few values:** the kind, the result, the server, or a route such as /orders/{id} (general).
- **Bad ones never stop:** customer numbers (Prometheus), e-mail addresses, or anything that somebody typed in (general). See the scenario “A million jars”.
- **You can always add up,** by leaving out a label. The other way round doesn’t work: from one number for all, nobody can work out the kinds (general).
- **Start at 0.** If a number only appears with the first failure, it’s missing until then, and that’s hard to work with (Prometheus).

**Example**

_A jar for each kind and result_

```
const jars = {};
const count = (kind, result) => {
  const jar = `${kind}, ${result}`;
  jars[jar] = (jars[jar] ?? 0) + 1;
};
count("photo", "ok");
count("photo", "ok");
count("poster", "failed");

jars["poster, failed"]; // 1
Object.keys(jars).length; // 2
// "photo, failed" is missing, not 0
```

**මෙය වැඩ කරන හැටි**

- **Label එකක් කියන්නේ value එකක් තියෙන නමක්:** උදාහරණයක් විදිහට kind="poster". Labels එකතු වෙන හැම විදිහක්ම වෙනම time series එකක් (Prometheus).
- **ඒවා ගුණ වෙනවා:** servers 2 × වර්ග 2 × ප්‍රතිඵල 2 = numbers 8යි (ගණන් හදලා).
- **හොඳ labels වල values ටිකයි:** වර්ගේ, ප්‍රතිඵලේ, server එක, නැත්නම් /orders/{id} වගේ route එකක් (general).
- **නරක ඒවා ඉවරයක් නැහැ:** Customer numbers (Prometheus), e-mail addresses, නැත්නම් කවුරුහරි type කරපු ඕනම දෙයක් (general). “බෝතල් මිලියනයක්” scenario එක බලන්න.
- **හැම වෙලේම එකතු කරන්න පුළුවන්:** Label එකක් අයින් කළාම ඇති. අනිත් පැත්තට බැහැ: ඔක්කොටම තියෙන එක number එකකින් වර්ග හොයාගන්න කාටවත් බැහැ (general).
- **0න් පටන් ගන්න:** පළවෙනි fail එකත් එක්කම විතරක් number එක එනවා නම්, එතකම් ඒක නැහැ. එහෙම ඒවා එක්ක වැඩ කරන්න අමාරුයි (Prometheus).

**උදාහරණය**

_හැම වර්ගෙකටයි ප්‍රතිඵලෙකටයි බෝතලයක්_

```
const jars = {};
const count = (kind, result) => {
  const jar = `${kind}, ${result}`;
  jars[jar] = (jars[jar] ?? 0) + 1;
};
count("photo", "ok");
count("photo", "ok");
count("poster", "failed");

jars["poster, failed"]; // 1
Object.keys(jars).length; // 2
// "photo, failed" is missing, not 0
```

_Words to know:_ Label, Time series, Route template · _Message:_ One number for each kind and result

---

### 6. Somebody comes and counts · කවුරුහරි ඇවිත් ගණන් කරනවා

**Watch:** The Metrics store goes round regularly (“every 15 seconds”), and both servers show their numbers (“here you are ✓”). Then Print server 2 breaks (“switched off ✗”). At the next visit, nobody answers there (“server 2: no answer ✗”). That isn’t a zero, that’s news (“server 2 is silent ✗”). Mia switches it on again (“back again ✓”), and at the next visit, both of them answer (“both answered ✓”).

**බලන්න:** Metrics store එක වරින් වර රවුමක් යනවා (“තත්පර 15න් 15ට”), servers දෙකම තමන්ගේ numbers පෙන්නනවා (“මෙන්න ✓”). ඊට පස්සේ Print server 2 කැඩෙනවා (“off වෙලා ✗”). ඊළඟ පාර යනකොට එතන උත්තර දෙන්න කවුරුත් නැහැ (“server 2: උත්තර නැහැ ✗”). ඒක බිංදුවක් නෙවෙයි, ඒක news එකක් (“server 2 නිශ්ශබ්දයි ✗”). Mia ඒක ආයෙ on කරනවා (“ආයෙත් ආවා ✓”), ඊළඟ පාර දෙකම උත්තර දෙනවා (“දෙකම උත්තර දුන්නා ✓”).

#### Beginner

**In simple words**

There are lots of lemonade stands in your street, and your aunt goes round all of them: “Show me your jars!” You don’t have to go anywhere. But at the twins’ stand, nobody’s there. No jars, no twins, only a sun hat. Does your aunt write down “0 cups”? No! She writes “Nobody there!”, and goes to look for them.

**Like in real life**

Grandpa rings every Sunday. If nobody answers, he doesn’t think, “So nothing’s happened.” He rings the neighbours.

**සරලව කිව්වොත්**

ඔයාලගේ පාරේ lemonade කඩ ගොඩක් තියෙනවා, නැන්දා ඔක්කොටම යනවා: “කෝ, බෝතල් පෙන්නන්න!” ඔයාට කොහෙවත් යන්න ඕනේ නැහැ. ඒත් නිවුන්නුන්ගේ කඩේ කවුරුත් නැහැ. බෝතල් නැහැ, නිවුන්නු නැහැ, තොප්පියක් විතරයි. නැන්දා “කෝප්ප 0යි” කියලා ලියනවද? නැහැ! “කවුරුත් නැහැ!” කියලා ලියලා, එයාලව හොයන්න යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සීයා හැම ඉරිදාම call කරනවා. උත්තරයක් නැත්නම් “එහෙනම් මුකුත් වෙලා නැහැ” කියලා එයා හිතන්නේ නැහැ. අල්ලපු ගෙදරට call කරනවා.

#### Advanced

**How it works**

- **Fetching:** the program shows its numbers at an address such as /metrics, and Prometheus comes by regularly. That’s called scraping (general).
- **Sending** works, too. Programs with OpenTelemetry often send their numbers to a collector (general).
- **Silence is news.** If a server doesn’t answer, Prometheus writes down up = 0 for it (general).
- **“No errors” and “no answer” look alike.** An alarm for “more than 10 errors” stays quiet when the server’s gone. So silence needs an alarm of its own (general).
- **How often?** Every 15 seconds makes 5,760 values a day for each time series (worked out). More often shows more, and costs more (SRE book).
- **Some can’t be visited:** a job that’s finished after two seconds sends its numbers itself (Prometheus). So does a page in Kai’s browser (general). For pages, that’s called Real User Monitoring.

**Example**

_Silent isn’t the same as zero_

```
const visits = [
  { errors: 0 }, { errors: 0 },
  null ];

const wrong = visits.map(
  (v) => v?.errors ?? 0);
wrong; // [0, 0, 0], so all is well?

const right = visits.map(
  (v) => v ? v.errors : "silent");
right; // [0, 0, "silent"]
```

**මෙය වැඩ කරන හැටි**

- **ගේන්න යන එක:** Program එක /metrics වගේ address එකක තමන්ගේ numbers පෙන්නනවා, Prometheus වරින් වර එනවා. ඒකට කියන්නේ scraping කියලා (general).
- **යවන එකත් පුළුවන්:** OpenTelemetry තියෙන programs ගොඩක් වෙලාවට තමන්ගේ numbers collector එකකට යවනවා (general).
- **නිශ්ශබ්දයි කියන්නේ news එකක්:** Server එකකින් උත්තරයක් නැත්නම්, Prometheus ඒකට up = 0 කියලා ලියනවා (general).
- **“Errors නැහැ” කියන එකයි “උත්තර නැහැ” කියන එකයි එක වගේ පේනවා:** Server එක නැති වුණාම “errors 10කට වැඩියි” කියන alarm එක ගහන්නේ නැහැ. ඉතින් නිශ්ශබ්දකමට වෙනම alarm එකක් ඕනේ (general).
- **කොච්චර ඉක්මනටද?** තත්පර 15න් 15ට ගියාම, එක time series එකකට දවසකට values 5,760යි (ගණන් හදලා). ඉක්මනට ගියාම වැඩිය පේනවා, වියදමත් වැඩියි (SRE book).
- **සමහර ඒවා ළඟට යන්න බැහැ:** තත්පර දෙකකින් ඉවර වෙන job එකක් තමන්ගේ numbers තමන්ම යවනවා (Prometheus). Kai ගේ browser එකේ page එකත් එහෙමයි (general). Pages වලට ඒකට කියන්නේ Real User Monitoring කියලා.

**උදාහරණය**

_උත්තර නැති එකයි බිංදුවයි එකක් නෙවෙයි_

```
const visits = [
  { errors: 0 }, { errors: 0 },
  null ];

const wrong = visits.map(
  (v) => v?.errors ?? 0);
wrong; // [0, 0, 0], so all is well?

const right = visits.map(
  (v) => v ? v.errors : "silent");
right; // [0, 0, "silent"]
```

_Words to know:_ Scraping, Scrape interval, Real User Monitoring · _Message:_ Show me your numbers

---

## Using the numbers · Numbers පාවිච්චි කරන එක

### 7. Which ones should I look at? · මම බලන්න ඕනේ මොන ඒවද?

**Watch:** Mia has a chart for everything (“97 charts…”). Kai’s order goes wrong (“order failed ✗”), and Mia doesn’t know where to look (“which one is it?”). So Mia tidies up, and only asks four questions. How many orders are there, and how long do they take? The Front door knows that (“20 a second, 0.1 s”). How many go wrong, and how full is it? The servers know that (“1 in 5 fails ✗”, “half full, all well ✓”). Now one look is enough (“server 1! ✓”), and soon Kai has the pictures (“my pictures ✓”).

**බලන්න:** Mia ට හැම දේකටම chart එකක් තියෙනවා (“charts 97ක්…”). Kai ගේ order එක වරදිනවා (“order එක fail ✗”), කොහෙන් බලන්නද කියලා Mia දන්නේ නැහැ (“මේවයින් මොකක්ද?”). ඉතින් Mia අස් කරනවා, අහන්නේ ප්‍රශ්න හතරයි. Orders කීයක් එනවද, ඒවට කොච්චර වෙලා යනවද? ඒක Front door එක දන්නවා (“තත්පරේට 20, 0.1 s”). කීයක් වරදිනවද, කොච්චර පිරිලද? ඒක servers දන්නවා (“5න් 1ක් fail ✗”, “බාගයයි, අවුලක් නැහැ ✓”). දැන් එක පාරක් බැලුවම ඇති (“server 1 තමයි! ✓”), ටිකකින් Kai ට photos ලැබෙනවා (“මගේ photos ✓”).

#### Beginner

**In simple words**

Your aunt has counted everything: cups, spoons, clouds, dogs, and how often you’ve yawned. Now Mum asks, “So, is the stand going well?” Er... Just a moment... Only four things really matter. How many cups? How long do people wait? How many said “yuck”? And how much lemonade is left?

**Like in real life**

In front of the driver, there’s the speed, the petrol, and a few little lamps. Not one lamp for each screw in the car.

**සරලව කිව්වොත්**

නැන්දා ඔක්කොම ගණන් කරලා: කෝප්ප, හැඳි, වලාකුළු, බල්ලෝ, ඔයා ඈනුම් ඇරපු වාර ගාණත්. දැන් අම්මා අහනවා, “ඉතින්, කඩේ හොඳට යනවද?” අම්... පොඩ්ඩක් ඉන්න... ඇත්තටම වැදගත් දේවල් හතරයි. කෝප්ප කීයද? කොච්චර වෙලා බලන් ඉන්නවද? “ඡී” කිව්වේ කීදෙනෙක්ද? Lemonade කොච්චර ඉතුරුද?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එක එළවන කෙනා ඉස්සරහා තියෙන්නේ වේගේ, petrol, පුංචි lights කීපයයි. Car එකේ හැම ඇණෙකටම light එකක් නැහැ.

#### Advanced

**How it works**

- **The four golden signals:** how long it takes, how much is going on, how many errors there are, and how full it is (SRE book). See Observability.
- **RED is the short form for services:** rate, errors, duration (general). Prometheus names the same three for everything where somebody’s waiting for an answer (Prometheus).
- **USE is for things that can get full,** such as disks and processors: utilization, saturation, errors (general).
- **Measure the time of failed orders separately.** A quick error makes the times look better than they are (SRE book).
- **From big to small:** at the top is what customers feel. The details come below, for when something’s wrong (general).
- **Nobody should have to stare at charts** and wait for something to happen (SRE book). That’s what alarms are for.

**Example**

_How many, how many failed, how long_

```
const orders = [ // in 2 seconds
  { ms: 90, ok: true },
  { ms: 110, ok: true },
  { ms: 100, ok: true },
  { ms: 4, ok: false },
];
const good = orders.filter(
  (order) => order.ok);

orders.length / 2; // rate: 2
1 - good.length / 4; // errors: 0.25
good.map((o) => o.ms).sort(
  (a, b) => a - b)[1]; // 100 ms
```

**මෙය වැඩ කරන හැටි**

- **Golden signals හතර:** කොච්චර වෙලා යනවද, කොච්චර වැඩ තියෙනවද, errors කීයද, කොච්චර පිරිලද (SRE book). Observability බලන්න.
- **RED කියන්නේ services වලට තියෙන කෙටි නම:** Rate, errors, duration (general). කවුරුහරි උත්තරයක් එනකම් ඉන්න හැම දේකටම Prometheus කියන්නෙත් ඒ තුනම තමයි (Prometheus).
- **USE තියෙන්නේ පිරෙන්න පුළුවන් දේවල් වලට:** Disks, processors වගේ: utilization, saturation, errors (general).
- **Fail වුණ orders වල වෙලාව වෙනම මනින්න:** ඉක්මනට එන error එකක් නිසා වෙලාවල් ඇත්තට වඩා හොඳට පේනවා (SRE book).
- **ලොකු දේ ඉඳන් පුංචි දේට:** උඩින්ම තියෙන්නේ customers ලාට දැනෙන දේ. විස්තර පහළින්, මොකක්හරි වැරදුණාම බලන්න (general).
- **Charts දිහා බලාගෙන ඉන්න කාටවත් වෙන්න හොඳ නැහැ:** මොකක්හරි වෙනකම් එහෙම ඉන්න එක වැඩක් නැහැ (SRE book). Alarms තියෙන්නේ ඒකට.

**උදාහරණය**

_කීයද, fail කීයද, කොච්චර වෙලාද_

```
const orders = [ // in 2 seconds
  { ms: 90, ok: true },
  { ms: 110, ok: true },
  { ms: 100, ok: true },
  { ms: 4, ok: false },
];
const good = orders.filter(
  (order) => order.ok);

orders.length / 2; // rate: 2
1 - good.length / 4; // errors: 0.25
good.map((o) => o.ms).sort(
  (a, b) => a - b)[1]; // 100 ms
```

_Words to know:_ RED method, USE method, Dashboard · _Message:_ The answers to four questions

---

### 8. When should it ring? · Alarm එක ගහන්න ඕනේ කවද්ද?

**Watch:** It’s the middle of the night, and there are only two orders. One of them fails, and it rings at once (“alarm: half fail! ✗”). Mia jumps out of bed, but it was only one hiccup (“just one order…”). So there’s a new rule now: it has to last (“over 5%, for 5 minutes ✓”). At the next hiccup (“one hiccup”), nothing rings (“zzz… ✓”). But then something’s really broken (“1 in 5 fails ✗”). After five minutes, it rings, and this time for a good reason (“alarm: 1 in 5 fails ✗”). Soon it’s repaired (“repaired ✓”).

**බලන්න:** මහ රෑ, orders දෙකයි තියෙන්නේ. එකක් fail වෙනවා, එවෙලේම alarm එක ගහනවා (“alarm: බාගයක් fail! ✗”). Mia ඇඳෙන් පනිනවා, ඒත් ඒක පොඩි අවුලක් විතරයි (“එක order එකයි…”). ඉතින් දැන් අලුත් rule එකක් තියෙනවා: ඒක ටික වෙලාවක් තියෙන්න ඕනේ (“විනාඩි 5ක් 5%ට වැඩි ✓”). ඊළඟ පොඩි අවුලට (“පොඩි අවුලක්”) alarm එක ගහන්නේ නැහැ (“zzz… ✓”). ඒත් පස්සේ ඇත්තටම මොකක්හරි කැඩෙනවා (“5න් 1ක් fail ✗”). විනාඩි පහකට පස්සේ alarm එක ගහනවා, මේ පාර හොඳ හේතුවකට (“alarm: 5න් 1ක් fail ✗”). ටිකකින් ඒක හදනවා (“හැදුවා ✓”).

#### Beginner

**In simple words**

Your little brother’s looking after the stand. “Shout if something’s wrong!” you say. “HEEELP! A wasp!” You run. It’s gone. “HEEELP! A cloud!” You run again. After the fifth time, you don’t run any more. So there’s a new rule: only shout if it’s still wrong after you’ve counted to a hundred. And only if I can do something about it!

**Like in real life**

The neighbours’ car alarm goes off in every gust of wind. By now, nobody even looks out of the window.

**සරලව කිව්වොත්**

පුංචි මල්ලි කඩේ බලාගන්නවා. “මොකක්හරි වැරදුණොත් කෑගහන්න!” කියලා ඔයා කියනවා. “අනේඒඒ! බඹරෙක්!” ඔයා දුවනවා. උගේ පාඩුවේ ගිහින්. “අනේඒඒ! වලාකුළක්!” ආයෙත් දුවනවා. පස්වෙනි පාරෙන් පස්සේ ඔයා දුවන්නේ නැහැ. ඉතින් අලුත් rule එකක්: සීයට ගණන් කරලත් තාම වැරදි නම් විතරක් කෑගහන්න. ඒකත් මට මොකක්හරි කරන්න පුළුවන් දෙයක් නම් විතරයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අල්ලපු ගෙදර car එකේ alarm එක හුළං පාරක් එන හැම වෙලේම වදිනවා. දැන් කවුරුත් ජනේලෙන් බලන්නේවත් නැහැ.

#### Advanced

**How it works**

- **A good rule has three parts:** what, how much and how long. “More than 5% of the orders fail, for 5 minutes” (general).
- **When little is going on, one hiccup is a lot.** With 20 orders a minute, a rule without a waiting time rang 2 and 8 times in one day for nothing. With 5 minutes of waiting, it never did (tried out).
- **But waiting costs time.** Real trouble was reported after 5 and 10 minutes instead of 1 (tried out).
- **Look at a longer stretch.** With the average of 5 minutes, and 3 minutes of waiting, it rang after 4 minutes, and never for nothing (tried out).
- **Only ring for something that somebody has to do now** (SRE book). If it rings too often, people stop listening (SRE book).
- **With a goal, it gets even better:** ring when the error budget is running out too fast (general). See Availability and Reliability.

**Example**

_When does it ring?_

```
// the share that fails, each minute
const share =
  [0, 0.5, 0, 0, 0.2, 0.2, 0.2];
const ringsAt = (minutes) => {
  let bad = 0;
  return share.findIndex((s) => {
    bad = s > 0.05 ? bad + 1 : 0;
    return bad === minutes;
  });
};

ringsAt(1); // 1, for a hiccup
ringsAt(3); // 6, for the real thing
```

**මෙය වැඩ කරන හැටි**

- **හොඳ rule එකක කොටස් තුනයි:** මොකක්ද, කොච්චරද, කොච්චර වෙලාද. “Orders වලින් 5%කට වඩා fail, විනාඩි 5ක්” (general).
- **වැඩ අඩු වෙලාවට පොඩි අවුලකුත් ලොකුයි:** විනාඩියකට orders 20ක් තියෙද්දී, බලන් ඉන්නේ නැති rule එකක් දවසකට 2 පාරකුයි 8 පාරකුයි නිකං ගැහුවා. විනාඩි 5ක් බැලුවම, එක පාරක්වත් නැහැ (try කරලා බැලුවා).
- **ඒත් බලන් ඉන්නකොට වෙලාව යනවා:** ඇත්තම ප්‍රශ්නයක් කිව්වේ විනාඩි 1කින් නෙවෙයි, 5කිනුයි 10කිනුයි (try කරලා බැලුවා).
- **ටිකක් දිග කාලයක් බලන්න:** විනාඩි 5ක සාමාන්‍යයත්, විනාඩි 3ක් බලන් ඉන්න එකත් එක්ක, විනාඩි 4කින් ගැහුවා. නිකං ගැහුවේ එක පාරක්වත් නැහැ (try කරලා බැලුවා).
- **Alarm එක ගහන්න ඕනේ කවුරුහරි දැන්ම මොකක්හරි කරන්න ඕනේ නම් විතරයි:** ඕනවට වඩා ගැහුවොත්, මිනිස්සු ඒක අහන්නේ නැතුව යනවා (දෙකම SRE book).
- **Goal එකක් තියෙනවා නම් තවත් හොඳයි:** Error budget එක ඕනවට වඩා ඉක්මනට ඉවර වෙනකොට ගහන්න (general). Availability and Reliability බලන්න.

**උදාහරණය**

_Alarm එක ගහන්නේ කවද්ද?_

```
// the share that fails, each minute
const share =
  [0, 0.5, 0, 0, 0.2, 0.2, 0.2];
const ringsAt = (minutes) => {
  let bad = 0;
  return share.findIndex((s) => {
    bad = s > 0.05 ? bad + 1 : 0;
    return bad === minutes;
  });
};

ringsAt(1); // 1, for a hiccup
ringsAt(3); // 6, for the real thing
```

_Words to know:_ Alert rule, Threshold, False alarm · _Message:_ 1 in 5 orders has failed for 5 minutes

---

## Scenarios

## Scenario: Two averages · සාමාන්‍ය දෙකක්

Each server has its own number, and the middle of the two is wrong.

හැම server එකකටම තමන්ගේම number එකක් තියෙනවා, ඒ දෙකේ මැද වැරදියි.

### 1. The middle of two numbers · Numbers දෙකක මැද

**Watch:** Each server works out by itself how long 95 in 100 orders take at most (“95 in 100: 0.08 s”, “95 in 100: 1.9 s”). The Metrics store simply takes the middle (“the middle: 1 s”), and Mia gets a fright (“a whole second?! ✗”). But Kai has had the pictures for ages, like nearly everybody else (“quick as always ✓”).

**බලන්න:** 100න් 95ක orders වලට වැඩිම කොච්චර වෙලා යනවද කියලා හැම server එකක්ම තමන්ම හදනවා (“100න් 95ක්: 0.08 s”, “100න් 95ක්: 1.9 s”). Metrics store එක නිකංම මැද ගන්නවා (“මැද: 1 s”), Mia බය වෙනවා (“තත්පරයක්ම?! ✗”). ඒත් Kai ට photos ලැබිලා හුඟ වෙලාවක්, අනිත් අය ගොඩකට වගේම (“හැමදාම වගේ ඉක්මන් ✓”).

#### Beginner

**In simple words**

At your stand, there were 90 children, and nearly all of them got their lemonade straight away. At the twins’ stand, there were only 10, and they waited for ages. Your aunt takes the middle: “In this street, you wait for half an age.” But nobody did! And most of them didn’t wait at all.

**Like in real life**

One foot in ice water, and the other one in hot soup. On average, that’s nice and warm.

**සරලව කිව්වොත්**

ඔයාගේ කඩේට ළමයි 90ක් ආවා, ඔක්කොටම වගේ එවෙලේම lemonade ලැබුණා. නිවුන්නුන්ගේ කඩේට ආවේ 10යි, එයාලා හුඟාක් වෙලා හිටියා. නැන්දා මැද ගන්නවා: “මේ පාරේ බාගෙට හුඟාක් වෙලා බලන් ඉන්න වෙනවා.” ඒත් එහෙම හිටිය කෙනෙක් නැහැ! ගොඩක් අය බලන් හිටියෙම නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක කකුලක් ice වතුරේ, අනිත් එක රස්නේ soup එකේ. සාමාන්‍යයක් විදිහට හරිම සනීපයි.

#### Advanced

**How it works**

- **You can’t take the average of percentiles** (Prometheus). The result doesn’t mean anything.
- **How wrong was it?** Server 1 had 9,000 orders, and server 2 had 1,000. Their values were 78 ms, and 1,938 and 1,974. The average is about 1,010 ms, but really, 95 in 100 were finished after 79 ms (tried out).
- **It forgets how many there were.** A server with 10 orders counts as much as one with 10,000 (general).
- **Percentages have the same problem:** on average, 15% took more than half a second. Really, it was 3.9% (tried out).
- **It can also look too good,** when the busy server is the slow one (general).
- **The same goes for time:** the average of 24 values for an hour each isn’t the value for the day (general).

**Example**

_The wrong middle, and the right one_

```
const one = { slow: 90, all: 9000 };
const two = { slow: 300, all: 1000 };

const share = (s) => s.slow / s.all;
const wrong =
  (share(one) + share(two)) / 2;
const right = share({
  slow: one.slow + two.slow,
  all: one.all + two.all });

wrong; // 0.155, so 15.5%
right; // 0.039, so 3.9%
```

**මෙය වැඩ කරන හැටි**

- **Percentiles වල සාමාන්‍යය ගන්න බැහැ:** එන ගාණෙන් මුකුත් කියවෙන්නේ නැහැ (Prometheus).
- **කොච්චර වැරදිද?** Server 1 එකේ orders 9,000යි, server 2 එකේ 1,000යි. Values තිබුණේ 78 ms, අනිත් එකේ 1,938යි 1,974යි. සාමාන්‍යය 1,010 ms විතර, ඒත් ඇත්තටම 100න් 95ක් 79 ms වලින් ඉවරයි (try කරලා බැලුවා).
- **කීයක් තිබුණද කියලා ඒකට අමතකයි:** Orders 10ක් තියෙන server එකයි 10,000ක් තියෙන එකයි එක වගේ ගණන් වෙනවා (general).
- **Percentages වලත් ඒ ප්‍රශ්නෙම:** සාමාන්‍යයක් විදිහට 15%කට තත්පර බාගෙකට වඩා ගියා. ඇත්තටම 3.9%යි (try කරලා බැලුවා).
- **ඇත්තට වඩා හොඳට පේන්නත් පුළුවන්:** වැඩ වැඩි server එකම හෙමින් එක නම් (general).
- **වෙලාව එක්කත් එහෙමයි:** පැයේ values 24ක සාමාන්‍යය, දවසේ value එක නෙවෙයි (general).

**උදාහරණය**

_වැරදි මැදයි, හරි එකයි_

```
const one = { slow: 90, all: 9000 };
const two = { slow: 300, all: 1000 };

const share = (s) => s.slow / s.all;
const wrong =
  (share(one) + share(two)) / 2;
const right = share({
  slow: one.slow + two.slow,
  all: one.all + two.all });

wrong; // 0.155, so 15.5%
right; // 0.039, so 3.9%
```

_Words to know:_ Percentile, Weighted average · _Message:_ The middle of the two numbers

---

### 2. All the boxes together · පෙට්ටි ඔක්කොම එකට

**Watch:** Now both servers hand over their boxes instead (“here are my boxes ✓”). The boxes are the same size, so the Metrics store can put them together (“all in one ✓”). Mia sees how it really is (“really 0.1 s ✓”). And because each box says where it comes from, it’s easy to find the slow ones, too (“the slow ones? Me!”).

**බලන්න:** දැන් servers දෙකම ඒ වෙනුවට තමන්ගේ පෙට්ටි දෙනවා (“මෙන්න මගේ පෙට්ටි ✓”). පෙට්ටි එකම size, ඉතින් Metrics store එකට ඒවා එකතු කරන්න පුළුවන් (“ඔක්කොම එකට ✓”). ඇත්තටම කොහොමද කියලා Mia ට පේනවා (“ඇත්තටම 0.1 s ✓”). හැම පෙට්ටියකම ඒක ආපු තැන තියෙන නිසා, හෙමින් ඒවා හොයාගන්නත් ලේසියි (“හෙමින් ඒවා? මගේ!”).

#### Beginner

**In simple words**

Your aunt doesn’t take the middle any more. She tips your “quick” jar and the twins’ “quick” jar into one big jar. Then the “all right” jars, and then the “ages” jars. Now there are three big jars for the whole street, and she can simply look.

**Like in real life**

If you want to know how much pocket money you’ve got together, you tip out both money boxes. You don’t guess the middle.

**සරලව කිව්වොත්**

නැන්දා දැන් මැද ගන්නේ නැහැ. ඔයාගේ “ඉක්මන්” බෝතලෙයි නිවුන්නුන්ගේ “ඉක්මන්” බෝතලෙයි එක ලොකු බෝතලේකට හලනවා. ඊට පස්සේ “කමක් නැහැ” බෝතල්, ඊටත් පස්සේ “හුඟාක් වෙලා” බෝතල්. දැන් මුළු පාරටම ලොකු බෝතල් තුනයි, නිකං බැලුවම ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දෙන්නටම එකතු වෙලා සල්ලි කීයක් තියෙනවද දැනගන්න ඕනේ නම්, කැට දෙකම හලනවා. මැද අනුමාන කරන්නේ නැහැ.

#### Advanced

**How it works**

- **You can add up boxes,** because they only contain how many there were (Prometheus).
- **The edges have to be the same** on all the servers, or they don’t fit together. The newer histograms always do (Prometheus).
- **From the added boxes,** it was 99 ms. Really, it was 79 (tried out). That’s an estimate, but not nonsense.
- **Keep the server as a label.** Then you can look at all of them together, or at one on its own (general).
- **Percentages:** add up the slow ones, add up all of them, and only then divide (general).
- **A summary can’t do that,** because it only hands over the finished percentile (Prometheus).

**Example**

_Adding up, box by box_

```
//            quick  medium  slow
const one = [ 8900,   10,    90 ];
const two = [  650,   50,   300 ];
const both = one.map(
  (n, i) => n + two[i]);

both; // [9550, 60, 390]
both[0] / 10000; // 0.955
// more than 95 in 100 were quick
```

**මෙය වැඩ කරන හැටි**

- **පෙට්ටි එකතු කරන්න පුළුවන්:** ඒවයේ තියෙන්නේ කීයක් තිබුණද කියන එක විතරයි (Prometheus).
- **පෙට්ටි ඉවර වෙන තැන් හැම server එකකම එක වගේ වෙන්න ඕනේ:** නැත්නම් ඒවා ගැලපෙන්නේ නැහැ. අලුත් histograms හැම වෙලේම ගැලපෙනවා (Prometheus).
- **එකතු කරපු පෙට්ටි වලින්:** ආවේ 99 ms. ඇත්තටම 79යි (try කරලා බැලුවා). ඒක estimate එකක්, ඒත් විකාරයක් නෙවෙයි.
- **Server එක label එකක් විදිහට තියාගන්න:** එතකොට ඔක්කොම එකට බලන්නත් පුළුවන්, එකක් විතරක් බලන්නත් පුළුවන් (general).
- **Percentages හදන විදිහ:** හෙමින් ඒවා එකතු කරන්න, ඔක්කොම එකතු කරන්න, බෙදන්නේ ඊට පස්සේ (general).
- **Summary එකකට ඒක බැහැ:** ඒකෙන් දෙන්නේ හදලා ඉවර percentile එක විතරයි (Prometheus).

**උදාහරණය**

_පෙට්ටියෙන් පෙට්ටියට එකතු කරන එක_

```
//            quick  medium  slow
const one = [ 8900,   10,    90 ];
const two = [  650,   50,   300 ];
const both = one.map(
  (n, i) => n + two[i]);

both; // [9550, 60, 390]
both[0] / 10000; // 0.955
// more than 95 in 100 were quick
```

_Words to know:_ Aggregation, Bucket · _Message:_ The boxes of both servers together

---

## Scenario: A million jars · බෝතල් මිලියනයක්

One number for each customer, until the Metrics store can’t take any more.

Metrics store එකට බැරි වෙනකම්ම, හැම customer කෙනෙක්ටම එක number එක ගාණේ.

### 1. One for everybody · හැමෝටම එකක් ගාණේ

**Watch:** Mia would like to know even more (“who orders what?”). So both servers now count each customer separately (“a jar per customer”). At each visit, the Metrics store has more to carry (“1,000,000 numbers…”), until it can’t take any more (“out of memory ✗”). Now Mia doesn’t know who orders what, and doesn’t know anything else, either (“no numbers at all ✗”).

**බලන්න:** Mia ට තව ටිකක් දැනගන්න ආසයි (“කවුද මොනවද ගන්නේ?”). ඉතින් දැන් servers දෙකම හැම customer කෙනෙක්ම වෙනම ගණන් කරනවා (“customer ට එක ගාණේ”). හැම visit එකකදීම Metrics store එකට උස්සන්න තියෙන බර වැඩි වෙනවා (“numbers 1,000,000…”), අන්තිමට බැරිම වෙනවා (“memory ඉවරයි ✗”). දැන් කවුද මොනවද ගන්නේ කියලා Mia දන්නේ නැහැ, වෙන මුකුත් දන්නෙත් නැහැ (“numbers මුකුත් නැහැ ✗”).

#### Beginner

**In simple words**

Every child gets a jar with a name on it. One for Ana, one for Ben, one for Zoe. At lunchtime, the whole garden’s full of jars, and in each of them, there’s one marble. You can’t get through to the lemonade any more. And how many cups was it? Nobody has the faintest idea.

**Like in real life**

A drawer with a place of its own for each single spoon. It’d be as long as the street.

**සරලව කිව්වොත්**

හැම ළමයෙක්ටම නම ගහපු බෝතලයක්. එකක් Ana ට, එකක් Ben ට, එකක් Zoe ට. දවල් වෙනකොට මුළු වත්තම බෝතල් පිරිලා, හැම එකකම marble එකයි. Lemonade එක ළඟට යන්නවත් බැහැ. ඉතින් කෝප්ප කීයක්ද? කවුරුත් දන්නේම නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම හැන්දකටම වෙනම තැනක් තියෙන ලාච්චුවක්. ඒක පාර තරම් දිග වෙයි.

#### Advanced

**How it works**

- **Each new value makes a new time series,** and each one costs memory, computing time, disk space and network (Prometheus). How many there are is called cardinality.
- **How much room?** In a very simple program, 100,000 took 26 MB, and a million took 154 MB. Each visit then had to carry 45 MB (tried out).
- **It hits both sides:** the program has to keep all of them, and so does the store (general).
- **It often comes in quietly:** addresses with a number in them, texts of errors, or exact browser versions (general).
- **From outside, too:** if somebody makes up addresses, and each one becomes a label, they fill up your memory (general).
- **And it’s private.** Names and e-mail addresses don’t belong in metrics (general).

**Example**

_How many time series?_

```
const servers = 2, kinds = 2;
const results = 2;
const customers = 1_000_000;

servers * kinds * results; // 8
servers * kinds * results
  * customers;
// 8000000 time series
```

**මෙය වැඩ කරන හැටි**

- **අලුත් value එකක් එන හැම පාරම අලුත් time series එකක්:** හැම එකකටම memory, computing time, disk ඉඩ, network එක යනවා (Prometheus). කීයක් තියෙනවද කියන එකට කියන්නේ cardinality කියලා.
- **කොච්චර ඉඩක්ද?** හරිම සරල program එකක, 100,000කට 26 MB ගියා, මිලියනයකට 154 MB. එතකොට හැම visit එකකම 45 MB ගේන්න වුණා (try කරලා බැලුවා).
- **දෙපැත්තටම බරයි:** Program එකටත් ඔක්කොම තියාගන්න ඕනේ, store එකටත් එහෙමයි (general).
- **ගොඩක් වෙලාවට එන්නේ හොරෙන්:** Numbers තියෙන addresses, errors වල text, නැත්නම් browser versions හරියටම (general).
- **එළියෙනුත් එන්න පුළුවන්:** කවුරුහරි බොරු addresses හදලා, ඒ හැම එකක්ම label එකක් වුණොත්, ඔයාගේ memory එක පිරෙනවා (general).
- **අනික ඒවා private:** නම්, e-mail addresses තියෙන්න ඕනේ metrics වල නෙවෙයි (general).

**උදාහරණය**

_Time series කීයක්ද?_

```
const servers = 2, kinds = 2;
const results = 2;
const customers = 1_000_000;

servers * kinds * results; // 8
servers * kinds * results
  * customers;
// 8000000 time series
```

_Words to know:_ Cardinality, Time series · _Message:_ One number for each customer

---

### 2. Back to a few · ආයෙත් ටිකයි

**Watch:** Both servers take the names off again (“only the kind ✓”). The Front door does something similar, and counts all orders under one address (“/orders/{id} ✓”). The Metrics store has room again (“back to 8 numbers ✓”). And if Mia wants to know something about Kai’s order, there’s a better place for that (“for Kai: see the log ✓”).

**බලන්න:** Servers දෙකම ආයෙත් නම් අයින් කරනවා (“වර්ගේ විතරයි ✓”). Front door එකත් ඒ වගේ දෙයක් කරනවා, orders ඔක්කොම එක address එකක් යටතේ ගණන් කරනවා (“/orders/{id} ✓”). Metrics store එකේ ආයෙත් ඉඩ තියෙනවා (“ආයෙත් numbers 8යි ✓”). Mia ට Kai ගේ order එක ගැන දැනගන්න ඕනේ නම්, ඒකට ඊට හොඳ තැනක් තියෙනවා (“Kai ගැන: log එකේ ✓”).

#### Beginner

**In simple words**

The jars with the names go back to the kitchen. There’s “lemon”, there’s “raspberry”, and there’s one for “something else”. And who had what? If you really want to know that, write it in your diary.

**Like in real life**

There’s one hook for jackets, one for bags, and a basket for everything else.

**සරලව කිව්වොත්**

නම් ගහපු බෝතල් ආයෙත් kitchen එකට. “දෙහි” තියෙනවා, “raspberry” තියෙනවා, “වෙන දෙයක්” කියලත් එකක් තියෙනවා. කවුද මොනවද බිව්වේ? ඒක ඇත්තටම දැනගන්න ඕනේ නම්, diary එකේ ලියන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Jackets වලට කොක්කක්, bags වලට කොක්කක්, අනිත් ඔක්කොටම කූඩයක්.

#### Advanced

**How it works**

- **Few values, and all known beforehand.** That’s a good label (general). As a rule of thumb, most metrics should have fewer than 10 time series. If it could be more than 100, look for another way (Prometheus).
- **Numbers out of addresses:** /orders/42 becomes /orders/{id} (general).
- **One jar for the rest.** Everything that you don’t know goes under “other” (general).
- **Set a limit.** Then the store refuses a program that suddenly sends too many (general).
- **Single cases belong in logs and traces** (general). An exemplar connects the two: next to the number, there’s the trace ID of one example (OpenTelemetry).
- **Look now and then** which metric has the most time series (general).

**Example**

_Few values, and all of them known_

```
const known = ["photo", "poster"];
const kind = (k) =>
  known.includes(k) ? k : "other";
const route = (path) =>
  path.replace(/\d+/g, "{id}");

kind("poster"); // poster
kind("mug");    // other
route("/orders/42"); // /orders/{id}
route("/orders/9001"); // the same
```

**මෙය වැඩ කරන හැටි**

- **Values ටිකයි, ඔක්කොම කලින්ම දන්නවා:** හොඳ label එකක් කියන්නේ ඒක (general). සාමාන්‍යයෙන් metric එකක time series 10කට වඩා අඩු වෙන්න ඕනේ. 100කට වඩා වෙන්න පුළුවන් නම්, වෙන විදිහක් හොයන්න (Prometheus).
- **Addresses වලින් numbers අයින් කරන්න:** /orders/42 වෙනුවට /orders/{id} (general).
- **ඉතුරු ඔක්කොටම එක බෝතලයයි:** ඔයා දන්නේ නැති හැම දෙයක්ම “other” යටතට (general).
- **සීමාවක් දාන්න:** එතකොට එකපාර ගොඩක් එවන program එකක් store එක බාර ගන්නේ නැහැ (general).
- **එක සිද්ධියක් තියෙන්න ඕනේ logs, traces වල:** Metrics වල නෙවෙයි (general). Exemplar එකකින් දෙක සම්බන්ධ වෙනවා: number එක ළඟ, එක උදාහරණයක trace ID එක (OpenTelemetry).
- **ඉඳලා හිටලා බලන්න:** වැඩිම time series තියෙන්නේ මොන metric එකේද කියලා (general).

**උදාහරණය**

_Values ටිකයි, ඔක්කොම දන්න ඒවා_

```
const known = ["photo", "poster"];
const kind = (k) =>
  known.includes(k) ? k : "other";
const route = (path) =>
  path.replace(/\d+/g, "{id}");

kind("poster"); // poster
kind("mug");    // other
route("/orders/42"); // /orders/{id}
route("/orders/9001"); // the same
```

_Words to know:_ Cardinality, Route template, Exemplar · _Message:_ One number for each kind and result

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                 | සිංහල                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                  | Client                                                                                                                                |
| Simple summary    | Somebody who’s thirsty, and wants a cup of lemonade.                                                                                                    | තිබහෙන් ඇවිත්, lemonade කෝප්පයක් ඉල්ලන කෙනෙක්.                                                                                                |
| Like in real life | Like a guest at a table: they know best if it took too long.                                                                                            | කෑම කඩේකට ආපු කෙනෙක් වගේ: වෙලා ගියා වැඩිද කියලා හොඳටම දන්නේ එයා.                                                                            |
| What it does      | Orders pictures; Waits until they’re ready                                                                                                              | Photos order කරනවා; ලෑස්ති වෙනකම් ඉන්නවා                                                                                                  |
| Talks to          | Front door                                                                                                                                              | Front door                                                                                                                            |
| Technical summary | Orders pictures. What Kai feels here is what the numbers are supposed to show: did it work, and how long did it take?                                   | Photos order කරනවා. Numbers වලින් පෙන්නන්න ඕනේ Kai ට මෙතන දැනෙන දේ: වැඩේ හරි ගියාද, කොච්චර වෙලා ගියාද.                                        |
| How it works      | It sends orders to the Front door. The Metrics store can’t visit a page on a phone, so if you want numbers from here, the page has to send them itself. | Orders Front door එකට යවනවා. Phone එකක තියෙන page එකක් ළඟට Metrics store එකට එන්න බැහැ. ඉතින් මෙතනින් numbers ඕනේ නම්, page එකම ඒවා යවන්න ඕනේ. |
| Responsibilities  | Send orders; Show whether they worked                                                                                                                   | Orders යවන්න; ඒවා හරි ගියාද කියලා පෙන්නන්න                                                                                                  |
| Inputs            | Kai’s taps; Answers from the Front door                                                                                                                 | Kai ගේ taps; Front door එකෙන් එන උත්තර                                                                                                  |
| Outputs           | Orders for the Front door                                                                                                                               | Front door එකට orders                                                                                                                 |
| Examples          | still printing…; my pictures ✓                                                                                                                          | තාම print වෙනවා…; මගේ photos ✓                                                                                                        |
| Advantages        | Shows what customers really feel                                                                                                                        | Customers ලාට ඇත්තටම දැනෙන දේ පෙන්නනවා                                                                                                  |
| Limitations       | Can’t be visited, and may be gone at any moment                                                                                                         | ළඟට ගිහින් බලන්න බැහැ, ඕනම වෙලාවක නැති වෙන්න පුළුවන්                                                                                           |
| Technologies      | HTML, CSS and JavaScript, The web-vitals library                                                                                                        |                                                                                                                                       |

### Front door (door)

|                   | English                                                                                                                                                                              | සිංහල                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Gateway                                                                                                                                                                              | Gateway                                                                                                                                         |
| Simple summary    | Shows everybody to a stand where there’s room.                                                                                                                                       | ඉඩ තියෙන කඩේ කොහෙද කියලා හැමෝටම පෙන්නන කෙනා.                                                                                                       |
| Like in real life | Like somebody at the entrance who says, “Over there, it’s quicker.”                                                                                                                  | “අර පැත්තේ ඉක්මන්” කියලා දොර ළඟ ඉඳන් කියන කෙනෙක් වගේ.                                                                                                  |
| What it does      | Takes every order; Shares them out between the two servers                                                                                                                           | හැම order එකක්ම බාර ගන්නවා; ඒවා servers දෙකට බෙදනවා                                                                                               |
| Talks to          | Kai’s page; Print server 1; Print server 2                                                                                                                                           | Kai’s page; Print server 1; Print server 2                                                                                                      |
| Technical summary | Shares the orders out between the servers. It sees every order, so it’s a good place to count them and to measure the time.                                                          | Orders servers අතරේ බෙදනවා. හැම order එකක්ම මෙතනින් යන නිසා, ඒවා ගණන් කරන්නයි වෙලාව මනින්නයි හොඳ තැනක්.                                                    |
| How it works      | It takes an order, chooses a print server, and passes the answer back. While it does that, it counts the order under its route, such as /orders/{id}, and measures how long it took. | Order එකක් අරගෙන, print server එකක් තෝරලා, උත්තරේ ආපහු දෙනවා. ඒ අතරේ order එක /orders/{id} වගේ route එකක් යටතේ ගණන් කරලා, කොච්චර වෙලා ගියාද කියලත් මනිනවා. |
| Responsibilities  | Share the orders out; Count orders and errors; Put addresses together under one route                                                                                                | Orders බෙදන්න; Orders, errors ගණන් කරන්න; Addresses එක route එකක් යටතට ගන්න                                                                          |
| Inputs            | Orders from Kai’s page; Answers from the print servers                                                                                                                               | Kai’s page එකෙන් එන orders; Print servers වලින් එන උත්තර                                                                                            |
| Outputs           | Orders for the print servers; Answers for Kai’s page                                                                                                                                 | Print servers වලට orders; Kai’s page එකට උත්තර                                                                                                   |
| Examples          | 20 a second, 0.1 s; /orders/{id} ✓                                                                                                                                                   | තත්පරේට 20, 0.1 s; /orders/{id} ✓                                                                                                                |
| Advantages        | Sees every order, even if a print server’s broken                                                                                                                                    | Print server එකක් කැඩුණත්, හැම order එකක්ම දකිනවා                                                                                                    |
| Limitations       | Doesn’t know why an order takes so long                                                                                                                                              | Order එකකට වෙලා යන්නේ ඇයි කියලා දන්නේ නැහැ                                                                                                          |
| Technologies      | NGINX, Envoy, An API gateway                                                                                                                                                         |                                                                                                                                                 |

### Print server 1 (one)

|                   | English                                                                                                                                                                  | සිංහල                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                          | Backend service                                                                                                                                          |
| Simple summary    | Your lemonade stand, with the jars next to it.                                                                                                                           | ඔයාගේ lemonade කඩේ, ළඟින් බෝතලුත් එක්ක.                                                                                                                       |
| Like in real life | Like a baker who puts a stroke on the board for every loaf.                                                                                                              | හැම පාන් ගෙඩියකටම board එකේ ඉරක් ගහන කෙනෙක් වගේ.                                                                                                             |
| What it does      | Prints pictures; Counts every order; Shows its jars when somebody asks                                                                                                   | Photos print කරනවා; හැම order එකක්ම ගණන් කරනවා; කවුරුහරි ඇහුවම බෝතල් පෙන්නනවා                                                                                    |
| Talks to          | Front door; Metrics store                                                                                                                                                | Front door; Metrics store                                                                                                                                |
| Technical summary | Prints pictures, and keeps its own counters, gauges and histograms in memory. It shows them to whoever asks.                                                             | Photos print කරන ගමන්, තමන්ගේම counters, gauges, histograms memory එකේ තියාගන්නවා. අහන කෙනෙක්ට ඒවා පෙන්නනවා.                                                   |
| How it works      | With each order, it adds 1 to a few numbers in its memory. When the Metrics store comes by, it writes them down as text. After a restart, its counters start again at 0. | හැම order එකකටම, memory එකේ තියෙන numbers කීපෙකට 1ක් එකතු කරනවා. Metrics store එක ආවම, ඒවා text එකක් විදිහට දෙනවා. Restart එකකින් පස්සේ counters පටන් ගන්නේ ආයෙත් 0න්. |
| Responsibilities  | Print orders; Count, and sort the times into boxes; Hand over the numbers at /metrics                                                                                    | Orders print කරන්න; ගණන් කරලා, වෙලාවල් පෙට්ටි වලට දාන්න; /metrics එකේ numbers දෙන්න                                                                             |
| Inputs            | Orders from the Front door; Visits from the Metrics store                                                                                                                | Front door එකෙන් එන orders; Metrics store එකේ visits                                                                                                      |
| Outputs           | Finished pictures; Its own numbers                                                                                                                                       | Print කරපු photos; තමන්ගේ numbers                                                                                                                          |
| Examples          | one more ✓; restarted: back to 0                                                                                                                                         | තව එකක් ✓; restart වුණා: ආයෙත් 0                                                                                                                            |
| Advantages        | Counting costs next to nothing                                                                                                                                           | ගණන් කරන එකට වියදමක් නැති තරම්                                                                                                                                |
| Limitations       | What it counted since the last visit is lost in a restart                                                                                                                | අන්තිම visit එකෙන් පස්සේ ගණන් කරපු දේ restart එකකදී නැති වෙනවා                                                                                                   |
| Technologies      | Node.js, prom-client, OpenTelemetry                                                                                                                                      |                                                                                                                                                          |

### Print server 2 (two)

|                   | English                                                                                                                                      | සිංහල                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                              | Backend service                                                                                                                           |
| Simple summary    | The twins’ stand, a bit further along the street.                                                                                            | පාරේ ටිකක් එහායින් තියෙන නිවුන්නුන්ගේ කඩේ.                                                                                                          |
| Like in real life | Like the second till in a shop: the same work, but its own line.                                                                             | කඩේක දෙවෙනි counter එක වගේ: එකම වැඩේ, ඒත් වෙනම පෝලිමක්.                                                                                       |
| What it does      | Does the same as Print server 1; Has jars of its own                                                                                         | Print server 1 කරන දේම කරනවා; තමන්ගේම බෝතල් තියෙනවා                                                                                          |
| Talks to          | Front door; Metrics store                                                                                                                    | Front door; Metrics store                                                                                                                 |
| Technical summary | Does the same work as Print server 1, but counts on its own. Only the store puts the two together.                                           | Print server 1 කරන වැඩේම කරනවා, ඒත් ගණන් කරන්නේ තනියම. දෙක එකට එකතු කරන්නේ store එක විතරයි.                                                       |
| How it works      | It knows nothing about the other server’s numbers. Its values carry its name as a label, so they can be added up, or looked at on their own. | අනිත් server එකේ numbers ගැන මේක මුකුත් දන්නේ නැහැ. හැම value එකකම server එකේ නම label එකක් විදිහට තියෙනවා, ඉතින් ඒවා එකතු කරන්නත්, වෙන වෙනම බලන්නත් පුළුවන්. |
| Responsibilities  | Print orders; Count on its own; Use the same boxes as Print server 1                                                                         | Orders print කරන්න; තනියම ගණන් කරන්න; Print server 1 එකේ පෙට්ටිම පාවිච්චි කරන්න                                                                     |
| Inputs            | Orders from the Front door; Visits from the Metrics store                                                                                    | Front door එකෙන් එන orders; Metrics store එකේ visits                                                                                       |
| Outputs           | Finished pictures; Its own numbers                                                                                                           | Print කරපු photos; තමන්ගේ numbers                                                                                                           |
| Examples          | 40 waiting!; longest line: 40 ✓                                                                                                              | පෝලිමේ 40යි!; දිගම පෝලිම: 40යි ✓                                                                                                               |
| Advantages        | If one server’s broken, the other one carries on                                                                                             | එක server එකක් කැඩුණත්, අනිත් එක වැඩ                                                                                                           |
| Limitations       | Its finished percentiles can’t be put together with others                                                                                   | මේකේ හදලා ඉවර percentiles අනිත් ඒවා එක්ක එකතු කරන්න බැහැ                                                                                       |
| Technologies      | Node.js, prom-client, OpenTelemetry                                                                                                          |                                                                                                                                           |

### Metrics store (store)

|                   | English                                                                                                                                                                                                                                              | සිංහල                                                                                                                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                                                                                                             | Database                                                                                                                                                                                                         |
| Simple summary    | Your aunt, who goes round all the stands and writes down the numbers.                                                                                                                                                                                | හැම කඩේකටම ගිහින් numbers ලියාගන්න නැන්දා.                                                                                                                                                                             |
| Like in real life | Like somebody who reads the electricity meter in every house.                                                                                                                                                                                        | ගෙයින් ගෙට ගිහින් current මීටරේ බලන කෙනා වගේ.                                                                                                                                                                          |
| What it does      | Visits both servers; Writes the numbers down, with the time; Does the sums                                                                                                                                                                           | Servers දෙකටම යනවා; වෙලාවත් එක්ක numbers ලියාගන්නවා; ගණන් හදනවා                                                                                                                                                       |
| Talks to          | Print server 1; Print server 2; Mia’s desk                                                                                                                                                                                                           | Print server 1; Print server 2; Mia’s desk                                                                                                                                                                       |
| Technical summary | Fetches the numbers from all the servers, keeps them with their times, works out rates and percentiles, and checks the alarm rules.                                                                                                                  | Servers ඔක්කොගෙන්ම numbers ගෙනල්ලා, වෙලාවත් එක්ක තියාගෙන, rates, percentiles හදලා, alarm rules බලනවා.                                                                                                                  |
| How it works      | At a fixed interval, it asks each server for its numbers, and adds a value to each time series. If a server doesn’t answer, it writes that down, too. Rates, sums and percentiles are only worked out when somebody asks, or when a rule needs them. | ස්ථිර වෙලාවකට සැරයක් හැම server එකකින්ම numbers ඉල්ලලා, හැම time series එකකටම value එකක් එකතු කරනවා. Server එකක් උත්තර දුන්නේ නැත්නම්, ඒකත් ලියාගන්නවා. Rates, එකතුව, percentiles හදන්නේ කවුරුහරි ඇහුවම, නැත්නම් rule එකකට ඕනේ වුණාම විතරයි. |
| Responsibilities  | Visit the servers regularly; Notice restarts and silence; Check the alarm rules                                                                                                                                                                      | වරින් වර servers ළඟට යන්න; Restarts, නිශ්ශබ්දකම අඳුරගන්න; Alarm rules බලන්න                                                                                                                                               |
| Inputs            | Numbers from the print servers                                                                                                                                                                                                                       | Print servers වලින් එන numbers                                                                                                                                                                                     |
| Outputs           | Charts for Mia’s desk; Alarms                                                                                                                                                                                                                        | Mia’s desk එකට charts; Alarms                                                                                                                                                                                    |
| Examples          | just two numbers ✓; server 2: no answer ✗                                                                                                                                                                                                            | numbers දෙකයි ✓; server 2: උත්තර නැහැ ✗                                                                                                                                                                            |
| Advantages        | Hardly grows when there are more orders                                                                                                                                                                                                              | Orders වැඩි වුණා කියලා ලොකු වෙන්නේ නැති තරම්                                                                                                                                                                            |
| Limitations       | Fills up when there are too many different labels                                                                                                                                                                                                    | වෙනස් labels වැඩි වුණාම පිරෙනවා                                                                                                                                                                                      |
| Technologies      | Prometheus, Grafana Mimir, A cloud’s monitoring service                                                                                                                                                                                              |                                                                                                                                                                                                                  |

### Mia’s desk (desk)

|                   | English                                                                                                                                                     | සිංහල                                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Dashboard                                                                                                                                                   | Dashboard                                                                                                                                 |
| Simple summary    | A big sheet of paper with all the numbers, and a bell next to it.                                                                                           | Numbers ඔක්කොම තියෙන ලොකු කොළයක්, ළඟින් සීනුවකුත් එක්ක.                                                                                              |
| Like in real life | Like the scoreboard at a football match.                                                                                                                    | Match එකක score board එක වගේ.                                                                                                             |
| What it does      | Shows how the shop’s doing; Rings when something has to be done                                                                                             | කඩේ කොහොමද යන්නේ කියලා පෙන්නනවා; මොකක්හරි කරන්න ඕනේ වුණාම සද්ද කරනවා                                                                              |
| Talks to          | Metrics store                                                                                                                                               | Metrics store                                                                                                                             |
| Technical summary | Shows a few charts that say how the shop is doing, and rings when a rule says so.                                                                           | Shop එක කොහොමද කියලා charts කීපෙකින් පෙන්නනවා, rule එකක් කිව්වම alarm එක ගහනවා.                                                                   |
| How it works      | Each chart is a question to the Metrics store, asked again and again. Alarms come from the store’s rules, not from the charts, so that nobody has to watch. | හැම chart එකක්ම Metrics store එකෙන් ආයෙ ආයෙත් අහන ප්‍රශ්නයක්. Alarms එන්නේ store එකේ rules වලින්, charts වලින් නෙවෙයි. ඉතින් කාටවත් බලාගෙන ඉන්න ඕනේ නැහැ. |
| Responsibilities  | Show the few numbers that matter; Ring for the right reasons                                                                                                | වැදගත් numbers ටික පෙන්නන්න; හරි හේතුවකට alarm එක ගහන්න                                                                                          |
| Inputs            | Numbers from the Metrics store; Alarms                                                                                                                      | Metrics store එකෙන් එන numbers; Alarms                                                                                                     |
| Outputs           | Questions to the Metrics store                                                                                                                              | Metrics store එකට ප්‍රශ්න                                                                                                                   |
| Examples          | 100,000 today ✓; alarm: 1 in 5 fails ✗                                                                                                                      | අද 100,000යි ✓; alarm: 5න් 1ක් fail ✗                                                                                                        |
| Advantages        | One look tells you if everything’s all right                                                                                                                | ඔක්කොම හොඳද කියලා එක පාරක් බැලුවම පේනවා                                                                                                       |
| Limitations       | Shows that something’s wrong, but not why                                                                                                                   | මොකක්හරි වැරදියි කියලා පෙන්නනවා, ඇයි කියලා නෙවෙයි                                                                                                  |
| Technologies      | Grafana, Alertmanager, PagerDuty                                                                                                                            |                                                                                                                                           |

## Words to know

| Term                 | English                                                                      | සිංහල                                                                   |
| -------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Metric               | A number about a program that’s measured again and again.                    | Program එකක් ගැන ආයෙ ආයෙත් මනින number එකක්.                               |
| Event                | Something that happened, such as one order.                                  | වුණ දෙයක්. උදාහරණයක් විදිහට, එක order එකක්.                                  |
| Time series          | One number with all its values over time, for one combination of labels.     | එක labels එකතුවකට, වෙලාවත් එක්ක තියෙන එක number එකක values ඔක්කොම.          |
| Counter              | A number that only goes up, or starts again at 0.                            | උඩට විතරක් යන, නැත්නම් ආයෙත් 0න් පටන් ගන්න number එකක්.                         |
| Rate                 | How fast a counter grows, such as orders per second.                         | Counter එකක් වැඩි වෙන වේගේ. උදාහරණයක් විදිහට, තත්පරේට orders කීයද.            |
| Counter reset        | A counter starts again at 0, because its program has restarted.              | Program එක restart වුණ නිසා, counter එක ආයෙත් 0න් පටන් ගන්න එක.              |
| Gauge                | A number that can go up and down, such as the length of a line.              | උඩටත් පහළටත් යන්න පුළුවන් number එකක්. උදාහරණයක් විදිහට, පෝලිමක දිග.               |
| Snapshot             | How things are at one moment. It says nothing about the time in between.     | එක මොහොතක තත්ත්වේ. මැද්දේ වුණ දේ ගැන මුකුත් කියවෙන්නේ නැහැ.                     |
| Peak                 | The highest value in a certain time.                                         | යම් කාලයක් ඇතුළත ලොකුම value එක.                                           |
| Histogram            | Counts how many values fall into each box, instead of keeping every value.   | හැම value එකක්ම තියාගන්නේ නැතුව, හැම පෙට්ටියකටම කීයක් වැටෙනවද කියලා ගණන් කරනවා.  |
| Bucket               | One box of a histogram, such as “at most 0.5 seconds”.                       | Histogram එකක එක පෙට්ටියක්. උදාහරණයක් විදිහට, “වැඩිම තත්පර 0.5යි”.              |
| Percentile           | The time by which so many in 100 are finished. At p95, it’s 95 in 100.       | 100න් මෙච්චරක් ඉවර වෙන වෙලාව. p95 නම්, 100න් 95ක්.                           |
| Label                | A name with a value next to a metric, such as kind = poster.                 | Metric එකක් ළඟ තියෙන, value එකක් තියෙන නමක්. උදාහරණයක් විදිහට kind = poster.   |
| Route template       | One address for many, with a gap for the number: /orders/{id}.               | Addresses ගොඩකටම එක address එකක්, number එකට හිස් තැනක් එක්ක: /orders/{id}. |
| Scraping             | The store visits the programs and fetches their numbers.                     | Store එක programs ළඟට ඇවිත්, ඒවයේ numbers අරන් යන එක.                     |
| Scrape interval      | How much time passes between two visits.                                     | Visits දෙකක් අතරේ යන වෙලාව.                                             |
| Real User Monitoring | Numbers that come from the pages of real visitors.                           | ඇත්තම මිනිස්සු බලන pages වලින් එන numbers.                                    |
| RED method           | Three numbers for each service: rate, errors and duration.                   | හැම service එකකටම numbers තුනක්: rate, errors, duration.                 |
| USE method           | Three numbers for things that can get full: utilization, saturation, errors. | පිරෙන්න පුළුවන් දේවල් වලට numbers තුනක්: utilization, saturation, errors.      |
| Dashboard            | A page with a few charts that show how something’s doing.                    | දෙයක් කොහොමද යන්නේ කියලා charts කීපෙකින් පෙන්නන page එකක්.                     |
| Alert rule           | Says when it rings: what, how much, and for how long.                        | Alarm එක ගහන්නේ කවද්ද කියලා කියනවා: මොකක්ද, කොච්චරද, කොච්චර වෙලාද.            |
| Threshold            | The value above which something counts as a problem.                         | මේකට වඩා වැඩි වුණාම ප්‍රශ්නයක් කියලා ගණන් ගන්න value එක.                       |
| False alarm          | It rings, but nobody has to do anything.                                     | Alarm එක ගහනවා, ඒත් කාටවත් මුකුත් කරන්න ඕනේ නැහැ.                            |
| Weighted average     | An average where whoever has more orders also counts for more.               | Orders වැඩි කෙනා වැඩියෙන් ගණන් වෙන සාමාන්‍යයක්.                              |
| Aggregation          | Turning many numbers into one, for example by adding them up.                | Numbers ගොඩක් එකක් කරන එක. උදාහරණයක් විදිහට, එකතු කරලා.                      |
| Cardinality          | How many different time series a metric has.                                 | Metric එකකට වෙනස් time series කීයක් තියෙනවද කියන එක.                        |
| Exemplar             | One example next to a number, with its trace ID.                             | Number එකක් ළඟ තියෙන එක උදාහරණයක්, ඒකේ trace ID එකත් එක්ක.                  |

## Message captions

| Message         | English                                | සිංහල                                 |
| --------------- | -------------------------------------- | ------------------------------------ |
| order           | 20 pictures from the holidays, please  | නිවාඩුවේ photos 20ක් ඕනේ                |
| orders          | Lots of orders at once                 | Orders ගොඩක් එකපාර                    |
| poster          | One poster, please                     | Poster එකක් ඕනේ                       |
| order-42        | What about my order?                   | මගේ order එකට මොකද වුණේ?              |
| pictures        | Your pictures are ready                | ඔයාගේ photos ලෑස්තියි                   |
| poster-ready    | Your poster’s ready                    | ඔයාගේ poster එක ලෑස්තියි                |
| failed          | Sorry, that didn’t work                | සමාවෙන්න, ඒක හරි ගියේ නැහැ              |
| visit           | Show me your numbers                   | ඔයාගේ numbers පෙන්නන්න                 |
| numbers         | Here are my numbers                    | මෙන්න මගේ numbers                     |
| silent          | Server 2 doesn’t answer                | Server 2 එකෙන් උත්තරයක් නැහැ            |
| sum             | Both numbers added up                  | Numbers දෙකම එකතු කරලා                |
| count-500       | 500 orders so far                      | මෙතෙක් orders 500යි                    |
| count-80        | 80 orders since the restart            | Restart එකෙන් පස්සේ orders 80යි         |
| grew-200        | 200 orders since the last visit        | අන්තිම visit එකෙන් පස්සේ orders 200යි     |
| minus-420       | A number that can’t be right           | හරි වෙන්න බැරි number එකක්               |
| grew-80         | 80 orders since the last visit         | අන්තිම visit එකෙන් පස්සේ orders 80යි      |
| line-3          | 3 orders are waiting right now         | දැන් orders 3ක් පෝලිමේ                  |
| line-0          | Nobody’s waiting right now             | දැන් පෝලිමේ කවුරුත් නැහැ                  |
| line-longest    | Nobody’s waiting, but there were 40    | දැන් කවුරුත් නැහැ, ඒත් 40ක් හිටියා           |
| average         | The average of all the orders          | Orders ඔක්කොගෙම සාමාන්‍යය              |
| boxes           | How many orders are in each box        | හැම පෙට්ටියකම orders කීයක් තියෙනවද        |
| finished-values | One finished number from each server   | හැම server එකකින්ම හදලා ඉවර number එකක් |
| middle          | The middle of the two numbers          | Numbers දෙකේ මැද                     |
| both-boxes      | The boxes of both servers together     | Servers දෙකේම පෙට්ටි එකට               |
| one-number      | One number for all failed orders       | Fail වුණ orders ඔක්කොටම එක number එකයි  |
| by-kind         | One number for each kind and result    | හැම වර්ගෙකටයි ප්‍රතිඵලෙකටයි එක number එකක් |
| per-customer    | One number for each customer           | හැම customer කෙනෙක්ටම එක number එකක්   |
| nothing         | There are no numbers any more          | දැන් numbers මුකුත් නැහැ                 |
| charts          | One of 97 charts                       | Charts 97න් එකක්                       |
| four-signals    | The answers to four questions          | ප්‍රශ්න හතරට උත්තර                      |
| half-failed     | One of two orders failed               | Orders දෙකෙන් එකක් fail                |
| alarm-half      | Half of the orders fail!               | Orders වලින් බාගයක් fail!               |
| fifth-failed    | 20 of 100 orders failed                | Orders 100න් 20ක් fail                 |
| alarm-fifth     | 1 in 5 orders has failed for 5 minutes | විනාඩි 5ක් තිස්සේ orders 5න් 1ක් fail       |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge              | English                  | සිංහල                  |
| ------------------ | ------------------------ | --------------------- |
| everybody-at-once  | everybody at once!       | හැමෝම එකපාර!          |
| one-note           | one note per order       | order එකකට note එකක්   |
| counting-notes     | counting 100,000 notes…  | notes 100,000ක් ගණන්…   |
| one-more           | one more ✓               | තව එකක් ✓              |
| two-numbers        | just two numbers ✓       | numbers දෙකයි ✓        |
| 100000-today       | 100,000 today ✓          | අද 100,000යි ✓         |
| first-300          | first 300, now 500       | කලින් 300, දැන් 500      |
| 200-more           | 200 more ✓               | තව 200ක් ✓             |
| restarted          | restarted: back to 0     | restart වුණා: ආයෙත් 0   |
| it-was-500         | 80? It was 500!          | 80? තිබුණේ 500නේ!       |
| minus-420          | minus 420 orders?! ✗     | orders -420ක්?! ✗      |
| new-jar            | a new jar: plus 80 ✓     | අලුත් බෝතලේ: තව 80 ✓    |
| 80-more            | 80 more ✓                | තව 80ක් ✓              |
| 3-waiting          | 3 waiting                | පෝලිමේ 3යි              |
| right-now-3        | right now: 3             | දැන්: 3යි               |
| 40-waiting         | 40 waiting!              | පෝලිමේ 40යි!            |
| still-printing     | still printing…          | තාම print වෙනවා…      |
| 0-waiting          | 0 waiting                | පෝලිමේ 0යි              |
| right-now-0        | right now: 0             | දැන්: 0යි               |
| all-quiet          | all quiet?               | නිශ්ශබ්දයි නේද?           |
| longest-40         | longest line: 40 ✓       | දිගම පෝලිම: 40යි ✓       |
| was-a-rush         | there was a rush ✓       | සෙනගක් ඇවිත් ✓           |
| average-014        | average: 0.14 s          | සාමාන්‍යය: 0.14 s      |
| this-one-2s        | this one: 2 s            | මේකට 2 s ගියා          |
| whos-waiting       | so who’s waiting?        | බලන් ඉන්නේ කවුද?         |
| three-boxes        | quick, medium, slow ✓    | ඉක්මන්, මැද, හෙමින් ✓     |
| 6-in-100           | slow: 6 in 100           | හෙමින්: 100න් 6යි         |
| there-they-are     | there they are ✓         | ආ, මෙන්න ✓             |
| 3-in-100           | 3 in 100 fail            | 100න් 3ක් fail          |
| which-ones         | which ones?              | මොන ඒවද?              |
| photos-posters     | photos, posters ✓        | photos, posters ✓     |
| 8-numbers          | 8 numbers, not 1 ✓       | එකක් නෙවෙයි, 8යි ✓       |
| only-posters       | only the posters ✓       | posters විතරයි ✓        |
| poster-here        | my poster’s here ✓       | මගේ poster එක ආවා ✓   |
| every-15           | every 15 seconds         | තත්පර 15න් 15ට          |
| here-you-are       | here you are ✓           | මෙන්න ✓                |
| switched-off       | switched off ✗           | off වෙලා ✗            |
| server-2-no-answer | server 2: no answer ✗    | server 2: උත්තර නැහැ ✗ |
| server-2-silent    | server 2 is silent ✗     | server 2 නිශ්ශබ්දයි ✗     |
| back-again         | back again ✓             | ආයෙත් ආවා ✓            |
| both-answered      | both answered ✓          | දෙකම උත්තර දුන්නා ✓      |
| 97-charts          | 97 charts…               | charts 97ක්…           |
| order-failed       | order failed ✗           | order එක fail ✗       |
| which-one          | which one is it?         | මේවයින් මොකක්ද?          |
| 20-a-second        | 20 a second, 0.1 s       | තත්පරේට 20, 0.1 s      |
| 1-in-5             | 1 in 5 fails ✗           | 5න් 1ක් fail ✗          |
| half-full          | half full, all well ✓    | බාගයයි, අවුලක් නැහැ ✓    |
| server-1           | server 1! ✓              | server 1 තමයි! ✓       |
| my-pictures        | my pictures ✓            | මගේ photos ✓          |
| half-fail          | alarm: half fail! ✗      | alarm: බාගයක් fail! ✗  |
| just-one           | just one order…          | එක order එකයි…         |
| over-5             | over 5%, for 5 minutes ✓ | විනාඩි 5ක් 5%ට වැඩි ✓     |
| one-hiccup         | one hiccup               | පොඩි අවුලක්              |
| zzz                | zzz… ✓                   | zzz… ✓                |
| alarm-1-in-5       | alarm: 1 in 5 fails ✗    | alarm: 5න් 1ක් fail ✗   |
| repaired           | repaired ✓               | හැදුවා ✓               |
| p95-one            | 95 in 100: 0.08 s        | 100න් 95ක්: 0.08 s      |
| p95-two            | 95 in 100: 1.9 s         | 100න් 95ක්: 1.9 s       |
| the-middle         | the middle: 1 s          | මැද: 1 s              |
| whole-second       | a whole second?! ✗       | තත්පරයක්ම?! ✗           |
| quick-as-always    | quick as always ✓        | හැමදාම වගේ ඉක්මන් ✓     |
| my-boxes           | here are my boxes ✓      | මෙන්න මගේ පෙට්ටි ✓       |
| all-in-one         | all in one ✓             | ඔක්කොම එකට ✓           |
| really-01          | really 0.1 s ✓           | ඇත්තටම 0.1 s ✓         |
| slow-ones-me       | the slow ones? Me!       | හෙමින් ඒවා? මගේ!        |
| who-orders         | who orders what?         | කවුද මොනවද ගන්නේ?       |
| jar-per-customer   | a jar per customer       | customer ට එක ගාණේ    |
| million-numbers    | 1,000,000 numbers…       | numbers 1,000,000…    |
| out-of-memory      | out of memory ✗          | memory ඉවරයි ✗         |
| no-numbers         | no numbers at all ✗      | numbers මුකුත් නැහැ ✗    |
| only-kind          | only the kind ✓          | වර්ගේ විතරයි ✓           |
| one-address        | /orders/{id} ✓           | /orders/{id} ✓        |
| back-to-8          | back to 8 numbers ✓      | ආයෙත් numbers 8යි ✓     |
| see-the-log        | for Kai: see the log ✓   | Kai ගැන: log එකේ ✓    |
