# Availability and Reliability module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/availability-and-reliability/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [availability-and-reliability.md](availability-and-reliability.md).

---

## Main path

## What the words mean · වචන වල තේරුම

### 1. Open, but wrong · ඇරලා, ඒත් වැරදියි

**Watch:** Kai orders rye bread. The Front door is open, and passes the order on. The Order service answers at once (“here you are! ✓”). But it has mixed something up, and Kai gets white bread (“white bread?! ✗”). The Scoreboard only counts whether somebody answered (“answered: 100%”). So it looks as if everything’s fine. Then Mia changes the rule (“right bread: 95%”). Now you can see the problem. The mix-up is repaired, and Kai orders again (“rye bread ✓”).

**බලන්න:** Kai rye bread එකක් order කරනවා. Front door එක ඇරලා, order එක ඇතුළට යවනවා. Order service එක එවෙලේම උත්තර දෙනවා (“මෙන්න ගන්න! ✓”). ඒත් ඒකට මාරු වෙලා, Kai ට ලැබෙන්නේ සුදු පාන් (“සුදු පාන්?! ✗”). Scoreboard එක ගණන් කරන්නේ උත්තරයක් දුන්නද කියලා විතරයි (“උත්තර දුන්නා: 100%”). ඉතින් පේන්නේ ඔක්කොම හරි වගේ. ඊට පස්සේ Mia නීතිය වෙනස් කරනවා (“හරි පාන්: 95%”). දැන් ප්‍රශ්නය පේනවා. ඒක හදනවා, Kai ආයෙත් order කරනවා (“rye bread ✓”).

#### Beginner

**In simple words**

The bakery’s open. The light’s on, and the door goes ding! “One rye bread, please.” “Here you are!” But it’s a white one. Open? Yes! Right? No! A good bakery is open, and it gives you the bread you asked for. Every day, not only on Mondays.

**Like in real life**

A pen that you can always find, but that only writes sometimes.

**සරලව කිව්වොත්**

Bakery එක ඇරලා. Light එක පත්තු වෙලා, දොර ටිං ගානවා! “Rye bread එකක් දෙන්න.” “මෙන්න!” ඒත් ඒක සුදු පාන් එකක්. ඇරලාද? ඔව්! හරිද? නැහැ! හොඳ bakery එකක් ඇරලා තියෙනවා වගේම, ඔයා ඉල්ලපු පාන් එකම දෙනවා. සඳුදට විතරක් නෙවෙයි, හැමදාම.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඕනේ වෙලාවක හොයාගන්න පුළුවන්, ඒත් ලියවෙන්නේ සමහර වෙලාවට විතරක් වෙච්ච pen එකක්.

#### Advanced

**How it works**

- **The words overlap.** Taken strictly, available means that it does its agreed job successfully when somebody needs it (AWS docs). Then the wrong bread doesn’t count, either. But many people only check if something answers (general).
- **Reliable** means here: it does the right thing, whenever it’s needed, over time. If somebody uses one of the two words, ask what they count (general).
- **Was it the right answer?** Every system should care about that (SRE book, SLOs).
- **An answer isn’t always a good one.** Every 20th order got the wrong bread. All 1,000 orders were answered with 200, but only 950 were right (tried out).
- **The other way round works, too.** A shop that’s closed every night isn’t always available. But if it does everything right while it’s open, people rely on it (general).
- **The same percentage can feel different.** A few errors all the time, or everything gone at once: the number can be the same, but the damage isn’t (SRE book, risk). See step 7.

**Example**

_Answered, and right_

```
const orders = [
  { status: 200, want: "rye",
    got: "rye" },
  { status: 200, want: "rye",
    got: "white" },
];

const answered = orders.filter(
  (o) => o.status === 200);
const right = answered.filter(
  (o) => o.got === o.want);

answered.length; // 2
right.length;    // 1
```

**මෙය වැඩ කරන හැටි**

- **වචන දෙක එකක් උඩ එකක් වැටෙනවා:** හරියටම ගත්තොත්, available කියන්නේ කාටහරි ඕනේ වෙලාවට, කරන්න පොරොන්දු වෙච්ච වැඩේ හරියට කරන එක (AWS docs). එතකොට වැරදි පාන් එකත් ගණන් නැහැ. ඒත් හුඟක් අය බලන්නේ මොකක්හරි උත්තර දෙනවද කියලා විතරයි (general).
- **මෙතන reliable කියන්නේ:** ඕනේ වෙන හැම වෙලේම, කාලයක් තිස්සේ, හරි දේ කරන එක. කවුරුහරි මේ වචන දෙකෙන් එකක් කිව්වොත්, එයා ගණන් කරන්නේ මොනවද කියලා අහන්න (general).
- **උත්තරේ හරිද?** ඒක හැම system එකක්ම බලන්න ඕනේ දෙයක් (SRE book, SLOs).
- **උත්තරයක් ආවා කියලා ඒක හොඳ වෙන්නේ නැහැ:** Orders 20න් එකකට වැරදි පාන් ගියා. Orders 1,000ටම 200 කියලා උත්තර ආවා, ඒත් හරි ගියේ 950යි (try කරලා බැලුවා).
- **අනිත් පැත්තටත් එහෙමයි:** හැමදාම රෑට වහන shop එකක් හැම වෙලේම available නැහැ. ඒත් ඇරලා තියෙන වෙලාවට ඔක්කොම හරියට කරනවා නම්, මිනිස්සු ඒක විශ්වාස කරනවා (general).
- **එකම percentage එක වෙනස් විදිහට දැනෙන්න පුළුවන්:** හැම වෙලේම errors ටිකක්, නැත්නම් එකපාරටම ඔක්කොම නැති වෙන එක: ගාණ එකම වෙන්න පුළුවන්, ඒත් හානිය එකම නැහැ (SRE book, risk). 7 වෙනි step එක බලන්න.

**උදාහරණය**

_උත්තර දුන්න ඒවයි, හරි ඒවයි_

```
const orders = [
  { status: 200, want: "rye",
    got: "rye" },
  { status: 200, want: "rye",
    got: "white" },
];

const answered = orders.filter(
  (o) => o.status === 200);
const right = answered.filter(
  (o) => o.got === o.want);

answered.length; // 2
right.length;    // 1
```

_Words to know:_ Availability, Reliability · _Message:_ Here’s your… white bread

---

### 2. Counting the nines · Nines ගණන් කරමු

**Watch:** Mia wants to know how much trouble a percentage allows. The Scoreboard works it out for 30 days, one line at a time (“99%: 7 hours”, “99.9%: 43 minutes”, “99.99%: 4 minutes”). Then the Order service stops for a moment (“stopped ✗”), and Kai has to wait (“closed? How long?”). Ten minutes later, it’s back (“back after 10 min ✓”). That fits into three nines, but not into four (“99.98% this month”).

**බලන්න:** Percentage එකකින් කොච්චර කරදරයකට ඉඩ දෙනවද කියලා Mia ට දැනගන්න ඕනේ. Scoreboard එක දවස් 30කට ඒක එකින් එක හදනවා (“99%: පැය 7යි”, “99.9%: විනාඩි 43යි”, “99.99%: විනාඩි 4යි”). ඊට පස්සේ Order service එක ටිකකට නවතිනවා (“නැවතුණා ✗”), Kai ට ඉන්න වෙනවා (“වහලාද? කොච්චර?”). විනාඩි 10කින් ඒක ආපහු එනවා (“විනාඩි 10න් ආවා ✓”). ඒක nines තුනකට ඇති, හතරකට මදි (“මේ මාසේ: 99.98%”).

#### Beginner

**In simple words**

“We’re nearly always open!” says the baker. Nearly? How much is nearly? With two nines, the bakery may be shut for a whole school day each month. With three nines, for one long cartoon. With four nines, only for as long as you brush your teeth, twice.

**Like in real life**

“I’ll be there in a minute.” It helps to know which minute somebody means.

**සරලව කිව්වොත්**

“අපි හැමදාම වගේ ඇරලා!” කියලා baker කියනවා. වගේ? වගේ කියන්නේ කොච්චරද? Nines දෙකක් නම්, මාසෙකට මුළු ඉස්කෝලේ දවසක් වහන්න පුළුවන්. තුනක් නම්, දිග cartoon එකක් යන වෙලාවක්. හතරක් නම්, දෙපාරක් දත් මදින වෙලාව විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“විනාඩියෙන් එන්නම්.” කියන කෙනා කියන්නේ මොන විනාඩියද කියලා දැනගත්තොත් හොඳයි.

#### Advanced

**How it works**

- **What a percentage allows in 30 days** (worked out): 99% is 7.2 hours, 99.9% is 43.2 minutes, 99.99% is 4.3 minutes, and 99.999% is 26 seconds.
- **People count the nines.** 99% is “2 nines”, and 99.999% is “5 nines” (SRE book, SLOs).
- **Each nine is ten times stricter,** although the number hardly changes (SRE book, risk).
- **Always ask: in which time?** 43 minutes a month are about 8.8 hours a year. A yearly promise allows all of that on one day (worked out).
- **Four minutes are too short for people.** Until somebody has woken up and found the laptop, they’re gone. So four nines need machines that notice and act by themselves (general). See Health Checks.
- **Do planned breaks count?** Some leave them out. AWS advises against that, because customers may want to come at exactly that time (AWS docs).

**Example**

_How many minutes in 30 days?_

```
const minutes = (goal, days = 30) =>
  days * 24 * 60 * (1 - goal / 100);

minutes(99).toFixed(1);     // 432.0
minutes(99.9).toFixed(1);   // 43.2
minutes(99.99).toFixed(1);  // 4.3
minutes(99.999).toFixed(1); // 0.4
```

**මෙය වැඩ කරන හැටි**

- **දවස් 30කට percentage එකකින් ඉඩ දෙන ගාණ:** 99% කියන්නේ පැය 7.2යි, 99.9% විනාඩි 43.2යි, 99.99% විනාඩි 4.3යි, 99.999% තත්පර 26යි (ගණන් හදලා).
- **මිනිස්සු ගණන් කරන්නේ nines:** 99% කියන්නේ “2 nines”, 99.999% කියන්නේ “5 nines” (SRE book, SLOs).
- **හැම nine එකක්ම දහ ගුණයක් සැරයි:** ගාණ නම් වෙනස් වෙන්නේ පොඩ්ඩයි (SRE book, risk).
- **හැමදාම අහන්න: කොච්චර කාලයක් ඇතුළත?** මාසෙකට විනාඩි 43ක් කියන්නේ අවුරුද්දකට පැය 8.8ක් විතර. අවුරුද්දකට දෙන පොරොන්දුවකින්, ඒ ඔක්කොම එක දවසේ වෙන්නත් පුළුවන් (ගණන් හදලා).
- **මිනිස්සුන්ට විනාඩි හතරක් මදි:** කවුරුහරි ඇහැරිලා laptop එක හොයාගන්නකොට ඒක ඉවරයි. ඉතින් nines හතරකට, තනියම දැකලා තනියම වැඩ කරන machines ඕනේ (general). Health Checks බලන්න.
- **කලින් කියලා නවත්තන වෙලාව ගණන්ද?** සමහරු ඒක අතාරිනවා. එහෙම කරන්න එපා කියලා AWS කියනවා, customers ලාට එන්න ඕනේ හරියටම ඒ වෙලාවට වෙන්න පුළුවන් නිසා (AWS docs).

**උදාහරණය**

_දවස් 30කට විනාඩි කීයද?_

```
const minutes = (goal, days = 30) =>
  days * 24 * 60 * (1 - goal / 100);

minutes(99).toFixed(1);     // 432.0
minutes(99.9).toFixed(1);   // 43.2
minutes(99.99).toFixed(1);  // 4.3
minutes(99.999).toFixed(1); // 0.4
```

_Words to know:_ Nines, Downtime, Uptime · _Message:_ One rye bread, please

---

### 3. Ask the customers · Customers ලාගෙන් අහන්න

**Watch:** The Scoreboard asks the Front door if it’s open (“I’m open ✓”), and writes that down (“open: 100%”). At the same time, the Payment service is broken (“can’t take money ✗”). Kai can’t order anything (“order failed ✗”), but the Scoreboard still says 100%. So Mia has a better idea: the Front door reports how each order went (“good orders: 70%”). And an answer that takes forever isn’t a good one, either (“good and quick: 53%”). The Payment service is repaired (“works again ✓”), and Kai gets the bread (“ordered ✓”).

**බලන්න:** Scoreboard එක Front door එකෙන් ඇරලාද කියලා අහලා (“මම ඇරලා ✓”), ඒක ලියාගන්නවා (“ඇරලා: 100%”). ඒ වෙලාවෙම Payment service එක කැඩිලා (“සල්ලි ගන්න බැහැ ✗”). Kai ට මුකුත් order කරන්න බැහැ (“order එක fail ✗”), ඒත් Scoreboard එක තාම 100% කියනවා. ඉතින් Mia ට ඊට වඩා හොඳ අදහසක් එනවා: හැම order එකකටම මොකද වුණේ කියලා Front door එක කියනවා (“හොඳ orders: 70%”). හුඟක් වෙලා යන උත්තරයකුත් හොඳ එකක් නෙවෙයි (“හොඳයි, ඉක්මන්: 53%”). Payment service එක හදනවා (“ආයෙත් වැඩ ✓”), Kai ට පාන් ලැබෙනවා (“order කළා ✓”).

#### Beginner

**In simple words**

“Is the bakery all right?” “Of course!” says the baker, behind the counter. But outside, there are children without any bread, because the till’s stuck. Who should you ask? The children! Count how many go home with bread. Then you know.

**Like in real life**

A cook asks “Was it good?”, but looks at the plates. Empty ones don’t lie.

**සරලව කිව්වොත්**

“Bakery එකේ ඔක්කොම හරිද?” “ඔව් ඔව්!” කියලා counter එක පිටිපස්සේ ඉඳන් baker කියනවා. ඒත් සල්ලි ගන්න machine එක හිරවෙලා, එළියේ ළමයි පාන් නැතුව ඉන්නවා. අහන්න ඕනේ කාගෙන්ද? ළමයින්ගෙන්! පාන් අරන් ගෙදර යන ළමයි කීයද කියලා ගණන් කරන්න. එතකොට දන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“රසයිද?” කියලා උයන කෙනා අහනවා, ඒත් බලන්නේ පිඟන් දිහා. හිස් පිඟන් බොරු කියන්නේ නැහැ.

#### Advanced

**How it works**

- **SLI, a service level indicator,** is a number that says how good the service is, for example how many requests go well (SRE book, SLOs).
- **The simplest form:** good orders divided by all orders that make sense. Then you only have to say what “good” means (general).
- **What the wrong question hides:** paying was broken for 3 of 10 seconds, and slow for 2 more. The front page was up 100% of the time. But only 70% of the orders were answered well, and only 53% within a second (tried out).
- **Measure near the customer.** If you only measure at the server, you miss some of what goes wrong for people (SRE book, SLOs).
- **Not every error is yours.** Only well-formed requests count (SRE book, SLOs). An order for “minus three loaves” gets a 400, and that’s right. So it’s left out.
- **No average for speed.** An average hides the slow ones. Count how many are quick enough (SRE book, SLOs). See Timeout Handling.

**Example**

_Good orders, out of all that make sense_

```
const valid = (o) => o.status !== 400;
const good = (o) =>
  o.status === 200 && o.ms <= 1000;

function sli(orders) {
  const all = orders.filter(valid);
  const ok = all.filter(good);
  return ok.length / all.length;
}

sli([
  { status: 200, ms: 90 },   // good
  { status: 200, ms: 120 },  // good
  { status: 200, ms: 4000 }, // slow
  { status: 500, ms: 20 },   // error
  { status: 400, ms: 15 },   // skip
]); // 0.5
```

**මෙය වැඩ කරන හැටි**

- **SLI එකක් (service level indicator):** Service එක කොච්චර හොඳද කියලා කියන ගාණක්, requests කීයක් හරි යනවද වගේ (SRE book, SLOs).
- **ලේසිම විදිහ:** හොඳ orders ගාණ, තේරුමක් තියෙන orders ඔක්කොගෙන් බෙදන්න. එතකොට කියන්න ඕනේ “හොඳ” කියන්නේ මොකක්ද කියලා විතරයි (general).
- **වැරදි ප්‍රශ්නෙකින් හැංගෙන දේ:** තත්පර 10න් 3ක් ගෙවන එක කැඩිලා, තව 2ක් හෙමින්. මුල් page එක 100%ක් වැඩ. ඒත් හොඳට උත්තර ආවේ orders වලින් 70%කට, තත්පරයක් ඇතුළත ආවේ 53%කට විතරයි (try කරලා බැලුවා).
- **Customer ට ළඟින් මනින්න:** Server එකෙන් විතරක් මැන්නොත්, මිනිස්සුන්ට වරදින සමහර දේවල් පේන්නේ නැහැ (SRE book, SLOs).
- **හැම error එකක්ම ඔයාගේ නෙවෙයි:** ගණන් ගන්නේ හරියට හදපු requests විතරයි (SRE book, SLOs). “පාන් ඍණ තුනක්” කියන order එකකට 400 එකක් යනවා, ඒක හරි. ඉතින් ඒක ගණන් ගන්නේ නැහැ.
- **වේගෙට average එකක් එපා:** Average එකකින් හෙමින් ඒවා හැංගෙනවා. ඇති තරම් ඉක්මන් ඒවා කීයද කියලා ගණන් කරන්න (SRE book, SLOs). Timeout Handling බලන්න.

**උදාහරණය**

_තේරුමක් තියෙන ඒවායින් හොඳ orders_

```
const valid = (o) => o.status !== 400;
const good = (o) =>
  o.status === 200 && o.ms <= 1000;

function sli(orders) {
  const all = orders.filter(valid);
  const ok = all.filter(good);
  return ok.length / all.length;
}

sli([
  { status: 200, ms: 90 },   // good
  { status: 200, ms: 120 },  // good
  { status: 200, ms: 4000 }, // slow
  { status: 500, ms: 20 },   // error
  { status: 400, ms: 15 },   // skip
]); // 0.5
```

_Words to know:_ SLI (service level indicator), Uptime check · _Message:_ This order went wrong

---

## Making a promise · පොරොන්දුවක් දෙන එක

### 4. A goal and a contract · Goal එකයි, contract එකයි

**Watch:** Mia writes two numbers on the Scoreboard. The first one is only for the team (“our goal: 99.9%”). The second one is for the customers, and it’s a bit lower (“our promise: 99.5%”). In the third week, some orders go wrong (“some orders fail…”). The Scoreboard reports it (“99.7%: under our goal”). The promise isn’t broken yet, so there’s still time, and the Order service is repaired (“repaired ✓”). Without that gap, Kai would have been the first to notice. Now it’s a normal day for Kai (“ordered ✓”).

**බලන්න:** Mia Scoreboard එකේ ගණන් දෙකක් ලියනවා. පළවෙනි එක team එකට විතරයි (“අපේ goal එක: 99.9%”). දෙවෙනි එක customers ලාට, ඒක ටිකක් අඩුයි (“පොරොන්දුව: 99.5%”). තුන්වෙනි සතියේ orders ටිකක් වරදිනවා (“orders ටිකක් fail…”). Scoreboard එක ඒක කියනවා (“99.7%: goal එකට අඩුයි”). පොරොන්දුව තාම කැඩිලා නැහැ, ඉතින් තව වෙලාව තියෙනවා, Order service එක හදනවා (“හැදුවා ✓”). ඒ පරතරේ නැත්නම්, මුලින්ම දැනගන්නේ Kai. දැන් Kai ට ඒක සාමාන්‍ය දවසක් (“order කළා ✓”).

#### Beginner

**In simple words**

The baker tells everybody: “Your bread’s ready at eight. If not, you get a bun for free!” But in the kitchen, it says: “Ready at half past seven!” Why? So that there’s time if something goes wrong. The kitchen has a goal. The customers have a promise. And the bun is for when the promise breaks.

**Like in real life**

You tell Grandma that you’ll be there at three, but plan to be there at a quarter to.

**සරලව කිව්වොත්**

Baker හැමෝටම කියනවා: “ඔයාගේ පාන් අටට ලෑස්තියි. නැත්නම් bun එකක් නිකන්ම දෙනවා!” ඒත් කුස්සියේ ලියලා තියෙන්නේ: “හතහමාරට ලෑස්ති වෙන්න ඕනේ!” ඇයි? මොකක්හරි වැරදුණොත් වෙලාව තියෙන්න. කුස්සියට goal එකක් තියෙනවා. Customers ලාට පොරොන්දුවක් තියෙනවා. Bun එක පොරොන්දුව කැඩුණොත් දෙන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ආච්චිට තුනට එනවා කියනවා, ඒත් තුනට කාලකට කලින් යන්න හිතාගෙන ඉන්නවා.

#### Advanced

**How it works**

- **SLO, a service level objective,** is the goal for an SLI. It should also say how it’s measured (SRE book, SLOs).
- **SLA, a service level agreement,** is a contract with the customers, and it says what happens if you miss it. Nothing happens? Then it’s probably an SLO (SRE book, SLOs).
- **Keep a gap.** A stricter goal inside gives you time to react before the promise breaks (SRE book, SLOs).
- **A real contract:** Amazon promises 99.99% a month for servers that are spread over at least two data centre zones. Below that, you get 10% of the bill back as credit, below 99% it’s 30%, and below 95% it’s all of it. And you have to ask for it (AWS SLA, read on 27 December 2026).
- **It isn’t more than that.** The credit is the only thing you get (AWS SLA). Nobody pays for the bread that you couldn’t sell.
- **Don’t be much better than your goal.** People get used to it, and rely on more than you’ve promised (SRE book, SLOs).

**Example**

_What to do between the goal and the promise_

```
const goal = 99.9;    // SLO, for us
const promise = 99.5; // SLA, contract

function whatNow(sli) {
  if (sli >= goal) return "all good";
  if (sli >= promise)
    return "repair it now";
  return "repair, and pay back";
}

whatNow(99.95); // all good
whatNow(99.7); // repair it now
whatNow(99.1); // repair, and pay back
```

**මෙය වැඩ කරන හැටි**

- **SLO එකක් (service level objective):** SLI එකකට තියෙන goal එක. ඒක මනින්නේ කොහොමද කියලත් කියන්න ඕනේ (SRE book, SLOs).
- **SLA එකක් (service level agreement):** Customers ලා එක්ක තියෙන contract එකක්, ඒක කැඩුණොත් වෙන දේ කියනවා. මුකුත් වෙන්නේ නැද්ද? එහෙනම් ඒක SLO එකක් වෙන්න ඇති (SRE book, SLOs).
- **පරතරයක් තියාගන්න:** ඇතුළේ තියෙන goal එක සැර නම්, පොරොන්දුව කැඩෙන්න කලින් මොකක්හරි කරන්න වෙලාව තියෙනවා (SRE book, SLOs).
- **ඇත්ත contract එකක්:** අඩුම ගානේ data centre zones දෙකක තියෙන servers වලට, Amazon මාසෙකට 99.99%ක් පොරොන්දු වෙනවා. ඊට අඩු වුණොත් bill එකෙන් 10%ක් credit විදිහට ලැබෙනවා, 99%ට අඩු නම් 30%ක්, 95%ට අඩු නම් ඔක්කොම. ඒත් ඒක ඔයා ඉල්ලන්න ඕනේ (AWS SLA, 2026 දෙසැම්බර් 27 කියෙව්වේ).
- **ඊට වඩා දෙයක් නැහැ:** ලැබෙන්නේ ඒ credit එක විතරයි (AWS SLA). විකුණන්න බැරි වෙච්ච පාන් වලට කවුරුත් ගෙවන්නේ නැහැ.
- **Goal එකට වඩා හුඟක් හොඳ වෙන්න එපා:** මිනිස්සු ඒකට පුරුදු වෙලා, ඔයා පොරොන්දු වුණාට වඩා වැඩියෙන් බලාපොරොත්තු වෙනවා (SRE book, SLOs).

**උදාහරණය**

_Goal එකයි පොරොන්දුවයි අතර කරන දේ_

```
const goal = 99.9;    // SLO, for us
const promise = 99.5; // SLA, contract

function whatNow(sli) {
  if (sli >= goal) return "all good";
  if (sli >= promise)
    return "repair it now";
  return "repair, and pay back";
}

whatNow(99.95); // all good
whatNow(99.7); // repair it now
whatNow(99.1); // repair, and pay back
```

_Words to know:_ SLO (service level objective), SLA (service level agreement), Service credit · _Message:_ This order went wrong

---

### 5. A budget for mistakes · වැරදි වලට budget එකක්

**Watch:** Of a million orders, 99.9% have to go well. So 1,000 may go wrong, and the Scoreboard shows them as a budget (“1,000 mistakes left”). Mia wants to bring out something new, and there’s enough left (“new: birthday cakes!”). A few orders go wrong at first (“try again, please”), and that costs something (“800 mistakes left”). That’s all right, because that’s what the budget is for. Kai tries again, and gets a cake (“birthday cake ✓”).

**බලන්න:** Orders මිලියනයකින් 99.9%ක් හරි යන්න ඕනේ. ඉතින් 1,000ක් වරදින්න පුළුවන්, Scoreboard එක ඒක budget එකක් විදිහට පෙන්නනවා (“වැරදි 1,000ක් ඉතුරුයි”). Mia ට අලුත් දෙයක් දාන්න ඕනේ, ඒකට ඇති තරම් ඉතුරුයි (“අලුත්: birthday cakes!”). මුලින් orders ටිකක් වරදිනවා (“ආයෙත් try කරන්න”), ඒකට ගෙවන්න වෙනවා (“වැරදි 800ක් ඉතුරුයි”). ඒකට කමක් නැහැ, budget එක තියෙන්නේ ඒකටනේ. Kai ආයෙත් try කරලා cake එකක් ගන්නවා (“birthday cake ✓”).

#### Beginner

**In simple words**

A baker who never wants to burn anything only ever bakes the same bread. How boring! So the baker gets ten biscuits a week that may go wrong. Now you can try something out. Star biscuits! Two are burnt, eight are left. And when they’re all gone, you only bake what you know, until next week.

**Like in real life**

A drawing pad with plenty of pages. You dare to draw more than on your very last sheet.

**සරලව කිව්වොත්**

කවදාවත් මුකුත් පුච්චගන්න අකමැති baker කෙනෙක් හැමදාම හදන්නේ එකම පාන් එක. මාර bore නේ! ඉතින් සතියකට biscuits දහයක් වරදින්න පුළුවන් කියලා baker ට කියනවා. දැන් අලුත් දෙයක් try කරන්න පුළුවන්. තරු biscuits! දෙකක් පිච්චුණා, අටක් ඉතුරුයි. ඔක්කොම ඉවර වුණාම, ඊළඟ සතිය වෙනකම් හදන්නේ දන්න ඒවා විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කොළ ගොඩක් තියෙන drawing book එකක්. අන්තිම කොළේට වඩා බය නැතුව අඳිනවා.

#### Advanced

**How it works**

- **The error budget is what your goal leaves over:** 100% minus the SLO. With 99.9%, that’s 0.1%. Of a million orders, that’s 1,000 (SRE workbook).
- **100% is probably never the right goal.** You can’t reach it, and it’s more than most people want or notice (SRE book, risk).
- **It ends an old quarrel.** Some want new things, and others want peace and quiet. As long as there’s budget, new things may come out (SRE book, risk).
- **Watch how fast it goes.** If 5% of the orders fail, that’s 50 times too fast. A budget for 30 days is then gone after 14.4 hours. That’s called the burn rate (worked out).
- **Bad luck counts, too.** A network failure also uses up the budget (SRE book, risk). But what follows may depend on whose fault it was (SRE workbook).
- **Agree beforehand** on what happens when it’s used up. In the middle of an outage, it’s too late for that (general).

**Example**

_The budget, and how fast it goes_

```
const orders = 1_000_000; // 30 days
const goal = 0.999;
const allowed = 1 - goal;

// the budget
Math.round(orders * allowed); // 1000

// 5% are failing now: hours left?
const burn = 0.05 / allowed;
burn.toFixed(0);              // 50
(30 * 24 / burn).toFixed(1); // 14.4
```

**මෙය වැඩ කරන හැටි**

- **Error budget එක කියන්නේ goal එකෙන් ඉතුරු වෙන ගාණ:** 100%න් SLO එක අඩු කරන්න. 99.9% නම් 0.1%යි. Orders මිලියනයකින් ඒක 1,000ක් (SRE workbook).
- **100% කියන්නේ හරි goal එකක් වෙන්නේ නැති තරම්:** ඒකට ළඟා වෙන්න බැහැ, හුඟක් අයට ඕනේ වෙන හරි දැනෙන හරි ගාණටත් වඩා වැඩියි (SRE book, risk).
- **පරණ රණ්ඩුවක් ඉවර කරනවා:** සමහරුන්ට ඕනේ අලුත් දේවල්, අනිත් අයට ඕනේ කරදරයක් නැතුව ඉන්න. Budget එකේ ඉතුරු තියෙනකම් අලුත් දේවල් දාන්න පුළුවන් (SRE book, risk).
- **ඒක ඉවර වෙන වේගෙ බලන්න:** Orders වලින් 5%ක් fail වෙනවා නම්, ඒක 50 ගුණයක් වේග වැඩියි. දවස් 30කට තියෙන budget එකක් පැය 14.4න් ඉවරයි. ඒකට burn rate කියනවා (ගණන් හදලා).
- **අවාසනාවත් ගණන්:** Network එකක් කැඩුණත් budget එක අඩු වෙනවා (SRE book, risk). ඒත් ඊට පස්සේ කරන දේ, කාගේ වැරැද්දද කියන එකෙන් වෙනස් වෙන්න පුළුවන් (SRE workbook).
- **කලින්ම කතා වෙලා තියාගන්න:** ඒක ඉවර වුණාම කරන්නේ මොකක්ද කියලා. ඔක්කොම නැවතිලා තියෙන වෙලාවක ඒක කතා කරන්න පරක්කු වැඩියි (general).

**උදාහරණය**

_Budget එකයි, ඒක ඉවර වෙන වේගෙයි_

```
const orders = 1_000_000; // 30 days
const goal = 0.999;
const allowed = 1 - goal;

// the budget
Math.round(orders * allowed); // 1000

// 5% are failing now: hours left?
const burn = 0.05 / allowed;
burn.toFixed(0);              // 50
(30 * 24 / burn).toFixed(1); // 14.4
```

_Words to know:_ Error budget, Burn rate, SLO (service level objective) · _Message:_ One birthday cake, please

---

## Changing the number · ගාණ වෙනස් කරන එක

### 6. In a row, or side by side · පේළියටද, පැත්තෙන් පැත්තටද?

**Watch:** For an order, everything has to work: the Order service, the Orders DB and the Payment service (“99%”). But the Scoreboard shows less (“together: 97%”). Then the Payment service fails (“not now ✗”), and Kai gets nothing (“order failed ✗”). So Mia allows a second way to pay (“or pay at the counter”). The Payment service fails again. But now, Kai gets bread all the same (“ordered, pay later ✓”), and the number goes up (“together: 98%”).

**බලන්න:** Order එකකට ඔක්කොම වැඩ කරන්න ඕනේ: Order service එක, Orders DB එක, Payment service එක (“99%”). ඒත් Scoreboard එක පෙන්නන්නේ ඊට අඩුවෙන් (“එකට: 97%”). ඊට පස්සේ Payment service එක fail වෙනවා (“දැන් බැහැ ✗”), Kai ට මුකුත් නැහැ (“order එක fail ✗”). ඉතින් Mia ගෙවන්න දෙවෙනි විදිහකුත් දෙනවා (“counter එකේ ගෙවන්නත්”). Payment service එක ආයෙත් fail වෙනවා. ඒත් දැන් Kai ට කොහොමත් පාන් ලැබෙනවා (“ගෙවන්නේ පස්සේ ✓”), ගාණත් උඩ යනවා (“එකට: 98%”).

#### Beginner

**In simple words**

For bread, you need flour and water and an oven. If only one of them’s missing, there’s no bread. That’s “in a row”. And how do you pay? With a card or with coins. If the card doesn’t work, you take the coins. That’s “side by side”. “And” makes it harder. “Or” makes it easier.

**Like in real life**

A chain breaks at its weakest link. But with two ropes, one may tear.

**සරලව කිව්වොත්**

පාන් වලට පිටියි, වතුරයි, oven එකයි ඕනේ. එකක් නැති වුණත් පාන් නැහැ. ඒ තමයි “පේළියට”. සල්ලි ගෙවන්නේ කොහොමද? Card එකෙන්, නැත්නම් කාසි වලින්. Card එක වැඩ නැත්නම් කාසි ගන්නවා. ඒ තමයි “පැත්තෙන් පැත්තට”. “එකයි අනිකයි” කියන එකෙන් අමාරු වෙනවා. “එකක් හරි” කියන එකෙන් ලේසි වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දම්වැලක් කැඩෙන්නේ දුර්වලම පුරුකෙන්. ඒත් කඹ දෙකක් තියෙනවා නම්, එකක් කැඩුණට කමක් නැහැ.

#### Advanced

**How it works**

- **In a row, you multiply** (AWS docs). Three parts with 99% each make 97.03%. Measured: 97.0% in one run, 96.9% in the other (tried out).
- **Side by side, you multiply the failures** (AWS docs). Two with 99% each, and one is enough: 1% of 1%, so 99.99%. Measured: 1 of 20,000 failed in one run, and none in the other (tried out).
- **But only if they’re independent** (AWS docs). If the same thing broke both, the second one didn’t help at all: 99.1% and 99.0% (tried out). The same power, the same update, the same mistake: then two count as one. See Redundancy.
- **Hard or soft?** What you can’t do without is a hard dependency. If your program can get around the failure, it’s a soft one (AWS docs).
- **So make hard ones soft.** If paying can wait, it isn’t in the row any more. That’s often cheaper than a spare (general). See Graceful Degradation.

**Example**

_All of them, or one of them_

```
const row = (...parts) =>
  parts.reduce((a, p) => a * p, 1);
const side = (...parts) =>
  1 - row(...parts.map((p) => 1 - p));

row(0.99, 0.99, 0.99).toFixed(4);
// 0.9703
side(0.99, 0.99).toFixed(4);
// 0.9999

const pay = side(0.99, 0.99);
row(0.99, 0.99, pay).toFixed(4);
// 0.9800
```

**මෙය වැඩ කරන හැටි**

- **පේළියට නම්, ගුණ කරනවා:** 99% ඒවා තුනක් එකට ගත්තම 97.03%යි (AWS docs). මැන්නම: එක පාරක 97.0%, අනිත් පාර 96.9% (try කරලා බැලුවා).
- **පැත්තෙන් පැත්තට නම්, ගුණ කරන්නේ fail වෙන ගාණ:** 99% ඒවා දෙකයි, එකක් ඇති: 1%න් 1%ක්, ඉතින් 99.99%යි (AWS docs). මැන්නම: එක පාරක 20,000න් 1ක් fail වුණා, අනිත් පාර එකක්වත් නැහැ (try කරලා බැලුවා).
- **ඒත් එකිනෙකට සම්බන්ධයක් නැත්නම් විතරයි:** එහෙම නැත්නම් ඒ ගණන් හරි යන්නේ නැහැ (AWS docs). එකම දේකින් දෙකම කැඩුණම, දෙවෙනි එකෙන් කිසිම වැඩක් වුණේ නැහැ: 99.1%යි 99.0%යි (try කරලා බැලුවා). එකම current එක, එකම update එක, එකම වැරැද්ද: එතකොට දෙකක් ගණන් එකක් විදිහට. Redundancy බලන්න.
- **Hard ද, soft ද?** නැතුවම බැරි දේ hard dependency එකක්. ඒක fail වුණත් ඔයාගේ program එකට වෙන විදිහක් තියෙනවා නම්, ඒක soft එකක් (AWS docs).
- **ඉතින් hard ඒවා soft කරන්න:** ගෙවන එක පස්සට දාන්න පුළුවන් නම්, ඒක තවත් පේළියේ නැහැ. ගොඩක් වෙලාවට ඒක තව එකක් ගන්නවට වඩා ලාබයි (general). Graceful Degradation බලන්න.

**උදාහරණය**

_ඔක්කොම, නැත්නම් එකක් හරි_

```
const row = (...parts) =>
  parts.reduce((a, p) => a * p, 1);
const side = (...parts) =>
  1 - row(...parts.map((p) => 1 - p));

row(0.99, 0.99, 0.99).toFixed(4);
// 0.9703
side(0.99, 0.99).toFixed(4);
// 0.9999

const pay = side(0.99, 0.99);
row(0.99, 0.99, pay).toFixed(4);
// 0.9800
```

_Words to know:_ Hard dependency, Soft dependency, Independent failures · _Message:_ I can’t take any money now

---

### 7. Break less, or mend faster · අඩුවෙන් කැඩෙනවද, ඉක්මනට හදනවද?

**Watch:** Once a month, the Order service stops (“stopped ✗”). Somebody has to notice, find out why, and repair it, and that takes an hour (“60 minutes gone”). Kai’s long gone by then (“I’ll go elsewhere ✗”). Mia thinks about it. Stopping less often would be good, but difficult. So Mia makes the way back shorter, with an alarm and a button for the old version (“back to yesterday’s”). Next month, it stops again (“stopped again ✗”). But this time, only ten minutes are gone (“10 minutes gone”), and Kai waits that long (“ordered ✓”).

**බලන්න:** මාසෙකට සැරයක් Order service එක නවතිනවා (“නැවතුණා ✗”). කවුරුහරි ඒක දැකලා, හේතුව හොයලා, හදන්න ඕනේ, ඒකට පැයක් යනවා (“විනාඩි 60ක් ගියා”). ඒ වෙනකොට Kai ගිහින් (“වෙන තැනකට යනවා ✗”). Mia ඒ ගැන හිතනවා. අඩුවෙන් නවතිනවා නම් හොඳයි, ඒත් ඒක අමාරුයි. ඉතින් Mia ආපහු එන පාර කෙටි කරනවා, alarm එකකුයි, පරණ version එකට යන button එකකුයි දාලා (“ඊයේ එකට ආපහු”). ඊළඟ මාසේ ඒක ආයෙත් නවතිනවා (“ආයෙත් නැවතුණා ✗”). ඒත් මේ පාර යන්නේ විනාඩි දහයයි (“විනාඩි 10ක් ගියා”), Kai එච්චර වෙලා ඉන්නවා (“order කළා ✓”).

#### Beginner

**In simple words**

Crash! The tray’s on the floor. You can learn to carry it better. That’s good, but one day, it’ll fall down again. So the baker also puts a brush and new dough right next to it. Sweep, roll, bake, done! Falling down is bad. Lying on the floor for a long time is worse.

**Like in real life**

A bicycle with a puncture. Good tyres help. And so does a repair kit in your bag.

**සරලව කිව්වොත්**

දඩාස්! Tray එක බිම. ඊට වඩා හොඳට අල්ලගන්න ඉගෙනගන්න පුළුවන්. ඒක හොඳයි, ඒත් දවසක ආයෙත් වැටෙනවා. ඉතින් baker ළඟින්ම brush එකකුයි අලුත් පිටියි තියාගන්නවා. අතුගාලා, හදලා, පුච්චලා, ඉවරයි! වැටෙන එක නරකයි. හුඟක් වෙලා බිම වැටිලා ඉන්න එක ඊටත් වඩා නරකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Puncture වෙච්ච bicycle එකක්. හොඳ tyres උදව් වෙනවා. Bag එකේ තියෙන repair kit එකත් එහෙමයි.

#### Advanced

**How it works**

- **Two numbers make the percentage:** how long it runs between two failures (MTBF), and how long it takes to get back (MTTR). An estimate: 150 days between failures and 1 hour to get back make 99.97% (AWS docs). That’s MTBF divided by MTBF plus MTTR.
- **For one failure in 30 days** (worked out): with 60 minutes for the repair, it’s 99.86%. With 10 minutes, it’s 99.98%.
- **Both ways help.** In 20 seconds, a server broke twice for 2 seconds: 80% of the orders worked. Broken only once, it was 90%. Broken twice, but mended in half a second, it was 95% (tried out).
- **The repair starts with noticing.** Then come finding the cause and repairing it. Often the last part is the shortest (general). See Health Checks.
- **First stop the damage, then look for the cause.** About 70% of Google’s outages come from changes (SRE workbook). So going back to yesterday’s version often helps.
- **Averages hide a lot.** Nine short outages and one long one have a nice average. The long one is what people remember (general).

**Example**

_One failure a month_

```
const up = (between, repair) =>
  100 * between / (between + repair);

const month = 30 * 24 * 60; // minutes

up(month, 60).toFixed(2);     // 99.86
up(month, 10).toFixed(2);     // 99.98
up(2 * month, 60).toFixed(2); // 99.93
// half as often, but just as long
```

**මෙය වැඩ කරන හැටි**

- **Percentage එක හැදෙන්නේ ගණන් දෙකකින්:** Fail දෙකක් අතර කොච්චර කල් දුවනවද (MTBF), ආපහු එන්න කොච්චර වෙලා යනවද (MTTR). දළ ගාණක්: දවස් 150කට සැරයක් fail වෙලා, ආපහු එන්න පැයක් ගියොත් 99.97%යි (AWS docs). ඒ කියන්නේ MTBF එක, MTBF එකයි MTTR එකයි එකතුවෙන් බෙදන එක.
- **දවස් 30කට එක fail එකකට:** හදන්න විනාඩි 60ක් ගියොත් 99.86%යි. විනාඩි 10ක් නම් 99.98%යි (ගණන් හදලා).
- **විදි දෙකෙන්ම උදව් වෙනවා:** තත්පර 20ක් ඇතුළත server එකක් තත්පර 2 ගාණේ දෙපාරක් කැඩුණා: orders වලින් 80%ක් හරි ගියා. එක පාරක් විතරක් නම් 90%ක්. දෙපාරක් කැඩිලා තත්පර බාගෙන් හැදුවම 95%ක් (try කරලා බැලුවා).
- **හදන එක පටන් ගන්නේ දකින එකෙන්:** ඊට පස්සේ හේතුව හොයලා හදනවා. ගොඩක් වෙලාවට කෙටිම කොටස අන්තිම එක (general). Health Checks බලන්න.
- **මුලින් හානිය නවත්තන්න, හේතුව හොයන්නේ පස්සේ:** Google එකේ outages වලින් 70%ක් විතර එන්නේ වෙනස්කම් නිසා (SRE workbook). ඉතින් ඊයේ version එකට ආපහු ගියාම හුඟක් වෙලාවට හරි යනවා.
- **Average වලින් හුඟක් දේවල් හැංගෙනවා:** කෙටි outages නවයකුයි දිග එකකුයි එකතු වුණාම ලස්සන average එකක් එනවා. මිනිස්සුන්ට මතක තියෙන්නේ දිග එක (general).

**උදාහරණය**

_මාසෙකට එක fail එකක්_

```
const up = (between, repair) =>
  100 * between / (between + repair);

const month = 30 * 24 * 60; // minutes

up(month, 60).toFixed(2);     // 99.86
up(month, 10).toFixed(2);     // 99.98
up(2 * month, 60).toFixed(2); // 99.93
// half as often, but just as long
```

_Words to know:_ MTBF (mean time between failures), MTTR (mean time to recover), Rollback · _Message:_ One rye bread, please

---

### 8. The price of one more nine · තව එක nine එකක මිල

**Watch:** Somebody would like four nines for everything (“99.99% for all?”). Then come the bills: a second Orders DB, and somebody who’s awake at night (“a spare, please”, “somebody at night, too”). And Kai? Kai’s phone has no signal in the lift, and doesn’t notice any difference (“no signal…”). So Mia chooses for each thing (“orders: 99.95%”, “cake photos: 99%”). Kai gets the bread (“ordered ✓”). One photo is missing, and that isn’t so bad.

**බලන්න:** කවුරුහරි ඔක්කොටම nines හතරක් ඉල්ලනවා (“ඔක්කොටම 99.99%ද?”). ඊට පස්සේ bills එනවා: දෙවෙනි Orders DB එකක්, රෑට ඇහැරලා ඉන්න කෙනෙක් (“තව එකක් ඕනේ”, “රෑටත් කෙනෙක් ඕනේ”). Kai? Lift එකේදී Kai ගේ phone එකට signal නැහැ, කිසිම වෙනසක් දැනෙන්නේ නැහැ (“signal නැහැ…”). ඉතින් Mia එක එක දේට වෙන වෙනම තෝරනවා (“orders: 99.95%”, “cake photos: 99%”). Kai ට පාන් ලැබෙනවා (“order කළා ✓”). එක photo එකක් නැහැ, ඒක එච්චර ලොකු දෙයක් නෙවෙයි.

#### Beginner

**In simple words**

The baker could buy a second oven. And a third one! And somebody who sits next to them all night. Then there’d always be bread. But one loaf would cost as much as a bicycle. So the baker asks: what’s really important? The bread! And the pretty picture in the window? If that’s missing for a day, nobody goes hungry.

**Like in real life**

You put on a helmet for riding a bike, not for reading a book.

**සරලව කිව්වොත්**

Baker ට දෙවෙනි oven එකක් ගන්න පුළුවන්. තුන්වෙනි එකකුත්! රෑ තිස්සේම ඒවා ළඟ ඉන්න කෙනෙක්වත් ගන්න පුළුවන්. එතකොට හැමදාම පාන් තියෙනවා. ඒත් පාන් ගෙඩියක් bicycle එකක් තරම් ගණන් වෙනවා. ඉතින් baker අහනවා: ඇත්තටම වැදගත් මොකක්ද? පාන්! Window එකේ තියෙන ලස්සන පින්තූරේ? ඒක දවසක් නැති වුණාට කාටවත් බඩගිනි වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Helmet එක දාන්නේ bicycle එක පදින්න, පොතක් කියවන්න නෙවෙයි.

#### Advanced

**How it works**

- **The cost doesn’t rise evenly.** One step up can cost a hundred times as much as the step before it (SRE book, risk).
- **What’s it worth?** A shop sells for 1,000,000 a year. From 99.9% to 99.99% is 0.09%, so about 900 a year. If the nine costs more, leave it (SRE book, risk).
- **People can’t feel everything.** With a phone that works 99% of the time, nobody can tell 99.99% from 99.999% (SRE book, risk).
- **Money isn’t everything.** Trust, safety and laws can be worth more than the sales you’d lose (general).
- **One goal for each thing people do** (general). Typical goals: 99.9% for tools inside a company, 99.95% for online shops, and 99.999% for cash machines (AWS docs).
- **Few goals, and loose at first.** It’s better to make a goal stricter later than to have to take it back (SRE book, SLOs).

**Example**

_What is one more nine worth?_

```
const worth = (sales, from, to) =>
  Math.round(sales * (to - from));

const sales = 1_000_000; // a year

worth(sales, 0.99, 0.999);    // 9000
worth(sales, 0.999, 0.9999);  // 900
worth(sales, 0.9999, 0.99999); // 90
// each nine costs more,
// and brings in less
```

**මෙය වැඩ කරන හැටි**

- **වියදම එක විදිහට වැඩි වෙන්නේ නැහැ:** එක පියවරකට ඊට කලින් පියවරට වඩා සිය ගුණයක් යන්න පුළුවන් (SRE book, risk).
- **ඒකෙන් ලැබෙන්නේ කීයද?** Shop එකක් අවුරුද්දකට 1,000,000ක් විකුණනවා. 99.9% ඉඳන් 99.99% වෙනකම් 0.09%යි, ඒ කියන්නේ අවුරුද්දකට 900ක් විතර. Nine එකට ඊට වඩා යනවා නම්, අතාරින්න (SRE book, risk).
- **මිනිස්සුන්ට ඔක්කොම දැනෙන්නේ නැහැ:** 99%ක් වැඩ කරන phone එකකින්, 99.99%යි 99.999%යි අතර වෙනස කාටවත් කියන්න බැහැ (SRE book, risk).
- **සල්ලි විතරක් නෙවෙයි:** විශ්වාසය, ආරක්ෂාව, නීති, මේවා නැති වෙන sales වලට වඩා වටින්න පුළුවන් (general).
- **මිනිස්සු කරන එක එක දේට වෙනම goal එකක් (general):** නිතර දකින goals: company එකක් ඇතුළේ tools වලට 99.9%, online shops වලට 99.95%, ATM වලට 99.999% (AWS docs).
- **Goals ටිකයි, මුලදී ලිහිල්:** Goal එකක් පස්සේ සැර කරන එක, ආපහු ගන්න වෙනවට වඩා හොඳයි (SRE book, SLOs).

**උදාහරණය**

_තව එක nine එකක වටිනාකම කීයද?_

```
const worth = (sales, from, to) =>
  Math.round(sales * (to - from));

const sales = 1_000_000; // a year

worth(sales, 0.99, 0.999);    // 9000
worth(sales, 0.999, 0.9999);  // 900
worth(sales, 0.9999, 0.99999); // 90
// each nine costs more,
// and brings in less
```

_Words to know:_ Nines, Diminishing returns, SLO (service level objective) · _Message:_ No photo right now

---

## Scenarios

## Scenario: Same outage, different hour · එකම outage එක, වෙන වෙලාවක

Twenty minutes at night, and twenty minutes in the morning rush.

රෑ විනාඩි විස්සකුයි, උදේ සෙනඟ වැඩි වෙලාවේ විනාඩි විස්සකුයි.

### 1. Twenty minutes at night · රෑ විනාඩි විස්සක්

**Watch:** It’s three o’clock in the morning. The Order service stops for 20 minutes (“stopped ✗”). Nearly everybody’s asleep (“zzz…”). The Scoreboard has two ways to count. By the clock, 20 minutes of the day are gone (“by the clock: 98.6%”). By orders, hardly anything happened (“by orders: 99.8%”).

**බලන්න:** පාන්දර තුනයි. Order service එක විනාඩි 20කට නවතිනවා (“නැවතුණා ✗”). හැමෝම වගේ නිදි (“zzz…”). Scoreboard එකට ගණන් කරන්න විදි දෙකක් තියෙනවා. ඔරලෝසුවෙන් බැලුවොත්, දවසෙන් විනාඩි 20ක් ගිහින් (“ඔරලෝසුවෙන්: 98.6%”). Orders වලින් බැලුවොත්, මුකුත් වුණේ නැති තරම් (“orders වලින්: 99.8%”).

#### Beginner

**In simple words**

The bakery’s door is stuck, at three o’clock at night. Outside, there’s one cat. It didn’t want any bread. In the morning, the door opens again, and nobody noticed a thing.

**Like in real life**

The swing’s broken, but it’s winter, and it’s raining. Nobody’s in the playground.

**සරලව කිව්වොත්**

Bakery එකේ දොර හිරවෙලා, රෑ තුනට. එළියේ ඉන්නේ පූසෙක් විතරයි. එයාට පාන් ඕනෙත් නැහැ. උදේට දොර ආයෙත් ඇරෙනවා, කවුරුත් මුකුත් දන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Swing එක කැඩිලා, ඒත් වහිනවා, සීතලයි. Playground එකේ කවුරුත් නැහැ.

#### Advanced

**How it works**

- **Two ways to count:** minutes that it worked, or requests that went well. Google counts requests, because some part of its services is always up somewhere in the world (SRE book, risk).
- **A day squeezed into 24 seconds,** with few orders at night and many in the morning: 20 minutes without an answer at 3 a.m. lost 2 of about 915 orders. That’s 99.8% by orders, and 98.6% by the clock (tried out).
- **At night, few orders say little.** If two of three fail, it looks terrible, but it’s two people (general). And with no requests at all, that time counts as 100% available (AWS docs).

**Example**

_By the clock, and by orders_

```
const day = 24 * 60; // minutes
const clock = (down) =>
  (100 * (1 - down / day)).toFixed(1);
const byOrders = (all, lost) =>
  (100 * (1 - lost / all)).toFixed(1);

clock(20);        // 98.6
byOrders(915, 2); // 99.8
```

**මෙය වැඩ කරන හැටි**

- **ගණන් කරන විදි දෙකක්:** වැඩ කරපු විනාඩි, නැත්නම් හරි ගිය requests. Google ගණන් කරන්නේ requests, මොකද ලෝකේ කොහේහරි ඒ services වලින් කොටසක් හැම වෙලේම වැඩ (SRE book, risk).
- **තත්පර 24කට හකුළපු දවසක්:** රෑට orders ටිකයි, උදේට ගොඩයි. පාන්දර 3ට විනාඩි 20ක් උත්තර නැති වුණාම, orders 915කින් විතර 2ක් නැති වුණා. Orders වලින් 99.8%, ඔරලෝසුවෙන් 98.6% (try කරලා බැලුවා).
- **රෑට orders ටිකකින් කියවෙන දේ අඩුයි:** තුනෙන් දෙකක් fail වුණාම හරි භයානක වගේ, ඒත් ඒ මිනිස්සු දෙන්නයි (general). Requests එකක්වත් නැත්නම්, ඒ වෙලාව 100% available විදිහට ගණන් (AWS docs).

**උදාහරණය**

_ඔරලෝසුවෙනුයි, orders වලිනුයි_

```
const day = 24 * 60; // minutes
const clock = (down) =>
  (100 * (1 - down / day)).toFixed(1);
const byOrders = (all, lost) =>
  (100 * (1 - lost / all)).toFixed(1);

clock(20);        // 98.6
byOrders(915, 2); // 99.8
```

_Words to know:_ Request-based SLI, Time-based SLI · _Message:_ This order went wrong

---

### 2. Twenty minutes in the rush · සෙනඟ වැඩි වෙලාවේ විනාඩි විස්සක්

**Watch:** The same again, but at eight in the morning, when everybody wants rolls (“everybody’s here!”). The Order service stops for 20 minutes (“stopped ✗”), and Kai goes to school without breakfast (“no rolls today ✗”). By the clock, it’s exactly the same as at night (“by the clock: 98.6%”). By orders, it isn’t (“by orders: 92.6%”).

**බලන්න:** ආයෙත් ඒකම, ඒත් උදේ අටට, හැමෝටම පාන් ඕනේ වෙලාවට (“හැමෝම ඇවිත්!”). Order service එක විනාඩි 20කට නවතිනවා (“නැවතුණා ✗”), Kai උදේට කන්නේ නැතුව ඉස්කෝලේ යනවා (“අද පාන් නැහැ ✗”). ඔරලෝසුවෙන් බැලුවොත් හරියටම රෑ වගේමයි (“ඔරලෝසුවෙන්: 98.6%”). Orders වලින් එහෙම නැහැ (“orders වලින්: 92.6%”).

#### Beginner

**In simple words**

The door’s stuck again. But now it’s breakfast time! Outside there’s a long line, and everybody’s hungry. It’s just as long as at night. But this time, it’s really bad.

**Like in real life**

The only toilet is locked for 20 minutes. During the lesson, or in the break? Ask the children which was worse.

**සරලව කිව්වොත්**

දොර ආයෙත් හිරවෙලා. ඒත් දැන් උදේ කෑම වෙලාව! එළියේ දිග queue එකක්, හැමෝටම බඩගිනියි. රෑ වගේම වෙලාවක් තමයි යන්නේ. ඒත් මේ පාර නම් ඇත්තටම නරකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තියෙන එකම toilet එක විනාඩි 20ක් lock වෙලා. පාඩම වෙලාවෙද, interval එකේද? නරකම කොයි එකද කියලා ළමයින්ගෙන් අහන්න.

#### Advanced

**How it works**

- **The same 20 minutes at 8 a.m.** lost 67 of 917 orders in one run, and 69 of 918 in the other. That’s 92.7% and 92.5% by orders, and still 98.6% by the clock (tried out).
- **So the clock can make things look better or worse than they were.** Orders show what people felt (general).
- **It helps with planning, too:** risky changes belong in quiet hours, if somebody’s awake to watch (general).
- **What if there are no requests,** as with a job that runs once a night? Then count the pieces of work that it got done (SRE book, risk).

**Example**

_The same 20 minutes, twice_

```
at night     915 orders,  2 lost
in the rush  917 orders, 67 lost

by the clock  98.6%  and  98.6%
by orders     99.8%  and  92.7%
```

**මෙය වැඩ කරන හැටි**

- **ඒ විනාඩි 20ම උදේ අටට:** එක පාරක orders 917න් 67ක් නැති වුණා, අනිත් පාර 918න් 69ක්. Orders වලින් 92.7%යි 92.5%යි, ඔරලෝසුවෙන් තාම 98.6% (try කරලා බැලුවා).
- **ඉතින් ඔරලෝසුවෙන් ඇත්තට වඩා හොඳට හරි නරකට හරි පේන්න පුළුවන්:** මිනිස්සුන්ට දැනුණු දේ orders වලින් පේනවා (general).
- **Plan කරන්නත් ඒක උදව් වෙනවා:** අවදානම් වෙනස්කම් කරන්නේ සෙනඟ අඩු වෙලාවට, බලාගන්න කෙනෙක් ඇහැරලා ඉන්නවා නම් (general).
- **Requests නැත්නම් මොකද?** රෑකට සැරයක් දුවන job එකක් වගේ. එතකොට ඒක ඉවර කරපු වැඩ කෑලි ගණන් කරන්න (SRE book, risk).

**උදාහරණය**

_ඒ විනාඩි 20ම, දෙපාරක්_

```
at night     915 orders,  2 lost
in the rush  917 orders, 67 lost

by the clock  98.6%  and  98.6%
by orders     99.8%  and  92.7%
```

_Words to know:_ Request-based SLI, Peak load · _Message:_ Sorry, something went wrong

---

## Scenario: The budget runs out · Budget එක ඉවර වෙනවා

A new version has a mistake in it. How much does it cost?

අලුත් version එකක වැරැද්දක් තියෙනවා. ඒකට කීයක් යනවද?

### 1. All at once, for everybody · එකපාරටම, හැමෝටම

**Watch:** The new Order service goes out to everybody on the same day (“new version for all!”). It has a mistake in it, and one order in 20 fails (“order failed ✗”). Nobody looks at the Scoreboard. After a day, it’s all gone (“budget: 0 left ✗”). So now there’s a rule: nothing new until it’s better (“only repairs now”).

**බලන්න:** අලුත් Order service එක එකම දවසේ හැමෝටම යනවා (“හැමෝටම අලුත් එක!”). ඒකේ වැරැද්දක් තියෙනවා, orders 20න් එකක් fail වෙනවා (“order එක fail ✗”). Scoreboard එක කවුරුත් බලන්නේ නැහැ. දවසකට පස්සේ ඔක්කොම ඉවරයි (“budget: ඉතුරු 0යි ✗”). ඉතින් දැන් නීතියක් තියෙනවා: හොඳ වෙනකම් අලුත් මුකුත් නැහැ (“දැන් හදන එක විතරයි”).

#### Beginner

**In simple words**

The baker tries out a new recipe, with all the dough at once. Oh dear, too much salt! All the biscuits that may go wrong this week are gone. “Stop!” says the baker. “First we’ll find out why. Then we’ll try something new.”

**Like in real life**

Your pocket money’s gone by Monday. No sweets until Saturday, but you still get a plaster if you fall over.

**සරලව කිව්වොත්**

Baker අලුත් recipe එකක් try කරනවා, තියෙන පිටි ඔක්කොම එකපාර දාලා. අයියෝ, ලුණු වැඩියි! මේ සතියේ වරදින්න පුළුවන් biscuits ඔක්කොම ඉවරයි. “නවත්තන්න!” කියලා baker කියනවා. “මුලින් ඇයි කියලා හොයමු. අලුත් දේවල් ඊට පස්සේ.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සඳුදා වෙනකොට pocket money ඉවරයි. සෙනසුරාදා වෙනකම් toffee නැහැ, ඒත් වැටුණොත් plaster එකක් නම් දෙනවා.

#### Advanced

**How it works**

- **How quickly it goes:** a million orders in 30 days are about 33,333 a day. If 5% of them fail for one day, that’s 1,667. The budget was 1,000 (worked out).
- **A rule that’s agreed beforehand:** in Google’s example, if the budget of the last four weeks is used up, nothing comes out except the most urgent repairs and security fixes (SRE workbook).
- **It isn’t a punishment.** It gives the team permission to work only on reliability (SRE workbook).
- **And afterwards, write down what happened.** In that example, a single outage that costs more than 20% of the budget is enough for that (SRE workbook).

**Example**

_A day with 5% errors_

```
const aDay = 1_000_000 / 30;
const failed =
  Math.round(aDay * 0.05);

const left = 1000 - failed;
const mayRelease = (kind) =>
  left > 0 || kind === "repair" ||
  kind === "security";

failed;                 // 1667
mayRelease("new cake"); // false
mayRelease("repair");   // true
```

**මෙය වැඩ කරන හැටි**

- **ඒක ඉවර වෙන වේගෙ:** දවස් 30කට orders මිලියනයක් කියන්නේ දවසකට 33,333ක් විතර. එක දවසක් 5%ක් fail වුණොත් 1,667යි. Budget එකේ තිබ්බේ 1,000යි (ගණන් හදලා).
- **කලින්ම කතා වෙච්ච නීතියක්:** Google එකේ උදාහරණේ, අන්තිම සති හතරේ budget එක ඉවර නම්, හදිසිම repairs වලටයි security fixes වලටයි ඇරෙන්න මුකුත් එළියට යන්නේ නැහැ (SRE workbook).
- **ඒක දඬුවමක් නෙවෙයි:** Reliability ගැන විතරක් වැඩ කරන්න team එකට අවසර දෙන එකක් (SRE workbook).
- **ඊට පස්සේ, වෙච්ච දේ ලියලා තියන්න:** ඒ උදාහරණේ, budget එකෙන් 20%කට වඩා කන එක outage එකක් ඒකට ඇති (SRE workbook).

**උදාහරණය**

_5%ක් errors තියෙන දවසක්_

```
const aDay = 1_000_000 / 30;
const failed =
  Math.round(aDay * 0.05);

const left = 1000 - failed;
const mayRelease = (kind) =>
  left > 0 || kind === "repair" ||
  kind === "security";

failed;                 // 1667
mayRelease("new cake"); // false
mayRelease("repair");   // true
```

_Words to know:_ Error budget policy, Release freeze · _Message:_ This order went wrong

---

### 2. First a small tray · මුලින් පොඩි tray එකක්

**Watch:** The next new version only goes to one customer in ten at first (“new version for 1 in 10”). It has a mistake, too (“try again, please”). But after an hour, the Scoreboard notices (“it’s going too fast!”). The Order service goes back to the old version (“back to yesterday’s ✓”). Kai can order again (“ordered ✓”), and nearly the whole budget is still there (“993 mistakes left”).

**බලන්න:** ඊළඟ අලුත් version එක මුලින් යන්නේ customers ලා දහදෙනෙක්ගෙන් එක්කෙනෙක්ට විතරයි (“10න් 1කට අලුත් එක”). ඒකෙත් වැරැද්දක් තියෙනවා (“ආයෙත් try කරන්න”). ඒත් පැයකින් Scoreboard එක ඒක දකිනවා (“වේගෙ වැඩියි!”). Order service එක පරණ version එකට ආපහු යනවා (“ඊයේ එකට ආවා ✓”). Kai ට ආයෙත් order කරන්න පුළුවන් (“order කළා ✓”), budget එක ඔක්කොම වගේ තාම තියෙනවා (“වැරදි 993ක් ඉතුරුයි”).

#### Beginner

**In simple words**

This time, the baker bakes only one small tray. And tastes one! Bah, salty. One tray is gone, but there’s lots of dough left. The next one tastes wonderful. Now for the big trays!

**Like in real life**

You put one toe in the water before you jump in.

**සරලව කිව්වොත්**

මේ පාර baker හදන්නේ පොඩි tray එකක් විතරයි. ඒකෙන් එකක් කාලා බලනවා! චික්, ලුණු වැඩියි. Tray එකක් ගියා, ඒත් පිටි ගොඩක් ඉතුරුයි. ඊළඟ එක මාර රසයි. දැන් ලොකු trays දාමු!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වතුරට පනින්න කලින් එක ඇඟිල්ලක් දාලා බලනවා.

#### Advanced

**How it works**

- **The same mistake, but smaller and shorter:** 1 in 10 customers, for one hour, with 5% errors. That’s about 7 orders instead of 1,667 (worked out).
- **Two things made it cheap:** few people had it, and somebody noticed quickly (general).
- **An alarm on the burn rate** calls you when the budget is going too fast. A single error doesn’t wake anybody up (general).
- **Trying something out on a few people first** is called canarying (SRE book, risk). It’ll have a lesson of its own.

**Example**

_All for a day, or a few for an hour_

```
const perHour = 1_000_000 / 30 / 24;

const lost = (share, hours) =>
  Math.round(
    perHour * hours * share * 0.05);

lost(1, 24);  // 1667  all, a day
lost(0.1, 1); // 7     a few, an hour
```

**මෙය වැඩ කරන හැටි**

- **එකම වැරැද්ද, ඒත් පොඩියට, ටික වෙලාවකට:** 10න් එක්කෙනෙක්ට, පැයක්, 5% errors. ඒ කියන්නේ orders 1,667ක් වෙනුවට 7ක් විතර (ගණන් හදලා).
- **ලාබ වුණේ දේවල් දෙකක් නිසා:** ඒක තිබ්බේ ටික දෙනෙක්ට, කවුරුහරි ඉක්මනට දැක්කා (general).
- **Burn rate එකට alarm එකක්:** Budget එක වේගෙන් ඉවර වෙනකොට ඒකෙන් ඔයාට කතා කරනවා. එක error එකකට කාවවත් ඇහැරවන්නේ නැහැ (general).
- **මුලින් ටික දෙනෙක් එක්ක try කරන එක:** ඒකට canarying කියනවා (SRE book, risk). ඒකට වෙනම lesson එකක් එනවා.

**උදාහරණය**

_දවසක් හැමෝටම, නැත්නම් පැයක් ටික දෙනෙක්ට_

```
const perHour = 1_000_000 / 30 / 24;

const lost = (share, hours) =>
  Math.round(
    perHour * hours * share * 0.05);

lost(1, 24);  // 1667  all, a day
lost(0.1, 1); // 7     a few, an hour
```

_Words to know:_ Canary release, Burn rate, Rollback · _Message:_ This order went wrong

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                  | සිංහල                                                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                   | Client                                                                                                                              |
| Simple summary    | The child at the counter. Is the right bread in the bag? That’s what counts.                                                                             | Counter එකේ ඉන්න ළමයා. Bag එකේ තියෙන්නේ හරි පාන් එකද? වැදගත් ඒක තමයි.                                                                      |
| Like in real life | Like somebody who looks into the bag before going home.                                                                                                  | ගෙදර යන්න කලින් bag එක ඇතුළ බලන කෙනෙක් වගේ.                                                                                              |
| What it does      | Sends Kai’s order; Shows what Kai really gets                                                                                                            | Kai ගේ order එක යවනවා; Kai ට ඇත්තටම ලැබෙන දේ පෙන්නනවා                                                                                 |
| Talks to          | Front door                                                                                                                                               | Front door                                                                                                                          |
| Technical summary | The shop’s page on Kai’s phone. Good or bad is decided here, not on the server.                                                                          | Kai ගේ phone එකේ තියෙන shop එකේ page එක. හොඳද නරකද කියලා තීරණය වෙන්නේ මෙතන, server එකේ නෙවෙයි.                                           |
| How it works      | It sends the order to the Front door, and shows the answer. For Kai, a wrong answer, a late one and none at all are all bad, whatever the server thinks. | Order එක Front door එකට යවලා, එන උත්තරේ පෙන්නනවා. Server එක මොනවා හිතුවත්, වැරදි උත්තරයක්, පරක්කු උත්තරයක්, උත්තරයක් නැති එක, මේ ඔක්කොම Kai ට නරකයි. |
| Responsibilities  | Send the order, with its order number; Show clearly if it went well or not                                                                               | Order number එකත් එක්ක order එක යවන්න; හරි ගියාද නැද්ද කියලා පැහැදිලිව පෙන්නන්න                                                                |
| Inputs            | Kai’s taps; Answers from the bakery                                                                                                                      | Kai ගේ taps; Bakery එකෙන් එන උත්තර                                                                                                    |
| Outputs           | Orders to the Front door                                                                                                                                 | Front door එකට orders                                                                                                               |
| Examples          | white bread?! ✗; ordered ✓                                                                                                                               | සුදු පාන්?! ✗; order කළා ✓                                                                                                             |
| Advantages        | The closest you can get to what people feel                                                                                                              | මිනිස්සුන්ට දැනෙන දේට ළඟම තැන                                                                                                            |
| Limitations       | Its own network can be worse than the bakery                                                                                                             | එයාගේ network එක bakery එකටත් වඩා නරක වෙන්න පුළුවන්                                                                                      |
| Technologies      | HTML, CSS and JavaScript                                                                                                                                 |                                                                                                                                     |

### Front door (door)

|                   | English                                                                                                                                                                                       | සිංහල                                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Load balancer                                                                                                                                                                                 | Load balancer                                                                                                                                             |
| Simple summary    | The door that goes ding! It sees everybody who comes in, and how they go out again.                                                                                                           | ටිං ගාන දොර! එන හැමෝවමත්, එයාලා ආපහු යන්නේ කොහොමද කියලත් දකිනවා.                                                                                                 |
| Like in real life | Like a neighbour who always knows who’s been to the shop.                                                                                                                                     | කඩේට ගියේ කවුද කියලා හැමදාම දන්න අල්ලපු ගෙදර කෙනෙක් වගේ.                                                                                                         |
| What it does      | Lets every order in; Tells the Scoreboard how it went                                                                                                                                         | හැම order එකක්ම ඇතුළට ගන්නවා; ඒකට මොකද වුණේ කියලා Scoreboard එකට කියනවා                                                                                         |
| Talks to          | Kai’s page; Scoreboard; Order service                                                                                                                                                         | Kai’s page; Scoreboard; Order service                                                                                                                     |
| Technical summary | Every order comes through here, so it’s a good place to count good and bad answers. It doesn’t see orders that got lost on the way to it.                                                     | හැම order එකක්ම යන්නේ මෙතනින්, ඉතින් හොඳ නරක උත්තර ගණන් කරන්න හොඳ තැනක්. මෙතනට එන අතරේ නැති වෙච්ච orders නම් පේන්නේ නැහැ.                                               |
| How it works      | It passes each order on, and notes the status and the time of each answer. It sends that to the Scoreboard. It can’t see if the bread is the right one: somebody has to check that behind it. | හැම order එකක්ම ඇතුළට යවලා, එන උත්තරේ status එකයි ගිය වෙලාවයි ලියාගන්නවා. ඒක Scoreboard එකට යවනවා. පාන් එක හරි එකද කියලා මෙතනට පේන්නේ නැහැ: ඒක පිටිපස්සේ කවුරුහරි බලන්න ඕනේ. |
| Responsibilities  | Pass on every order; Report the status and the time of each answer                                                                                                                            | හැම order එකක්ම යවන්න; හැම උත්තරේකම status එකයි වෙලාවයි කියන්න                                                                                                   |
| Inputs            | Orders from browsers; Answers from the Order service                                                                                                                                          | Browsers වලින් එන orders; Order service එකෙන් එන උත්තර                                                                                                        |
| Outputs           | Orders to the Order service; A line for the Scoreboard for each order                                                                                                                         | Order service එකට orders; හැම order එකකටම Scoreboard එකට පේළියක්                                                                                            |
| Examples          | I’m open ✓; cake photos: 99%                                                                                                                                                                  | මම ඇරලා ✓; cake photos: 99%                                                                                                                               |
| Advantages        | Counts every order, whichever part made the mistake                                                                                                                                           | වැරැද්ද කාගෙන් වුණත් හැම order එකක්ම ගණන් කරනවා                                                                                                                 |
| Limitations       | Doesn’t see what never arrives; An open door doesn’t mean fresh bread                                                                                                                         | කවදාවත් ආවේ නැති දේ පේන්නේ නැහැ; දොර ඇරලා කියලා පාන් අලුත් වෙන්නේ නැහැ                                                                                            |
| Technologies      | NGINX, HAProxy, A cloud load balancer                                                                                                                                                         |                                                                                                                                                           |

### Scoreboard (board)

|                   | English                                                                                                                                                                             | සිංහල                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Monitoring                                                                                                                                                                          | Monitoring                                                                                                                                                     |
| Simple summary    | The board on the wall, with a line for each child who went home with the right bread.                                                                                               | බිත්තියේ තියෙන board එක. හරි පාන් අරන් ගෙදර ගිය හැම ළමයෙක්ටම ඉරක් ගහනවා.                                                                                                 |
| Like in real life | Like the board at a football match, that shows everybody how it stands.                                                                                                             | Match එකක ලකුණු හැමෝටම පෙන්නන board එක වගේ.                                                                                                                       |
| What it does      | Counts good orders, and all orders; Shows how many mistakes are left                                                                                                                | හොඳ ordersයි, ඔක්කොම ordersයි ගණන් කරනවා; තව වැරදි කීයක් ඉතුරුද කියලා පෙන්නනවා                                                                                            |
| Talks to          | Front door                                                                                                                                                                          | Front door                                                                                                                                                     |
| Technical summary | Counts good orders and all orders, compares them with the goal, and shows how much of the error budget is left.                                                                     | හොඳ ordersයි ඔක්කොම ordersයි ගණන් කරලා, goal එකත් එක්ක බලලා, error budget එකෙන් කීයක් ඉතුරුද කියලා පෙන්නනවා.                                                                |
| How it works      | It adds up the reports of the last 30 days. Good orders divided by all orders is the SLI. Next to it stands the goal, the SLO. What’s left between the goal and 100% is the budget. | අන්තිම දවස් 30ට ආපු reports එකතු කරනවා. හොඳ orders ගාණ ඔක්කොම orders ගාණෙන් බෙදුවම SLI එක. ඒ ළඟින් goal එක, ඒ කියන්නේ SLO එක. Goal එකයි 100%යි අතර ඉතුරු වෙන එක තමයි budget එක. |
| Responsibilities  | Work out the SLI all the time; Compare it with the SLO; Call somebody when the budget is going too fast                                                                             | SLI එක දිගටම හදන්න; ඒක SLO එකත් එක්ක බලන්න; Budget එක වේගෙන් ඉවර වෙනවා නම් කාටහරි කතා කරන්න                                                                             |
| Inputs            | Reports from the Front door; The goal that the team has chosen                                                                                                                      | Front door එකෙන් එන reports; Team එක තෝරපු goal එක                                                                                                               |
| Outputs           | The SLI; The rest of the error budget; Alarms                                                                                                                                       | SLI එක; Error budget එකේ ඉතුරු ගාණ; Alarms                                                                                                                       |
| Examples          | good orders: 70%; 800 mistakes left                                                                                                                                                 | හොඳ orders: 70%; වැරදි 800ක් ඉතුරුයි                                                                                                                                |
| Advantages        | One number that everybody can talk about                                                                                                                                            | හැමෝටම කතා කරන්න පුළුවන් එක ගාණක්                                                                                                                                   |
| Limitations       | Only as good as the rule for what counts as good                                                                                                                                    | හොඳයි කියන්නේ මොකක්ද කියන නීතිය තරමටම විතරයි හොඳ                                                                                                                        |
| Technologies      | Prometheus, Grafana, A cloud’s monitoring service                                                                                                                                   |                                                                                                                                                                |

### Order service (orders)

|                   | English                                                                                                                                                                           | සිංහල                                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Backend service                                                                                                                                                                   | Backend service                                                                                                                                                    |
| Simple summary    | The baker, who puts everything together.                                                                                                                                          | ඔක්කොම එකතු කරලා හදන baker.                                                                                                                                          |
| Like in real life | Like a cook who needs flour, water and an oven.                                                                                                                                   | පිටියි, වතුරයි, oven එකයි ඕනේ වෙන උයන කෙනෙක් වගේ.                                                                                                                         |
| What it does      | Takes the order; Asks for the money, and writes the order down                                                                                                                    | Order එක ගන්නවා; සල්ලි ඉල්ලලා, order එක ලියනවා                                                                                                                          |
| Talks to          | Front door; Payment service; Orders DB                                                                                                                                            | Front door; Payment service; Orders DB                                                                                                                             |
| Technical summary | Needs the Orders DB and a way to pay. Everything it can’t do without lowers its own number.                                                                                       | Orders DB එකයි, ගෙවන්න විදිහකුයි ඕනේ. නැතුවම බැරි හැම දෙයක් නිසාම තමන්ගේ ගාණ අඩු වෙනවා.                                                                                        |
| How it works      | For each order, it asks the Payment service for the money, and saves the order in the Orders DB. If there’s a second way to pay, a failed payment doesn’t have to stop the order. | හැම order එකකටම Payment service එකෙන් සල්ලි ඉල්ලලා, order එක Orders DB එකේ save කරනවා. ගෙවන්න දෙවෙනි විදිහක් තියෙනවා නම්, payment එකක් fail වුණා කියලා order එක නවත්තන්න ඕනේ නැහැ. |
| Responsibilities  | Give the right answer, and in time; Get around failures where that’s possible; Go back quickly to the last good version                                                           | හරි උත්තරේ, වෙලාවට දෙන්න; පුළුවන් තැන් වල fails වලට වෙන විදිහක් හොයන්න; අන්තිම හොඳ version එකට ඉක්මනට ආපහු යන්න                                                                    |
| Inputs            | Orders from the Front door                                                                                                                                                        | Front door එකෙන් එන orders                                                                                                                                          |
| Outputs           | Answers for Kai; Payments; Saved orders                                                                                                                                           | Kai ට උත්තර; Payments; Save කරපු orders                                                                                                                              |
| Examples          | or pay at the counter; back to yesterday’s                                                                                                                                        | counter එකේ ගෙවන්නත්; ඊයේ එකට ආපහු                                                                                                                                    |
| Advantages        | Decides itself what’s really needed for an order                                                                                                                                  | Order එකකට ඇත්තටම ඕනේ මොනවද කියලා තමන්ම තීරණය කරනවා                                                                                                                    |
| Limitations       | Can’t be better than the parts it can’t do without                                                                                                                                | නැතුවම බැරි කොටස් වලට වඩා හොඳ වෙන්න බැහැ                                                                                                                               |
| Technologies      | Node.js, Containers                                                                                                                                                               |                                                                                                                                                                    |

### Payment service (pay)

|                   | English                                                                                                                                                                                  | සිංහල                                                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Other company                                                                                                                                                                            | Other company                                                                                                                                                                             |
| Simple summary    | The machine for paying by card. The bakery can’t repair it.                                                                                                                              | Card එකෙන් ගෙවන machine එක. Bakery එකට ඒක හදන්න බැහැ.                                                                                                                                       |
| Like in real life | Like a toy that you’ve borrowed. If it breaks, you have to ask its owner.                                                                                                                | ඉල්ලගත්ත toy එකක් වගේ. කැඩුණොත් අයිතිකාරයට කියන්න වෙනවා.                                                                                                                                           |
| What it does      | Takes the money for the bread                                                                                                                                                            | පාන් වලට සල්ලි ගන්නවා                                                                                                                                                                         |
| Talks to          | Order service                                                                                                                                                                            | Order service                                                                                                                                                                             |
| Technical summary | Belongs to another company, which has its own SLA. Customers don’t care whose fault it is.                                                                                               | වෙන company එකක එකක්, ඒකට තමන්ගේම SLA එකක් තියෙනවා. කාගේ වැරැද්දද කියලා customers ලාට වැඩක් නැහැ.                                                                                                |
| How it works      | The Order service calls it over the internet. If it’s down, all you can do is wait, try again, or have another way to pay. Its SLA may give you some money back, but not your customers. | Order service එක internet එකෙන් මේකට කතා කරනවා. මේක නැවතුණොත් කරන්න තියෙන්නේ ඉන්න එක, ආයෙත් try කරන එක, නැත්නම් ගෙවන්න වෙන විදිහක් තියාගන්න එක. SLA එකෙන් සල්ලි ටිකක් ආපහු ලැබෙයි, customers ලා නම් ලැබෙන්නේ නැහැ. |
| Responsibilities  | Take each payment exactly once; Say clearly if it can’t                                                                                                                                  | හැම payment එකක්ම එක පාරක් විතරක් ගන්න; බැරි නම් පැහැදිලිව කියන්න                                                                                                                                    |
| Inputs            | Payments from the Order service                                                                                                                                                          | Order service එකෙන් එන payments                                                                                                                                                            |
| Outputs           | Paid, or not                                                                                                                                                                             | ගෙව්වා, නැත්නම් නැහැ                                                                                                                                                                         |
| Examples          | can’t take money ✗; not now ✗                                                                                                                                                            | සල්ලි ගන්න බැහැ ✗; දැන් බැහැ ✗                                                                                                                                                                |
| Advantages        | You don’t have to build and guard it yourself                                                                                                                                            | තමන්ම හදලා බලාගන්න ඕනේ නැහැ                                                                                                                                                                 |
| Limitations       | Its bad days become yours, unless there’s another way                                                                                                                                    | වෙන විදිහක් නැත්නම්, මේකේ නරක දවස් ඔයාගෙත් නරක දවස්                                                                                                                                               |
| Technologies      | A payment provider’s API over HTTPS                                                                                                                                                      |                                                                                                                                                                                           |

### Orders DB (db)

|                   | English                                                                                                             | සිංහල                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Kind              | Database                                                                                                            | Database                                                                                                     |
| Simple summary    | The big book with all the orders.                                                                                   | Orders ඔක්කොම තියෙන ලොකු පොත.                                                                                   |
| Like in real life | Like the only book of its kind in the house. Without it, everybody waits.                                           | ගෙදර තියෙන්නේ එකයි කියන පොතක් වගේ. ඒක නැත්නම් හැමෝටම ඉන්න වෙනවා.                                                     |
| What it does      | Keeps every order                                                                                                   | හැම order එකක්ම තියාගන්නවා                                                                                      |
| Talks to          | Order service                                                                                                       | Order service                                                                                                |
| Technical summary | Without it, nobody can order. That makes it part of every row, so a spare is worth the most here.                   | මේක නැතුව කාටවත් order කරන්න බැහැ. ඉතින් හැම පේළියකම මේක තියෙනවා, තව එකක් තියාගන්න වටිනම තැනත් මේක.                      |
| How it works      | The Order service saves every order here before it says yes. There’s no way around that, so it’s a hard dependency. | Order service එක හරි කියන්න කලින් හැම order එකක්ම මෙතන save කරනවා. ඒකට වෙන විදිහක් නැහැ, ඉතින් මේක hard dependency එකක්. |
| Responsibilities  | Keep the orders safe; Be there for every order                                                                      | Orders ආරක්ෂා කරන්න; හැම order එකකටම ඉන්න                                                                       |
| Inputs            | Orders to save                                                                                                      | Save කරන්න එන orders                                                                                          |
| Outputs           | A yes for each saved order                                                                                          | Save කරපු හැම order එකකටම හරි කියන එක                                                                           |
| Examples          | 99%; a spare, please                                                                                                | 99%; තව එකක් ඕනේ                                                                                              |
| Advantages        | One place where all the orders are                                                                                  | Orders ඔක්කොම තියෙන එකම තැන                                                                                    |
| Limitations       | When it’s down, every order fails                                                                                   | මේක නැවතුණොත් හැම order එකක්ම fail වෙනවා                                                                        |
| Technologies      | PostgreSQL, MySQL, A managed cloud database                                                                         |                                                                                                              |

## Words to know

| Term                              | English                                                                         | සිංහල                                                                |
| --------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Availability                      | How much of the time something does its job when somebody needs it, in percent. | කාටහරි ඕනේ වෙලාවට වැඩේ කරන්නේ මුළු කාලෙන් කොච්චරක්ද කියන එක, percent වලින්.   |
| Reliability                       | It does the right thing, whenever it’s needed, over a long time.                | ඕනේ වෙන හැම වෙලේම, කාලයක් තිස්සේ, හරි දේ කරන එක.                        |
| Nines                             | How many nines the percentage has. 99.9% is called three nines.                 | Percentage එකේ නවය කීයක් තියෙනවද කියන එක. 99.9% කියන්නේ three nines.      |
| Downtime                          | The time in which something doesn’t work, or can’t be used.                     | වැඩ කරන්නේ නැති, නැත්නම් පාවිච්චි කරන්න බැරි වෙලාව.                          |
| Uptime                            | The time in which something works, often given in percent.                      | වැඩ කරන වෙලාව. ගොඩක් වෙලාවට කියන්නේ percent වලින්.                       |
| SLI (service level indicator)     | A measured number that says how good the service is right now.                  | Service එක දැන් කොච්චර හොඳද කියලා කියන, මැනපු ගාණක්.                      |
| Uptime check                      | Asking a page regularly if it’s there. It doesn’t show if orders work.          | Page එකක් තියෙනවද කියලා දිගටම අහන එක. Orders වැඩද කියලා ඒකෙන් පේන්නේ නැහැ. |
| SLO (service level objective)     | The team’s goal for an SLI, such as 99.9% good orders in 30 days.               | SLI එකකට team එකේ goal එක, දවස් 30කට හොඳ orders 99.9%ක් වගේ.          |
| SLA (service level agreement)     | A contract with customers that says what happens if the promise is broken.      | Customers ලා එක්ක තියෙන contract එකක්. පොරොන්දුව කැඩුණොත් වෙන දේ කියනවා.    |
| Service credit                    | A part of the bill that you get back when a promise wasn’t kept.                | පොරොන්දුවක් කැඩුණම bill එකෙන් ආපහු ලැබෙන කොටසක්.                           |
| Error budget                      | How much may go wrong without missing the goal: 100% minus the SLO.             | Goal එක කැඩෙන්නේ නැතුව වරදින්න පුළුවන් ගාණ: 100%න් SLO එක අඩු කරපු එක.        |
| Burn rate                         | How fast the error budget is being used up. At 1, it lasts exactly long enough. | Error budget එක ඉවර වෙන වේගෙ. 1ක් නම්, හරියටම කාලෙ ඉවර වෙනකම් ඇති.       |
| Hard dependency                   | A part you can’t do without. If it fails, you fail, too.                        | නැතුවම බැරි කොටසක්. ඒක fail වුණොත් ඔයත් fail.                             |
| Soft dependency                   | A part whose failure your program can get around.                               | Fail වුණත් ඔයාගේ program එකට වෙන විදිහක් තියෙන කොටසක්.                     |
| Independent failures              | Failures that don’t have the same cause, so one says nothing about the other.   | එකම හේතුවක් නැති fails. එකක් වුණා කියලා අනිත් එක වෙන්නේ නැහැ.                |
| MTBF (mean time between failures) | How long something runs, on average, until it fails.                            | Fail වෙන්න කලින් සාමාන්‍යයෙන් කොච්චර කල් දුවනවද කියන එක.                     |
| MTTR (mean time to recover)       | How long it takes, on average, until it works again after a failure.            | Fail වුණාම ආයෙත් වැඩ කරන්න සාමාන්‍යයෙන් කොච්චර වෙලා යනවද කියන එක.          |
| Rollback                          | Going back to the last version that worked.                                     | වැඩ කරපු අන්තිම version එකට ආපහු යන එක.                                 |
| Diminishing returns               | Each further step costs more, and brings in less than the one before.           | හැම පියවරකටම කලින් එකට වඩා වියදම වැඩියි, ලැබෙන දේ අඩුයි.                    |
| Request-based SLI                 | Counts how many requests went well, out of all of them.                         | ඔක්කොම requests වලින් කීයක් හරි ගියාද කියලා ගණන් කරනවා.                      |
| Time-based SLI                    | Counts how many minutes it worked, out of all of them.                          | ඔක්කොම විනාඩි වලින් කීයක් වැඩ කළාද කියලා ගණන් කරනවා.                         |
| Peak load                         | The time when the most requests arrive.                                         | වැඩිම requests ගාණක් එන වෙලාව.                                        |
| Error budget policy               | What the team has agreed to do when the error budget is used up.                | Error budget එක ඉවර වුණාම කරන්නේ මොකක්ද කියලා team එක කතා වෙලා තියෙන දේ. |
| Release freeze                    | A time in which nothing new comes out, only important repairs.                  | අලුත් මුකුත් එළියට යන්නේ නැති, වැදගත් repairs විතරක් යන කාලයක්.                 |
| Canary release                    | A new version goes to a few people first, and to everybody only if it works.    | අලුත් version එක මුලින් ටික දෙනෙක්ට යනවා, වැඩ නම් විතරක් හැමෝටම.              |

## Message captions

| Message      | English                             | සිංහල                          |
| ------------ | ----------------------------------- | ----------------------------- |
| order        | One rye bread, please               | Rye bread එකක් දෙන්න            |
| ordered      | Ordered!                            | Order කළා!                    |
| rye-bread    | Here’s your rye bread               | මෙන්න ඔයාගේ rye bread එක       |
| white-bread  | Here’s your… white bread            | මෙන්න ඔයාගේ… සුදු පාන්            |
| order-cake   | One birthday cake, please           | Birthday cake එකක් දෙන්න        |
| cake         | Here’s your birthday cake           | මෙන්න ඔයාගේ birthday cake එක   |
| pay-later    | Ordered, and you pay at the counter | Order කළා, ගෙවන්නේ counter එකේ |
| error        | Sorry, something went wrong         | Sorry, මොකක්හරි වැරදුණා          |
| photo        | A photo of the cake, please         | Cake එකේ photo එකක් දෙන්න       |
| no-photo     | No photo right now                  | දැන් photo එකක් නැහැ            |
| charge       | Please take the money for one bread | පාන් එකකට සල්ලි ගන්න              |
| paid         | It’s paid                           | ගෙව්වා                         |
| cant-charge  | I can’t take any money now          | මට දැන් සල්ලි ගන්න බැහැ           |
| save-order   | Please write down this order        | මේ order එක ලියාගන්න            |
| saved        | It’s written down                   | ලියාගත්තා                       |
| are-you-open | Are you open?                       | ඇරලාද?                        |
| yes-open     | Yes, I’m open                       | ඔව්, ඇරලා                      |
| went-well    | This order went well                | මේ order එක හරි ගියා            |
| went-wrong   | This order went wrong               | මේ order එක වැරදුණා            |
| too-slow     | This order took 4 seconds           | මේ order එකට තත්පර 4ක් ගියා      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge             | English                 | සිංහල                 |
| ----------------- | ----------------------- | -------------------- |
| 99                | 99%                     | 99%                  |
| here-you-are      | here you are! ✓         | මෙන්න ගන්න! ✓          |
| white-bread       | white bread?! ✗         | සුදු පාන්?! ✗           |
| answered-100      | answered: 100%          | උත්තර දුන්නා: 100%      |
| right-95          | right bread: 95%        | හරි පාන්: 95%          |
| rye-bread         | rye bread ✓             | rye bread ✓          |
| two-nines         | 99%: 7 hours            | 99%: පැය 7යි          |
| three-nines       | 99.9%: 43 minutes       | 99.9%: විනාඩි 43යි      |
| four-nines        | 99.99%: 4 minutes       | 99.99%: විනාඩි 4යි      |
| stopped           | stopped ✗               | නැවතුණා ✗             |
| how-long          | closed? How long?       | වහලාද? කොච්චර?        |
| back-10           | back after 10 min ✓     | විනාඩි 10න් ආවා ✓       |
| this-month        | 99.98% this month       | මේ මාසේ: 99.98%      |
| im-open           | I’m open ✓              | මම ඇරලා ✓            |
| open-100          | open: 100%              | ඇරලා: 100%           |
| cant-take-money   | can’t take money ✗      | සල්ලි ගන්න බැහැ ✗       |
| order-failed      | order failed ✗          | order එක fail ✗      |
| good-70           | good orders: 70%        | හොඳ orders: 70%      |
| good-quick-53     | good and quick: 53%     | හොඳයි, ඉක්මන්: 53%      |
| works-again       | works again ✓           | ආයෙත් වැඩ ✓           |
| ordered           | ordered ✓               | order කළා ✓          |
| our-goal          | our goal: 99.9%         | අපේ goal එක: 99.9%   |
| our-promise       | our promise: 99.5%      | පොරොන්දුව: 99.5%       |
| some-fail         | some orders fail…       | orders ටිකක් fail…     |
| under-goal        | 99.7%: under our goal   | 99.7%: goal එකට අඩුයි  |
| repaired          | repaired ✓              | හැදුවා ✓              |
| 1000-left         | 1,000 mistakes left     | වැරදි 1,000ක් ඉතුරුයි     |
| new-cakes         | new: birthday cakes!    | අලුත්: birthday cakes! |
| try-again         | try again, please       | ආයෙත් try කරන්න        |
| 800-left          | 800 mistakes left       | වැරදි 800ක් ඉතුරුයි       |
| got-cake          | birthday cake ✓         | birthday cake ✓      |
| together-97       | together: 97%           | එකට: 97%             |
| not-now           | not now ✗               | දැන් බැහැ ✗           |
| or-counter        | or pay at the counter   | counter එකේ ගෙවන්නත්   |
| ordered-later     | ordered, pay later ✓    | ගෙවන්නේ පස්සේ ✓        |
| together-98       | together: 98%           | එකට: 98%             |
| 60-gone           | 60 minutes gone         | විනාඩි 60ක් ගියා         |
| elsewhere         | I’ll go elsewhere ✗     | වෙන තැනකට යනවා ✗     |
| to-yesterday      | back to yesterday’s     | ඊයේ එකට ආපහු          |
| stopped-again     | stopped again ✗         | ආයෙත් නැවතුණා ✗        |
| 10-gone           | 10 minutes gone         | විනාඩි 10ක් ගියා         |
| four-for-all      | 99.99% for all?         | ඔක්කොටම 99.99%ද?      |
| a-spare           | a spare, please         | තව එකක් ඕනේ           |
| at-night-too      | somebody at night, too  | රෑටත් කෙනෙක් ඕනේ       |
| no-signal         | no signal…              | signal නැහැ…         |
| orders-9995       | orders: 99.95%          | orders: 99.95%       |
| photos-99         | cake photos: 99%        | cake photos: 99%     |
| asleep            | zzz…                    | zzz…                 |
| clock-986         | by the clock: 98.6%     | ඔරලෝසුවෙන්: 98.6%      |
| orders-998        | by orders: 99.8%        | orders වලින්: 99.8%    |
| everybody-here    | everybody’s here!       | හැමෝම ඇවිත්!           |
| no-rolls          | no rolls today ✗        | අද පාන් නැහැ ✗        |
| orders-926        | by orders: 92.6%        | orders වලින්: 92.6%    |
| version-all       | new version for all!    | හැමෝටම අලුත් එක!       |
| budget-0          | budget: 0 left ✗        | budget: ඉතුරු 0යි ✗     |
| only-repairs      | only repairs now        | දැන් හදන එක විතරයි      |
| version-1-in-10   | new version for 1 in 10 | 10න් 1කට අලුත් එක       |
| too-fast          | it’s going too fast!    | වේගෙ වැඩියි!           |
| back-to-yesterday | back to yesterday’s ✓   | ඊයේ එකට ආවා ✓        |
| 993-left          | 993 mistakes left       | වැරදි 993ක් ඉතුරුයි       |
