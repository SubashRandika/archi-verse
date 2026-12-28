# Distributed Tracing module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/distributed-tracing/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [distributed-tracing.md](distributed-tracing.md).

---

## Main path

## Strips on the wall · බිත්තියේ පටි

### 1. One strip per job · එක වැඩේකට එක පටියක්

**Watch:** Kai has ordered a bouquet, and that took nearly a second (“0.9 s! Why?”). Nobody can say what happened in that time (“no idea”). So from now on, everybody writes a strip for each job, with its name, its start and its end (“flowers there? 0.3 s”, “taking the money: 0.4 s”, “the whole order: 0.7 s”). All the strips go to Mia’s desk (“7 strips for one order ✓”). When Kai orders the next bouquet, Mia can see what’s going on (“bouquet ordered ✓”).

**බලන්න:** Kai bouquet එකක් order කළා, ඒකට තත්පරයකට කිට්ටු වෙන්න ගියා (“0.9 s! ඇයි ඒ?”). ඒ වෙලාවේ මොකද වුණේ කියලා කාටවත් කියන්න බැහැ (“දන්නේ නැහැ”). ඉතින් දැන් ඉඳන් හැමෝම හැම වැඩේකටම පටියක් ලියනවා, නමයි, පටන් ගත්ත වෙලාවයි, ඉවර වුණ වෙලාවයි එක්ක (“මල් තියෙනවද? 0.3 s”, “සල්ලි ගන්න: 0.4 s”, “මුළු order එක: 0.7 s”). පටි ඔක්කොම යන්නේ Mia’s desk එකට (“එක order එකට පටි 7ක් ✓”). Kai ඊළඟ bouquet එක order කරනකොට, වෙන දේ Mia ට පේනවා (“bouquet එක order කළා ✓”).

#### Beginner

**In simple words**

You’re building a kite with Mum and Grandpa. It takes all afternoon! What took so long? Nobody knows. So next time, you put paper strips on the wall. A short job gets a short strip: cutting the string, snip! A long job gets a long one: waiting for the glue to dry. In the evening, you can see the whole afternoon.

**Like in real life**

On the calendar in the kitchen, the holidays are a long line, and the visit to the dentist is just a dot.

**සරලව කිව්වොත්**

ඔයා අම්මයි සීයයි එක්ක සරුංගලයක් හදනවා. ඒකට මුළු හවසම ගියා! මොකටද ඔච්චර වෙලා ගියේ? කවුරුත් දන්නේ නැහැ. ඉතින් ඊළඟ පාර බිත්තියේ කඩදාසි පටි අලවනවා. පොඩි වැඩේකට පොඩි පටියක්: නූල කපනවා, ටික්! දිග වැඩේකට දිග පටියක්: ගම් වේලෙනකම් ඉන්නවා. රෑ වෙනකොට මුළු හවසම බිත්තියේ පේනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Kitchen එකේ calendar එකේ නිවාඩුව දිග ඉරක්, dentist ළඟට ගිය එක පොඩි තිතක්.

#### Advanced

**How it works**

- **A span is one piece of work,** with a name, its times, and more details (OpenTelemetry). In this lesson, it’s a strip.
- **A trace is all the spans of one request** on its way through the services (OpenTelemetry). What ties them together is the trace ID. See Observability.
- **Details are called attributes,** such as the method and the address (OpenTelemetry). Short notes with a time can be on it, too: “bank asked again”. They’re called events (OpenTelemetry).
- **One question often makes two spans:** one where it’s asked (client), and one where it’s answered (server) (OpenTelemetry). That’s why one order made 7 strips in 4 parts (tried out).
- **It’s sent when it’s finished.** If a program crashes in the middle, the strip is often missing (general).
- **A log line is a point, and a span has a start and an end.** Otherwise, they’re quite similar: a trace is like a collection of structured logs that know who belongs to whom (OpenTelemetry). See Logging.

**Example**

_One strip_

```
const strip = {
  name: "check the stock",
  start: 120, // ms
  end: 427,
  details: { flower: "rose" },
};

strip.end - strip.start; // 307
```

**මෙය වැඩ කරන හැටි**

- **Span එකක් කියන්නේ එක වැඩ කෑල්ලක්:** ඒකේ නමක්, වෙලාවල්, තව විස්තර තියෙනවා (OpenTelemetry). මේ පාඩමේ ඒක පටියක්.
- **Trace එකක් කියන්නේ එක request එකක spans ඔක්කොම:** ඒක services හරහා යන මුළු පාරම (OpenTelemetry). ඒවා එකට ගැටගහන්නේ trace ID එක. Observability බලන්න.
- **විස්තර වලට කියන්නේ attributes කියලා:** උදාහරණයක් විදිහට method එක, address එක (OpenTelemetry). වෙලාවක් එක්ක පොඩි notes තියෙන්නත් පුළුවන්: “bank එකෙන් ආයෙත් ඇහුවා”. ඒවට කියන්නේ events කියලා (OpenTelemetry).
- **එක ප්‍රශ්නෙකින් ගොඩක් වෙලාවට spans දෙකක් හැදෙනවා:** එකක් අහන තැන (client), එකක් උත්තර දෙන තැන (server) (OpenTelemetry). ඒ නිසා තමයි එක order එකකින් parts 4ක පටි 7ක් හැදුණේ (try කරලා බැලුවා).
- **ඒක යවන්නේ ඉවර වුණාම:** Program එකක් මැදදී crash වුණොත්, ගොඩක් වෙලාවට ඒ පටිය නැහැ (general).
- **Log line එකක් තිතක්, span එකකට මුලකුයි අගකුයි තියෙනවා:** අනිත් අතට දෙක හුඟක් සමානයි: trace එකක් කියන්නේ කවුද කාටද අයිති කියලා දන්න structured logs ගොඩක් වගේ (OpenTelemetry). Logging බලන්න.

**උදාහරණය**

_එක පටියක්_

```
const strip = {
  name: "check the stock",
  start: 120, // ms
  end: 427,
  details: { flower: "rose" },
};

strip.end - strip.start; // 307
```

_Words to know:_ Span, Trace, Attribute · _Message:_ The strip for checking the stock

---

### 2. Who asked whom? · කවුද කාගෙන්ද ඇහුවේ?

**Watch:** Kai has ordered again. Now there are seven strips on Mia’s desk, all in a heap (“which one belongs where?”). So everybody also writes down who asked (“Kai’s page asked me”, “Order service asked me”, “Order service asked too”). Nobody asked Kai’s page, so its strip goes to the very top (“I’m at the very top”). Mia hangs the others below it, and each one starts where its job started (“now it’s a family tree ✓”).

**බලන්න:** Kai ආයෙත් order කළා. දැන් Mia’s desk එකේ පටි හතක්, ඔක්කොම එක ගොඩේ (“මේක අයිති කොහෙටද?”). ඉතින් දැන් කවුද ඇහුවේ කියලත් හැමෝම ලියනවා (“ඇහුවේ Kai’s page”, “ඇහුවේ Order service”, “මගෙනුත් Order service”). Kai’s page එකෙන් කවුරුත් ඇහුවේ නැහැ, ඉතින් ඒකේ පටිය උඩින්ම (“මම උඩින්ම”). Mia අනිත් ඒවා ඊට යටින් අලවනවා, හැම එකක්ම පටන් ගන්නේ ඒ වැඩේ පටන් ගත්ත තැනින් (“දැන් පවුල් ගසක් ✓”).

#### Beginner

**In simple words**

Who asked for that job? You said, “Let’s build a kite!” So your strip goes at the top, and it’s the longest one. Below it, there’s Grandpa’s strip, because you asked Grandpa for help. And below Grandpa’s, there’s Mum’s, because Grandpa asked her for the glue. Now it looks like stairs going down the wall!

**Like in real life**

In a photo of the family, Granny’s at the top, then come her children, and at the bottom, there’s you.

**සරලව කිව්වොත්**

ඒ වැඩේ ඉල්ලුවේ කවුද? “සරුංගලයක් හදමු!” කිව්වේ ඔයා. ඉතින් ඔයාගේ පටිය උඩින්ම, දිගම එකත් ඒක. ඊට යටින් සීයාගේ පටිය, උදව් ඉල්ලුවේ ඔයානේ. සීයාගේ එකට යටින් අම්මාගේ එක, ගම් ඉල්ලුවේ සීයානේ. දැන් බිත්තියේ පඩිපෙළක් වගේ පේනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පවුලේ photo එකේ ආච්චි උඩින්ම, ඊට පස්සේ එයාගේ ළමයි, යටින්ම ඔයා.

#### Advanced

**How it works**

- **Each span knows its parent,** the span that asked for it. It has one at most (OpenTelemetry). The ID of the parent travels in the header traceparent (W3C). See Observability.
- **The root span** has no parent, and there’s one for each trace. It stands for the whole request (OpenTelemetry).
- **A waterfall diagram** shows the spans below each other. A child is indented, and lies below its parent (OpenTelemetry). Its left edge is its start, and its length is how long it took (general).
- **Read it from top to bottom:** first the longest strip, then the longest one below it, and so on (general).
- **Don’t add the strips up.** All 7 together made 3,969 and 4,017 ms. Really, it was 943 and 961, because a parent’s time contains its children’s (tried out).
- **If a parent is missing,** its children hang in the air. Then somebody didn’t send a strip, or didn’t pass the header on (general).

**Example**

_Who asked whom?_

```
const strips = [
  { id: 1, by: null, name: "page" },
  { id: 2, by: 1, name: "order" },
  { id: 3, by: 2, name: "stock" },
  { id: 4, by: 2, name: "payment" },
];
const askedBy = (id) => strips
  .filter((s) => s.by === id)
  .map((s) => s.name);

askedBy(null); // ["page"], the root
askedBy(2); // ["stock", "payment"]
```

**මෙය වැඩ කරන හැටි**

- **හැම span එකක්ම තමන්ගේ parent ව දන්නවා:** Parent කියන්නේ ඒක ඉල්ලපු span එක. වැඩිම එකයි තියෙන්නේ (OpenTelemetry). Parent ගේ ID එක යන්නේ traceparent කියන header එකේ (W3C). Observability බලන්න.
- **Root span එකට parent කෙනෙක් නැහැ:** හැම trace එකකම එකයි තියෙන්නේ. ඒකෙන් කියවෙන්නේ මුළු request එකම (OpenTelemetry).
- **Waterfall diagram එකක spans එකකට යටින් එකක් පෙන්නනවා:** Child කෙනෙක් ඉන්නේ parent ට යටින්, ටිකක් ඇතුළට වෙලා (OpenTelemetry). වම් කෙළවර පටන් ගත්ත වෙලාව, දිගෙන් පේන්නේ ගිය වෙලාව (general).
- **උඩ ඉඳන් යටට කියවන්න:** මුලින් දිගම පටිය, ඊට පස්සේ ඒකට යටින් තියෙන දිගම එක, ඒ විදිහට (general).
- **පටි එකතු කරන්න එපා:** පටි 7ම එකතු කළාම 3,969 msයි 4,017 msයි. ඇත්තටම 943යි 961යි, parent ගේ වෙලාව ඇතුළේ children ගේ වෙලාවත් තියෙන නිසා (try කරලා බැලුවා).
- **Parent කෙනෙක් නැත්නම් children හුළඟේ එල්ලෙනවා:** එතකොට කවුරුහරි පටියක් එව්වේ නැහැ, නැත්නම් header එක ඉස්සරහට දුන්නේ නැහැ (general).

**උදාහරණය**

_කවුද කාගෙන්ද ඇහුවේ?_

```
const strips = [
  { id: 1, by: null, name: "page" },
  { id: 2, by: 1, name: "order" },
  { id: 3, by: 2, name: "stock" },
  { id: 4, by: 2, name: "payment" },
];
const askedBy = (id) => strips
  .filter((s) => s.by === id)
  .map((s) => s.name);

askedBy(null); // ["page"], the root
askedBy(2); // ["stock", "payment"]
```

_Words to know:_ Parent span, Root span, Waterfall diagram · _Message:_ This strip was asked for by the Order service

---

### 3. It starts on Kai’s phone · පටන් ගන්නේ Kai ගේ phone එකෙන්

**Watch:** Kai says that it takes long (“I waited 0.9 s”). But the Order service disagrees (“I only took 0.7 s”). Mia wonders which one to believe (“who’s right?”). Both are right! The Order service only starts counting when the order arrives. So from now on, Kai’s page writes a strip as well (“my own strip: 0.9 s ✓”). Now Mia can also see what the services know nothing about (“0.2 s: network, drawing”).

**බලන්න:** වෙලා යනවා කියලා Kai කියනවා (“මට 0.9 s ගියා”). ඒත් Order service එක කියන්නේ වෙන දෙයක් (“මට ගියේ 0.7 s විතරයි”). මොන වෙලාවද හරි කියලා Mia කල්පනා කරනවා (“කවුද හරි?”). දෙකම හරි! Order service එක ගණන් කරන්න පටන් ගන්නේ order එක ආවම. ඉතින් දැන් ඉඳන් Kai’s page එකත් පටියක් ලියනවා (“මගේම පටිය: 0.9 s ✓”). Services දන්නේ නැති දේත් දැන් Mia ට පේනවා (“0.2 s: network, අඳින එක”).

#### Beginner

**In simple words**

Grandpa says, “The glue only took ten minutes!” But you waited much longer. Who’s right? Both of you! First you had to run down to the cellar to ask Grandpa, and then all the way up again. Grandpa didn’t see you running. So hang up a strip of your own: from the moment you had the idea to the moment the kite’s in your hands.

**Like in real life**

The pizza baker says, “Ready in ten minutes.” You’re still hungry after ten minutes, because the pizza’s on its way to you.

**සරලව කිව්වොත්**

සීයා කියනවා, “ගම් වලට ගියේ විනාඩි දහයයි!” ඒත් ඔයා ඊට වඩා හුඟාක් වෙලා හිටියා. හරි කවුද? දෙන්නම! මුලින් සීයාගෙන් අහන්න පහළට දිව්වා, ඊට පස්සේ ආයෙත් උඩට. ඔයා දුවනවා සීයා දැක්කේ නැහැ. ඉතින් ඔයාගේම පටියක් අලවන්න: අදහස ආපු මොහොතේ ඉඳන්, සරුංගලේ අතට එනකම්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Pizza කඩෙන් කියනවා, “විනාඩි දහයෙන් ලෑස්තියි.” විනාඩි දහයකට පස්සෙත් ඔයා බඩගින්නේ, pizza එක තාම පාරේ.

#### Advanced

**How it works**

- **A server only sees its own part.** The page waited for 943 and 961 ms. The Order service’s strip was 723 and 731 (tried out).
- **The rest** was the network with 139 and 138 ms, and drawing with 81 and 91 (tried out). If the trace starts at the server, all of that is missing.
- **So the page starts the trace:** it makes the root span, and sends traceparent along with its request (general). Loading the page is a span as well, and “now it can be used” is an event on it (OpenTelemetry).
- **Another address needs permission.** If the API has another origin, it has to allow the header with Access-Control-Allow-Headers. Otherwise, the request may fail (W3C). See Cross-Origin Resource Sharing.
- **Don’t trust it blindly.** Anybody can send you such a header, and make your tracing slow, wrong or expensive (W3C). At the border, a service may start a new trace instead (W3C).
- **It costs your visitors something:** more JavaScript to load, and more to send. Measure it, and only do it for some of them (general). How pages do for everybody is called Real User Monitoring.

**Example**

_What the server doesn’t see_

```
const page = { ask: 862, draw: 81 };
const orderService = 723;

page.ask + page.draw; // 943
// on the way, there and back:
page.ask - orderService; // 139
```

**මෙය වැඩ කරන හැටි**

- **Server එකකට පේන්නේ තමන්ගේ කොටස විතරයි:** Page එක 943 msයි 961 msයි බලන් හිටියා. Order service එකේ පටිය 723යි 731යි (try කරලා බැලුවා).
- **ඉතුරු වෙලාව network එකටයි අඳින එකටයි:** Network එකට 139 msයි 138 msයි, අඳින්න 81යි 91යි (try කරලා බැලුවා). Trace එක server එකෙන් පටන් ගත්තොත්, ඒ ඔක්කොම පේන්නේ නැහැ.
- **ඉතින් trace එක පටන් ගන්නේ page එක:** ඒක root span එක හදලා, request එකත් එක්ක traceparent යවනවා (general). Page එක load වෙන එකත් span එකක්, “දැන් පාවිච්චි කරන්න පුළුවන්” කියන එක ඒකේ event එකක් (OpenTelemetry).
- **වෙන address එකකට ඉඩ ඕනේ:** API එක තියෙන්නේ වෙන origin එකක නම්, Access-Control-Allow-Headers වලින් ඒ header එකට ඉඩ දෙන්න ඕනේ. නැත්නම් request එක fail වෙන්න පුළුවන් (W3C). Cross-Origin Resource Sharing බලන්න.
- **ඇස් පියාගෙන විශ්වාස කරන්න එපා:** ඕනම කෙනෙක්ට එහෙම header එකක් එවලා, ඔයාගේ tracing එක හෙමින්, වැරදි, නැත්නම් ගණන් වැඩි කරන්න පුළුවන් (W3C). ඉතින් දොර ළඟ service එකකට අලුත් trace එකක් පටන් ගන්න පුළුවන් (W3C).
- **බලන අයටත් ඒකෙන් බරක්:** Load කරන්න JavaScript වැඩියි, යවන්නත් වැඩියි. ඒක මනින්න, කීපදෙනෙක්ට විතරක් කරන්න (general). හැමෝටම pages කොහොමද කියලා බලන එකට කියන්නේ Real User Monitoring කියලා.

**උදාහරණය**

_Server එකට නොපෙනෙන දේ_

```
const page = { ask: 862, draw: 81 };
const orderService = 723;

page.ask + page.draw; // 943
// on the way, there and back:
page.ask - orderService; // 139
```

_Words to know:_ Root span, Network time, Real User Monitoring · _Message:_ A bouquet of roses, please

---

## Where did the time go? · වෙලාව ගියේ කොහෙද?

### 4. Whose time is it? · මේ වෙලාව කාගෙද?

**Watch:** Kai’s waiting again (“still waiting…”). Of all the services, the Order service has the longest strip (“mine is the longest”). So Mia thinks that’s the one to blame (“so it’s the slow one?”). No, it’s hardly doing anything itself (“I’m only waiting”). The time belongs to the two that it asked (“0.3 s of it is mine”, “0.4 s of it is mine”). So Mia doesn’t look at how long a strip is, but at what isn’t covered by the strips below it (“own work: almost none ✓”).

**බලන්න:** Kai ආයෙත් බලන් ඉන්නවා (“තාම බලන් ඉන්නවා…”). Services වලින් දිගම පටිය Order service එකේ (“දිගම එක මගේ”). ඉතින් Mia හිතනවා වැරැද්ද ඒකේ කියලා (“එතකොට හෙමින් මේකද?”). නැහැ, ඒක තමන් වැඩක් කරන්නේ නැති තරම් (“මම බලන් ඉන්නවා විතරයි”). වෙලාව අයිති ඒක අහපු දෙන්නට (“ඒකෙන් 0.3 s මගේ”, “ඒකෙන් 0.4 s මගේ”). ඉතින් Mia බලන්නේ පටියේ දිග නෙවෙයි, යටින් තියෙන පටි වලින් වැහෙන්නේ නැති කොටස (“තමන්ගේ වැඩ: නැති තරම් ✓”).

#### Beginner

**In simple words**

Grandpa’s strip is very, very long. Is Grandpa slow? Look below it! Most of the time, Grandpa was only sitting there, and waiting for the glue to dry. So the glue is slow, and not Grandpa! But what’s this? Between two strips, there’s a bit of bare wall. What happened there? Nobody wrote it down. Hm, Grandpa has crumbs on his jumper...

**Like in real life**

You’re in the bath for an hour. Washing takes five minutes. The rest is playing with the duck.

**සරලව කිව්වොත්**

සීයාගේ පටිය හරිම හරිම දිගයි. සීයා හෙමින්ද? යටින් බලන්න! ගොඩක් වෙලාවට සීයා නිකං ඉඳගෙන, ගම් වේලෙනකම් හිටියා. ඒ කියන්නේ හෙමින් ගම් ටික, සීයා නෙවෙයි! ඒත් මේ මොකක්ද? පටි දෙකක් අතරේ හිස් බිත්තියක්. එතන මොකද වුණේ? කවුරුත් ලියලා නැහැ. හ්ම්, සීයාගේ shirt එකේ biscuit කුඩු...

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා පැයක් නානවා. හෝදගන්න යන්නේ විනාඩි පහයි. ඉතුරු ඔක්කොම rubber duck එක එක්ක සෙල්ලම්.

#### Advanced

**How it works**

- **Self time** is the part of a span that none of its children covers. That’s what a service did itself (general).
- **A long span isn’t always a slow service.** The Order service’s strip was 723 and 731 ms long. Its own part of that was 1 and 0 ms (tried out).
- **A gap is work that nobody wrote down.** In one test, 255 of 285 ms, and 264 of 281, belonged to the Order service itself, and no strip said why (tried out).
- **What’s often in a gap:** heavy computing, waiting for a free connection, a queue in front of the program, or a call to something that doesn’t send spans (general).
- **What to do about it:** hang one more strip in the gap, and look again. If it’s computing, a profiler shows which function it is (general).
- **Children may lie side by side.** Then don’t subtract the same time twice (general).

**Example**

_Its own time, and a gap_

```
const own = (strip, inside) => {
  let at = strip.from, free = 0;
  for (const s of inside) {
    free += Math.max(0, s.from - at);
    at = Math.max(at, s.to);
  }
  return free + strip.to - at;
};
const order = { from: 0, to: 723 };
const stock = { from: 0, to: 307 };
const pay = { from: 307, to: 722 };

own(order, [stock, pay]); // 1
own(order, [stock]); // 416, a gap
```

**මෙය වැඩ කරන හැටි**

- **Self time කියන්නේ children කාගෙන්වත් වැහෙන්නේ නැති කොටස:** ඒක තමයි service එක තමන්ම කරපු දේ (general).
- **දිග span එකක් කියන්නේ හැම වෙලේම හෙමින් service එකක් නෙවෙයි:** Order service එකේ පටිය 723 msයි 731 msයි. ඒකෙන් තමන්ගේ කොටස 1 msයි 0 msයි (try කරලා බැලුවා).
- **හිඩැසක් කියන්නේ කවුරුත් ලියලා නැති වැඩක්:** එක test එකකදී 285 msන් 255ක්, 281න් 264ක් Order service එකේම. ඇයි කියලා කිසිම පටියක තිබුණේ නැහැ (try කරලා බැලුවා).
- **හිඩැසක ගොඩක් වෙලාවට තියෙන දේවල්:** බර ගණන් හැදීම්, connection එකක් හම්බ වෙනකම් ඉන්න එක, program එක ඉස්සරහා පෝලිමක්, නැත්නම් spans එවන්නේ නැති දෙයකට යන call එකක් (general).
- **ඒකට කරන්න ඕනේ දේ:** හිඩැසේ තව පටියක් අලවලා ආයෙත් බලන්න. ගණන් හැදීමක් නම්, ඒ මොන function එකද කියලා profiler එකකින් පේනවා (general).
- **Children එක ළඟ එක ඉන්නත් පුළුවන්:** එතකොට එකම වෙලාව දෙපාරක් අඩු කරන්න එපා (general).

**උදාහරණය**

_තමන්ගේ වෙලාවයි, හිඩැසකුයි_

```
const own = (strip, inside) => {
  let at = strip.from, free = 0;
  for (const s of inside) {
    free += Math.max(0, s.from - at);
    at = Math.max(at, s.to);
  }
  return free + strip.to - at;
};
const order = { from: 0, to: 723 };
const stock = { from: 0, to: 307 };
const pay = { from: 307, to: 722 };

own(order, [stock, pay]); // 1
own(order, [stock]); // 416, a gap
```

_Words to know:_ Self time, Gap, Profiler · _Message:_ The strip for the whole order

---

### 5. One after the other, or together? · එකකට පස්සේ එකක්ද, එකටද?

**Watch:** The Order service asks the Stock service first, and only then the Payment service (“first one, then another”). But neither of them needs the other’s answer. So it asks both at the same time (“both at once ✓”). Mia would like it to be even faster, and speeds up the Stock service (“twice as fast!”). But Kai doesn’t notice anything (“just as long…”), because everybody’s still waiting for the Payment service (“all wait for me”). On the wall, you could have seen that before (“the longest one counts ✓”). Mia speeds up the right one (“now I’m faster ✓”), and Kai notices at once (“that was quick! ✓”).

**බලන්න:** Order service එක මුලින් අහන්නේ Stock service එකෙන්, Payment service එකෙන් අහන්නේ ඊට පස්සේ (“එකක් ඉවරලා අනිත් එක”). ඒත් එකකටවත් අනිත් එකේ උත්තරේ ඕනේ නැහැ. ඉතින් දෙකෙන්ම එකපාර අහනවා (“දෙකම එකපාර ✓”). Mia ට ඒක තවත් ඉක්මන් කරන්න ඕනේ, ඉතින් Stock service එක ඉක්මන් කරනවා (“දෙගුණයක් ඉක්මන්!”). ඒත් Kai ට වෙනසක් දැනෙන්නේ නැහැ (“කලින් වගේම…”), හැමෝම තාම ඉන්නේ Payment service එක එනකම් (“හැමෝම ඉන්නේ මං එනකම්”). බිත්තිය බැලුවා නම් ඒක කලින්ම පේනවා (“වැදගත් දිගම එක ✓”). Mia හරි එක ඉක්මන් කරනවා (“දැන් මම ඉක්මන් ✓”), Kai ට එවෙලේම දැනෙනවා (“ඒක ඉක්මන්! ✓”).

#### Beginner

**In simple words**

First you paint the kite, and then Mum knots the tail. But why one after the other? Mum can knot while you’re painting! Now two strips hang side by side. The painting takes longer. What if Mum knots like lightning? No use at all! Mum’s finished, and still has to wait for you. Only if you paint faster can the kite fly sooner.

**Like in real life**

Everybody’s putting on their shoes. You can only leave when the slowest one’s ready, and that’s always the one with the laces.

**සරලව කිව්වොත්**

මුලින් ඔයා සරුංගලේ paint කරනවා, ඊට පස්සේ අම්මා වලිගේ ගැටගහනවා. ඒත් ඇයි එකකට පස්සේ එකක්? ඔයා paint කරන අතරේ අම්මාට ගැටගහන්න පුළුවන්නේ! දැන් පටි දෙකක් එක ළඟ එක. Paint කරන එකට වැඩි වෙලාවක් යනවා. අම්මා අකුණක් වගේ ඉක්මනට ගැටගැහුවොත්? වැඩක් නැහැ! අම්මා ඉවර වෙලා, ඔයා එනකම් ඉන්නවා. සරුංගලේ ඉක්මනට යවන්න නම්, ඉක්මනට paint කරන්න ඕනේ ඔයා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැමෝම සපත්තු දානවා. යන්න පුළුවන් හෙමින්ම එක්කෙනා ලෑස්ති වුණාම. ඒ හැමදාම lace තියෙන සපත්තු දාන එක්කෙනා.

#### Advanced

**How it works**

- **Stairs or side by side?** If one strip only starts where the last one ends, the jobs run one after the other. That’s the first thing to look for (general).
- **Together is faster:** 937 and 939 ms in a row, and 632 and 643 at the same time (tried out). It only works if neither needs the other’s answer.
- **The critical path** is the chain of spans that decides when it’s all finished. Only a change there makes the whole thing faster (general).
- **The wrong one:** with a Stock service twice as fast, it still took 637 ms, both times (tried out). All that work for nothing!
- **The right one:** with a Payment service twice as fast, it was 537 and 532 ms. After that, the Stock service was the longest (tried out). So look again after each change.
- **What if one of them fails?** If the flowers are gone, the money has to go back. So first only reserve it, and take it at the end (general).
- **One trace is one example.** Look at several slow ones before you rebuild anything (general).

**Example**

_Only the longest one counts_

```
const stock = 300, payment = 400;

stock + payment; // 700, in a row
Math.max(stock, payment); // 400

// the Stock service twice as fast:
Math.max(stock / 2, payment); // 400
// the Payment service instead:
Math.max(stock, payment / 2); // 300
```

**මෙය වැඩ කරන හැටි**

- **පඩිපෙළක්ද, එක ළඟ එකද?** එක පටියක් ඉවර වෙන තැනින් ඊළඟ එක පටන් ගන්නවා නම්, වැඩ යන්නේ එකකට පස්සේ එකක්. මුලින්ම හොයන්න ඕනේ ඒක (general).
- **එකට කළාම ඉක්මන්:** එකකට පස්සේ එකක් 937 msයි 939 msයි, එකපාර 632යි 643යි (try කරලා බැලුවා). ඒක හරියන්නේ එකකටවත් අනිත් එකේ උත්තරේ ඕනේ නැත්නම් විතරයි.
- **Critical path කියන්නේ ඔක්කොම ඉවර වෙන වෙලාව තීරණය කරන spans දාමය:** මුළු වැඩේම ඉක්මන් වෙන්නේ එතන වෙනසක් කළොත් විතරයි (general).
- **වැරදි එක ඉක්මන් කළොත්:** Stock service එක දෙගුණයක් ඉක්මන් කළාම, දෙපාරම තාම 637 ms (try කරලා බැලුවා). ඒ මහන්සිය ඔක්කොම අපරාදේ!
- **හරි එක ඉක්මන් කළොත්:** Payment service එක දෙගුණයක් ඉක්මන් කළාම 537 msයි 532 msයි. ඊට පස්සේ දිගම එක Stock service එක (try කරලා බැලුවා). ඉතින් හැම වෙනසකටම පස්සේ ආයෙත් බලන්න.
- **එකක් fail වුණොත්?** මල් ඉවර නම්, සල්ලි ආපහු දෙන්න ඕනේ. ඉතින් මුලින් සල්ලි reserve කරන්න විතරයි, ගන්නේ අන්තිමට (general).
- **එක trace එකක් කියන්නේ එක උදාහරණයක්:** මොකුත් අලුතෙන් හදන්න කලින්, හෙමින් ඒවා කීපයක්ම බලන්න (general).

**උදාහරණය**

_වැදගත් වෙන්නේ දිගම එක විතරයි_

```
const stock = 300, payment = 400;

stock + payment; // 700, in a row
Math.max(stock, payment); // 400

// the Stock service twice as fast:
Math.max(stock / 2, payment); // 400
// the Payment service instead:
Math.max(stock, payment / 2); // 300
```

_Words to know:_ Critical path, Parallel requests, Bottleneck · _Message:_ Please take the money

---

### 6. What went wrong, and where? · මොකක්ද වැරදුණේ, කොහෙද?

**Watch:** Kai orders a bouquet, but the Payment service can’t reach the bank (“the bank’s silent ✗”). The Order service doesn’t give up at once (“I’ll try once more”), and this time, it works (“second try: paid ✓”). Kai doesn’t notice any of that (“bouquet ordered ✓”). On Mia’s desk, the first try is red, but the order above it isn’t (“a red try, order’s fine”). A strip for each try, that’s how Mia can see that the bank sometimes doesn’t answer (“2 tries, 2 strips ✓”).

**බලන්න:** Kai bouquet එකක් order කරනවා, ඒත් Payment service එකට bank එකෙන් උත්තරයක් නැහැ (“bank එක නිශ්ශබ්දයි ✗”). Order service එක එවෙලේම අතාරින්නේ නැහැ (“තව පාරක් බලනවා”), මේ පාර හරියනවා (“දෙවෙනි පාර: ගෙව්වා ✓”). Kai ඒ මුකුත් දන්නේ නැහැ (“bouquet එක order කළා ✓”). Mia’s desk එකේ පළවෙනි පාර රතුයි, ඒත් ඊට උඩින් තියෙන order එක රතු නැහැ (“පාරක් රතුයි, order හොඳයි”). හැම පාරකටම පටියක් තියෙන නිසා, bank එක සමහර වෙලාවට උත්තර දෙන්නේ නැහැ කියලා Mia ට පේනවා (“පාරවල් 2යි, පටි 2යි ✓”).

#### Beginner

**In simple words**

Crack! The stick for the kite is broken. You hang up a red strip: “Stick, broken.” Then Grandpa fetches a new one, and that one holds. Its strip is white. Does the kite fly? Yes! So the big strip at the top stays white, too. But the red one stays on the wall. If there are lots of red ones by the end of the summer, you need better sticks.

**Like in real life**

A plaster on your knee shows where you fell. You got home all the same.

**සරලව කිව්වොත්**

ටක්! සරුංගලේ කූර කැඩුණා. ඔයා රතු පටියක් අලවනවා: “කූර කැඩුණා.” ඊට පස්සේ සීයා අලුත් එකක් ගේනවා, ඒක හොඳට තියෙනවා. ඒකේ පටිය සුදුයි. සරුංගලේ යනවද? ඔව්! ඉතින් උඩම තියෙන ලොකු පටියත් සුදුයි. ඒත් රතු එක බිත්තියේම තියෙනවා. නිවාඩුව ඉවර වෙනකොට රතු ඒවා ගොඩක් නම්, මීට හොඳ කූරු ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දණහිසේ plaster එකෙන් වැටුණ තැන පේනවා. ඒත් ඔයා ගෙදර ආවා.

#### Advanced

**How it works**

- **A span has a status.** If nobody sets it, that means: finished without an error (OpenTelemetry). Most tools show errors in red (general).
- **Look for the lowest red one.** An error often travels upwards, so its parents turn red, too. It usually started at the bottom (general).
- **Not every error matters to Kai.** The first try failed after 58 and 67 ms, and the second one worked after 410 and 412. The order was fine (tried out). So the parent isn’t an error.
- **A span for each try.** That’s what OpenTelemetry recommends (OpenTelemetry). With only one for all of them, you’d just see that it was slow. See Retry and Exponential Backoff.
- **“Not found” isn’t always an error.** For the server that answers 404, it isn’t one. For the one that asked, it usually is, unless it only wanted to know if something’s there (OpenTelemetry).
- **Cancelled on purpose isn’t an error, either** (OpenTelemetry). See Request Cancellation.
- **If a span stops exactly at 1 or 5 seconds,** it was probably a timeout (general). See Timeout Handling.
- **Say what kind of error it was,** in few and fixed words, such as timeout or 500 (OpenTelemetry). Whole error messages can contain private things (general).

**Example**

_One failed try, and a good order_

```
const tries = [
  { ok: false, note: "bank silent" },
  { ok: true },
];
const order = { ok: tries[1].ok };

order.ok; // true
tries.filter((t) => !t.ok).length;
// 1, and worth a look
```

**මෙය වැඩ කරන හැටි**

- **Span එකකට status එකක් තියෙනවා:** කවුරුත් ඒක දාලා නැත්නම්, තේරුම error එකක් නැතුව ඉවරයි කියන එක (OpenTelemetry). ගොඩක් tools errors පෙන්නන්නේ රතු පාටින් (general).
- **යටින්ම තියෙන රතු එක හොයන්න:** Error එකක් ගොඩක් වෙලාවට උඩට යනවා, ඉතින් parents ලාත් රතු වෙනවා. පටන් ගත්තේ සාමාන්‍යයෙන් යටින් (general).
- **හැම error එකක්ම Kai ට වැදගත් නැහැ:** පළවෙනි පාර 58 msයි 67 msයි ගිහින් fail, දෙවෙනි පාර 410යි 412යි ගිහින් හරි. Order එක හොඳයි (try කරලා බැලුවා). ඉතින් parent එක error එකක් නෙවෙයි.
- **හැම පාරකටම span එකක්:** OpenTelemetry කියන්නෙත් එහෙම කරන්න කියලා (OpenTelemetry). ඔක්කොටම එකක් තිබුණා නම්, පේන්නේ හෙමින් කියලා විතරයි. Retry and Exponential Backoff බලන්න.
- **“Not found” හැම වෙලේම error එකක් නෙවෙයි:** 404 කියන server එකට ඒක error එකක් නෙවෙයි. අහපු කෙනාට නම් සාමාන්‍යයෙන් error එකක්, දෙයක් තියෙනවද කියලා බලන්න විතරක් ඇහුවා නම් ඇරෙන්න (OpenTelemetry).
- **ඕනකමින්ම cancel කරපු එකත් error එකක් නෙවෙයි:** ඒකට status එකක් දාන්නේ නැහැ (OpenTelemetry). Request Cancellation බලන්න.
- **Span එකක් හරියටම තත්පර 1කින් නැත්නම් 5කින් නැවතුණොත්:** ඒක ගොඩක් වෙලාවට timeout එකක් (general). Timeout Handling බලන්න.
- **මොන වගේ error එකක්ද කියලා ලියන්න:** ස්ථිර වචන ටිකකින්, timeout නැත්නම් 500 වගේ (OpenTelemetry). සම්පූර්ණ error messages වල private දේවල් තියෙන්න පුළුවන් (general).

**උදාහරණය**

_Fail වුණ එක පාරයි, හොඳ order එකයි_

```
const tries = [
  { ok: false, note: "bank silent" },
  { ok: true },
];
const order = { ok: tries[1].ok };

order.ok; // true
tries.filter((t) => !t.ok).length;
// 1, and worth a look
```

_Words to know:_ Span status, Span event, Retry · _Message:_ The strip for the try that failed

---

## Traces that help · උදව් වෙන traces

### 7. Work that’s done later · පස්සේ කරන වැඩ

**Watch:** The bouquet still has to be delivered, but Kai doesn’t have to wait for that. The Order service puts a slip into the To-do box (“3 orders waiting”), and answers straight away (“thanks, ordered ✓”). A bit later, the Courier service takes all three slips at once (“3 bouquets, one trip”). It hangs up one strip for that. But Mia can’t tell whose it is (“whose strip is this?”). It belongs to all three orders! So there’s a number on each slip (“a number on each slip ✓”), and the Courier service copies all of them (“tied to all 3 ✓”). Now Mia can get from Kai’s order to the right trip (“Kai’s bouquet: trip 7 ✓”).

**බලන්න:** Bouquet එක ගෙනත් දෙන්නත් ඕනේ, ඒත් ඒකට Kai බලන් ඉන්න ඕනේ නැහැ. Order service එක To-do box එකට තුණ්ඩුවක් දානවා (“orders 3ක් බලන් ඉන්නවා”), එවෙලේම උත්තර දෙනවා (“ස්තූතියි, order කළා ✓”). ටිකකට පස්සේ Courier service එක තුණ්ඩු තුනම එකපාර ගන්නවා (“bouquets 3යි, trip එකයි”). ඒකට අලවන්නේ එක පටියයි. ඒත් ඒක කාගෙද කියලා Mia දන්නේ නැහැ (“මේ පටිය කාගෙද?”). ඒක orders තුනේම! ඉතින් හැම තුණ්ඩුවකම number එකක් තියෙනවා (“හැම තුණ්ඩුවකම number ✓”), Courier service එක ඒ ඔක්කොම ලියාගන්නවා (“තුනටම ගැටගැහුවා ✓”). දැන් Kai ගේ order එකෙන් හරි trip එකට යන්න Mia ට පුළුවන් (“Kai ගේ bouquet: trip 7 ✓”).

#### Beginner

**In simple words**

The kite’s finished! You put a note in the box: “Please buy more string.” Then you go and fly your kite. In the evening, Mum empties the box and goes shopping. String for the kite, milk, and a bulb for Granny. One trip for three notes! Which strip does it belong to? You take a piece of wool, and tie it to all three.

**Like in real life**

One bus takes lots of children to school. It isn’t your bus or Ben’s bus. It’s the bus for all of you.

**සරලව කිව්වොත්**

සරුංගලේ ඉවරයි! ඔයා පෙට්ටියට තුණ්ඩුවක් දානවා: “තව නූල් ගේන්න.” ඊට පස්සේ ඔයා සරුංගල් යවන්න යනවා. හවස අම්මා පෙට්ටිය හිස් කරලා කඩේ යනවා. සරුංගලේට නූල්, කිරි, ආච්චිට bulb එකක්. තුණ්ඩු තුනකට එක ගමනයි! පටිය අයිති මොන තුණ්ඩුවටද? ඔයා නූලක් අරන් තුනටම ගැටගහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක bus එකක ළමයි ගොඩක් ඉස්කෝලේ යනවා. ඒක ඔයාගේ bus එකවත් Ben ගේ bus එකවත් නෙවෙයි. ඒක ඔයාලා හැමෝගෙම bus එක.

#### Advanced

**How it works**

- **The work goes on after the answer.** Kai only waited for 219 and 223 ms. The trip was finished 460 and 449 ms after the slip went into the box (tried out). So the root span doesn’t show everything. A span may end while its children are still running (OpenTelemetry).
- **The IDs have to be in the message.** In a queue, there’s no request that’s still open. So the sender puts them next to the content. Without them, nobody can tell which order the trip belongs to (OpenTelemetry). See Observability.
- **One trip for several orders** can only be tied to them with links, because a span has one parent at most (OpenTelemetry). In the tryout, up to 3 orders shared one (tried out).
- **A span link** ties a span to others, even in other traces, and says: this one happened because of that one (OpenTelemetry). If there’s only a single message, it may be the parent instead (OpenTelemetry).
- **If it takes hours or days,** a trace of its own with a link is a good idea, too, because nobody knows when the work will start (OpenTelemetry).
- **Measure two things:** how long a slip was in the box, and how long the work took. If only the first one grows, you need more couriers (general). Message Queues will get a lesson of its own.

**Example**

_One trip, tied to three orders_

```
const box = [
  { order: 1, trace: "4bf9" },
  { order: 2, trace: "c07e" },
  { order: 3, trace: "a911" },
];
const trip = {
  name: "deliver",
  links: box.map((o) => o.trace),
};

trip.links.length; // 3
trip.links.includes("4bf9"); // true
```

**මෙය වැඩ කරන හැටි**

- **උත්තරේට පස්සෙත් වැඩ යනවා:** Kai බලන් හිටියේ 219 msයි 223 msයි විතරයි. තුණ්ඩුව පෙට්ටියට දාලා 460 msකිනුයි 449 msකිනුයි trip එක ඉවරයි (try කරලා බැලුවා). ඉතින් root span එකේ ඔක්කොම පේන්නේ නැහැ. Children තාම වැඩ කරද්දී span එකක් ඉවර වෙන්න පුළුවන් (OpenTelemetry).
- **IDs තියෙන්න ඕනේ message එකේමයි:** Queue එකක, තාම open තියෙන request එකක් නැහැ. ඉතින් යවන කෙනා ඒවා content එක ළඟින් දානවා. ඒවා නැත්නම්, trip එක මොන order එකටද කියලා කාටවත් කියන්න බැහැ (OpenTelemetry). Observability බලන්න.
- **Orders කීපෙකට එක trip එකක් ගැටගහන්න පුළුවන් links වලින් විතරයි:** Span එකකට තියෙන්න පුළුවන් වැඩිම එක parent කෙනෙක් නිසා (OpenTelemetry). අපේ test එකේදී වැඩිම orders 3ක් එක trip එකේ ගියා (try කරලා බැලුවා).
- **Span link එකක් span එකක් අනිත් ඒවට ගැටගහනවා:** ඒවා වෙන traces වල වුණත් කමක් නැහැ. ඒකෙන් කියන්නේ: මේක වුණේ අරක නිසා (OpenTelemetry). එක message එකයි තියෙන්නේ නම්, link එකක් වෙනුවට ඒක parent වෙන්නත් පුළුවන් (OpenTelemetry).
- **පැය ගණන්, දවස් ගණන් යනවා නම්:** ඒකටත් වෙනම trace එකකුයි link එකකුයි හොඳයි, වැඩේ පටන් ගන්නේ කවද්ද කියලා කවුරුත් දන්නේ නැති නිසා (OpenTelemetry).
- **දේවල් දෙකක් මනින්න:** තුණ්ඩුවක් පෙට්ටියේ කොච්චර වෙලා තිබුණද, වැඩේට කොච්චර වෙලා ගියාද. පළවෙනි එක විතරක් වැඩි වෙනවා නම්, තව couriers ලා ඕනේ (general). Message Queues වලට වෙනම පාඩමක් එනවා.

**උදාහරණය**

_එක trip එකයි, orders තුනකට ගැටගහලා_

```
const box = [
  { order: 1, trace: "4bf9" },
  { order: 2, trace: "c07e" },
  { order: 3, trace: "a911" },
];
const trip = {
  name: "deliver",
  links: box.map((o) => o.trace),
};

trip.links.length; // 3
trip.links.includes("4bf9"); // true
```

_Words to know:_ Span link, Context propagation, Batch · _Message:_ The strip for the trip, tied to three orders

---

### 8. Good names, and not too many · හොඳ නම්, ඕනවට වඩා නැතුව

**Watch:** The Order service has become very keen (“a strip for every leaf”). Now Mia can’t see anything any more (“200 strips. Help!”). And the Stock service gives each strip a new name (“name: order 48213”), so nothing can be compared (“10,000 different names”). They tidy up. There’s only a strip for what can be slow or go wrong (“only what can be slow ✓”). The name says what kind of job it is (“name: check the stock ✓”), and the number becomes a detail (“number: in the details ✓”). Now one look is enough (“7 strips, all clear ✓”).

**බලන්න:** Order service එකට දැන් පටි පිස්සුවක් (“හැම කොළේටම පටියක්”). දැන් Mia ට මුකුත් පේන්නේ නැහැ (“පටි 200ක්. අම්මෝ!”). Stock service එක හැම පටියකටම අලුත් නමක් දානවා (“නම: order 48213”), ඉතින් මුකුත් සංසන්දනය කරන්න බැහැ (“වෙනස් නම් 10,000ක්”). එයාලා පිළිවෙලක් කරනවා. පටියක් තියෙන්නේ හෙමින් වෙන්න, වැරදෙන්න පුළුවන් දේකට විතරයි (“හෙමින් වෙන දේ විතරයි ✓”). නමෙන් කියවෙන්නේ මොන වගේ වැඩක්ද කියලා (“නම: stock බලනවා ✓”), number එක යන්නේ විස්තර වලට (“number: විස්තර වල ✓”). දැන් එක පාරක් බැලුවම ඇති (“පටි 7යි, පැහැදිලියි ✓”).

#### Beginner

**In simple words**

You’ve got so keen on strips that there’s one for each blink. “Blinked.” “Blinked.” “Blinked again.” Where’s the strip for the glue? You can’t find it any more! So only hang up what really takes time, or what can go wrong. And write “glued” on it, and not “glued on Tuesday with the blue tube when it was raining”. That goes on the back, in small letters.

**Like in real life**

The jars in the kitchen say “flour” and “sugar”. Not “the flour that Dad bought on Friday”.

**සරලව කිව්වොත්**

ඔයා පටි වලට කොච්චර ආසද කියනවා නම්, ඇහිපිය ගහන හැම පාරටම පටියක්. “ඇහිපිය ගැහුවා.” “ඇහිපිය ගැහුවා.” “ආයෙත් ගැහුවා.” ගම් වලට තිබුණ පටිය කෝ? දැන් හොයාගන්නවත් බැහැ! ඉතින් අලවන්නේ ඇත්තටම වෙලා යන, නැත්නම් වැරදෙන්න පුළුවන් දේවල් විතරයි. ඒකේ ලියන්න “ගම් ගෑවා” කියලා. “අඟහරුවාදා වහිද්දී නිල් tube එකෙන් ගම් ගෑවා” කියලා නෙවෙයි. ඒක පිටිපස්සේ, පොඩි අකුරෙන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Kitchen එකේ බෝතල් වල තියෙන්නේ “පිටි”, “සීනි” කියලා. “තාත්තා සිකුරාදා ගෙනාපු පිටි” කියලා නෙවෙයි.

#### Advanced

**How it works**

- **A name says what kind of work it is,** such as GET /orders/{id}, and not which order it was (OpenTelemetry). 10,000 orders made 10,000 names with the number, and one without (tried out).
- **The number goes into an attribute.** There, you can still search for it (OpenTelemetry). For metrics, that would be a mistake. See Metrics.
- **What gets a span?** The parts of the work that you want to see more closely (OpenTelemetry). That’s mostly calls to others, the database, and whatever can be slow or fail. Not every little function (general).
- **What does it cost?** One strip took about 0.3 microseconds, but that’s only making it. Written down, it was 361 bytes (tried out). For 10,000 orders, 7 strips each are 25 MB, and 200 each are 722 MB (worked out).
- **Start with the automatic ones.** Libraries make spans for requests and databases by themselves. Then add a few of your own (general).
- **Still too much?** Then only keep some of the traces, and best of all the slow and the failed ones. That’s sampling (OpenTelemetry). See Observability.
- **No names, no card numbers, no passwords,** neither in the name nor in the attributes (general). A password in a web address has to be taken out (OpenTelemetry).

**Example**

_Three names, or just one_

```
const paths = [
  "/orders/48213",
  "/orders/48214",
  "/orders/48215" ];
const name = (path) =>
  path.replace(/\d+/g, "{id}");

new Set(paths).size; // 3
new Set(paths.map(name)).size; // 1
name(paths[0]); // /orders/{id}
```

**මෙය වැඩ කරන හැටි**

- **නමකින් කියවෙන්න ඕනේ මොන වගේ වැඩක්ද කියලා:** GET /orders/{id} වගේ. මොන order එකද කියලා නෙවෙයි (OpenTelemetry). Orders 10,000කින් number එකත් එක්ක නම් 10,000ක්, number එක නැතුව එකයි (try කරලා බැලුවා).
- **Number එක දාන්න ඕනේ attribute එකකට:** එතන තිබුණත් ඒකෙන් හොයන්න පුළුවන් (OpenTelemetry). Metrics වලට නම් ඒක වැරැද්දක්. Metrics බලන්න.
- **Span එකක් දෙන්නේ මොනවටද?** ළඟින් බලන්න ඕනේ වැඩ කොටස් වලට (OpenTelemetry). ගොඩක් වෙලාවට ඒ අනිත් අයට යන calls, database එක, හෙමින් වෙන්න නැත්නම් fail වෙන්න පුළුවන් දේවල්. හැම පොඩි function එකකටම නෙවෙයි (general).
- **ඒකට යන වියදම?** එක පටියකට microseconds 0.3ක් විතර ගියා, ඒත් ඒ හදන්න විතරයි. ලිව්වම bytes 361යි (try කරලා බැලුවා). Orders 10,000කට, පටි 7 ගාණේ 25 MB, 200 ගාණේ 722 MB (ගණන් හදලා).
- **පටන් ගන්න automatic ඒවයින්:** Requests වලටයි databases වලටයි libraries තනියම spans හදනවා. ඊට පස්සේ ඔයාගේම ඒවා ටිකක් එකතු කරන්න (general).
- **තාම වැඩියිද?** එහෙනම් traces ටිකක් විතරක් තියාගන්න, හොඳම හෙමින් ඒවයි fail වුණ ඒවයි. ඒකට කියන්නේ sampling කියලා (OpenTelemetry). Observability බලන්න.
- **මිනිස්සුන්ගේ නම්, card numbers, passwords එපා:** Span name එකේවත් attributes වලවත් (general). Web address එකක password එකක් තියෙනවා නම්, ඒක අයින් කරන්නම ඕනේ (OpenTelemetry).

**උදාහරණය**

_නම් තුනක්ද, එකක්ද_

```
const paths = [
  "/orders/48213",
  "/orders/48214",
  "/orders/48215" ];
const name = (path) =>
  path.replace(/\d+/g, "{id}");

new Set(paths).size; // 3
new Set(paths.map(name)).size; // 1
name(paths[0]); // /orders/{id}
```

_Words to know:_ Span name, Attribute, Automatic instrumentation, Sampling · _Message:_ A strip with a good name, and the number as a detail

---

## Scenarios

## Scenario: Two clocks · Clocks දෙකක්

The answer seems to come before the question, because one clock is wrong.

එක clock එකක් වැරදි නිසා, ප්‍රශ්නෙට කලින් උත්තරේ ආවා වගේ පේනවා.

### 1. Answered before it was asked · අහන්න කලින් උත්තර දීලා

**Watch:** The Order service asks the Stock service, and looks at its clock (“asked at 5.0 s”). The Stock service looks at its own one (“started at 4.8 s”). Kai doesn’t notice anything (“bouquet ordered ✓”). But on Mia’s desk, it looks very strange (“answered before asked? ✗”). Can the Stock service see into the future? No, its clock is wrong (“my clock’s 0.2 s slow”).

**බලන්න:** Order service එක Stock service එකෙන් අහනවා, තමන්ගේ clock එකත් බලනවා (“ඇහුවේ 5.0 s ට”). Stock service එක බලන්නේ තමන්ගේම එකක් (“පටන් ගත්තේ 4.8 s ට”). Kai ට මුකුත් දැනෙන්නේ නැහැ (“bouquet එක order කළා ✓”). ඒත් Mia’s desk එකේ පේන්නේ හරිම අමුතු දෙයක් (“අහන්න කලින් උත්තර? ✗”). Stock service එකට අනාගතේ පේනවද? නැහැ, ඒකේ clock එක වැරදියි (“මගේ clock එක 0.2 s පහුයි”).

#### Beginner

**In simple words**

Grandpa writes on a strip, “Started gluing at three o’clock.” But you only asked at five past three! Can Grandpa read your mind? You look at Grandpa’s old watch. It’s ten minutes slow!

**Like in real life**

In the photo from your camera, it’s Christmas Eve. But everybody’s wearing swimming things.

**සරලව කිව්වොත්**

සීයා පටියක ලියනවා, “ගම් ගාන්න පටන් ගත්තා, තුනට.” ඒත් ඔයා ඇහුවේ තුනයි පහටනේ! සීයාට ඔයාගේ හිත කියවන්න පුළුවන්ද? ඔයා සීයාගේ පරණ ඔරලෝසුව බලනවා. ඒක විනාඩි දහයක් පහුයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Camera එකේ photo එකක තියෙන්නේ නත්තල් දවසේ date එක. ඒත් හැමෝම ඉන්නේ නාන ඇඳුම් ඇඳලා.

#### Advanced

**How it works**

- **Each computer has a clock of its own,** and they drift apart. That’s called clock skew (Jaeger).
- **How it shows:** the answer seems to start before the question, and that’s impossible (Jaeger). With a clock that was 200 ms slow, that happened in 50 of 50 orders (tried out).
- **How big is it usually?** With clocks that are set over the network, often only a few milliseconds. But many spans aren’t any longer than that (general).
- **Phones are worse.** Somebody may have set the time by hand (general).
- **The lengths are still right,** because each part measures them with one and the same clock (general).
- **So don’t measure between two computers:** “my end minus your start” contains the error of both clocks (general).

**Example**

_A wrong clock, but the right length_

```
const wrongBy = {
  order: 0, stock: -200 }; // ms
const now = 5000;
const asked = now + wrongBy.order;
const start = now + wrongBy.stock;
const end = start + 307;

start - asked; // -200, impossible
end - start; // 307, still right
```

**මෙය වැඩ කරන හැටි**

- **හැම computer එකකටම තමන්ගේම clock එකක් තියෙනවා:** ඒවා ටික ටික වෙනස් වෙනවා. ඒකට කියන්නේ clock skew කියලා (Jaeger).
- **ඒක පේන විදිහ:** උත්තරේ ප්‍රශ්නෙට කලින් පටන් ගත්තා වගේ, ඒක වෙන්න බැරි දෙයක් (Jaeger). Clock එකක් 200 ms පහු වුණාම, orders 50න් 50ම එහෙම වුණා (try කරලා බැලුවා).
- **සාමාන්‍යයෙන් ඒක කොච්චර ලොකුද?** Network එකෙන් clocks හදනවා නම්, ගොඩක් වෙලාවට milliseconds කීපයයි. ඒත් spans ගොඩක් ඊට වඩා දිග නැහැ (general).
- **Phones නම් ඊටත් නරකයි:** කවුරුහරි අතින් වෙලාව වෙනස් කරලා වෙන්න පුළුවන් (general).
- **දිග නම් තාම හරි:** හැම කොටසක්ම ඒක මනින්නේ එකම clock එකෙන් නිසා (general).
- **ඉතින් computers දෙකක් අතරේ මනින්න එපා:** “මගේ අග අඩු කරන්න ඔයාගේ මුල” කියන එකේ clocks දෙකේම වැරැද්ද තියෙනවා (general).

**උදාහරණය**

_වැරදි clock එකයි, හරි දිගයි_

```
const wrongBy = {
  order: 0, stock: -200 }; // ms
const now = 5000;
const asked = now + wrongBy.order;
const start = now + wrongBy.stock;
const end = start + 307;

start - asked; // -200, impossible
end - start; // 307, still right
```

_Words to know:_ Clock skew, Span · _Message:_ A strip with a start that can’t be right

---

### 2. Trust the lengths · දිග විශ්වාස කරන්න

**Watch:** Mia only uses what’s certain. Each service has measured its length by itself, and that’s right (“my length: 0.3 s ✓”, “my length: 0.4 s ✓”). And nobody can start before being asked. So the strip is moved below the one that asked (“moved into place ✓”). But that’s a guess (“a guess, so careful”). It’s better if the clock’s right in the first place (“clock set again ✓”). Then nothing has to be moved (“all in order ✓”).

**බලන්න:** Mia පාවිච්චි කරන්නේ ෂුවර් දේ විතරයි. හැම service එකක්ම තමන්ගේ දිග තමන්ම මැනලා, ඒක හරි (“මගේ දිග: 0.3 s ✓”, “මගේ දිග: 0.4 s ✓”). අනික අහන්න කලින් කාටවත් පටන් ගන්න බැහැ. ඉතින් පටිය ඒක අහපු එකට යටට තල්ලු කරනවා (“තැනට තල්ලු කළා ✓”). ඒත් ඒක අනුමානයක් (“අනුමානයක්, පරිස්සමින්”). මුල ඉඳන්ම clock එක හරි නම් වඩා හොඳයි (“clock එක හැදුවා ✓”). එතකොට මුකුත් තල්ලු කරන්න ඕනේ නැහැ (“ඔක්කොම පිළිවෙලට ✓”).

#### Beginner

**In simple words**

The gluing took ten minutes. That’s right, even if the watch is wrong! So you take Grandpa’s strip, and push it along a bit, until it’s below yours. That fits. And then you set Grandpa’s watch.

**Like in real life**

Two clocks in the house show different times. You can still use either of them for boiling an egg.

**සරලව කිව්වොත්**

ගම් ගාන්න ගියේ විනාඩි දහයයි. ඔරලෝසුව වැරදි වුණත් ඒක හරි! ඉතින් ඔයා සීයාගේ පටිය අරන්, ඔයාගේ එකට යටින් එනකම් ටිකක් තල්ලු කරනවා. හරියටම හරි. ඊට පස්සේ සීයාගේ ඔරලෝසුව හදනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර ඔරලෝසු දෙකක වෙලාවල් දෙකක්. ඒත් බිත්තරයක් තම්බන්න ඕනම එකක් හරි.

#### Advanced

**How it works**

- **Some tools move the strips.** Jaeger does, and shows a warning on each one that says how far it was moved (Jaeger).
- **Where to?** Into the middle of the strip that asked, as if the way there took as long as the way back (Jaeger). After that, the start was only 0 and 1 ms after the question, instead of 200 before it (tried out).
- **It stays a guess,** and it can make a trace hard to understand. So you can limit it, or switch it off (Jaeger).
- **Set the clocks** with NTP, and raise the alarm if one runs away (general).
- **Measure lengths with a clock that never jumps,** such as performance.now(). Date.now() can jump when the clock’s being set (general).

**Example**

_Moved into the middle_

```
const order = { start: 5000,
  ms: 311 };
const stock = { start: 4800,
  ms: 307 };

// half the rest before it
const rest = order.ms - stock.ms;
const start = order.start + rest / 2;

start; // 5002
start + stock.ms
  <= order.start + order.ms; // true
```

**මෙය වැඩ කරන හැටි**

- **සමහර tools පටි තල්ලු කරනවා:** Jaeger එහෙම කරනවා, කොච්චර තල්ලු කළාද කියලා හැම එකකම warning එකකුත් පෙන්නනවා (Jaeger).
- **කොහාටද?** අහපු පටියේ මැදට. යන්න ගිය වෙලාවයි එන්න ගිය වෙලාවයි එක වගේ කියලා හිතලා (Jaeger). ඊට පස්සේ පටන් ගත්තේ ප්‍රශ්නෙට 0 msකිනුයි 1 msකිනුයි පස්සේ, 200කට කලින් නෙවෙයි (try කරලා බැලුවා).
- **ඒ වුණත් ඒක අනුමානයක්:** Trace එකක් තේරුම් ගන්න අමාරු වෙන්නත් පුළුවන්. ඉතින් ඒකට සීමාවක් දාන්න, නැත්නම් off කරන්න පුළුවන් (Jaeger).
- **Clocks හරියට තියාගන්න:** NTP වලින් හදන්න, එකක් හුඟක් වෙනස් වුණොත් alarm එකක් දෙන්න (general).
- **දිග මනින්න ඕනේ පනින්නේ නැති clock එකකින්:** performance.now() වගේ. Clock එක හදද්දී Date.now() එකට පනින්න පුළුවන් (general).

**උදාහරණය**

_මැදට තල්ලු කරලා_

```
const order = { start: 5000,
  ms: 311 };
const stock = { start: 4800,
  ms: 307 };

// half the rest before it
const rest = order.ms - stock.ms;
const start = order.start + rest / 2;

start; // 5002
start + stock.ms
  <= order.start + order.ms; // true
```

_Words to know:_ Clock skew, NTP, Monotonic clock · _Message:_ A strip with a start that can’t be right

---

## Scenario: A staircase of small strips · පොඩි පටි පඩිපෙළක්

40 quick questions, one after the other, and Kai has to wait all the same.

ඉක්මන් ප්‍රශ්න 40ක් එකකට පස්සේ එකක්, ඒත් Kai ට බලන් ඉන්න වෙනවා.

### 1. 40 small questions · පොඩි ප්‍රශ්න 40ක්

**Watch:** Kai would like a really big bouquet with 40 flowers. The Order service asks about each one separately (“is there a rose? 1 of 40”). The Stock service is quick every time (“0.01 s each. Quick! ✓”). Mia looks for a slow strip, and doesn’t find one (“no slow strip…”). But Kai’s waiting (“still waiting…”). Only from a distance can Mia see it: 40 tiny strips, one below the other (“a staircase: 0.6 s ✗”).

**බලන්න:** Kai ට මල් 40ක ලොකුම ලොකු bouquet එකක් ඕනේ. Order service එක හැම මලක් ගැනම වෙන වෙනම අහනවා (“rose එකක්? 40න් 1”). Stock service එක හැම පාරම ඉක්මන් (“එකකට 0.01 s. ඉක්මන්! ✓”). Mia හෙමින් පටියක් හොයනවා, හම්බ වෙන්නේ නැහැ (“හෙමින් පටියක් නැහැ…”). ඒත් Kai බලන් ඉන්නවා (“තාම බලන් ඉන්නවා…”). ඈත ඉඳන් බැලුවම විතරයි Mia ට පේන්නේ: පොඩි පොඩි පටි 40ක්, එකකට යටින් එකක් (“පඩිපෙළක්: 0.6 s ✗”).

#### Beginner

**In simple words**

You need 40 pegs for the kite’s tail. You run to the cellar, fetch one, and run up again. Then you run down again... Fetching one peg is quick! But on the wall, there are 40 tiny strips now, like a staircase. And you’ve got very tired legs.

**Like in real life**

You carry the shopping in from the car, one apple at a time.

**සරලව කිව්වොත්**

සරුංගලේ වලිගෙට clips 40ක් ඕනේ. ඔයා පහළට දුවලා එකක් අරන්, ආයෙත් උඩට දුවනවා. ආයෙත් පහළට දුවනවා... එක clip එකක් ගේන එක ඉක්මන්! ඒත් දැන් බිත්තියේ පොඩි පොඩි පටි 40ක්, පඩිපෙළක් වගේ. ඔයාගේ කකුලුත් හොඳටම මහන්සියි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එකෙන් බඩු ගේනවා, apple ගෙඩිය ගාණේ.

#### Advanced

**How it works**

- **Each one is harmless, and all of them together aren’t.** 40 questions took 576 and 552 ms, although the longest was only 22 and 16 ms (tried out).
- **So a list of the slowest spans doesn’t show it.** Look at the shape: many equal strips, one after the other (general).
- **Where it comes from:** a loop with an await in it, or a database library that fetches each item separately (general).
- **It’s called the N+1 problem.** See GraphQL.
- **It grows with the data.** With 3 flowers on your own computer, nobody notices (general).

**Example**

_Small strips add up_

```
const strips = Array(40).fill(14);

Math.max(...strips); // 14, harmless
strips.reduce((a, b) => a + b);
// 560, not harmless at all
```

**මෙය වැඩ කරන හැටි**

- **එකක් ගත්තම ගාණක් නැහැ, ඔක්කොම එකතු වුණාම එහෙම නැහැ:** ප්‍රශ්න 40ට 576 msයි 552 msයි ගියා, දිගම එක 22 msයි 16 msයි වුණත් (try කරලා බැලුවා).
- **ඉතින් හෙමින්ම spans වල list එකක ඒක පේන්නේ නැහැ:** හැඩේ බලන්න: එක වගේ පටි ගොඩක්, එකකට පස්සේ එකක් (general).
- **ඒක එන්නේ කොහෙන්ද?** ඇතුළේ await එකක් තියෙන loop එකකින්, නැත්නම් හැම එකක්ම වෙන වෙනම ගේන database library එකකින් (general).
- **ඒකට කියන්නේ N+1 problem කියලා:** GraphQL බලන්න.
- **Data වැඩි වෙනකොට ඒකත් ලොකු වෙනවා:** ඔයාගේම computer එකේ මල් 3ක් එක්ක කාටවත් දැනෙන්නේ නැහැ (general).

**උදාහරණය**

_පොඩි පටි එකතු වුණාම_

```
const strips = Array(40).fill(14);

Math.max(...strips); // 14, harmless
strips.reduce((a, b) => a + b);
// 560, not harmless at all
```

_Words to know:_ N+1 problem, Span · _Message:_ Is there one rose?

---

### 2. One question for all of them · ඔක්කොටම එක ප්‍රශ්නයයි

**Watch:** Now the Order service collects first, and asks once (“40 roses? One question ✓”). The Stock service only has to look once (“one look, one answer ✓”). The staircase is gone (“one strip: 0.02 s ✓”), and Kai’s surprised (“ordered already? ✓”).

**බලන්න:** දැන් Order service එක මුලින් එකතු කරලා, එක පාරක් අහනවා (“roses 40ක්ම එකපාර ✓”). Stock service එකට බලන්න වෙන්නේ එක පාරයි (“එක පාරයි, උත්තරේ එකයි ✓”). පඩිපෙළ නැති වුණා (“එක පටියයි: 0.02 s ✓”), Kai ට පුදුමයි (“දැනටමත් order කළාද? ✓”).

#### Beginner

**In simple words**

This time, you take a basket along. Down to the cellar once, 40 pegs in, and up again. On the wall, there’s one single strip. And you’ve still got plenty of puff for flying the kite!

**Like in real life**

You write a shopping list, and go to the shop once. Not once for each egg.

**සරලව කිව්වොත්**

මේ පාර ඔයා කූඩයක් අරන් යනවා. පහළට එක පාරයි, clips 40ම කූඩෙට, ආයෙත් උඩට. බිත්තියේ තියෙන්නේ එකම එක පටියයි. සරුංගලේ යවන්න තව හොඳට හුස්මත් තියෙනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා බඩු list එකක් ලියලා, කඩේට එක පාරක් යනවා. බිත්තරයක් ගාණේ එක ගමන නෙවෙයි.

#### Advanced

**How it works**

- **One question for all of them** took 19 and 10 ms, instead of 576 and 552 (tried out).
- **That’s called batching:** a list goes in, and a list comes out (general).
- **Asking all 40 at the same time is quicker, too,** but it’s still 40 requests, and the Stock service gets them all at once (general).
- **Let the computer look for it:** the same name more than ten times below one parent is suspicious (general).
- **Write a test** that counts the questions for one order. Then the staircase won’t come back (general).

**Example**

_Finding a staircase_

```
const names = [
  "take the money",
  ...Array(40).fill("rose there?"),
];
const count = {};
names.forEach((n) => {
  count[n] = (count[n] ?? 0) + 1;
});

const often = Object.keys(count)
  .filter((n) => count[n] > 10);
often; // ["rose there?"]
```

**මෙය වැඩ කරන හැටි**

- **ඔක්කොටම එක ප්‍රශ්නයයි:** 576 msයි 552 msයි වෙනුවට 19 msයි 10 msයි ගියා (try කරලා බැලුවා).
- **ඒකට කියන්නේ batching කියලා:** List එකක් ඇතුළට යනවා, list එකක් එළියට එනවා (general).
- **40ම එකපාර අහන එකත් ඉක්මන්:** ඒත් තාම requests 40ක්, Stock service එකට ඒ ඔක්කොම එකපාර එනවා (general).
- **ඒක හොයන එක computer එකට දෙන්න:** එක parent කෙනෙක් යටතේ එකම නම දහ පාරකට වඩා තියෙනවා නම්, සැක කරන්න ඕනේ (general).
- **Test එකක් ලියන්න:** එක order එකකට ප්‍රශ්න කීයක් යනවද කියලා ගණන් කරන එකක්. එතකොට පඩිපෙළ ආයෙ එන්නේ නැහැ (general).

**උදාහරණය**

_පඩිපෙළක් හොයාගන්න එක_

```
const names = [
  "take the money",
  ...Array(40).fill("rose there?"),
];
const count = {};
names.forEach((n) => {
  count[n] = (count[n] ?? 0) + 1;
});

const often = Object.keys(count)
  .filter((n) => count[n] > 10);
often; // ["rose there?"]
```

_Words to know:_ N+1 problem, Batching · _Message:_ Are there 40 roses?

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                                                                                     | Client                                                                                                                                                                                                   |
| Simple summary    | That’s you, with the idea for a kite. Your strip hangs at the very top.                                                                                                                                                                    | මේ ඔයා, සරුංගලයක් හදන්න හිතපු කෙනා. ඔයාගේ පටිය උඩින්ම.                                                                                                                                                           |
| Like in real life | Like the person who starts the stopwatch, and stops it again at the end.                                                                                                                                                                   | Stopwatch එක පටන් ගන්නෙත්, අන්තිමට නවත්තන්නෙත් එයා.                                                                                                                                                              |
| What it does      | Orders a bouquet; Waits for the answer; Writes the longest strip                                                                                                                                                                           | Bouquet එකක් order කරනවා; උත්තරේ එනකම් ඉන්නවා; දිගම පටිය ලියනවා                                                                                                                                                 |
| Talks to          | Order service                                                                                                                                                                                                                              | Order service                                                                                                                                                                                            |
| Technical summary | Starts the trace, and makes the root span. Only here can you see the network and the drawing as well.                                                                                                                                      | Trace එක පටන් අරන්, root span එක හදනවා. Network එකයි අඳින එකයි පේන්නේ මෙතන ඉඳන් විතරයි.                                                                                                                           |
| How it works      | When Kai taps on Order, it makes a trace ID and a span, and sends both along in the traceparent header. Its span ends when the answer’s on the screen. It sends its strip to Mia’s desk, too, but there’s no wire for that in the picture. | Kai Order කියන එක tap කළාම, මේක trace ID එකකුයි span එකකුයි හදලා, දෙකම traceparent header එකේ යවනවා. උත්තරේ screen එකේ පෙනුණාම ඒ span එක ඉවරයි. මේකත් තමන්ගේ පටිය Mia’s desk එකට යවනවා, ඒත් පින්තූරේ ඒකට wire එකක් නැහැ. |
| Responsibilities  | Start the trace; Pass the trace ID on; Measure what Kai feels                                                                                                                                                                              | Trace එක පටන් ගන්න; Trace ID එක ඉස්සරහට දෙන්න; Kai ට දැනෙන දේ මනින්න                                                                                                                                           |
| Inputs            | Kai’s taps; Answers from the Order service                                                                                                                                                                                                 | Kai ගේ taps; Order service එකෙන් එන උත්තර                                                                                                                                                                  |
| Outputs           | Orders for the Order service; Its own strip                                                                                                                                                                                                | Order service එකට orders; තමන්ගේම පටිය                                                                                                                                                                     |
| Examples          | my own strip: 0.9 s ✓; I waited 0.9 s                                                                                                                                                                                                      | මගේම පටිය: 0.9 s ✓; මට 0.9 s ගියා                                                                                                                                                                          |
| Advantages        | Sees the whole time, from the tap to the picture                                                                                                                                                                                           | Tap එකේ ඉඳන් පින්තූරේ වෙනකම් මුළු වෙලාවම පේනවා                                                                                                                                                                  |
| Limitations       | More JavaScript to load, and its clock may be wrong                                                                                                                                                                                        | Load කරන්න JavaScript වැඩියි, clock එක වැරදි වෙන්නත් පුළුවන්                                                                                                                                                      |
| Technologies      | HTML, CSS and JavaScript, OpenTelemetry for browsers                                                                                                                                                                                       |                                                                                                                                                                                                          |

### Order service (order)

|                   | English                                                                                                                                                                                                                                                 | සිංහල                                                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                                                                         | Backend service                                                                                                                                                                                                        |
| Simple summary    | Grandpa, who organizes everything, and mostly waits for the others.                                                                                                                                                                                     | සීයා. ඔක්කොම පිළිවෙලක් කරනවා, ගොඩක් වෙලාවට අනිත් අය එනකම් ඉන්නවා.                                                                                                                                                                |
| Like in real life | Like a waiter who passes your order on to the kitchen, and waits there.                                                                                                                                                                                 | ඔයාගේ order එක kitchen එකට දීලා, එතන බලන් ඉන්න waiter කෙනෙක් වගේ.                                                                                                                                                          |
| What it does      | Takes the order; Asks the others; Puts what can wait into the To-do box                                                                                                                                                                                 | Order එක ගන්නවා; අනිත් අයගෙන් අහනවා; පස්සේ කරන්න පුළුවන් දේ To-do box එකට දානවා                                                                                                                                                 |
| Talks to          | Kai’s page; Stock service; Payment service; To-do box; Mia’s desk                                                                                                                                                                                       | Kai’s page; Stock service; Payment service; To-do box; Mia’s desk                                                                                                                                                      |
| Technical summary | Takes the order, asks the Stock service and the Payment service, and puts the delivery into the To-do box. Its span is long, but its self time is short.                                                                                                | Order එක අරන්, Stock service එකෙනුයි Payment service එකෙනුයි අහලා, delivery එක To-do box එකට දානවා. Span එක දිගයි, ඒත් self time එක පොඩියි.                                                                                      |
| How it works      | It reads the trace ID from the request, and makes a span with the page’s span as its parent. For each question to another service, it makes one more span, and passes on that span’s ID. What decides how long Kai waits is the order in which it asks. | Request එකෙන් trace ID එක කියවලා, page එකේ span එක parent විදිහට තියාගෙන span එකක් හදනවා. වෙන service එකකින් අහන හැම ප්‍රශ්නෙකටම තව span එකක් හදලා, ඒකේ ID එක ඉස්සරහට දෙනවා. Kai කොච්චර වෙලා ඉන්නවද කියලා තීරණය වෙන්නේ මේක අහන පිළිවෙලෙන්. |
| Responsibilities  | Take orders; Ask the other services, at the same time if possible; Pass the trace ID on, even into the To-do box                                                                                                                                        | Orders ගන්න; පුළුවන් නම් අනිත් services වලින් එකපාර අහන්න; Trace ID එක ඉස්සරහට දෙන්න, To-do box එකටත්                                                                                                                               |
| Inputs            | Orders from Kai’s page; Answers from the two services                                                                                                                                                                                                   | Kai’s page එකෙන් එන orders; Services දෙකෙන් එන උත්තර                                                                                                                                                                      |
| Outputs           | Questions to both services; Slips for the To-do box; Strips for Mia’s desk                                                                                                                                                                              | Services දෙකට ප්‍රශ්න; To-do box එකට තුණ්ඩු; Mia’s desk එකට පටි                                                                                                                                                              |
| Examples          | both at once ✓; I’m only waiting                                                                                                                                                                                                                        | දෙකම එකපාර ✓; මම බලන් ඉන්නවා විතරයි                                                                                                                                                                                        |
| Advantages        | One place that knows the whole order                                                                                                                                                                                                                    | මුළු order එකම දන්න එක තැනක්                                                                                                                                                                                               |
| Limitations       | Looks slow, even if it’s only waiting for others                                                                                                                                                                                                        | අනිත් අය එනකම් නිකං හිටියත්, හෙමින් වගේ පේනවා                                                                                                                                                                                   |
| Technologies      | Node.js, OpenTelemetry, Containers                                                                                                                                                                                                                      |                                                                                                                                                                                                                        |

### Stock service (stock)

|                   | English                                                                                                                                                              | සිංහල                                                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                      | Backend service                                                                                                                              |
| Simple summary    | Knows what’s in the cellar: sticks, string and pegs.                                                                                                                 | පහළ කාමරේ මොනවද තියෙන්නේ කියලා දන්න කෙනා: කූරු, නූල්, clips.                                                                                         |
| Like in real life | Like somebody with a list of everything on the shelves.                                                                                                              | රාක්ක වල තියෙන ඔක්කොම ලියපු list එකක් තියෙන කෙනෙක් වගේ.                                                                                              |
| What it does      | Checks if there are enough flowers; Writes a strip each time it’s asked                                                                                              | මල් ඇති වෙන්න තියෙනවද බලනවා; අහන හැම පාරම පටියක් ලියනවා                                                                                             |
| Talks to          | Order service; Mia’s desk                                                                                                                                            | Order service; Mia’s desk                                                                                                                    |
| Technical summary | Knows which flowers are there. It’s quick, but if somebody asks 40 times, that adds up.                                                                              | මොන මල්ද තියෙන්නේ කියලා දන්නවා. මේක ඉක්මන්, ඒත් කවුරුහරි 40 පාරක් ඇහුවොත් ඒක එකතු වෙනවා.                                                                    |
| How it works      | It looks up the flower in its database, and answers. Its span has the caller’s span as its parent. If it can take a whole list at once, nobody has to ask in a loop. | Database එකේ මල හොයලා උත්තර දෙනවා. අහපු කෙනාගේ span එක තමයි මේකේ span එකේ parent. මුළු list එකක්ම එකපාර ගන්න පුළුවන් නම්, කාටවත් loop එකක අහන්න ඕනේ නැහැ. |
| Responsibilities  | Know what’s in stock; Answer for many flowers at once; Give its strips a name that stays the same                                                                    | Stock එකේ තියෙන දේ දැනගන්න; මල් ගොඩකට එකපාර උත්තර දෙන්න; පටි වලට වෙනස් වෙන්නේ නැති නමක් දෙන්න                                                           |
| Inputs            | Questions from the Order service                                                                                                                                     | Order service එකෙන් එන ප්‍රශ්න                                                                                                                  |
| Outputs           | Answers for the Order service; Strips for Mia’s desk                                                                                                                 | Order service එකට උත්තර; Mia’s desk එකට පටි                                                                                                    |
| Examples          | flowers there? 0.3 s; name: check the stock ✓                                                                                                                        | මල් තියෙනවද? 0.3 s; නම: stock බලනවා ✓                                                                                                          |
| Advantages        | Quick for a single question                                                                                                                                          | එක ප්‍රශ්නෙකට නම් ඉක්මන්                                                                                                                          |
| Limitations       | Making it faster doesn’t help while the Payment service takes longer                                                                                                 | Payment service එකට වැඩි වෙලාවක් යනකම්, මේක ඉක්මන් කරලා වැඩක් නැහැ                                                                                 |
| Technologies      | Node.js, PostgreSQL, Redis                                                                                                                                           |                                                                                                                                              |

### Payment service (pay)

|                   | English                                                                                                                                                                           | සිංහල                                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                   | Backend service                                                                                                                                                 |
| Simple summary    | The glue. Everybody has to wait until it’s dry.                                                                                                                                   | ගම් ටික. ඒක වේලෙනකම් හැමෝම බලන් ඉන්න ඕනේ.                                                                                                                            |
| Like in real life | Like the slowest one in a group of hikers.                                                                                                                                        | කන්දක් නගින කට්ටියක හෙමින්ම යන කෙනා වගේ.                                                                                                                               |
| What it does      | Takes the money; Asks the bank, and that takes a while                                                                                                                            | සල්ලි ගන්නවා; Bank එකෙන් අහනවා, ඒකට ටිකක් වෙලා යනවා                                                                                                                   |
| Talks to          | Order service; Mia’s desk                                                                                                                                                         | Order service; Mia’s desk                                                                                                                                       |
| Technical summary | Talks to the bank, and that takes the longest. So it’s on the critical path. Sometimes the bank doesn’t answer, and it has to be asked again.                                     | Bank එකත් එක්ක කතා කරනවා, වැඩිම වෙලා යන්නේ ඒකට. ඉතින් මේක තියෙන්නේ critical path එකේ. සමහර වෙලාවට bank එක උත්තර දෙන්නේ නැහැ, ආයෙත් අහන්න වෙනවා.                             |
| How it works      | It passes the payment on to a bank, and waits. Each try has its own span, with its own status. The bank belongs to somebody else, so its part of the trace usually can’t be seen. | Payment එක bank එකකට දීලා, උත්තරේ එනකම් ඉන්නවා. හැම පාරකටම තමන්ගේම span එකකුයි status එකකුයි තියෙනවා. Bank එක අයිති වෙන කෙනෙක්ට, ඉතින් trace එකේ ඒ කොටස සාමාන්‍යයෙන් පේන්නේ නැහැ. |
| Responsibilities  | Reserve the money, and take it; Say what kind of error it was; Keep card numbers out of its strips                                                                                | සල්ලි reserve කරලා, පස්සේ ගන්න; මොන වගේ error එකක්ද කියලා කියන්න; Card numbers පටි වලට දාන්නේ නැතුව ඉන්න                                                                    |
| Inputs            | Payments from the Order service                                                                                                                                                   | Order service එකෙන් එන payments                                                                                                                                  |
| Outputs           | “Paid” or “failed” for the Order service; Strips for Mia’s desk                                                                                                                   | Order service එකට “ගෙව්වා” නැත්නම් “fail”; Mia’s desk එකට පටි                                                                                                       |
| Examples          | 0.4 s of it is mine; second try: paid ✓                                                                                                                                           | ඒකෙන් 0.4 s මගේ; දෙවෙනි පාර: ගෙව්වා ✓                                                                                                                              |
| Advantages        | Every millisecond that’s saved here helps Kai                                                                                                                                     | මෙතන ඉතුරු වෙන හැම millisecond එකක්ම Kai ට දැනෙනවා                                                                                                                 |
| Limitations       | Depends on a bank that you can’t make faster                                                                                                                                      | ඔයාට ඉක්මන් කරන්න බැරි bank එකක් උඩ තමයි වැඩේ                                                                                                                         |
| Technologies      | A payment company’s API, Node.js                                                                                                                                                  |                                                                                                                                                                 |

### To-do box (box)

|                   | English                                                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Queue                                                                                                                                                                                                                                         | Queue                                                                                                                                                                                                                |
| Simple summary    | A box for notes about things that can wait until the evening.                                                                                                                                                                                 | හවස වෙනකම් තියන්න පුළුවන් වැඩ ගැන තුණ්ඩු දාන පෙට්ටියක්.                                                                                                                                                                          |
| Like in real life | Like the basket for the washing: it doesn’t have to be done straight away.                                                                                                                                                                    | හෝදන්න තියෙන රෙදි කූඩේ වගේ: එවෙලේම කරන්න ඕනේ නැහැ.                                                                                                                                                                        |
| What it does      | Keeps the slips; Hands them out when the Courier service has time                                                                                                                                                                             | තුණ්ඩු තියාගන්නවා; Courier service එකට වෙලාව තියෙනකොට ඒවා දෙනවා                                                                                                                                                            |
| Talks to          | Order service; Courier service                                                                                                                                                                                                                | Order service; Courier service                                                                                                                                                                                       |
| Technical summary | A queue. It holds work that nobody has to wait for. The trace ID has to go into the message, or the trail ends here.                                                                                                                          | Queue එකක්. කවුරුත් බලන් ඉන්න ඕනේ නැති වැඩ තියෙන්නේ මෙතන. Trace ID එක message එකට දාන්නම ඕනේ, නැත්නම් පාර මෙතනින් ඉවරයි.                                                                                                            |
| How it works      | The Order service puts a message in, and goes on at once. The message carries the content and, next to it, the trace ID and the span ID. The box itself makes no strips here, but how long a slip was in it can be worked out from the times. | Order service එක message එකක් දාලා, එවෙලේම තමන්ගේ වැඩේ කරගෙන යනවා. Message එකේ content එකයි, ඒ ළඟින් trace ID එකයි span ID එකයි තියෙනවා. මේ පෙට්ටිය පටි හදන්නේ නැහැ, ඒත් තුණ්ඩුවක් ඇතුළේ කොච්චර වෙලා තිබුණද කියලා වෙලාවල් වලින් හොයාගන්න පුළුවන්. |
| Responsibilities  | Keep the work safe; Carry the trace ID along with each slip                                                                                                                                                                                   | වැඩ පරිස්සමට තියාගන්න; හැම තුණ්ඩුවක් එක්කම trace ID එකත් ගෙනියන්න                                                                                                                                                                |
| Inputs            | Slips from the Order service                                                                                                                                                                                                                  | Order service එකෙන් එන තුණ්ඩු                                                                                                                                                                                            |
| Outputs           | Slips for the Courier service                                                                                                                                                                                                                 | Courier service එකට තුණ්ඩු                                                                                                                                                                                              |
| Examples          | 3 orders waiting; a number on each slip ✓                                                                                                                                                                                                     | orders 3ක් බලන් ඉන්නවා; හැම තුණ්ඩුවකම number ✓                                                                                                                                                                             |
| Advantages        | Kai doesn’t have to wait for the delivery                                                                                                                                                                                                     | Delivery එක වෙනකම් Kai බලන් ඉන්න ඕනේ නැහැ                                                                                                                                                                               |
| Limitations       | Without the IDs in the message, the two halves don’t fit together                                                                                                                                                                             | Message එකේ IDs නැත්නම්, බාග දෙක ගැලපෙන්නේ නැහැ                                                                                                                                                                         |
| Technologies      | RabbitMQ, Amazon SQS, Apache Kafka                                                                                                                                                                                                            |                                                                                                                                                                                                                      |

### Courier service (courier)

|                   | English                                                                                                                                                                                  | සිංහල                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Backend service                                                                                                                                                                          | Backend service                                                                                                                                        |
| Simple summary    | Mum, who empties the box in the evening, and does everything in one trip.                                                                                                                | අම්මා. හවසට පෙට්ටිය හිස් කරලා, ඔක්කොම එක ගමනින් කරනවා.                                                                                                         |
| Like in real life | Like a postman with one bag for the whole street.                                                                                                                                        | මුළු පාරටම එක bag එකක් තියෙන තැපැල් මාමා වගේ.                                                                                                               |
| What it does      | Empties the To-do box; Brings several bouquets in one trip                                                                                                                               | To-do box එක හිස් කරනවා; එක trip එකකින් bouquets කීපයක් ගෙනියනවා                                                                                              |
| Talks to          | To-do box; Mia’s desk                                                                                                                                                                    | To-do box; Mia’s desk                                                                                                                                  |
| Technical summary | Fetches several orders from the queue at once. Its span has links to all of them, instead of one parent.                                                                                 | Queue එකෙන් orders කීපයක් එකපාර ගන්නවා. මේකේ span එකට එක parent කෙනෙක් වෙනුවට, ඒ ඔක්කොටම links තියෙනවා.                                                        |
| How it works      | It takes a batch of messages, reads the trace ID and the span ID out of each one, and adds them to its own span as links. From each order, you can then get to the trip, and back again. | Messages batch එකක් අරන්, හැම එකකින්ම trace ID එකයි span ID එකයි කියවලා, තමන්ගේ span එකට links විදිහට දානවා. එතකොට හැම order එකකින්ම trip එකට යන්නත්, ආපහු එන්නත් පුළුවන්. |
| Responsibilities  | Deliver the bouquets; Tie its strip to every order in the trip                                                                                                                           | Bouquets ගෙනත් දෙන්න; Trip එකේ හැම order එකකටම තමන්ගේ පටිය ගැටගහන්න                                                                                         |
| Inputs            | Slips from the To-do box                                                                                                                                                                 | To-do box එකෙන් එන තුණ්ඩු                                                                                                                                  |
| Outputs           | Delivered bouquets; One strip for each trip                                                                                                                                              | ගෙනත් දුන්න bouquets; හැම trip එකකටම එක පටියක්                                                                                                              |
| Examples          | 3 bouquets, one trip; tied to all 3 ✓                                                                                                                                                    | bouquets 3යි, trip එකයි; තුනටම ගැටගැහුවා ✓                                                                                                                 |
| Advantages        | One trip for many orders saves a lot of work                                                                                                                                             | Orders ගොඩකට එක trip එකක් නිසා වැඩ හුඟක් ඉතුරුයි                                                                                                              |
| Limitations       | Works long after Kai got an answer, so Kai doesn’t see its errors                                                                                                                        | වැඩ කරන්නේ Kai ට උත්තර දීලා හුඟ වෙලාවකට පස්සේ, ඉතින් මේකේ errors Kai ට පේන්නේ නැහැ                                                                             |
| Technologies      | Node.js, A worker process, Containers                                                                                                                                                    |                                                                                                                                                        |

### Mia’s desk (desk)

|                   | English                                                                                                                                                                                                                                                        | සිංහල                                                                                                                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Dashboard                                                                                                                                                                                                                                                      | Dashboard                                                                                                                                                                                                                        |
| Simple summary    | The wall with all the strips on it.                                                                                                                                                                                                                            | පටි ඔක්කොම අලවලා තියෙන බිත්තිය.                                                                                                                                                                                                        |
| Like in real life | Like a big calendar where you can see who was busy, and when.                                                                                                                                                                                                  | කවුද, කවද්ද වැඩ කළේ කියලා පේන ලොකු calendar එකක් වගේ.                                                                                                                                                                                 |
| What it does      | Collects the strips; Hangs them below each other; Shows the red ones                                                                                                                                                                                           | පටි එකතු කරනවා; එකකට යටින් එකක් අලවනවා; රතු ඒවා පෙන්නනවා                                                                                                                                                                                |
| Talks to          | Order service; Stock service; Payment service; Courier service                                                                                                                                                                                                 | Order service; Stock service; Payment service; Courier service                                                                                                                                                                   |
| Technical summary | Collects the spans, puts them together by trace ID and parent, and draws the waterfall.                                                                                                                                                                        | Spans එකතු කරලා, trace ID එකෙනුයි parent ගෙනුයි ඒවා එකට ගළපලා, waterfall එක අඳිනවා.                                                                                                                                                    |
| How it works      | The strips arrive one by one, and in any order. The trace ID says which ones belong together, and the parent’s ID says what goes below what. If a clock was wrong, it can move a strip into place. Usually, there’s a collector in between. See Observability. | පටි එන්නේ එකින් එක, ඕනම පිළිවෙලකට. මොන ඒවද එකට අයිති කියලා trace ID එකෙන් කියවෙනවා, මොකට යටින්ද මොකක්ද කියලා parent ගේ ID එකෙන් කියවෙනවා. Clock එකක් වැරදි නම්, පටියක් තැනට තල්ලු කරන්නත් පුළුවන්. සාමාන්‍යයෙන් මැද්දේ collector එකක් තියෙනවා. Observability බලන්න. |
| Responsibilities  | Put the traces together; Draw them as a waterfall; Find the slow and the failed ones                                                                                                                                                                           | Traces එකට ගළපන්න; ඒවා waterfall එකක් විදිහට අඳින්න; හෙමින් ඒවයි fail වුණ ඒවයි හොයන්න                                                                                                                                                        |
| Inputs            | Strips from all four services, and from Kai’s page                                                                                                                                                                                                             | Services හතරෙනුයි Kai’s page එකෙනුයි එන පටි                                                                                                                                                                                           |
| Outputs           | Waterfall diagrams for Mia                                                                                                                                                                                                                                     | Mia ට waterfall diagrams                                                                                                                                                                                                         |
| Examples          | now it’s a family tree ✓; the longest one counts ✓                                                                                                                                                                                                             | දැන් පවුල් ගසක් ✓; වැදගත් දිගම එක ✓                                                                                                                                                                                                    |
| Advantages        | One picture for a request that went through many services                                                                                                                                                                                                      | Services ගොඩක් හරහා ගිය request එකකට එක පින්තූරයක්                                                                                                                                                                                     |
| Limitations       | Only shows what somebody has made a strip for                                                                                                                                                                                                                  | පේන්නේ කවුරුහරි පටියක් හදපු දේවල් විතරයි                                                                                                                                                                                                   |
| Technologies      | Jaeger, Grafana Tempo, Zipkin                                                                                                                                                                                                                                  |                                                                                                                                                                                                                                  |

## Words to know

| Term                      | English                                                                       | සිංහල                                                                     |
| ------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Span                      | One piece of work in a trace, with a name, a start and an end.                | Trace එකක එක වැඩ කෑල්ලක්. නමක්, මුලක්, අගක් තියෙනවා.                            |
| Trace                     | The way of one request through all the parts, made of spans.                  | එක request එකක් හැම කොටසක් හරහාම ගිය පාර. ඒක හැදිලා තියෙන්නේ spans වලින්.        |
| Attribute                 | A detail on a span, with a name and a value, such as order = 48213.           | Span එකක තියෙන, නමකුයි value එකකුයි තියෙන විස්තරයක්. උදාහරණයක් විදිහට order = 48213. |
| Parent span               | The span that asked for this one. Each span has one at most.                  | මේ span එක ඉල්ලපු span එක. වැඩිම එකයි තියෙන්න පුළුවන්.                            |
| Root span                 | The span at the very top. It has no parent, and stands for the whole request. | උඩින්ම තියෙන span එක. Parent කෙනෙක් නැහැ, මුළු request එකම ඒකෙන් කියවෙනවා.       |
| Waterfall diagram         | Shows the spans below each other, each from its start to its end.             | Spans එකකට යටින් එකක් පෙන්නනවා, හැම එකක්ම මුල ඉඳන් අගට.                         |
| Network time              | The time that a question and its answer are on their way.                     | ප්‍රශ්නයකුයි උත්තරයකුයි පාරේ තියෙන වෙලාව.                                        |
| Real User Monitoring      | Numbers that come from the pages of real visitors.                            | ඇත්තම මිනිස්සු බලන pages වලින් එන numbers.                                      |
| Self time                 | The part of a span that none of its children covers.                          | Span එකක, children කාගෙන්වත් වැහෙන්නේ නැති කොටස.                             |
| Gap                       | Time in a trace that no span explains.                                        | Trace එකක හිඩැසක්. ඒ වෙලාවේ මොකද වුණේ කියලා කිසිම span එකක නැහැ.               |
| Profiler                  | A tool that shows which function of a program needs how much time.            | Program එකක මොන function එකටද කොච්චර වෙලා යන්නේ කියලා පෙන්නන tool එකක්.       |
| Critical path             | The chain of spans that decides when everything’s finished.                   | ඔක්කොම ඉවර වෙන්නේ කවද්ද කියලා තීරණය කරන spans දාමය.                           |
| Parallel requests         | Requests that are on their way at the same time.                              | එකම වෙලාවේ පාරේ තියෙන requests.                                           |
| Bottleneck                | The slowest place, which everybody else has to wait for.                      | හෙමින්ම තැන. අනිත් හැමෝම ඒකට බලන් ඉන්න ඕනේ.                                    |
| Span status               | Says if a span ended with an error or not.                                    | Span එකක් error එකකින් ඉවර වුණාද නැද්ද කියලා කියනවා.                            |
| Span event                | A short note on a span, about one moment in it.                               | Span එකක එක මොහොතක් ගැන ලියපු පොඩි note එකක්.                                 |
| Retry                     | Another try after one that failed.                                            | Fail වුණාට පස්සේ ආයෙත් කරලා බලන එක.                                         |
| Span link                 | Ties a span to others, even in other traces, without being their child.       | Span එකක් අනිත් ඒවට ගැටගහනවා, වෙන traces වල වුණත්. ඒත් ඒවයේ child කෙනෙක් නෙවෙයි. |
| Context propagation       | Passing the trace ID on from one part to the next.                            | Trace ID එක එක කොටසකින් ඊළඟ කොටසට දෙන එක.                                  |
| Batch                     | Several pieces of work that are done in one go.                               | එක පාරින් කරන වැඩ කීපයක්.                                                    |
| Span name                 | Says what kind of work it is, and not which order it was.                     | මොන වගේ වැඩක්ද කියලා කියනවා, මොන order එකද කියලා නෙවෙයි.                      |
| Automatic instrumentation | A library makes the spans, and you don’t have to write them yourself.         | Spans හදන්නේ library එකක්, ඔයා ඒවා ලියන්න ඕනේ නැහැ.                          |
| Sampling                  | Keeping only some of the traces, because all of them would be too many.       | Traces ඔක්කොම වැඩියි නිසා, කොටසක් විතරක් තියාගන්න එක.                             |
| Clock skew                | The clocks of two computers don’t show the same time.                         | Computers දෙකක clocks වල එකම වෙලාව පෙන්නන්නේ නැති එක.                       |
| NTP                       | The Network Time Protocol. Computers use it to set their clocks.              | Network Time Protocol. Computers තමන්ගේ clocks හදාගන්නේ මේකෙන්.             |
| Monotonic clock           | A clock that only goes forward, and is good for measuring lengths.            | ඉස්සරහට විතරක් යන clock එකක්. දිග මනින්න හොඳයි.                                  |
| N+1 problem               | One question for the list, and then one more for each thing on it.            | List එකට එක ප්‍රශ්නයයි, ඊට පස්සේ ඒකේ හැම එකකටම තව එක ගාණේ.                   |
| Batching                  | Asking about many things in one question.                                     | දේවල් ගොඩක් ගැන එක ප්‍රශ්නෙකින් අහන එක.                                        |

## Message captions

| Message          | English                                              | සිංහල                                             |
| ---------------- | ---------------------------------------------------- | ------------------------------------------------ |
| order            | A bouquet of roses, please                           | Roses bouquet එකක් ඕනේ                            |
| ordered          | Your bouquet’s ordered                               | ඔයාගේ bouquet එක order කළා                       |
| ask-stock        | Are there any roses left?                            | Roses තව තියෙනවද?                                 |
| in-stock         | Yes, 57 of them                                      | ඔව්, 57ක් තියෙනවා                                   |
| ask-payment      | Please take the money                                | සල්ලි ගන්න                                          |
| paid             | It’s paid                                            | ගෙව්වා                                            |
| no-answer        | The bank doesn’t answer                              | Bank එකෙන් උත්තරයක් නැහැ                            |
| strip-order      | The strip for the whole order                        | මුළු order එකේ පටිය                                 |
| strip-stock      | The strip for checking the stock                     | Stock බලපු එකේ පටිය                                |
| strip-pay        | The strip for taking the money                       | සල්ලි ගත්ත එකේ පටිය                                  |
| who-asked-order  | This strip was asked for by Kai’s page               | මේ පටිය ඉල්ලුවේ Kai’s page                          |
| who-asked-stock  | This strip was asked for by the Order service        | මේ පටිය ඉල්ලුවේ Order service                       |
| who-asked-pay    | This one was asked for by the Order service, too     | මේකත් ඉල්ලුවේ Order service                         |
| strip-red        | The strip for the try that failed                    | Fail වුණ පාරේ පටිය                                 |
| strip-early      | A strip with a start that can’t be right             | පටන් ගත්ත වෙලාව හරි වෙන්න බැරි පටියක්                   |
| strip-leaf       | A strip for a single leaf                            | එක කොළේකට පටියක්                                   |
| strip-number     | A strip with the order’s number as its name          | Order number එකම නම විදිහට තියෙන පටියක්               |
| strip-tidy       | A strip with a good name, and the number as a detail | හොඳ නමක් තියෙන පටියක්, number එක විස්තර වල             |
| strip-rose       | One of 40 tiny strips                                | පොඩි පොඩි පටි 40න් එකක්                               |
| strip-roses      | One strip for all 40 roses                           | Roses 40ටම එක පටියක්                               |
| slip             | A bouquet to deliver, with the number of its trace   | ගෙනත් දෙන්න තියෙන bouquet එකක්, trace number එකත් එක්ක |
| three-slips      | Three orders, and the numbers of their traces        | Orders තුනක්, ඒවයේ trace numbers එක්ක               |
| strip-trip-alone | A strip for one trip. But whose is it?               | එක trip එකක පටිය. ඒත් කාගෙද?                       |
| strip-trip       | The strip for the trip, tied to three orders         | Trip එකේ පටිය, orders තුනකට ගැටගහලා                |
| one-rose         | Is there one rose?                                   | එක rose එකක් තියෙනවද?                              |
| one-yes          | Yes                                                  | ඔව්                                               |
| all-roses        | Are there 40 roses?                                  | Roses 40ක් තියෙනවද?                                |
| all-yes          | Yes, there are enough                                | ඔව්, ඇති වෙන්න තියෙනවා                               |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge            | English                  | සිංහල                     |
| ---------------- | ------------------------ | ------------------------ |
| too-slow         | 0.9 s! Why?              | 0.9 s! ඇයි ඒ?             |
| no-idea          | no idea                  | දන්නේ නැහැ                |
| flowers-03       | flowers there? 0.3 s     | මල් තියෙනවද? 0.3 s         |
| money-04         | taking the money: 0.4 s  | සල්ලි ගන්න: 0.4 s           |
| whole-07         | the whole order: 0.7 s   | මුළු order එක: 0.7 s       |
| 7-strips         | 7 strips for one order ✓ | එක order එකට පටි 7ක් ✓     |
| bouquet-ordered  | bouquet ordered ✓        | bouquet එක order කළා ✓   |
| which-where      | which one belongs where? | මේක අයිති කොහෙටද?          |
| page-asked       | Kai’s page asked me      | ඇහුවේ Kai’s page          |
| order-asked      | Order service asked me   | ඇහුවේ Order service       |
| order-asked-too  | Order service asked too  | මගෙනුත් Order service      |
| very-top         | I’m at the very top      | මම උඩින්ම                  |
| family-tree      | now it’s a family tree ✓ | දැන් පවුල් ගසක් ✓            |
| waited-09        | I waited 0.9 s           | මට 0.9 s ගියා             |
| only-07          | I only took 0.7 s        | මට ගියේ 0.7 s විතරයි        |
| whos-right       | who’s right?             | කවුද හරි?                  |
| own-strip        | my own strip: 0.9 s ✓    | මගේම පටිය: 0.9 s ✓        |
| network-drawing  | 0.2 s: network, drawing  | 0.2 s: network, අඳින එක   |
| still-waiting    | still waiting…           | තාම බලන් ඉන්නවා…           |
| mine-longest     | mine is the longest      | දිගම එක මගේ               |
| slow-one         | so it’s the slow one?    | එතකොට හෙමින් මේකද?         |
| only-waiting     | I’m only waiting         | මම බලන් ඉන්නවා විතරයි        |
| mine-03          | 0.3 s of it is mine      | ඒකෙන් 0.3 s මගේ           |
| mine-04          | 0.4 s of it is mine      | ඒකෙන් 0.4 s මගේ           |
| own-work         | own work: almost none ✓  | තමන්ගේ වැඩ: නැති තරම් ✓     |
| one-then-another | first one, then another  | එකක් ඉවරලා අනිත් එක         |
| both-at-once     | both at once ✓           | දෙකම එකපාර ✓             |
| twice-as-fast    | twice as fast!           | දෙගුණයක් ඉක්මන්!             |
| just-as-long     | just as long…            | කලින් වගේම…                |
| all-wait         | all wait for me          | හැමෝම ඉන්නේ මං එනකම්       |
| longest-counts   | the longest one counts ✓ | වැදගත් දිගම එක ✓           |
| faster-now       | now I’m faster ✓         | දැන් මම ඉක්මන් ✓            |
| that-was-quick   | that was quick! ✓        | ඒක ඉක්මන්! ✓               |
| bank-silent      | the bank’s silent ✗      | bank එක නිශ්ශබ්දයි ✗         |
| once-more        | I’ll try once more       | තව පාරක් බලනවා            |
| second-try       | second try: paid ✓       | දෙවෙනි පාර: ගෙව්වා ✓       |
| red-try          | a red try, order’s fine  | පාරක් රතුයි, order හොඳයි     |
| two-tries        | 2 tries, 2 strips ✓      | පාරවල් 2යි, පටි 2යි ✓        |
| 3-waiting        | 3 orders waiting         | orders 3ක් බලන් ඉන්නවා      |
| thanks-ordered   | thanks, ordered ✓        | ස්තූතියි, order කළා ✓        |
| one-trip         | 3 bouquets, one trip     | bouquets 3යි, trip එකයි    |
| whose-strip      | whose strip is this?     | මේ පටිය කාගෙද?            |
| number-on-slip   | a number on each slip ✓  | හැම තුණ්ඩුවකම number ✓      |
| tied-to-3        | tied to all 3 ✓          | තුනටම ගැටගැහුවා ✓          |
| trip-7           | Kai’s bouquet: trip 7 ✓  | Kai ගේ bouquet: trip 7 ✓ |
| every-leaf       | a strip for every leaf   | හැම කොළේටම පටියක්          |
| 200-strips       | 200 strips. Help!        | පටි 200ක්. අම්මෝ!           |
| name-number      | name: order 48213        | නම: order 48213          |
| 10000-names      | 10,000 different names   | වෙනස් නම් 10,000ක්          |
| only-slow        | only what can be slow ✓  | හෙමින් වෙන දේ විතරයි ✓       |
| name-kind        | name: check the stock ✓  | නම: stock බලනවා ✓        |
| number-detail    | number: in the details ✓ | number: විස්තර වල ✓        |
| 7-clear          | 7 strips, all clear ✓    | පටි 7යි, පැහැදිලියි ✓         |
| asked-50         | asked at 5.0 s           | ඇහුවේ 5.0 s ට             |
| started-48       | started at 4.8 s         | පටන් ගත්තේ 4.8 s ට         |
| before-asked     | answered before asked? ✗ | අහන්න කලින් උත්තර? ✗         |
| clock-slow       | my clock’s 0.2 s slow    | මගේ clock එක 0.2 s පහුයි   |
| length-03        | my length: 0.3 s ✓       | මගේ දිග: 0.3 s ✓          |
| length-04        | my length: 0.4 s ✓       | මගේ දිග: 0.4 s ✓          |
| moved            | moved into place ✓       | තැනට තල්ලු කළා ✓           |
| a-guess          | a guess, so careful      | අනුමානයක්, පරිස්සමින්          |
| clock-set        | clock set again ✓        | clock එක හැදුවා ✓         |
| in-order         | all in order ✓           | ඔක්කොම පිළිවෙලට ✓           |
| rose-1           | is there a rose? 1 of 40 | rose එකක්? 40න් 1          |
| 001-each         | 0.01 s each. Quick! ✓    | එකකට 0.01 s. ඉක්මන්! ✓     |
| no-slow          | no slow strip…           | හෙමින් පටියක් නැහැ…          |
| staircase        | a staircase: 0.6 s ✗     | පඩිපෙළක්: 0.6 s ✗          |
| 40-roses         | 40 roses? One question ✓ | roses 40ක්ම එකපාර ✓       |
| one-look         | one look, one answer ✓   | එක පාරයි, උත්තරේ එකයි ✓     |
| one-strip        | one strip: 0.02 s ✓      | එක පටියයි: 0.02 s ✓        |
| ordered-already  | ordered already? ✓       | දැනටමත් order කළාද? ✓     |
