# Observability module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/observability/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [observability.md](observability.md).

---

## Main path

## Seeing inside · ඇතුළ බලන එක

### 1. Everything’s green, but Kai waits · ඔක්කොම green, ඒත් Kai බලන් ඉන්නවා

**Watch:** Mia’s desk asks every part if it’s all right, and they all say yes (“fine ✓”, “all green ✓”). But Kai has ordered a ticket, and nothing happens (“still waiting…”). Mia looks at the average, and that’s good as well (“average: 45 ms”). None of the prepared checks can say what’s wrong with Kai’s order (“but why?”). At last, the ticket’s there (“here’s your ticket ✓”). And tomorrow it’ll happen again.

**බලන්න:** Mia’s desk එකෙන් හැම කොටසකින්ම හොඳින්ද කියලා අහනවා, හැමෝම ඔව් කියනවා (“හොඳයි ✓”, “ඔක්කොම green ✓”). ඒත් Kai ticket එකක් order කරලා, මුකුත් වෙන්නේ නැහැ (“තාම බලන් ඉන්නවා…”). Mia සාමාන්‍යය බලනවා, ඒකත් හොඳයි (“සාමාන්‍යය: 45 ms”). Kai ගේ order එකට මොකද වෙලා තියෙන්නේ කියලා, කලින් හදපු එක check එකකටවත් කියන්න බැහැ (“ඒත් ඇයි?”). අන්තිමට ticket එක එනවා (“මෙන්න ticket එක ✓”). හෙටත් ඒකම වෙයි.

#### Beginner

**In simple words**

The cake’s gone! There’s a list on the fridge. Is the door shut? Yes. Is the light off? Yes. Is the oven off? Yes. Three ticks! But “Is the cake still there?” isn’t on the list. Nobody had thought of that. So you need a detective who can ask new questions, and a house that leaves clues.

**Like in real life**

The light, the bell and the tyres of your bicycle are all right. But it squeaks.

**සරලව කිව්වොත්**

Cake එක නැහැ! Fridge එකේ list එකක් ගහලා තියෙනවා. දොර වහලද? ඔව්. Light එක off ද? ඔව්. Oven එක off ද? ඔව්. ඔක්කොම හරි! ඒත් “Cake එක තාම තියෙනවද?” කියන එක list එකේ නැහැ. කවුරුත් ඒක හිතුවේ නැහැ. ඉතින් අලුත් ප්‍රශ්න අහන්න පුළුවන් detective කෙනෙකුයි, clues ඉතුරු වෙන ගෙදරකුයි ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ bicycle එකේ light එක, bell එක, tyres ඔක්කොම හොඳයි. ඒත් ඒක කීරි කීරි ගානවා.

#### Advanced

**How it works**

- **Monitoring** means collecting numbers about a system and showing them, such as how many errors there are, and how long things take (SRE book). It answers questions that you already had (general).
- **Observability** means that you can understand a system from the outside, by asking it questions, even new ones, without knowing what it looks like inside (OpenTelemetry).
- **You need both.** The prepared checks notice what you know. The new questions find what you don’t know yet (general).
- **All green all the time:** 285 of 285 health checks said “ok” in both runs. But 48 and 63 of 2,000 orders took longer than half a second (tried out). See Health Checks.
- **The average looked fine, too:** 41 and 49 ms. The order in the middle took 20 ms, but the slowest 1 in 100 took 830 ms or more (tried out). With an average of 100 ms, 1 in 100 can easily take 5 seconds (SRE book). See Timeout Handling.
- **A program has to say something by itself.** The code that sends the clues is called instrumentation (OpenTelemetry).

**Example**

_The average, the middle, and Kai’s order_

```
const ms = [20, 20, 20, 20, 20,
  20, 20, 20, 20, 830];
let sum = ms.reduce((a, b) => a + b);

sum / ms.length; // 101  the average
ms.toSorted((a, b) => a - b)[5]; // 20
Math.max(...ms); // 830  Kai's order
```

**මෙය වැඩ කරන හැටි**

- **Monitoring:** System එකක් ගැන ගණන් එකතු කරලා පෙන්නන එක. උදාහරණයක් විදිහට, errors කීයක්ද, වැඩ වලට කොච්චර වෙලා යනවද කියලා (SRE book). ඒකෙන් උත්තර ලැබෙන්නේ ඔයා කලින්ම දන්න ප්‍රශ්න වලට (general).
- **Observability:** System එකක් ඇතුළේ මොනවද තියෙන්නේ කියලා දන්නේ නැතුව, අලුත් ප්‍රශ්න වුණත් අහලා, ඒක එළියෙන් තේරුම් ගන්න පුළුවන් වෙන එක (OpenTelemetry).
- **දෙකම ඕනේ:** කලින් හදපු checks වලින් ඔයා දන්න දේ අහු වෙනවා. තාම දන්නේ නැති දේ හොයාගන්නේ අලුත් ප්‍රශ්න වලින් (general).
- **හැම වෙලේම ඔක්කොම green:** පාර දෙකේදීම health checks 285න් 285ක්ම “ok” කිව්වා. ඒත් orders 2,000න් 48කටයි 63කටයි තත්පර භාගෙකට වඩා ගියා (try කරලා බැලුවා). Health Checks බලන්න.
- **සාමාන්‍යයත් හොඳට පෙනුණා:** ඒක 41 msයි, 49 msයි. මැදම order එකට ගියේ 20 msයි, ඒත් හෙමින්ම 100න් 1ට 830 msක් හරි ඊට වැඩියෙන් හරි ගියා (try කරලා බැලුවා). සාමාන්‍යය 100 ms වුණත්, 100න් 1කට ලේසියෙන්ම තත්පර 5ක් යන්න පුළුවන් (SRE book). Timeout Handling බලන්න.
- **Program එක තමන්ම මොකක්හරි කියන්න ඕනේ:** Clues එළියට යවන code එකට කියන්නේ instrumentation කියලා (OpenTelemetry).

**උදාහරණය**

_සාමාන්‍යය, මැද එක, Kai ගේ order එක_

```
const ms = [20, 20, 20, 20, 20,
  20, 20, 20, 20, 830];
let sum = ms.reduce((a, b) => a + b);

sum / ms.length; // 101  the average
ms.toSorted((a, b) => a - b)[5]; // 20
Math.max(...ms); // 830  Kai's order
```

_Words to know:_ Observability, Monitoring, Instrumentation · _Message:_ Yes, I’m fine

---

### 2. Three kinds of clue · Clue වර්ග තුනක්

**Watch:** Kai’s order goes through the shop, and every part leaves a clue on the way. The Front door counts (“slow orders: one more”). The Ticket service notes how long it took (“815 ms in here”), and writes down what it was doing (“loading an old plan…”). Everything goes to the Collector, and on to Mia’s desk. The number says that something’s wrong (“metric: it’s slow”). The trail says where (“trace: Ticket service”). And the note says why (“log: old seating plan”). Now Mia knows enough. The plan is replaced (“new plan ✓”), and the next ticket’s there at once (“here’s your ticket ✓”).

**බලන්න:** Kai ගේ order එක shop එක හරහා යනවා, යන පාරේ හැම කොටසක්ම clue එකක් තියනවා. Front door එක ගණන් කරනවා (“slow orders: තව එකක්”). Ticket service එක කොච්චර වෙලා ගියාද කියලා ලියනවා (“මෙතන 815 ms ගියා”), කර කර හිටපු දේත් ලියනවා (“පරණ plan එකක් load…”). ඔක්කොම Collector එකට ගිහින්, එතනින් Mia’s desk එකට යනවා. ගාණෙන් කියන්නේ මොකක්හරි වැරදියි කියලා (“metric: හෙමින් යනවා”). Trail එකෙන් කියන්නේ කොහෙද කියලා (“trace: Ticket service”). Note එකෙන් කියන්නේ ඇයි කියලා (“log: පරණ seating plan”). දැන් Mia ට ඇති තරම් දන්නවා. Plan එක මාරු කරනවා (“අලුත් plan එක ✓”), ඊළඟ ticket එක එවෙලේම එනවා (“මෙන්න ticket එක ✓”).

#### Beginner

**In simple words**

The detective looks round. There’s a clicker on the kitchen door, and it’s gone click five times. So somebody was here! On the floor, there are floury footprints. They go from the door to the table, and then to the stairs. So that’s where! And in the diary by the door, it says: “Three o’clock. I was so hungry.” That’s why! Three clues, and each one says something else.

**Like in real life**

The stream’s nearly dry. A stick with marks shows how low the water is. A walk along the bank shows where it stops. And there, a beaver shows you why.

**සරලව කිව්වොත්**

Detective වටපිට බලනවා. Kitchen එකේ දොරේ, ඇරෙන හැම පාරකම click ගාන පුංචි machine එකක් තියෙනවා. ඒක පස් පාරක් click ගාලා. ඉතින් කවුරුහරි ඇවිත්! බිම පිටි තැවරුණු අඩි පාරවල්. ඒවා දොර ළඟ ඉඳන් මේසෙට, එතනින් පඩිපෙළට යනවා. ඉතින් ගියේ එහෙ! දොර ළඟ තියෙන diary එකේ ලියලා තියෙනවා: “තුනයි. මට හරිම බඩගිනියි.” ඉතින් හේතුව ඒකයි! Clues තුනක්, එක එකක් කියන්නේ වෙනස් දෙයක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඇළේ වතුර හිඳිලා වගේ. ලකුණු තියෙන කෝටුවකින් වතුර අඩු ගාණ පේනවා. ඉවුර දිගේ ඇවිදගෙන ගියාම නවතින තැන පේනවා. එතන beaver කෙනෙක් ඉන්නවා, දැන් හේතුවත් පේනවා.

#### Advanced

**How it works**

- **A metric is a number over time,** put together from many single ones, such as the share of errors (OpenTelemetry). It’s small and quick, so it’s good for alarms. But it doesn’t say whose order it was (general).
- **A trace is the way of one request** through all the parts. It’s made of spans, and each span is one piece of work, with its name and its times (OpenTelemetry).
- **A log is a message with a time,** written by one part. By itself, it often doesn’t say which request it belongs to, or who called (OpenTelemetry).
- **That, where and why:** a metric shows that something’s wrong, a trace shows where, and a log often shows why (general).
- **They don’t cost the same.** 2,000 orders made more than 8,000 log lines (tried out). How many of them were slow is a single number.
- **All of it together** is called telemetry (OpenTelemetry). Each kind will get a lesson of its own.

**Example**

_The same order, in three clues_

```
metric  slow_orders_total  48

trace   door     830 ms
          tickets  825 ms

log     09:14:07  tickets
        "loading an old plan"
        took 815 ms
```

**මෙය වැඩ කරන හැටි**

- **Metric එකක් කියන්නේ කාලයත් එක්ක යන ගාණක්:** තනි තනි ගණන් ගොඩක් එකතු කරලා හදපු එකක්. උදාහරණයක් විදිහට errors වල කොටස (OpenTelemetry). පොඩියි, ඉක්මන්, ඉතින් alarms වලට හොඳයි. ඒත් ඒ කාගේ order එකද කියලා කියන්නේ නැහැ (general).
- **Trace එකක් කියන්නේ එක request එකක් ගිය පාර:** ඒක හැම කොටසක් හරහාම යනවා. හැදිලා තියෙන්නේ spans වලින්, හැම span එකක්ම එක වැඩ කෑල්ලක්, නමයි වෙලාවල් ටිකයි එක්ක (OpenTelemetry).
- **Log එකක් කියන්නේ වෙලාවක් තියෙන message එකක්:** ඒක ලියන්නේ එක කොටසක්. ගොඩක් වෙලාවට ඒකෙන් විතරක්, ඒ මොන request එකේද, call කළේ කවුද කියලා කියන්න බැහැ (OpenTelemetry).
- **මොකක්හරි වැරදියි, කොහෙද, ඇයි:** මොකක්හරි වැරදියි කියලා metric එකකින් පේනවා, කොහෙද කියලා trace එකකින් පේනවා, ඇයි කියලා ගොඩක් වෙලාවට log එකකින් පේනවා (general).
- **වියදම එක වගේ නැහැ:** Orders 2,000කින් log lines 8,000කට වඩා හැදුණා (try කරලා බැලුවා). ඒවායින් කීයක් slow ද කියන එක එකම ගාණක්.
- **මේ ඔක්කොටම එකට කියන නම:** Telemetry කියලා (OpenTelemetry). එක එක වර්ගෙට වෙනම lesson එකක් එනවා.

**උදාහරණය**

_එකම order එක, clues තුනකින්_

```
metric  slow_orders_total  48

trace   door     830 ms
          tickets  825 ms

log     09:14:07  tickets
        "loading an old plan"
        took 815 ms
```

_Words to know:_ Metric, Log, Trace, Span, Telemetry · _Message:_ What the Ticket service was doing

---

### 3. One number for the whole trip · මුළු ගමනටම එක number එකක්

**Watch:** Mia wants to know what happened to Kai’s order. But hundreds of others came at the same time, and all their notes are mixed up (“677 lines. Which ones?”). So the Front door gives every order a number (“you’re number 4bf9”). The Ticket service writes it on all its clues, and passes it on (“4bf9: passed on ✓”). The Voucher service does the same (“4bf9: here, too ✓”). Now Mia only has to look for the number (“4bf9: only 6 lines ✓”), while Kai gets the ticket (“here’s your ticket ✓”).

**බලන්න:** Kai ගේ order එකට මොකද වුණේ කියලා Mia ට දැනගන්න ඕනේ. ඒත් ඒ වෙලාවෙම තව සිය ගාණක් ආවා, ඒ ඔක්කොගෙම notes කලවම් වෙලා (“lines 677ක්. මොන ඒවද?”). ඉතින් Front door එක හැම order එකකටම number එකක් දෙනවා (“ඔයාගේ number එක 4bf9”). Ticket service එක තමන්ගේ හැම clue එකකම ඒක ලියලා, ඉස්සරහට දෙනවා (“4bf9: ඉස්සරහට දුන්නා ✓”). Voucher service එකත් ඒකම කරනවා (“4bf9: මෙතනත් ✓”). දැන් Mia ට හොයන්න ඕනේ number එක විතරයි (“4bf9: lines 6යි ✓”), ඒ අතරේ Kai ට ticket එක ලැබෙනවා (“මෙන්න ticket එක ✓”).

#### Beginner

**In simple words**

There are footprints everywhere! Yours, the dog’s, the plumber’s. Which ones belong together? The detective has an idea. At the front door, everybody gets a stamp under their shoes. You get a fish, and the plumber gets a moon. Now it’s easy: just follow the fish!

**Like in real life**

Your luggage at the airport has one number. It’s the same one on every belt and in every lorry.

**සරලව කිව්වොත්**

හැම තැනම අඩි පාරවල්! ඔයාගේ ඒවා, බල්ලගේ ඒවා, pipe හදන්න ආපු කෙනාගේ ඒවා. එකට යන්නේ මොන ඒවද? Detective ට අදහසක් එනවා. ඉස්සරහ දොරේදී හැමෝගෙම සපත්තු යට stamp එකක් ගහනවා. ඔයාට මාළුවෙක්, pipe හදන කෙනාට හඳක්. දැන් ලේසියි: මාළුවගේ පස්සෙන් යන්න!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Airport එකේදී ඔයාගේ bag එකට එක number එකයි. හැම belt එකකම, හැම lorry එකකම ඒකමයි.

#### Advanced

**How it works**

- **The trace ID** is one number for the whole trip (W3C). Write it on the log lines, too. That makes them far more useful (OpenTelemetry).
- **It travels in a header** called traceparent: a version, the trace ID with 32 characters, the ID of the caller’s span with 16, and some flags (W3C).
- **Each part passes on the same trace ID, but puts in its own span ID** (W3C). That’s how the family tree is made: who called whom.
- **What it saves:** 677 and 676 log lines were written while one slow order was on its way. With the trace ID, 6 were left (tried out).
- **Don’t keep it in one shared variable.** With 500 orders in quick succession, the number was wrong for 499 of them after a short wait. With AsyncLocalStorage, it was never wrong (tried out).
- **Show it on the error page,** and a customer can tell you exactly which order they mean (general).

**Example**

_What’s inside the header_

```
const header = [
  "00", // version
  "4bf92f3577b34da6a3ce929d0e0e4736",
  "00f067aa0ba902b7",
  "01", // flags
].join("-");

const [, trace, parent, flags] =
  header.split("-");

trace.length;  // 32
parent.length; // 16
flags;         // 01, probably kept
```

**මෙය වැඩ කරන හැටි**

- **Trace ID එක:** මුළු ගමනටම එක number එකක් (W3C). Log lines වලත් ඒක ලියන්න. එතකොට ඒවා ගොඩක් වැඩියෙන් ප්‍රයෝජනවත් (OpenTelemetry).
- **ඒක යන්නේ header එකක:** නම traceparent. ඒකේ තියෙන්නේ version එකක්, අකුරු 32ක trace ID එක, call කරපු කෙනාගේ span එකේ අකුරු 16ක ID එක, flags ටිකක් (W3C).
- **හැම කොටසක්ම ඒ trace ID එකම ඉස්සරහට දෙනවා, ඒත් තමන්ගේ span ID එක දානවා:** ඒක W3C standard එකේ තියෙනවා (W3C). කවුද කාට call කළේ කියන family tree එක හැදෙන්නේ එහෙම.
- **ඉතුරු වෙන වැඩ:** Slow order එකක් යන අතරේ log lines 677කුයි 676කුයි ලියවුණා. Trace ID එක තිබ්බම ඉතුරු වුණේ 6යි (try කරලා බැලුවා).
- **ඒක හැමෝටම පොදු variable එකක තියන්න එපා:** Orders 500ක් එක පිට එක ආවම, පොඩි වෙලාවකට පස්සේ 499කම number එක වැරදියි. AsyncLocalStorage එක්ක එකක්වත් වැරදුණේ නැහැ (try කරලා බැලුවා).
- **Error page එකේ ඒක පෙන්නන්න:** එතකොට customer කෙනෙක්ට පුළුවන් ඒ මොන order එකද කියලා හරියටම කියන්න (general).

**උදාහරණය**

_Header එක ඇතුළේ තියෙන දේ_

```
const header = [
  "00", // version
  "4bf92f3577b34da6a3ce929d0e0e4736",
  "00f067aa0ba902b7",
  "01", // flags
].join("-");

const [, trace, parent, flags] =
  header.split("-");

trace.length;  // 32
parent.length; // 16
flags;         // 01, probably kept
```

_Words to know:_ Trace ID, Trace context, Span · _Message:_ An order with the number 4bf9

---

## Leaving good clues · හොඳ clues තියන එක

### 4. Write down what matters · වැදගත් දේ ලියලා තියන්න

**Watch:** Something was slow, and the Voucher service has written that down (“something was slow”). That’s not much use to Mia (“what? For whom?”). So every part now writes down the details as well. The Front door knows the app and the cinema (“app 2.3, cinema 14”). The Ticket service knows how Kai pays (“card, with a voucher”). And the Voucher service knows how long it took (“took 812 ms”). Mia can ask questions now that nobody had thought of before (“now I can ask! ✓”), and Kai gets the ticket (“here’s your ticket ✓”).

**බලන්න:** මොකක්ද එකක් හෙමින් ගියා, Voucher service එක ඒක ලියලා තියෙනවා (“මොකක්ද එකක් හෙමින්”). ඒකෙන් Mia ට එච්චර වැඩක් නැහැ (“මොකක්ද? කාටද?”). ඉතින් දැන් හැම කොටසක්ම විස්තරත් ලියනවා. Front door එක app එකයි cinema එකයි දන්නවා (“app 2.3, cinema 14”). Ticket service එක Kai ගෙවන විදිහ දන්නවා (“card, voucher එකකුත්”). Voucher service එක කොච්චර වෙලා ගියාද කියලා දන්නවා (“812 ms ගියා”). දැන් Mia ට කලින් කවුරුත් හිතපු නැති ප්‍රශ්න අහන්න පුළුවන් (“දැන් අහන්න පුළුවන් ✓”), Kai ට ticket එක ලැබෙනවා (“මෙන්න ticket එක ✓”).

#### Beginner

**In simple words**

In the diary, it says: “Somebody was here.” Well, thanks a lot! Who? When? How long? A good diary says: “Three o’clock. Red socks. Came in from the garden. Stayed for four minutes.” The detective doesn’t know yet what’s going to be important. Perhaps it’s the socks!

**Like in real life**

A note on the lamp post says “Found something”. It’d be better if it said “Found a blue glove, left hand, next to the swings”.

**සරලව කිව්වොත්**

Diary එකේ තියෙනවා: “කවුරුහරි ආවා.” අනේ, ඒකෙන් මොන වැඩක්ද! කවුද? කීයටද? කොච්චර වෙලාද? හොඳ diary එකක තියෙන්නේ: “තුනයි. රතු මේස්. වත්තේ ඉඳන් ආවා. විනාඩි හතරක් හිටියා.” වැදගත් වෙන්නේ මොකක්ද කියලා detective තාම දන්නේ නැහැ. සමහරවිට මේස් දෙක!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lamp post එකේ “දෙයක් හම්බ වුණා” කියලා ගහලා තියෙනවා. “නිල් glove එකක්, වම් අත, ඔන්චිල්ලා ළඟ” කියලා ලිව්වා නම් හොඳයි.

#### Advanced

**How it works**

- **Write details with names, and not only sentences.** Then a machine can search, sort and compare them. That’s called a structured log (general), and JSON is a good format for it (OWASP). On a span, the details are called attributes (OpenTelemetry).
- **When, where, who and what:** every line should say that (OWASP).
- **Write down what’s different from order to order:** the version of the app, the cinema, the way of paying, how long it took, and how it ended (general).
- **You’ve written down enough** when nobody has to add anything to find a fault (OpenTelemetry). Step 8 only works because somebody wrote down the voucher (tried out).
- **Use the same names everywhere.** If one part writes cinema and the other one cinema_id, they don’t come together. So agree on the names, and check them (OWASP). OpenTelemetry has ready-made ones, such as http.route (general).
- **Careful with metrics:** each different value makes a new row of numbers. An order number as a label makes a million of them. That’s called high cardinality. Such details belong in traces and logs (general).

**Example**

_Which orders were slow?_

```
const line = {
  time: "09:14:07", part: "vouchers",
  trace: "4bf9", ms: 812, ok: true,
  app: "2.3", cinema: 14, card: true,
};
const other = { ...line,
  trace: "77aa", ms: 12 };

[line, other]
  .filter((l) => l.ms > 500)
  .map((l) => l.trace); // ["4bf9"]
```

**මෙය වැඩ කරන හැටි**

- **වාක්‍ය විතරක් නෙවෙයි, නම් තියෙන විස්තර ලියන්න:** එතකොට machine එකකට ඒවා හොයන්න, පෙළගස්සන්න, සංසන්දනය කරන්න පුළුවන්. ඒකට structured log කියලා කියනවා (general), JSON ඒකට හොඳ format එකක් (OWASP). Span එකක ඒ විස්තර වලට කියන්නේ attributes කියලා (OpenTelemetry).
- **කවද්ද, කොහෙද, කවුද, මොකක්ද:** හැම line එකකින්ම ඒ හතර කියවෙන්න ඕනේ (OWASP).
- **Order එකෙන් order එකට වෙනස් වෙන දේ ලියන්න:** App එකේ version එක, cinema එක, ගෙවන විදිහ, ගිය වෙලාව, ඉවර වුණ විදිහ (general).
- **ලියලා තියෙන දේ ඇතිද කියලා දැනගන්නේ මෙහෙමයි:** වැරැද්දක් හොයන්න කවුරුත් අලුතෙන් මුකුත් එකතු කරන්න ඕනේ නැත්නම් ඇති (OpenTelemetry). 8 වෙනි පියවර හරි යන්නේ කවුරුහරි voucher එක ලියලා තිබ්බ නිසා (try කරලා බැලුවා).
- **හැම තැනම එකම නම් පාවිච්චි කරන්න:** එකක් cinema කියලත් අනික cinema_id කියලත් ලිව්වොත්, ඒවා එකතු වෙන්නේ නැහැ. ඉතින් නම් ගැන කතා වෙලා, ඒවා check කරන්න (OWASP). OpenTelemetry එකේ ලෑස්ති කරපු නම් තියෙනවා, http.route වගේ (general).
- **Metrics එක්ක පරිස්සමින්:** හැම වෙනස් value එකකටම අලුත් ගණන් පේළියක් හැදෙනවා. Order number එක label එකක් කළොත් මිලියනයක් හැදෙනවා. ඒකට කියන්නේ high cardinality කියලා. එහෙම විස්තර දාන්න ඕනේ traces වලටයි logs වලටයි (general).

**උදාහරණය**

_හෙමින් ගියේ මොන orders ද?_

```
const line = {
  time: "09:14:07", part: "vouchers",
  trace: "4bf9", ms: 812, ok: true,
  app: "2.3", cinema: 14, card: true,
};
const other = { ...line,
  trace: "77aa", ms: 12 };

[line, other]
  .filter((l) => l.ms > 500)
  .map((l) => l.trace); // ["4bf9"]
```

_Words to know:_ Structured log, Attribute, Cardinality · _Message:_ A clue with all the details

---

### 5. What doesn’t belong in there · ඒකේ තියෙන්න හොඳ නැති දේ

**Watch:** Kai pays by card (“paying by card…”). The Ticket service wants to be thorough, and writes down everything (“card number noted ✗”). It goes to the Collector, and from there on into several copies (“already copied 3 times ✗”). Lots of people can look at Mia’s desk (“everybody can read it ✗”). So there’s a new rule. The Ticket service only writes down what’s on a short list (“only app and cinema ✓”). And if something does slip through, the Collector takes it out (“password removed ✓”). Now everybody may look (“nothing private ✓”), and Kai can pay without any worries (“paid ✓”).

**බලන්න:** Kai card එකෙන් ගෙවනවා (“card එකෙන් ගෙවනවා…”). Ticket service එකට හොඳටම කරන්න ඕනේ, ඉතින් ඔක්කොම ලියනවා (“card number ලිව්වා ✗”). ඒක Collector එකට යනවා, එතනින් තව copies කීපෙකට යනවා (“දැනටම copies 3යි ✗”). Mia’s desk එක බලන්න ගොඩක් අයට පුළුවන් (“හැමෝටම පේනවා ✗”). ඉතින් අලුත් නීතියක් එනවා. Ticket service එක ලියන්නේ පොඩි list එකක තියෙන දේ විතරයි (“app, cinema විතරයි ✓”). ඒත් මොකක්හරි වැරදිලා ගියොත්, Collector එක ඒක අයින් කරනවා (“password එක අයින් ✓”). දැන් ඕනේ කෙනෙක්ට බලන්න පුළුවන් (“private මුකුත් නැහැ ✓”), Kai ට බය නැතුව ගෙවන්න පුළුවන් (“ගෙව්වා ✓”).

#### Beginner

**In simple words**

The detective writes everything down. Red socks? Yes. Three o’clock? Yes. And your secret hiding place? And what you whispered to your teddy? No! The notebook lies on the table, and everybody can read it. Only write down what you need to find the cake. “Somebody with small feet” is enough.

**Like in real life**

You can write “bread” and “milk” on the list on the fridge. But not where the spare money’s hidden.

**සරලව කිව්වොත්**

Detective ඔක්කොම ලියනවා. රතු මේස්? ඔව්. තුනයි? ඔව්. ඔයා හැංගෙන රහස් තැන? ඔයා teddy ගේ කනට කරපු රහස? බැහැ! පොත තියෙන්නේ මේසේ උඩ, ඕනේ කෙනෙක්ට කියවන්න පුළුවන්. Cake එක හොයන්න ඕනේ දේ විතරක් ලියන්න. “පුංචි අඩි තියෙන කෙනෙක්” කියලා ලිව්වම ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fridge එකේ list එකේ “පාන්”, “කිරි” කියලා ලියන්න පුළුවන්. සල්ලි හංගලා තියෙන තැන නම් ලියන්න එපා.

#### Advanced

**How it works**

- **Not as they are:** passwords, access tokens, session IDs, card numbers and keys. Leave them out, or mask or scramble them first (OWASP).
- **Personal data:** things like health or ID numbers should usually stay out. Names, e-mail addresses and phone numbers can need special care, too. And the law has to allow it (OWASP).
- **It mostly happens by accident.** Somebody writes down the whole request or the whole error, and the password is in it (general).
- **A list of what’s allowed is safer** than a list of what’s forbidden. It also keeps out what nobody had thought of (general).
- **If you have to recognize a session,** write down a scrambled value (a hash) instead of the real one (OWASP).
- **Don’t trust text from outside.** With a line break in it, a stranger can fake a log line. A structured format such as JSON helps against that (OWASP). That’s called log injection.
- **Look after the clues, too:** decide who may read them, protect them from changes, and don’t keep them longer than agreed (OWASP).

**Example**

_Only what’s on the list_

```
const allowed = ["cinema", "app"];
const clean = (order) =>
  Object.fromEntries(
    Object.entries(order).filter(
      ([k]) => allowed.includes(k)));

const kept = clean({
  cinema: 14, app: "2.3",
  card: "4242 4242 4242 4242" });

Object.keys(kept); // ["cinema","app"]
```

**මෙය වැඩ කරන හැටි**

- **තියෙන විදිහටම ලියන්න එපා:** Passwords, access tokens, session IDs, card numbers, keys. ඒවා ලියන්නේ නැතුව ඉන්න, නැත්නම් කලින්ම වහන්න, scramble කරන්න (OWASP).
- **පෞද්ගලික data:** සෞඛ්‍ය විස්තර, ID numbers වගේ ඒවා සාමාන්‍යයෙන් දාන්න හොඳ නැහැ. නම්, e-mail addresses, phone numbers ගැනත් විශේෂයෙන් පරිස්සම් වෙන්න වෙයි. නීතියෙනුත් ඉඩ තියෙන්න ඕනේ (OWASP).
- **ගොඩක් වෙලාවට ඒක වෙන්නේ අතපසු වීමකින්:** කවුරුහරි මුළු request එකම, නැත්නම් මුළු error එකම ලියනවා, password එකත් ඒක ඇතුළේ (general).
- **තහනම් දේවල් වල list එකකට වඩා ඉඩ දීපු දේවල් වල list එකක් ආරක්ෂිතයි:** කවුරුත් හිතපු නැති දේත් ඒකෙන් එළියේ තියෙනවා (general).
- **Session එකක් අඳුරගන්නම ඕනේ නම්:** ඇත්තම value එක වෙනුවට scramble කරපු එකක් (hash එකක්) ලියන්න (OWASP).
- **එළියෙන් එන text විශ්වාස කරන්න එපා:** ඒකේ අලුත් පේළියක් තිබ්බොත්, නාඳුනන කෙනෙක්ට බොරු log line එකක් හදන්න පුළුවන්. JSON වගේ structured format එකක් ඒකට උදව් වෙනවා (OWASP). ඒකට කියන්නේ log injection කියලා.
- **Clues ත් බලාගන්න:** කියවන්න පුළුවන් කාටද කියලා තීරණය කරන්න, වෙනස් කරන්න බැරි වෙන්න ආරක්ෂා කරන්න, කතා වෙච්ච කාලෙට වඩා තියාගන්න එපා (OWASP).

**උදාහරණය**

_List එකේ තියෙන දේ විතරයි_

```
const allowed = ["cinema", "app"];
const clean = (order) =>
  Object.fromEntries(
    Object.entries(order).filter(
      ([k]) => allowed.includes(k)));

const kept = clean({
  cinema: 14, app: "2.3",
  card: "4242 4242 4242 4242" });

Object.keys(kept); // ["cinema","app"]
```

_Words to know:_ Redaction, Allow list, Log injection · _Message:_ A clue with a card number in it

---

### 6. Somebody collects it all · කවුරුහරි ඔක්කොම එකතු කරනවා

**Watch:** The Ticket service hands in its clues, and waits until they’ve arrived. But the Collector has a lot to do today (“slow today: 500 ms”). So the Ticket service waits (“waiting for a receipt”), and Kai waits, too (“still waiting…”). What for, really? From now on, the Ticket service puts its clues into a box, and goes on working at once (“sent in the background ✓”). Kai doesn’t have to wait any more (“here’s your ticket ✓”). The Collector empties the box when it has time (“50 at a time ✓”), and Mia gets nearly everything (“a few got lost”).

**බලන්න:** Ticket service එක තමන්ගේ clues දීලා, ඒවා ගියා කියලා දැනගන්නකම් ඉන්නවා. ඒත් Collector එකට අද වැඩ ගොඩයි (“අද හෙමින්: 500 ms”). ඉතින් Ticket service එක බලන් ඉන්නවා (“receipt එක එනකම්…”), Kai ත් බලන් ඉන්නවා (“තාම බලන් ඉන්නවා…”). ඇත්තටම මොකටද? මෙතනින් පස්සේ Ticket service එක clues පෙට්ටියකට දාලා, එවෙලේම වැඩේ ඉස්සරහට කරගෙන යනවා (“background එකේ යවනවා ✓”). Kai ට තව බලන් ඉන්න ඕනේ නැහැ (“මෙන්න ticket එක ✓”). Collector එක වෙලාවක් ලැබුණම පෙට්ටිය හිස් කරනවා (“එක පාරට 50යි ✓”), Mia ට ඔක්කොම වගේ ලැබෙනවා (“ටිකක් නැති වුණා”).

#### Beginner

**In simple words**

You’ve written a clue on a slip of paper. Do you have to run to the detective with it, and wait until it’s been read? With every single slip? Then you’d never get to play! There’s a letterbox at the door. In goes the slip, and off you go. If the box is full, a slip lands on the floor. That’s a pity, but the game goes on.

**Like in real life**

You don’t take every banana skin to the dump yourself. It goes in the bin, and once a week, the lorry comes.

**සරලව කිව්වොත්**

ඔයා clue එකක් කොළ කෑල්ලක ලිව්වා. ඒක අරන් detective ළඟට දුවලා, කියවලා ඉවර වෙනකම් ඉන්න ඕනේද? හැම කොළේකටමද? එතකොට සෙල්ලම් කරන්න වෙන්නේ නැහැනේ! දොර ළඟ තැපැල් පෙට්ටියක් තියෙනවා. කොළේ දානවා, යනවා. පෙට්ටිය පිරිලා නම් කොළයක් බිම වැටෙනවා. ඒක පාඩුවක් තමයි, ඒත් සෙල්ලම නවතින්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම කෙසෙල් ලෙල්ලක්ම ඔයා කුණු කන්දට ගෙනියන්නේ නැහැනේ. ඒක bin එකට දානවා, සතියකට සැරයක් lorry එක එනවා.

#### Advanced

**How it works**

- **A collector** takes in the clues from all the parts, cleans them up, bundles them, and passes them on (general).
- **OpenTelemetry** is an open standard for this. Your programs speak one language, and you can change the tool behind it without writing them again (general).
- **Never let a customer wait for it.** The collector needed 500 ms. An order that waited for it took 527 and 524 ms. If the clue was sent in the background, it was 16 ms (tried out).
- **The box needs an edge,** or it fills up the memory. With room for 100, 449 of 1,000 clues were thrown away (tried out). So count what you throw away, too.
- **If the collector’s gone, the shop has to go on** (OWASP). Orders that insisted on it failed 50 times out of 50. In the background, none did, but the clues were gone (tried out).
- **If the program crashes,** the clues that are still in the box are lost. And those are often the most interesting ones (general).

**Example**

_A box with room for three_

```
const box = [];
let lost = 0;
const clue = (text) => {
  if (box.length < 3) box.push(text);
  else lost++; // never wait
};

[1, 2, 3, 4, 5].forEach(clue);
box.length; // 3
lost;       // 2
```

**මෙය වැඩ කරන හැටි**

- **Collector එකක් කරන්නේ:** හැම කොටසකින්ම clues අරන්, පිරිසිදු කරලා, මිටි බැඳලා, ඉස්සරහට යවන එක (general).
- **OpenTelemetry:** මේකට තියෙන open standard එකක්. ඔයාගේ programs එක භාෂාවකින් කතා කරනවා, ආයෙත් ඒවා ලියන්නේ නැතුව පිටිපස්සේ tool එක මාරු කරන්න පුළුවන් (general).
- **Customer කෙනෙක්ව ඒකට බලන් ඉන්න තියන්න එපා:** Collector එකට 500 msක් ඕනේ වුණා. ඒකට බලන් හිටපු order එකකට 527 msයි 524 msයි ගියා. Clue එක background එකේ යැව්වම 16 msයි (try කරලා බැලුවා).
- **පෙට්ටියට සීමාවක් ඕනේ:** නැත්නම් memory එක පිරෙනවා. 100කට ඉඩ තිබ්බම, clues 1,000න් 449ක් විසි කළා (try කරලා බැලුවා). ඉතින් විසි කරන ඒවත් ගණන් කරන්න.
- **Collector එක නැති වුණත් shop එක දිගටම යන්න ඕනේ:** OWASP එකෙනුත් කියන්නේ ඒක (OWASP). ඒක නැතුව බැහැ කියපු orders 50න් 50ම fail වුණා. Background එකේ යැව්වම එකක්වත් fail වුණේ නැහැ, ඒත් clues නැති වුණා (try කරලා බැලුවා).
- **Program එක crash වුණොත්:** තාම පෙට්ටියේ තියෙන clues නැති වෙනවා. ගොඩක් වෙලාවට වැදගත්ම ඒවා ඒ ටික (general).

**උදාහරණය**

_තුනකට ඉඩ තියෙන පෙට්ටියක්_

```
const box = [];
let lost = 0;
const clue = (text) => {
  if (box.length < 3) box.push(text);
  else lost++; // never wait
};

[1, 2, 3, 4, 5].forEach(clue);
box.length; // 3
lost;       // 2
```

_Words to know:_ Collector, OpenTelemetry, Buffer · _Message:_ Lots of clues in one go

---

## Finding the answer · උත්තරේ හොයාගන්න එක

### 7. From the alarm to the cause · Alarm එකේ ඉඳන් හේතුවට

**Watch:** It’s the middle of the night. The Voucher service has a lot to do (“92% busy”), but nobody has to wait. So it can wait until the morning (“can wait till morning”). An hour later, Kai can’t buy a ticket (“order failed ✗”). Now the alarm goes off (“alarm: orders fail ✗”). Mia follows the trail of one of those orders. The Front door was quick (“5 ms ✓”), but the trail ends at the Ticket service (“it stops here ✗”). Only there does Mia read the notes (“log: the disk is full”). Mia makes some room (“room again ✓”), and Kai gets the ticket (“here’s your ticket ✓”).

**බලන්න:** මහ රෑ. Voucher service එකට වැඩ ගොඩයි (“92%ක් busy”), ඒත් කවුරුත් බලන් ඉන්නේ නැහැ. ඉතින් ඒක උදේ වෙනකම් තියෙන්න පුළුවන් (“උදේ වෙනකම් කමක් නැහැ”). පැයකට පස්සේ Kai ට ticket එකක් ගන්න බැහැ (“order එක fail ✗”). දැන් alarm එක වදිනවා (“alarm: orders fail ✗”). Mia ඒ orders වලින් එකක trail එක දිගේ යනවා. Front door එක ඉක්මන් (“5 ms ✓”), ඒත් trail එක Ticket service එකෙන් ඉවර වෙනවා (“මෙතනින් නවතිනවා ✗”). Mia notes කියවන්නේ එතන විතරයි (“log: disk එක පිරිලා”). Mia ඉඩ හදනවා (“ආයෙත් ඉඩ තියෙනවා ✓”), Kai ට ticket එක ලැබෙනවා (“මෙන්න ticket එක ✓”).

#### Beginner

**In simple words**

The alarm bell rings! But when should it ring? If it rings for every mouse, soon nobody gets up any more. It should ring when the cake’s gone. Then the detective starts. The clicker says: somebody was in the kitchen. The footprints go to the stairs. And only there does the detective open the diary, and not all the diaries in the whole house.

**Like in real life**

Water’s dripping from the ceiling. You don’t search the whole house. You go upstairs, and follow the wet patch.

**සරලව කිව්වොත්**

Alarm bell එක වදිනවා! ඒත් ඒක වදින්න ඕනේ කොයි වෙලාවටද? හැම මීයෙක්ටම වැදුණොත්, ටික දවසකින් කවුරුත් නැගිටින්නේ නැහැ. වදින්න ඕනේ cake එක නැති වුණාම. ඊට පස්සේ detective පටන් ගන්නවා. Click machine එකෙන් කියනවා: කවුරුහරි kitchen එකට ආවා. අඩි පාරවල් යන්නේ පඩිපෙළට. Detective diary එක අරින්නේ එතනදී විතරයි, මුළු ගෙදරම තියෙන diaries ඔක්කොම නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Ceiling එකෙන් වතුර බේරෙනවා. මුළු ගෙදරම හොයන්නේ නැහැ. උඩ තට්ටුවට ගිහින්, තෙත පාර දිගේ යනවා.

#### Advanced

**How it works**

- **A symptom is what’s broken, and a cause is why** (SRE book). “Orders fail” is a symptom. “The disk is full” is a cause.
- **Wake people up for symptoms.** Causes mostly help you when you’re already looking (SRE book). 92% busy can wait until the morning, as long as nobody else has to wait (general).
- **The exception** is a cause that’s certain and about to hit, such as a disk that’ll be full in 4 hours (SRE book).
- **Four golden signals:** how long it takes, how much is going on, how many errors there are, and how full it is (SRE book).
- **If an alarm goes off, there has to be something to do.** Too many of them, and people don’t take any seriously, not even the real one (SRE book).
- **From big to small:** the metric rings, the trace shows the part, and the log tells the rest. The trace ID leads from one to the next (general).
- **How quickly is it going wrong?** That’s a better reason for an alarm than a single error (general). See Availability and Reliability.

**Example**

_Should anybody be woken up?_

```
const wakeUp = (now) =>
  now.failed > 0.01 ||
  now.slow > 0.05;

// very busy, but nobody's waiting
wakeUp({ failed: 0, slow: 0.01,
  cpu: 0.92 }); // false

// not busy at all, but broken
wakeUp({ failed: 0.2, slow: 0,
  cpu: 0.03 }); // true
```

**මෙය වැඩ කරන හැටි**

- **Symptom එක කියන්නේ කැඩිලා තියෙන දේ, cause එක කියන්නේ ඇයි කියන එක:** මේ වෙන් කිරීම SRE book එකේ තියෙනවා (SRE book). “Orders fail වෙනවා” කියන්නේ symptom එකක්. “Disk එක පිරිලා” කියන්නේ cause එකක්.
- **මිනිස්සුන්ව නැගිට්ටවන්න ඕනේ symptoms වලට:** Causes වැඩියෙන්ම උදව් වෙන්නේ දැනටමත් හොයන වෙලාවට (SRE book). වෙන කවුරුත් බලන් ඉන්නේ නැත්නම්, 92%ක් busy කියන එක උදේ වෙනකම් තියෙන්න පුළුවන් (general).
- **වෙනස් වෙන තැන:** අනිවාර්යයෙන්ම, ළඟදීම ප්‍රශ්නයක් වෙන cause එකක්. උදාහරණයක් විදිහට පැය 4කින් පිරෙන disk එකක් (SRE book).
- **Golden signals හතර:** කොච්චර වෙලා යනවද, කොච්චර වැඩ එනවද, errors කීයක්ද, කොච්චර පිරිලද (SRE book).
- **Alarm එකක් වැදුණොත්, කරන්න දෙයක් තියෙන්න ඕනේ:** වැඩි වුණොත් මිනිස්සු එකක්වත් ගණන් ගන්නේ නැහැ, ඇත්තම එකවත් (SRE book).
- **ලොකු එකේ ඉඳන් පොඩි එකට:** Metric එකෙන් alarm එක වදිනවා, trace එකෙන් කොටස පේනවා, log එකෙන් ඉතුරු ටික කියනවා. එකකින් අනිකට යන්නේ trace ID එකෙන් (general).
- **කොච්චර ඉක්මනට නරක අතට යනවද?** Alarm එකකට තනි error එකකට වඩා ඒක හොඳ හේතුවක් (general). Availability and Reliability බලන්න.

**උදාහරණය**

_කවුරුහරි නැගිට්ටවන්න ඕනේද?_

```
const wakeUp = (now) =>
  now.failed > 0.01 ||
  now.slow > 0.05;

// very busy, but nobody's waiting
wakeUp({ failed: 0, slow: 0.01,
  cpu: 0.92 }); // false

// not busy at all, but broken
wakeUp({ failed: 0.2, slow: 0,
  cpu: 0.03 }); // true
```

_Words to know:_ Symptom, Golden signals, Alert · _Message:_ There’s no room on the disk

---

### 8. Compare good and bad · හොඳ ඒවයි නරක ඒවයි සංසන්දනය කරන්න

**Watch:** There’s still that puzzle from step 1. Some orders are slow, and Kai’s is one of them again (“still waiting…”). One trail only shows one order. Is it the same for the others? So Mia puts all the slow orders next to all the good ones (“48 slow, 1,952 good”). Is it the app? The slow ones have all kinds (“the app? No”). Is it the cinema? No, either (“the cinema? No”). And the voucher? (“voucher? All of them! ✓”). Now it’s easy to find. For each voucher, the Voucher service reads through the whole list (“reads the whole list ✗”). It’s repaired (“looks it up at once ✓”), and Kai doesn’t have to wait any more (“here’s your ticket ✓”).

**බලන්න:** 1 වෙනි පියවරේ ප්‍රශ්නේ තාම තියෙනවා. සමහර orders හෙමින්, ආයෙත් Kai ගේ එකත් ඒකෙන් එකක් (“තාම බලන් ඉන්නවා…”). එක trail එකකින් පේන්නේ එක order එකක් විතරයි. අනිත් ඒවත් එහෙමද? ඉතින් Mia slow orders ඔක්කොම, හොඳ ඒවා ඔක්කොමත් එක්ක තියලා බලනවා (“slow 48යි, හොඳ 1,952යි”). App එකද? Slow ඒවායේ හැම වර්ගෙම තියෙනවා (“app එකද? නැහැ”). Cinema එකද? ඒකත් නෙවෙයි (“cinema එකද? නැහැ”). එහෙනම් voucher එක? (“voucher? ඔක්කොගෙම ✓”). දැන් හොයාගන්න ලේසියි. හැම voucher එකකටම Voucher service එක මුළු list එකම කියවනවා (“මුළු list එකම කියවනවා ✗”). ඒක හදනවා (“කෙලින්ම හොයාගන්නවා ✓”), Kai ට තව බලන් ඉන්න ඕනේ නැහැ (“මෙන්න ticket එක ✓”).

#### Beginner

**In simple words**

The cake’s gone missing five times now. So the detective makes two heaps: days with cake, and days without. Did it rain? On some of both. Was it a Monday? On some of both. Was Grandpa visiting? Never on the days with cake, and always on the days without! Aha. And what’s that in Grandpa’s beard? Crumbs!

**Like in real life**

On some days, you itch all over. What’s different on those days? The new woolly jumper!

**සරලව කිව්වොත්**

Cake එක දැන් පස් පාරක් නැති වුණා. ඉතින් detective ගොඩවල් දෙකක් හදනවා: cake එක තිබ්බ දවස්, නැති දවස්. වැස්සද? ගොඩවල් දෙකේම සමහර දවස් වල. සඳුදාද? දෙකේම සමහර ඒවා. සීයා ඇවිත් හිටියද? Cake එක තිබ්බ දවස් වල කවදාවත් නැහැ, නැති දවස් වල හැමදාම! ආ, එහෙමද. සීයාගේ රැවුලේ මොනවද? Cake කුඩු!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සමහර දවස් වලට ඇඟම කහනවා. ඒ දවස් වල වෙනස මොකක්ද? අලුත් wool jumper එක!

#### Advanced

**How it works**

- **Nobody had prepared this question.** Being able to ask it all the same is what observability is about (OpenTelemetry).
- **How to do it:** take one detail after the other, and compare how many are slow with it and without it (general).
- **It worked, because the detail was there.** With a voucher, all 48 and all 63 orders were slow, and without one, none was. When the voucher wasn’t written down, the best suspect was a single cinema, with 9% and 7% slow orders (tried out).
- **Chance leaves clues, too.** Out of 40 cinemas, one is always the worst. In the second run, it was a different one (tried out). So look again with new orders.
- **“Together” doesn’t mean “because”.** The voucher only shows where to look. The trace and the code show the reason (general).
- **Ask the same question again after the repair.** Then you’ll know if it helped (general).

**Example**

_How many are slow, with and without?_

```
const orders = [
  { app: 2, voucher: 1, slow: 1 },
  { app: 3, voucher: 1, slow: 1 },
  { app: 2, voucher: 0, slow: 0 },
  { app: 3, voucher: 0, slow: 0 },
];
const slow = (key, value) => {
  const some = orders.filter(
    (o) => o[key] === value);
  return some.filter((o) => o.slow)
    .length / some.length;
};

slow("app", 2);     // 0.5
slow("app", 3);     // 0.5
slow("voucher", 1); // 1
slow("voucher", 0); // 0
```

**මෙය වැඩ කරන හැටි**

- **කවුරුත් මේ ප්‍රශ්නේ කලින් ලෑස්ති කළේ නැහැ:** ඒත් ඒක අහන්න පුළුවන් වෙන එක තමයි observability කියන්නේ (OpenTelemetry).
- **කරන විදිහ:** එක විස්තරයක් ගානේ අරන්, ඒක තියෙන ඒවායින් කීයක් slow ද, නැති ඒවායින් කීයක් slow ද කියලා බලන්න (general).
- **හරි ගියේ විස්තරේ ලියලා තිබ්බ නිසා:** Voucher එකක් තියෙන orders 48යි 63යි ඔක්කොම slow, නැති එකක්වත් slow නැහැ. Voucher එක ලියලා නැති වුණාම, වැඩියෙන්ම සැක හිතුණේ එක cinema එකක් ගැන, ඒකේ slow orders 9%කුයි 7%කුයි (try කරලා බැලුවා).
- **අහම්බෙනුත් clues හැදෙනවා:** Cinemas 40න් එකක් හැම වෙලේම නරකම එක. දෙවෙනි පාර ඒක වෙන එකක් (try කරලා බැලුවා). ඉතින් අලුත් orders එක්ක ආයෙත් බලන්න.
- **“එකට” කියන්නේ “ඒ නිසා” කියන එක නෙවෙයි:** Voucher එකෙන් පෙන්නන්නේ බලන්න ඕනේ තැන විතරයි. හේතුව පේන්නේ trace එකෙනුයි code එකෙනුයි (general).
- **හැදුවට පස්සේ ඒ ප්‍රශ්නෙම ආයෙත් අහන්න:** ඒක උදව් වුණාද කියලා එතකොට දන්නවා (general).

**උදාහරණය**

_තියෙනකොට slow කීයද, නැතිකොට කීයද?_

```
const orders = [
  { app: 2, voucher: 1, slow: 1 },
  { app: 3, voucher: 1, slow: 1 },
  { app: 2, voucher: 0, slow: 0 },
  { app: 3, voucher: 0, slow: 0 },
];
const slow = (key, value) => {
  const some = orders.filter(
    (o) => o[key] === value);
  return some.filter((o) => o.slow)
    .length / some.length;
};

slow("app", 2);     // 0.5
slow("app", 3);     // 0.5
slow("voucher", 1); // 1
slow("voucher", 0); // 0
```

_Words to know:_ Correlation, Unknown unknowns, Attribute · _Message:_ The slow orders, and the good ones

---

## Scenarios

## Scenario: The trail breaks off · Trail එක කැඩෙනවා

One service forgets to pass the number on, and the slow part disappears.

එක service එකකට number එක ඉස්සරහට දෙන්න අමතක වෙනවා, හෙමින් යන කොටස පේන්නේ නැතිව යනවා.

### 1. Somebody doesn’t pass it on · කවුරුහරි ඒක ඉස්සරහට දෙන්නේ නැහැ

**Watch:** Kai’s order gets its number (“you’re number 4bf9”). But the Ticket service forgets to pass it on (“4bf9… and then?”). The Voucher service gets an order without a number, so it makes up a new one (“new number: c07e”). Kai has to wait (“still waiting…”), and Mia can’t see why. There are two pieces, and nothing says that they belong together (“two halves of a trail ✗”).

**බලන්න:** Kai ගේ order එකට number එක ලැබෙනවා (“ඔයාගේ number එක 4bf9”). ඒත් Ticket service එකට ඒක ඉස්සරහට දෙන්න අමතක වෙනවා (“4bf9… ඊට පස්සේ?”). Voucher service එකට එන්නේ number එකක් නැති order එකක්, ඉතින් ඒක අලුත් එකක් හදාගන්නවා (“අලුත් number: c07e”). Kai ට බලන් ඉන්න වෙනවා (“තාම බලන් ඉන්නවා…”), ඇයි කියලා Mia ට පේන්නේ නැහැ. කෑලි දෙකක් තියෙනවා, ඒවා එකට යනවා කියලා කොහෙවත් නැහැ (“trail එකක කෑලි 2ක් ✗”).

#### Beginner

**In simple words**

The detective follows the fish, through the hall and up the stairs. And there, the fish stops! Next to it, there are footprints with a boat. “So there were two of them,” thinks the detective. Wrong! Somebody only changed their shoes.

**Like in real life**

A path through the wood stops at the brook. It goes on at the other side, but there isn’t a sign.

**සරලව කිව්වොත්**

Detective මාළුවගේ පස්සෙන් යනවා, hall එක හරහා, පඩිපෙළ දිගේ උඩට. එතනදී මාළුවා ඉවරයි! ඒ ළඟ තියෙන්නේ බෝට්ටුවක් තියෙන අඩි පාරවල්. “එහෙනම් දෙන්නෙක් ඉඳලා,” කියලා detective හිතනවා. වැරදියි! කවුරුහරි සපත්තු මාරු කරලා විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කැලේ පාරක් දොළ ළඟින් ඉවර වෙනවා. එහා පැත්තෙන් ආයෙත් පටන් ගන්නවා, ඒත් board එකක් නැහැ.

#### Advanced

**How it works**

- **Everybody has to pass the number on.** That’s called context propagation, and one part that forgets it is enough (general).
- **Without a valid number, a part starts a new trace** (W3C).
- **This is what it looked like:** 600 orders made 624 and 623 trails instead of 600. 24 and 23 orders were slow, and not one of their trails showed the Voucher service (tried out).
- **How to recognize it:** time that nobody can explain, and trails that start in the middle of nowhere (general).
- **It often happens** at queues, at jobs that run later, in old programs, and at other companies (general).

**Example**

_One order, two trails_

```
trail 4bf9  door      830 ms
              tickets   825 ms
                ?  812 ms missing

trail c07e  vouchers  812 ms
            called by: nobody
```

**මෙය වැඩ කරන හැටි**

- **හැමෝම number එක ඉස්සරහට දෙන්න ඕනේ:** ඒකට කියන්නේ context propagation කියලා. එක කොටසකට අමතක වුණත් ඇති (general).
- **හරි number එකක් නැත්නම්, ඒ කොටස අලුත් trace එකක් පටන් ගන්නවා:** W3C standard එකේ කියන්නේ එහෙම කරන්න කියලා (W3C).
- **අපිට පෙනුණේ මෙහෙමයි:** Orders 600කින් trails 600ක් වෙනුවට 624කුයි 623කුයි හැදුණා. Slow orders 24කුයි 23කුයි තිබ්බා, ඒ එක trail එකකවත් Voucher service එක පෙනුණේ නැහැ (try කරලා බැලුවා).
- **අඳුරගන්නේ කොහොමද?** කාටවත් තේරුම් කරන්න බැරි වෙලාවක් තියෙනවා, trails මැදින් පටන් ගන්නවා (general).
- **ගොඩක් වෙලාවට වෙන තැන්:** Queues, පස්සේ දුවන jobs, පරණ programs, වෙන companies (general).

**උදාහරණය**

_එක order එකයි, trails දෙකයි_

```
trail 4bf9  door      830 ms
              tickets   825 ms
                ?  812 ms missing

trail c07e  vouchers  812 ms
            called by: nobody
```

_Words to know:_ Context propagation, Trace context · _Message:_ A piece with another number

---

### 2. Pass the number on · Number එක ඉස්සරහට දෙන්න

**Watch:** Now the Ticket service puts the number on every order that it passes on (“4bf9: passed on ✓”). The Voucher service takes the same one (“4bf9: here, too ✓”). On Mia’s desk, it’s all one trail (“one trail, 3 parts ✓”), and it shows where the time goes (“812 ms of 830”). Kai gets the ticket (“here’s your ticket ✓”).

**බලන්න:** දැන් Ticket service එක ඉස්සරහට යවන හැම order එකකටම number එක දානවා (“4bf9: ඉස්සරහට දුන්නා ✓”). Voucher service එකත් ඒකම ගන්නවා (“4bf9: මෙතනත් ✓”). Mia’s desk එකේ දැන් ඔක්කොම එක trail එකයි (“එක trail එකයි, parts 3 ✓”), වෙලාව යන්නේ කොහෙද කියලා ඒකෙන් පේනවා (“830න් 812 ms”). Kai ට ticket එක ලැබෙනවා (“මෙන්න ticket එක ✓”).

#### Beginner

**In simple words**

There’s a new rule in the house. If you change your shoes, you get the same stamp under the new ones. Now the fish goes through the hall, up the stairs, and right to the end. And what’s behind the door? A plate!

**Like in real life**

You pour the salt into another tin, and stick the label on that one, too.

**සරලව කිව්වොත්**

ගෙදරට අලුත් නීතියක් එනවා. සපත්තු මාරු කළොත්, අලුත් ඒවා යටත් ඒ stamp එකම ගහනවා. දැන් මාළුවා hall එක හරහා, පඩිපෙළ දිගේ, අන්තිමටම යනවා. දොර පිටිපස්සේ මොනවද? පිඟානක්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලුණු වෙන tin එකකට දාලා, label එකත් ඒ tin එකේ අලවනවා.

#### Advanced

**How it works**

- **It’s one line of code:** send the same trace ID on, with your own span ID in it (W3C).
- **Mostly, you don’t have to write it.** A library can do it for all calls. That’s called automatic instrumentation (general).
- **The same test again:** 600 orders made 600 trails, and all 33 and 22 slow ones showed the Voucher service (tried out).
- **At the border to strangers,** you may start a new trace, because anybody can send you a header (W3C).
- **Test it:** send one order, and count the parts in its trail (general).

**Example**

_The same trace, a new span_

```
// shortened numbers
const next = (header, mySpan) => {
  const [v, trace, , flags] =
    header.split("-");
  return [v, trace, mySpan, flags]
    .join("-");
};

next("00-4bf9-00f0-01", "b7ad");
// 00-4bf9-b7ad-01
```

**මෙය වැඩ කරන හැටි**

- **ඒක එක code line එකයි:** ඒ trace ID එකම, ඔයාගේම span ID එකත් දාලා ඉස්සරහට යවන්න (W3C).
- **ගොඩක් වෙලාවට ඔයාට ඒක ලියන්න ඕනේ නැහැ:** Library එකකට හැම call එකකටම ඒක කරන්න පුළුවන්. ඒකට කියන්නේ automatic instrumentation කියලා (general).
- **ඒ test එකම ආයෙත්:** Orders 600කින් trails 600යි. Slow 33යි 22යි ඔක්කොගෙම Voucher service එක පෙනුණා (try කරලා බැලුවා).
- **නාඳුනන අය එන දොරේදී:** අලුත් trace එකක් පටන් ගන්න පුළුවන්, ඕනේම කෙනෙක්ට ඔයාට header එකක් එවන්න පුළුවන් නිසා (W3C).
- **Test කරලා බලන්න:** එක order එකක් යවලා, ඒකේ trail එකේ කොටස් ගණන් කරන්න (general).

**උදාහරණය**

_ඒ trace එකමයි, අලුත් span එකක්_

```
// shortened numbers
const next = (header, mySpan) => {
  const [v, trace, , flags] =
    header.split("-");
  return [v, trace, mySpan, flags]
    .join("-");
};

next("00-4bf9-00f0-01", "b7ad");
// 00-4bf9-b7ad-01
```

_Words to know:_ Context propagation, Automatic instrumentation · _Message:_ The whole trail 4bf9

---

## Scenario: One in a hundred · සීයෙන් එකක්

Keeping only a few trails is cheaper. But what if the important one is gone?

Trails ටිකක් විතරක් තියාගන්න එක ලාබයි. ඒත් වැදගත්ම එක නැති වුණොත්?

### 1. Chosen at the start · පටන් ගන්නකොටම තෝරනවා

**Watch:** Mia’s shop now sells tickets for cinemas all over the world, and keeping all the trails is expensive (“so many trails…”). So the Front door rolls the dice for every order (“keep 1 in 100”). Kai’s isn’t kept (“4bf9: not this one”). And of all things, that’s the slow one (“still waiting…”). When Mia looks for slow orders later, there’s nothing there (“slow trails: none ✗”).

**බලන්න:** Mia ගේ shop එක දැන් ලෝකේ වටේම cinemas වලට tickets විකුණනවා, trails ඔක්කොම තියාගන්න ගොඩක් වියදම් යනවා (“trails ගොඩයි…”). ඉතින් Front door එක හැම order එකකටම දාදු කැටේ දානවා (“තියාගන්නේ 100න් 1යි”). Kai ගේ එක තියාගන්නේ නැහැ (“4bf9: මේක නෙවෙයි”). හරියටම ඒක තමයි හෙමින් යන එක (“තාම බලන් ඉන්නවා…”). පස්සේ Mia slow orders හොයනකොට, එතන මුකුත් නැහැ (“slow trails: නැහැ ✗”).

#### Beginner

**In simple words**

The detective only has a little paper left. So everybody who comes in rolls the dice: you, no. You, no. You, yes! In the evening, the cake’s gone. The detective opens the notebook. And whose footprints are in it? Only the plumber’s!

**Like in real life**

You taste one cherry from the basket, and it’s sweet. That says nothing about the one with the worm.

**සරලව කිව්වොත්**

Detective ළඟ කොළ ටිකයි ඉතුරු. ඉතින් එන හැමෝම දාදු කැටේ දානවා: ඔයා, නැහැ. ඔයා, නැහැ. ඔයා, ඔව්! හවස වෙනකොට cake එක නැහැ. Detective පොත අරිනවා. ඒකේ තියෙන්නේ කාගේ අඩි පාරවල්ද? Pipe හදන කෙනාගේ ඒවා විතරයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කූඩෙන් එක cherry එකක් කාලා බලනවා, ඒක පැණි රසයි. පණුවෙක් ඉන්න එක ගැන ඒකෙන් මුකුත් කියවෙන්නේ නැහැ.

#### Advanced

**How it works**

- **Sampling** means that you only keep a part.
- **With head sampling, it’s decided at the start,** before anybody knows how the trip will go (OpenTelemetry).
- **It’s easy to understand, easy to set up, and efficient** (OpenTelemetry). A flag in traceparent tells the other parts (W3C).
- **For the big picture, it’s enough:** if there’s a lot going on, 1 in 100 often shows very well what the others are like (OpenTelemetry).
- **But it misses what’s rare.** If 10 of 10,000 orders are slow, and you keep 1 in 100, then 9 times out of 10 there’s no slow one among them (worked out). In 1,000 tries, that happened 902 and 928 times (simulated).
- **Count before you throw away:** metrics should count every order, and not only the ones that you keep (general).

**Example**

_How often is every slow one lost?_

```
// chance that no slow one is kept
const none = (keep, slow) =>
  (1 - keep) ** slow;

none(0.01, 10).toFixed(2);  // 0.90
none(0.1, 10).toFixed(2);   // 0.35
none(0.01, 500).toFixed(2); // 0.01
```

**මෙය වැඩ කරන හැටි**

- **Sampling:** කියන්නේ කොටසක් විතරක් තියාගන්න එක.
- **Head sampling වලදී තීරණය කරන්නේ පටන් ගන්නකොටම:** ගමන කොහොම යයිද කියලා කවුරුත් දන්න කලින් (OpenTelemetry).
- **තේරුම් ගන්න ලේසියි, හදන්න ලේසියි, වියදමත් අඩුයි:** ඒක OpenTelemetry docs වලත් තියෙනවා (OpenTelemetry). Traceparent එකේ flag එකකින් අනිත් කොටස් වලට ඒක කියනවා (W3C).
- **ලොකු පින්තූරෙට ඒක ඇති:** වැඩ ගොඩක් එනවා නම්, 100න් 1කින් අනිත් ඒවා කොහොමද කියලා ගොඩක් වෙලාවට හොඳටම පේනවා (OpenTelemetry).
- **ඒත් කලාතුරකින් වෙන දේ මග ඇරෙනවා:** Orders 10,000න් 10ක් slow, තියාගන්නේ 100න් 1ක් නම්, 10 පාරකින් 9 පාරකම ඒ අතරේ එක slow එකක්වත් නැහැ (ගණන් හදලා). පාරවල් 1,000කින් 902 පාරකුයි 928 පාරකුයි එහෙම වුණා (simulated).
- **විසි කරන්න කලින් ගණන් කරන්න:** Metrics වලින් හැම order එකක්ම ගණන් කරන්න ඕනේ, තියාගන්න ඒවා විතරක් නෙවෙයි (general).

**උදාහරණය**

_Slow ඔක්කොම නැති වෙන්නේ කොච්චර නිතරද?_

```
// chance that no slow one is kept
const none = (keep, slow) =>
  (1 - keep) ** slow;

none(0.01, 10).toFixed(2);  // 0.90
none(0.1, 10).toFixed(2);   // 0.35
none(0.01, 500).toFixed(2); // 0.01
```

_Words to know:_ Sampling, Head sampling · _Message:_ An order whose trail isn’t kept

---

### 2. Chosen at the end · ඉවර වුණාම තෝරනවා

**Watch:** Now the Front door lets every trail through, and the Collector waits until the order’s finished (“let’s wait and see…”). Kai’s order took a long time (“still waiting…”), so it’s kept (“slow? Keep it! ✓”). Of the good ones, 1 in 100 is enough (“good ones: 1 in 100”). When Mia looks for it, it’s there (“4bf9: here it is ✓”). And Kai has got the ticket (“here’s your ticket ✓”).

**බලන්න:** දැන් Front door එක හැම trail එකක්ම යවනවා, Collector එක order එක ඉවර වෙනකම් ඉන්නවා (“ටිකක් ඉඳලා බලමු…”). Kai ගේ order එකට ගොඩක් වෙලා ගියා (“තාම බලන් ඉන්නවා…”), ඉතින් ඒක තියාගන්නවා (“slow ද? තියාගන්න ✓”). හොඳ ඒවායින් 100න් 1ක් ඇති (“හොඳ ඒවා: 100න් 1යි”). Mia ඒක හොයනකොට, එතන තියෙනවා (“4bf9: මෙන්න ✓”). Kai ටත් ticket එක ලැබිලා (“මෙන්න ticket එක ✓”).

#### Beginner

**In simple words**

The detective has a better idea. Everybody gets a slip of paper, and the slips stay on the table until the evening. Is the cake still there? Then most of them go in the bin. Is it gone? Then every single slip is kept!

**Like in real life**

You take lots of photos on holiday, and choose the best ones in the evening. Not before you’ve taken them.

**සරලව කිව්වොත්**

Detective ට ඊට හොඳ අදහසක් එනවා. හැමෝටම කොළ කෑල්ලක්, ඒවා හවස වෙනකම් මේසේ උඩ. Cake එක තාම තියෙනවද? එහෙනම් ගොඩක් ඒවා bin එකට. නැති වෙලාද? එහෙනම් හැම කොළයක්ම තියාගන්නවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Trip එකකදී photos ගොඩක් අරන්, හොඳම ඒවා තෝරන්නේ හවසට. ගන්න කලින් නෙවෙයි.

#### Advanced

**How it works**

- **With tail sampling, it’s decided at the end,** when all or most of the trail is there (OpenTelemetry).
- **You can make rules:** all errors, everything that’s slow, or more from a new version (OpenTelemetry).
- **In the simulation,** 110 of 10,000 trails were kept, and all 10 slow ones were among them (simulated).
- **It’s harder to run.** The collector has to hold on to lots of trails until they’re finished, and somebody has to look after the rules (OpenTelemetry).
- **Don’t forget to count up again.** If you’ve kept 1 in 100, each one stands for 100 (general).
- **A small shop can keep everything:** think about it from about 1,000 trails a second, and not with a few dozen (OpenTelemetry).

**Example**

_Look at the trip, then decide_

```
const keep = (trip, dice) =>
  trip.failed || trip.ms > 500 ||
  dice < 0.01;

keep({ ms: 830 }, 0.7);  // true
keep({ ms: 20 }, 0.7);   // false
keep({ ms: 20 }, 0.003); // true
```

**මෙය වැඩ කරන හැටි**

- **Tail sampling වලදී තීරණය කරන්නේ අන්තිමේදී:** Trail එක ඔක්කොම, නැත්නම් වැඩි හරියක් ආවට පස්සේ (OpenTelemetry).
- **නීති හදන්න පුළුවන්:** Errors ඔක්කොම, හෙමින් යන ඔක්කොම, නැත්නම් අලුත් version එකෙන් වැඩියෙන් (OpenTelemetry).
- **Simulation එකේදී:** Trails 10,000න් 110ක් තියාගත්තා, slow 10ම ඒ අතරේ තිබ්බා (simulated).
- **දුවවන්න අමාරුයි:** Trails ගොඩක් ඉවර වෙනකම් Collector එක තියාගෙන ඉන්න ඕනේ, නීති ටිකත් කවුරුහරි බලාගන්න ඕනේ (OpenTelemetry).
- **ආයෙත් ගණන වැඩි කරන්න අමතක කරන්න එපා:** තියාගත්තේ 100න් 1ක් නම්, එකක් කියන්නේ 100ක් (general).
- **පොඩි shop එකකට ඔක්කොම තියාගන්න පුළුවන්:** තත්පරේට trails 1,000ක් විතර එනකොට මේ ගැන හිතන්න, දහ ගාණක් එනකොට නෙවෙයි (OpenTelemetry).

**උදාහරණය**

_ගමන බලලා, ඊට පස්සේ තීරණය කරන්න_

```
const keep = (trip, dice) =>
  trip.failed || trip.ms > 500 ||
  dice < 0.01;

keep({ ms: 830 }, 0.7);  // true
keep({ ms: 20 }, 0.7);   // false
keep({ ms: 20 }, 0.003); // true
```

_Words to know:_ Tail sampling, Sampling · _Message:_ The whole trail 4bf9

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                             | සිංහල                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                              | Client                                                                                                                                          |
| Simple summary    | The child who’s looking forward to the cake. Is it there, or isn’t it?                                                                                              | Cake එක එනකම් ආසාවෙන් ඉන්න ළමයා. ඒක තියෙනවද, නැද්ද?                                                                                                  |
| Like in real life | Like somebody who’s hungry, and doesn’t care why the cake’s gone.                                                                                                   | බඩගිනි වෙලා ඉන්න කෙනෙක් වගේ. Cake එක නැති වුණේ ඇයි කියන එකෙන් එයාට වැඩක් නැහැ.                                                                            |
| What it does      | Sends Kai’s order; Shows the ticket when it’s there                                                                                                                 | Kai ගේ order එක යවනවා; Ticket එක ආවම පෙන්නනවා                                                                                                    |
| Talks to          | Front door                                                                                                                                                          | Front door                                                                                                                                      |
| Technical summary | The shop’s page on Kai’s phone. What Kai feels here is the symptom, and everything else is a clue.                                                                  | Kai ගේ phone එකේ තියෙන shop එකේ page එක. මෙතනදී Kai ට දැනෙන දේ තමයි symptom එක, අනිත් ඔක්කොම clues.                                                   |
| How it works      | It sends the order to the Front door and waits for the ticket. If something goes wrong, it can show the trace ID, so that Kai can tell the shop which order it was. | Order එක Front door එකට යවලා ticket එක එනකම් ඉන්නවා. මොකක්හරි වැරදුණොත් trace ID එක පෙන්නන්න පුළුවන්, එතකොට ඒ මොන order එකද කියලා Kai ට shop එකට කියන්න පුළුවන්. |
| Responsibilities  | Send the order; Show honestly how it went                                                                                                                           | Order එක යවන්න; මොකද වුණේ කියලා ඇත්තම පෙන්නන්න                                                                                                        |
| Inputs            | Kai’s taps; Answers from the shop                                                                                                                                   | Kai ගේ taps; Shop එකෙන් එන උත්තර                                                                                                                  |
| Outputs           | Orders to the Front door                                                                                                                                            | Front door එකට orders                                                                                                                           |
| Examples          | still waiting…; here’s your ticket ✓                                                                                                                                | තාම බලන් ඉන්නවා…; මෙන්න ticket එක ✓                                                                                                                |
| Advantages        | Shows what really matters: what a customer feels                                                                                                                    | ඇත්තටම වැදගත් දේ පෙන්නනවා: customer කෙනෙක්ට දැනෙන දේ                                                                                                |
| Limitations       | Doesn’t know why it’s slow                                                                                                                                          | හෙමින් ඇයි කියලා දන්නේ නැහැ                                                                                                                          |
| Technologies      | HTML, CSS and JavaScript                                                                                                                                            |                                                                                                                                                 |

### Front door (door)

|                   | English                                                                                                                                                                                   | සිංහල                                                                                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Gateway                                                                                                                                                                                   | Gateway                                                                                                                                                             |
| Simple summary    | It puts a stamp under everybody’s shoes.                                                                                                                                                  | හැමෝගෙම සපත්තු යට stamp එකක් ගහනවා.                                                                                                                                    |
| Like in real life | Like the desk at the pool where everybody gets a wristband with a number.                                                                                                                 | Pool එකට යනකොට, number එකක් තියෙන band එකක් අතේ දාන තැන වගේ.                                                                                                           |
| What it does      | Gives every order a number; Counts the slow ones                                                                                                                                          | හැම order එකකටම number එකක් දෙනවා; Slow ඒවා ගණන් කරනවා                                                                                                                |
| Talks to          | Kai’s page; Ticket service; Collector                                                                                                                                                     | Kai’s page; Ticket service; Collector                                                                                                                               |
| Technical summary | Starts a trace for every order, and counts orders, errors and time. So it’s the best place for the first metric.                                                                          | හැම order එකකටම trace එකක් පටන් ගන්නවා, orders, errors, වෙලාව ගණන් කරනවා. ඉතින් පළවෙනි metric එකට හොඳම තැන මේකයි.                                                           |
| How it works      | It makes up a trace ID for each new order, writes it in the traceparent header, and passes the order on. It sees every order from start to end, so it knows how long the whole trip took. | හැම අලුත් order එකකටම trace ID එකක් හදලා, traceparent header එකේ ලියලා, order එක ඉස්සරහට යවනවා. හැම order එකක්ම මුල ඉඳන් අගටම දකින නිසා, මුළු ගමනටම කොච්චර වෙලා ගියාද කියලා දන්නවා. |
| Responsibilities  | Start a trace, and pass its ID on; Count orders, errors and slow answers; Decide if numbers from strangers are accepted                                                                   | Trace එකක් පටන් අරන්, ID එක ඉස්සරහට දෙන්න; Orders, errors, හෙමින් එන උත්තර ගණන් කරන්න; නාඳුනන අයගෙන් එන numbers ගන්නවද කියලා තීරණය කරන්න                                            |
| Inputs            | Orders from browsers                                                                                                                                                                      | Browsers වලින් එන orders                                                                                                                                              |
| Outputs           | Orders with a trace ID; Clues for the Collector                                                                                                                                           | Trace ID එකක් තියෙන orders; Collector එකට clues                                                                                                                       |
| Examples          | you’re number 4bf9; slow orders: one more                                                                                                                                                 | ඔයාගේ number එක 4bf9; slow orders: තව එකක්                                                                                                                           |
| Advantages        | Sees every order, so its numbers are complete                                                                                                                                             | හැම order එකක්ම දකින නිසා ගණන් සම්පූර්ණයි                                                                                                                                   |
| Limitations       | Only sees that it’s slow behind it, and not why                                                                                                                                           | පිටිපස්සේ හෙමින් කියලා විතරයි පේන්නේ, ඇයි කියලා නෙවෙයි                                                                                                                          |
| Technologies      | NGINX, Envoy, An API gateway                                                                                                                                                              |                                                                                                                                                                     |

### Ticket service (tickets)

|                   | English                                                                                                                                                                                       | සිංහල                                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Backend service                                                                                                                                                                               | Backend service                                                                                                                                        |
| Simple summary    | Looks for a seat for you, and writes in the diary what it’s doing.                                                                                                                            | ඔයාට seat එකක් හොයලා, කරන දේ diary එකේ ලියනවා.                                                                                                           |
| Like in real life | Like a friend who books the seats, and keeps notes.                                                                                                                                           | Seats book කරලා, ඔක්කොම ලියලා තියාගන්න යාළුවෙක් වගේ.                                                                                                         |
| What it does      | Books a seat; Writes down what it does; Passes the number on                                                                                                                                  | Seat එකක් book කරනවා; කරන දේ ලියනවා; Number එක ඉස්සරහට දෙනවා                                                                                              |
| Talks to          | Front door; Voucher service; Collector                                                                                                                                                        | Front door; Voucher service; Collector                                                                                                                 |
| Technical summary | Books the seat, and asks the Voucher service if there’s a voucher. It has to pass the trace ID on, or the trail breaks off here.                                                              | Seat එක book කරලා, voucher එකක් තියෙනවා නම් Voucher service එකෙන් අහනවා. Trace ID එක ඉස්සරහට දෙන්නම ඕනේ, නැත්නම් trail එක මෙතනින් කැඩෙනවා.                       |
| How it works      | It reads the trace ID from the header, does its work in a span of its own, and puts the same trace ID with its own span ID into every call that it makes. Its clues go out in the background. | Header එකෙන් trace ID එක කියවලා, තමන්ගේම span එකක වැඩේ කරනවා. තමන් කරන හැම call එකකටම ඒ trace ID එකයි, තමන්ගේ span ID එකයි දානවා. Clues යවන්නේ background එකේ. |
| Responsibilities  | Book the seat; Pass the trace ID on with every call; Write down only what’s on the allow list                                                                                                 | Seat එක book කරන්න; හැම call එකකම trace ID එක ඉස්සරහට දෙන්න; Allow list එකේ තියෙන දේ විතරක් ලියන්න                                                             |
| Inputs            | Orders from the Front door                                                                                                                                                                    | Front door එකෙන් එන orders                                                                                                                              |
| Outputs           | Tickets; Questions about vouchers; Clues for the Collector                                                                                                                                    | Tickets; Vouchers ගැන ප්‍රශ්න; Collector එකට clues                                                                                                       |
| Examples          | 4bf9: passed on ✓; only app and cinema ✓                                                                                                                                                      | 4bf9: ඉස්සරහට දුන්නා ✓; app, cinema විතරයි ✓                                                                                                                |
| Advantages        | Knows the details that nobody else knows                                                                                                                                                      | වෙන කවුරුත් නොදන්න විස්තර දන්නවා                                                                                                                              |
| Limitations       | One forgotten header, and the trail is broken                                                                                                                                                 | එක header එකක් අමතක වුණොත් trail එක කැඩෙනවා                                                                                                               |
| Technologies      | Node.js, Containers                                                                                                                                                                           |                                                                                                                                                        |

### Voucher service (vouchers)

|                   | English                                                                                                                                                                                      | සිංහල                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                              | Backend service                                                                                                                        |
| Simple summary    | Checks if your voucher’s real. Hardly anybody has one, so hardly anybody notices when it’s slow.                                                                                             | ඔයාගේ voucher එක ඇත්ත එකක්ද කියලා බලනවා. ඒවා තියෙන්නේ ටික දෙනෙක්ට, ඉතින් හෙමින් කියලා දකින්නෙත් ටික දෙනයි.                                              |
| Like in real life | Like a room at the end of the corridor that nobody goes into.                                                                                                                                | කවුරුත් යන්නේ නැති, corridor එකේ කෙළවරේම තියෙන කාමරේ වගේ.                                                                                    |
| What it does      | Checks vouchers; Writes down how long it took                                                                                                                                                | Vouchers බලනවා; කොච්චර වෙලා ගියාද කියලා ලියනවා                                                                                             |
| Talks to          | Ticket service; Collector                                                                                                                                                                    | Ticket service; Collector                                                                                                              |
| Technical summary | Only 3 orders in 100 come here. That’s why the average looks fine, although every one of them is slow.                                                                                       | මෙහාට එන්නේ orders 100න් 3යි. හැම එකක්ම හෙමින් වුණත් සාමාන්‍යය හොඳට පේන්නේ ඒකයි.                                                                  |
| How it works      | It looks for the voucher and says if it’s valid. In the example, it reads through the whole list each time, and that takes about 800 ms. After the repair, it looks the voucher up directly. | Voucher එක හොයලා, වලංගුද කියලා කියනවා. උදාහරණේදී හැම පාරම මුළු list එකම කියවනවා, ඒකට 800 msක් විතර යනවා. හැදුවට පස්සේ voucher එක කෙලින්ම හොයාගන්නවා. |
| Responsibilities  | Say if a voucher is valid; Join the trace of whoever calls                                                                                                                                   | Voucher එක වලංගුද කියලා කියන්න; Call කරන කෙනාගේ trace එකටම එකතු වෙන්න                                                                        |
| Inputs            | Questions from the Ticket service                                                                                                                                                            | Ticket service එකෙන් එන ප්‍රශ්න                                                                                                           |
| Outputs           | Yes or no; Clues for the Collector                                                                                                                                                           | ඔව් හරි නැහැ හරි; Collector එකට clues                                                                                                     |
| Examples          | took 812 ms; reads the whole list ✗                                                                                                                                                          | 812 ms ගියා; මුළු list එකම කියවනවා ✗                                                                                                       |
| Advantages        | Can be repaired without touching the rest                                                                                                                                                    | අනිත් ඒවා අල්ලන්නේ නැතුව මේක හදන්න පුළුවන්                                                                                                      |
| Limitations       | Its problems disappear in the average                                                                                                                                                        | මේකේ ප්‍රශ්න සාමාන්‍යය ඇතුළේ හැංගෙනවා                                                                                                      |
| Technologies      | Node.js, Containers                                                                                                                                                                          |                                                                                                                                        |

### Collector (collector)

|                   | English                                                                                                                                                                          | සිංහල                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Telemetry                                                                                                                                                                        | Telemetry                                                                                                                                         |
| Simple summary    | The letterbox for clues. Somebody empties it, sorts everything, and takes it to the detective.                                                                                   | Clues දාන තැපැල් පෙට්ටිය. කවුරුහරි ඒක හිස් කරලා, තෝරලා, detective ට ගෙනිහින් දෙනවා.                                                                          |
| Like in real life | Like a lost property office: everything that’s found goes there first.                                                                                                           | නැති වෙච්ච බඩු බාර දෙන තැන වගේ: හම්බ වෙන හැම දෙයක්ම මුලින්ම එන්නේ එතනට.                                                                                    |
| What it does      | Takes in all the clues; Takes out what’s private; Passes the rest on                                                                                                             | Clues ඔක්කොම ගන්නවා; Private දේවල් අයින් කරනවා; ඉතුරු ටික ඉස්සරහට දෙනවා                                                                                    |
| Talks to          | Front door; Ticket service; Voucher service; Mia’s desk                                                                                                                          | Front door; Ticket service; Voucher service; Mia’s desk                                                                                           |
| Technical summary | Takes telemetry from all the parts, removes what’s private, chooses what to keep, and passes it on in bundles.                                                                   | හැම කොටසකින්ම telemetry අරන්, private දේ අයින් කරලා, තියාගන්න ඒවා තෝරලා, මිටි පිටින් ඉස්සරහට යවනවා.                                                            |
| How it works      | The parts send their metrics, spans and log lines here. It keeps them for a moment, cleans them, and can wait for a whole trace before it decides if the trace is worth keeping. | Services තමන්ගේ metrics, spans, log lines මෙහාට එවනවා. ඒවා ටිකකට තියාගෙන, පිරිසිදු කරනවා. Trace එකක් තියාගන්නවද කියලා තීරණය කරන්න කලින්, ඒක ඉවර වෙනකම් ඉන්නත් පුළුවන්. |
| Responsibilities  | Accept clues quickly, so nobody waits; Remove secrets that slipped through; Choose which traces to keep                                                                          | කවුරුත් බලන් ඉන්නේ නැති වෙන්න ඉක්මනට clues ගන්න; වැරදිලා ආපු secrets අයින් කරන්න; තියාගන්න traces තෝරන්න                                                           |
| Inputs            | Clues from the three services                                                                                                                                                    | Services තුනෙන් එන clues                                                                                                                            |
| Outputs           | Bundles of clues for Mia’s desk                                                                                                                                                  | Mia’s desk එකට clues මිටි                                                                                                                           |
| Examples          | 50 at a time ✓; password removed ✓                                                                                                                                               | එක පාරට 50යි ✓; password එක අයින් ✓                                                                                                                  |
| Advantages        | One place to clean, choose and pass on                                                                                                                                           | පිරිසිදු කරන්න, තෝරන්න, යවන්න එකම තැනක්                                                                                                                   |
| Limitations       | Needs memory, and has to be watched itself                                                                                                                                       | Memory ඕනේ, මේකත් කවුරුහරි බලාගන්න ඕනේ                                                                                                                 |
| Technologies      | OpenTelemetry Collector, Fluent Bit, Vector                                                                                                                                      |                                                                                                                                                   |

### Mia’s desk (desk)

|                   | English                                                                                                                                                                             | සිංහල                                                                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Dashboard                                                                                                                                                                           | Dashboard                                                                                                                                                                 |
| Simple summary    | The detective’s table, with all the clues on it.                                                                                                                                    | Clues ඔක්කොම තියෙන, detective ගේ මේසේ.                                                                                                                                      |
| Like in real life | Like a pinboard with notes, and strings between the ones that belong together.                                                                                                      | Notes ගහලා, එකට යන ඒවා නූල් වලින් යා කරපු board එකක් වගේ.                                                                                                                       |
| What it does      | Shows all the clues; Rings when customers notice something                                                                                                                          | Clues ඔක්කොම පෙන්නනවා; Customers ලාට දැනෙනකොට bell එක ගහනවා                                                                                                                 |
| Talks to          | Collector                                                                                                                                                                           | Collector                                                                                                                                                                 |
| Technical summary | Shows metrics, traces and logs next to each other, and leads from one to the next by trace ID. This is where the alarm goes off.                                                    | Metrics, traces, logs එක ළඟ පෙන්නනවා, trace ID එකෙන් එකකින් අනිකට යන්න දෙනවා. Alarm එක වදින්නෙත් මෙතන.                                                                             |
| How it works      | Prepared charts show the golden signals. For everything else, Mia asks questions: only slow orders, only app 2.3, only with a voucher. One click on a trace ID shows its log lines. | කලින් හදපු charts වල golden signals පේනවා. අනිත් හැම දේටම Mia ප්‍රශ්න අහනවා: slow orders විතරක්, app 2.3 විතරක්, voucher තියෙන ඒවා විතරක්. Trace ID එකක් click කළාම ඒකේ log lines පේනවා. |
| Responsibilities  | Raise the alarm for symptoms; Lead from a metric to a trace, and on to its logs; Answer questions that nobody prepared                                                              | Symptoms වලට alarm එක ගහන්න; Metric එකකින් trace එකකට, එතනින් logs වලට ගෙනියන්න; කවුරුත් කලින් හිතපු නැති ප්‍රශ්න වලට උත්තර දෙන්න                                                            |
| Inputs            | Bundles of clues from the Collector                                                                                                                                                 | Collector එකෙන් එන clues මිටි                                                                                                                                                |
| Outputs           | Alarms for Mia; Answers to Mia’s questions                                                                                                                                          | Mia ට alarms; Mia ගේ ප්‍රශ්න වලට උත්තර                                                                                                                                       |
| Examples          | alarm: orders fail ✗; voucher? All of them! ✓                                                                                                                                       | alarm: orders fail ✗; voucher? ඔක්කොගෙම ✓                                                                                                                                  |
| Advantages        | All the clues in one place                                                                                                                                                          | Clues ඔක්කොම එක තැන                                                                                                                                                        |
| Limitations       | Can’t show what nobody wrote down                                                                                                                                                   | කවුරුත් ලිව්වේ නැති දෙයක් පෙන්නන්න බැහැ                                                                                                                                            |
| Technologies      | Grafana, Jaeger, A cloud’s monitoring service                                                                                                                                       |                                                                                                                                                                           |

## Words to know

| Term                      | English                                                                         | සිංහල                                                                             |
| ------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Observability             | Being able to understand a system from the outside, by asking it questions.     | ප්‍රශ්න අහලා, system එකක් එළියෙන් ඉඳන් තේරුම් ගන්න පුළුවන් වෙන එක.                           |
| Monitoring                | Collecting numbers about a system, and showing them, so that you see how it is. | System එකක් ගැන ගණන් එකතු කරලා පෙන්නන එක, එතකොට ඒක කොහොමද කියලා පේනවා.                |
| Instrumentation           | The code in a program that sends out metrics, traces and logs.                  | Program එකක් ඇතුළෙන් metrics, traces, logs එළියට යවන code එක.                        |
| Metric                    | A number over time, such as how many orders failed each minute.                 | කාලයත් එක්ක යන ගාණක්. උදාහරණයක් විදිහට, විනාඩියකට fail වෙන orders ගාණ.                   |
| Log                       | A message with a time, about something that a program did.                      | Program එකක් කරපු දෙයක් ගැන, වෙලාවත් එක්ක ලියපු message එකක්.                            |
| Trace                     | The way of one request through all the parts, from start to end.                | එක request එකක්, මුල ඉඳන් අගටම හැම කොටසක් හරහාම ගිය පාර.                              |
| Span                      | One piece of work in a trace, with its name and how long it took.               | Trace එකක එක වැඩ කෑල්ලක්. නමයි, ගිය වෙලාවයි එක්ක.                                      |
| Telemetry                 | Everything that a system says about itself: metrics, traces and logs.           | System එකක් තමන් ගැන කියන ඔක්කොම: metrics, traces, logs.                             |
| Trace ID                  | One number for the whole trip of a request. All its clues carry it.             | Request එකක මුළු ගමනටම එකම number එකක්. ඒකේ හැම clue එකකම ඒක තියෙනවා.                |
| Trace context             | The standard for passing the trace ID on, in a header called traceparent.       | Traceparent කියන header එකෙන් trace ID එක ඉස්සරහට දෙන standard එක.                  |
| Structured log            | A log line made of named details, so that a machine can search and compare.     | නම් තියෙන විස්තර වලින් හදපු log line එකක්. Machine එකකට හොයන්න, සංසන්දනය කරන්න පුළුවන්.        |
| Attribute                 | A detail with a name, such as cinema = 14.                                      | නමක් තියෙන විස්තරයක්. උදාහරණයක් විදිහට cinema = 14.                                      |
| Cardinality               | How many different values a detail can have. Too many make metrics expensive.   | විස්තරයකට වෙනස් values කීයක් තියෙන්න පුළුවන්ද කියන එක. වැඩි වුණොත් metrics වලට ගොඩක් වියදම් යනවා. |
| Redaction                 | Removing or masking what’s private before it’s stored.                          | Save කරන්න කලින් private දේ අයින් කරන, නැත්නම් වහන එක.                                  |
| Allow list                | A list of what’s allowed. Everything that isn’t on it stays out.                | ඉඩ දීපු දේවල් වල list එකක්. ඒකේ නැති ඔක්කොම එළියේ.                                      |
| Log injection             | Text from a stranger that looks like a log line of its own.                     | නාඳුනන කෙනෙක් එවන, ඇත්තම log line එකක් වගේ පේන text එකක්.                             |
| Collector                 | A program that takes in telemetry, cleans it, and passes it on.                 | Telemetry අරන්, පිරිසිදු කරලා, ඉස්සරහට යවන program එකක්.                                |
| OpenTelemetry             | An open standard, with tools, for making and sending telemetry.                 | Telemetry හදන්නයි යවන්නයි තියෙන open standard එකක්, tools එක්කම.                        |
| Buffer                    | A place with limited room where things wait until somebody picks them up.       | කවුරුහරි ගන්නකම් දේවල් තියාගෙන ඉන්න, ඉඩ සීමාවක් තියෙන තැනක්.                                 |
| Symptom                   | What’s broken, seen from the outside. The cause is why.                         | එළියට පේන විදිහට, කැඩිලා තියෙන දේ. ඇයි කියන එක තමයි cause එක.                            |
| Golden signals            | Four numbers to watch first: latency, traffic, errors and saturation.           | මුලින්ම බලන්න ඕනේ ගණන් හතර: latency, traffic, errors, saturation.                     |
| Alert                     | A message that asks a person to do something.                                   | මොකක්හරි කරන්න කියලා කෙනෙක්ට එන message එකක්.                                          |
| Correlation               | Two things happen together. One needn’t be the reason for the other.            | දේවල් දෙකක් එකට වෙනවා. එකක් අනිකට හේතුව වෙන්නම ඕනේ නැහැ.                               |
| Unknown unknowns          | Problems that nobody had thought of, so nobody prepared a check for them.       | කවුරුත් හිතපු නැති ප්‍රශ්න. ඉතින් ඒවාට check එකක් හදලත් නැහැ.                                |
| Context propagation       | Passing the trace ID on from one part to the next.                              | Trace ID එක එක කොටසකින් ඊළඟ කොටසට දෙන එක.                                          |
| Automatic instrumentation | A library makes spans and passes the trace ID on, without code of your own.     | ඔයා code ලියන්නේ නැතුව, library එකක් spans හදලා trace ID එක ඉස්සරහට දෙනවා.            |
| Sampling                  | Keeping only a part of the traces, because all of them would be too many.       | Traces ඔක්කොම වැඩියි නිසා, කොටසක් විතරක් තියාගන්න එක.                                     |
| Head sampling             | Deciding at the start of a trace if it’s kept.                                  | Trace එකක් තියාගන්නවද කියලා, ඒක පටන් ගන්නකොටම තීරණය කරන එක.                             |
| Tail sampling             | Deciding at the end of a trace if it’s kept, when you know how it went.         | Trace එකක් තියාගන්නවද කියලා, ඒක ගිය විදිහ දන්න අන්තිමේදී තීරණය කරන එක.                       |

## Message captions

| Message       | English                             | සිංහල                                       |
| ------------- | ----------------------------------- | ------------------------------------------ |
| order         | One ticket, please                  | Ticket එකක් දෙන්න                            |
| order-voucher | One ticket, and I’ve got a voucher  | Ticket එකක් දෙන්න, මගේ ළඟ voucher එකක් තියෙනවා |
| pay           | One ticket, and here’s my card      | Ticket එකක් දෙන්න, මෙන්න මගේ card එක          |
| ticket        | Here’s your ticket                  | මෙන්න ඔයාගේ ticket එක                       |
| failed        | Sorry, that didn’t work             | සමාවෙන්න, ඒක හරි ගියේ නැහැ                    |
| check         | Is this voucher all right?          | මේ voucher එක හරිද?                         |
| valid         | Yes, it’s all right                 | ඔව්, හරි                                     |
| traced-order  | An order with the number 4bf9       | 4bf9 කියන number එකත් එක්ක එන order එකක්       |
| traced-check  | A question with the number 4bf9     | 4bf9 කියන number එකත් එක්ක එන ප්‍රශ්නයක්         |
| not-sampled   | An order whose trail isn’t kept     | Trail එක තියාගන්නේ නැති order එකක්             |
| health        | Are you all right?                  | ඔයා හොඳින්ද?                                 |
| healthy       | Yes, I’m fine                       | ඔව්, මම හොඳින්                                |
| metric        | One more slow order                 | තව එක slow order එකක්                       |
| errors        | Lots of orders are failing          | Orders ගොඩක් fail වෙනවා                     |
| busy          | Very busy, but nobody’s waiting     | හරිම busy, ඒත් කවුරුත් බලන් ඉන්නේ නැහැ            |
| span          | One piece of the trail 4bf9         | 4bf9 trail එකේ එක කෑල්ලක්                    |
| other-trail   | A piece with another number         | වෙන number එකක් තියෙන කෑල්ලක්                  |
| whole-trail   | The whole trail 4bf9                | මුළු 4bf9 trail එකම                          |
| log           | What the Ticket service was doing   | Ticket service එක කර කර හිටපු දේ             |
| mixed-lines   | Notes from lots of orders           | Orders ගොඩක notes                          |
| six-lines     | The six notes with 4bf9             | 4bf9 තියෙන notes හය                         |
| vague         | Something was slow                  | මොකක්ද එකක් හෙමින් ගියා                         |
| details       | A clue with all the details         | විස්තර ඔක්කොම තියෙන clue එකක්                   |
| disk-full     | There’s no room on the disk         | Disk එකේ ඉඩ නැහැ                           |
| two-heaps     | The slow orders, and the good ones  | Slow orders ටිකයි, හොඳ ඒවා ටිකයි               |
| secret        | A clue with a card number in it     | Card number එකක් තියෙන clue එකක්              |
| slipped       | A clue with a password in it        | Password එකක් තියෙන clue එකක්                 |
| clean         | The same clue, without the password | ඒ clue එකම, password එක නැතුව               |
| receipt       | Your clue has arrived               | ඔයාගේ clue එක ලැබුණා                        |
| batch         | Lots of clues in one go             | එක පාරට clues ගොඩක්                         |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge            | English                  | සිංහල                    |
| ---------------- | ------------------------ | ----------------------- |
| fine             | fine ✓                   | හොඳයි ✓                  |
| all-green        | all green ✓              | ඔක්කොම green ✓           |
| still-waiting    | still waiting…           | තාම බලන් ඉන්නවා…          |
| average-45       | average: 45 ms           | සාමාන්‍යය: 45 ms         |
| but-why          | but why?                 | ඒත් ඇයි?                  |
| your-ticket      | here’s your ticket ✓     | මෙන්න ticket එක ✓        |
| one-more-slow    | slow orders: one more    | slow orders: තව එකක්     |
| 815-ms           | 815 ms in here           | මෙතන 815 ms ගියා         |
| old-plan         | loading an old plan…     | පරණ plan එකක් load…      |
| metric-slow      | metric: it’s slow        | metric: හෙමින් යනවා       |
| trace-tickets    | trace: Ticket service    | trace: Ticket service   |
| log-plan         | log: old seating plan    | log: පරණ seating plan   |
| new-plan         | new plan ✓               | අලුත් plan එක ✓           |
| 677-lines        | 677 lines. Which ones?   | lines 677ක්. මොන ඒවද?    |
| number-4bf9      | you’re number 4bf9       | ඔයාගේ number එක 4bf9    |
| passed-on        | 4bf9: passed on ✓        | 4bf9: ඉස්සරහට දුන්නා ✓     |
| here-too         | 4bf9: here, too ✓        | 4bf9: මෙතනත් ✓           |
| 6-lines          | 4bf9: only 6 lines ✓     | 4bf9: lines 6යි ✓        |
| something-slow   | something was slow       | මොකක්ද එකක් හෙමින්          |
| what-for-whom    | what? For whom?          | මොකක්ද? කාටද?            |
| app-cinema       | app 2.3, cinema 14       | app 2.3, cinema 14      |
| card-voucher     | card, with a voucher     | card, voucher එකකුත්      |
| took-812         | took 812 ms              | 812 ms ගියා              |
| now-i-can-ask    | now I can ask! ✓         | දැන් අහන්න පුළුවන් ✓         |
| paying           | paying by card…          | card එකෙන් ගෙවනවා…       |
| card-noted       | card number noted ✗      | card number ලිව්වා ✗      |
| copied-3         | already copied 3 times ✗ | දැනටම copies 3යි ✗       |
| all-read         | everybody can read it ✗  | හැමෝටම පේනවා ✗          |
| only-app-cinema  | only app and cinema ✓    | app, cinema විතරයි ✓      |
| password-removed | password removed ✓       | password එක අයින් ✓       |
| nothing-private  | nothing private ✓        | private මුකුත් නැහැ ✓      |
| paid             | paid ✓                   | ගෙව්වා ✓                 |
| slow-500         | slow today: 500 ms       | අද හෙමින්: 500 ms         |
| waiting-receipt  | waiting for a receipt    | receipt එක එනකම්…        |
| in-background    | sent in the background ✓ | background එකේ යවනවා ✓  |
| 50-at-a-time     | 50 at a time ✓           | එක පාරට 50යි ✓           |
| few-lost         | a few got lost           | ටිකක් නැති වුණා             |
| 92-busy          | 92% busy                 | 92%ක් busy               |
| till-morning     | can wait till morning    | උදේ වෙනකම් කමක් නැහැ      |
| order-failed     | order failed ✗           | order එක fail ✗         |
| alarm            | alarm: orders fail ✗     | alarm: orders fail ✗    |
| 5-ms             | 5 ms ✓                   | 5 ms ✓                  |
| stops-here       | it stops here ✗          | මෙතනින් නවතිනවා ✗          |
| log-disk         | log: the disk is full    | log: disk එක පිරිලා       |
| room-again       | room again ✓             | ආයෙත් ඉඩ තියෙනවා ✓        |
| 48-slow          | 48 slow, 1,952 good      | slow 48යි, හොඳ 1,952යි    |
| not-app          | the app? No              | app එකද? නැහැ           |
| not-cinema       | the cinema? No           | cinema එකද? නැහැ        |
| voucher-all      | voucher? All of them! ✓  | voucher? ඔක්කොගෙම ✓      |
| whole-list       | reads the whole list ✗   | මුළු list එකම කියවනවා ✗    |
| looks-up         | looks it up at once ✓    | කෙලින්ම හොයාගන්නවා ✓       |
| and-then         | 4bf9… and then?          | 4bf9… ඊට පස්සේ?          |
| new-c07e         | new number: c07e         | අලුත් number: c07e        |
| two-halves       | two halves of a trail ✗  | trail එකක කෑලි 2ක් ✗      |
| one-trail        | one trail, 3 parts ✓     | එක trail එකයි, parts 3 ✓ |
| 812-of-830       | 812 ms of 830            | 830න් 812 ms             |
| so-many          | so many trails…          | trails ගොඩයි…            |
| keep-1           | keep 1 in 100            | තියාගන්නේ 100න් 1යි         |
| not-this-one     | 4bf9: not this one       | 4bf9: මේක නෙවෙයි         |
| trails-none      | slow trails: none ✗      | slow trails: නැහැ ✗     |
| wait-and-see     | let’s wait and see…      | ටිකක් ඉඳලා බලමු…           |
| slow-keep        | slow? Keep it! ✓         | slow ද? තියාගන්න ✓        |
| good-1-in-100    | good ones: 1 in 100      | හොඳ ඒවා: 100න් 1යි        |
| here-it-is       | 4bf9: here it is ✓       | 4bf9: මෙන්න ✓            |
