# Fault Tolerance module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/fault-tolerance/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [fault-tolerance.md](fault-tolerance.md).

---

## Main path

## Something always breaks · හැමදාම මොනවහරි කැඩෙනවා

### 1. One small hole · පොඩි හිලක්

**Watch:** Somebody has typed a comma into a price (“price: 30,00”). Nobody notices. Then Kai wants two kettles, and Shop 1 works out the total (“2 × price = NaN”). It sends that to Kai (“total: NaN ✗”). The next time, Shop 1 looks at the price before it uses it (“comma? that means 30”), and Kai never hears about it (“total: 60 ✓”).

**බලන්න:** කවුරුහරි ගාණකට comma එකක් type කරලා (“price: 30,00”). කවුරුත් ඒක දකින්නේ නැහැ. Kai ට kettles දෙකක් ඕනේ, Shop 1 එකතුව හදනවා (“2 × price = NaN”). ඒක Kai ට යවනවා (“total: NaN ✗”). ඊළඟ පාර Shop 1 ගාණ පාවිච්චි කරන්න කලින් ඒක බලනවා (“comma ද? ඒ කියන්නේ 30”). Kai මුකුත් දැනගන්නේ නැහැ (“total: 60 ✓”).

#### Beginner

**In simple words**

A ship has a tiny hole. That’s not so bad yet. Then water comes in. Hmm! And if nobody does anything, the ship sinks. Oh no! But you can stop it at any time: close the hole, or pump out the water.

**Like in real life**

An open shoelace. It’s only a problem if you step on it, and only then do you fall.

**සරලව කිව්වොත්**

Ship එකක පොඩි හිලක් තියෙනවා. තාම එච්චර නරක නැහැ. ඊට පස්සේ වතුර එනවා. හ්ම්! කවුරුත් මුකුත් කළේ නැත්නම් ship එක ගිලෙනවා. අයියෝ! ඒත් ඕනේ වෙලාවක ඒක නවත්තන්න පුළුවන්: හිල වහන්න, නැත්නම් වතුර pump කරලා එළියට දාන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලිහිච්ච සපත්තු lace එකක්. ඒක පෑගුණොත් විතරයි ප්‍රශ්නයක්, වැටෙන්නෙත් එතකොට විතරයි.

#### Advanced

**How it works**

- **Fault, error, failure.** The fault is the cause: a comma. The error is something wrong inside: NaN. The failure is what people see: a wrong total. Each one can lead to the next, but it doesn’t have to (general).
- **Fault tolerance** cuts that chain. There’s a fault, and the system still does its job.
- **How strict is the word?** Strictly, nobody notices anything at all. If people get a bit less for a while, it’s called resilience or graceful degradation (Wikipedia). In everyday work, the words get mixed (general).
- **NaN is good at hiding.** It doesn’t stop the program, and everything worked out from it is NaN as well (tried out). Check what comes in, at the door.
- **You can’t prevent every fault.** Disks wear out, cables get cut, and people make mistakes. So plan for the day after, too (general).

**Example**

_A comma, and NaN_

```
// the fault: a comma, not a point
const text = "30,00";

// the error: NaN, and no alarm
const price = Number(text);

// cut the chain before Kai sees it
const safe = Number.isFinite(price)
  ? price
  : Number(text.replace(",", "."));
```

**මෙය වැඩ කරන හැටි**

- **Fault, error, failure:** Fault කියන්නේ හේතුව: comma එකක්. Error කියන්නේ ඇතුළේ වැරදිච්ච දෙයක්: NaN. Failure කියන්නේ මිනිස්සු දකින දේ: වැරදි එකතුවක්. එකකින් ඊළඟ එක එන්න පුළුවන්, ඒත් එන්නම ඕනේ නැහැ (general).
- **Fault tolerance වලින් කරන්නේ මේකයි:** ඒ දම්වැල කපනවා. Fault එකක් තියෙනවා, ඒත් system එක තමන්ගේ වැඩේ කරනවා.
- **ඒ වචනේ කොච්චර තදද?** තදින්ම ගත්තොත්, කාටවත් මුකුත් දැනෙන්නේම නැහැ. ටික වෙලාවක් මිනිස්සුන්ට ලැබෙන දේ ටිකක් අඩු වෙනවා නම්, ඒකට කියන්නේ resilience නැත්නම් graceful degradation කියලා (Wikipedia). එදිනෙදා වැඩ වලදී මේ වචන මාරු වෙනවා (general).
- **NaN හැංගෙන්න දක්ෂයි:** ඒකෙන් program එක නවතින්නේ නැහැ, ඒකෙන් හදන හැම දෙයක්මත් NaN වෙනවා (try කරලා බැලුවා). ඇතුළට එන දේ දොර ළඟදීම බලන්න.
- **හැම fault එකක්ම නවත්තන්න බැහැ:** Disks ගෙවෙනවා, cables කැපෙනවා, මිනිස්සු අතින් වැරදෙනවා. ඉතින් ඊට පස්සේ දවසටත් plan එකක් හදන්න (general).

**උදාහරණය**

_Comma එකකුයි, NaN එකකුයි_

```
// the fault: a comma, not a point
const text = "30,00";

// the error: NaN, and no alarm
const price = Number(text);

// cut the chain before Kai sees it
const safe = Number.isFinite(price)
  ? price
  : Number(text.replace(",", "."));
```

_Words to know:_ Fault, Error, Failure, Fault tolerance · _Message:_ The total: not a number

---

### 2. Which hole sinks the ship? · Ship එක ගිලෙන්නේ මොන හිලෙන්ද?

**Watch:** Mia goes from part to part and asks each the same question: what if you stop? Reviews isn’t worried (“without me: fine”). But there’s only one Shop 1 (“without me: no shop”), one Orders DB (“without me: no orders”) and one Front door (“without me: no way in”). Then Shop 1 really stops (“stopped ✗”), and everything stops with it (“error page ✗”).

**බලන්න:** Mia එක කොටසකින් අනිත් එකට යනවා, හැම එකකින්ම එකම ප්‍රශ්නේ අහනවා: ඔයා නැවතුණොත් මොකද වෙන්නේ? Reviews ට බයක් නැහැ (“මම නැතත් කමක් නැහැ”). ඒත් Shop 1 තියෙන්නේ එකයි (“මම නැත්නම් කඩේ නැහැ”), Orders DB එකයි (“මම නැත්නම් orders නැහැ”), Front door එකත් එකයි (“මම නැත්නම් පාරක් නැහැ”). ඊට පස්සේ Shop 1 ඇත්තටම නවතිනවා (“නැවතුණා ✗”), ඒකත් එක්ක ඔක්කොම නවතිනවා (“error page එකක් ✗”).

#### Beginner

**In simple words**

The captain walks around the ship. “What if the flag falls down?” Then we sail without a flag. “What if the engine breaks?” Then we don’t sail at all! So the captain writes it down: engine, only one. Look after it!

**Like in real life**

There’s only one key to the front door, and it’s in somebody’s pocket in another town.

**සරලව කිව්වොත්**

Captain ship එක වටේ ඇවිදිනවා. “කොඩිය වැටුණොත්?” එතකොට කොඩියක් නැතුව යනවා. “Engine එක කැඩුණොත්?” එතකොට කොහෙවත් යන්නේ නැහැ! ඉතින් captain ලියාගන්නවා: engine, තියෙන්නේ එකයි. ඒක හොඳට බලාගන්න!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්සරහ දොරට තියෙන්නේ යතුරු එකයි, ඒකත් තියෙන්නේ වෙන ගමක ඉන්න කෙනෙක්ගේ සාක්කුවේ.

#### Advanced

**How it works**

- **A single point of failure** is a part that takes everything down with it when it stops.
- **Ask about each part:** what happens if it stops? And if it’s slow? And if its answer is wrong (general)?
- **The helpers count, too.** A load balancer in front of ten servers is one part again. Amazon used to put two in a pair, and DNS moved everybody to the second one if the first failed (Amazon Builders’ Library).
- **Look further than the servers:** a certificate that runs out, one supplier, one cable, or one person who knows the password (general).
- **You don’t have to double everything.** A second copy costs money and work. Start where a stop hurts most, and where it’s likely (general).

**Example**

_The same question for each part_

```
if it stops…  then            how many
Reviews       no stars        1, fine
Shop          no shop         1 (!)
Front door    no way in       1 (!)
Orders DB     no orders       1 (!)
Mia           nobody to call  1 (!)
```

**මෙය වැඩ කරන හැටි**

- **Single point of failure එකක් කියන්නේ මේකටයි:** නැවතුණාම අනිත් ඔක්කොමත් එක්කගෙන යන කොටසක්.
- **හැම කොටසක් ගැනම අහන්න:** ඒක නැවතුණොත් මොකද වෙන්නේ? හෙමින් වුණොත්? වැරදි උත්තරයක් දුන්නොත් (general)?
- **උදව් කරන අයත් ගණන් ගන්න:** Servers දහයකට ඉස්සරහින් තියෙන load balancer එකත් ආයෙත් එක කොටසක්. Amazon එකේ ඉස්සර ඒවා දෙකක් ජෝඩුවකට දැම්මා. පළවෙනි එක fail වුණාම DNS එකෙන් හැමෝම දෙවෙනි එකට මාරු කළා (Amazon Builders’ Library).
- **Servers වලින් එහාටත් බලන්න:** Expire වෙන certificate එකක්, එකම supplier කෙනෙක්, එකම cable එකක්, නැත්නම් password එක දන්න එකම කෙනා (general).
- **හැම දෙයක්ම දෙක ගාණේ ඕනේ නැහැ:** දෙවෙනි copy එකකට සල්ලිත් යනවා, වැඩත් යනවා. නැවතුණොත් වැඩියෙන්ම රිදෙන, නවතින්න ඉඩ තියෙන තැනින් පටන් ගන්න (general).

**උදාහරණය**

_හැම කොටසකටම එකම ප්‍රශ්නේ_

```
if it stops…  then            how many
Reviews       no stars        1, fine
Shop          no shop         1 (!)
Front door    no way in       1 (!)
Orders DB     no orders       1 (!)
Mia           nobody to call  1 (!)
```

_Words to know:_ Single point of failure, Load balancer · _Message:_ Sorry, the shop doesn’t work

---

### 3. Two of everything? · හැම එකෙන්ම දෙකක්ද?

**Watch:** A second copy opens (“open, too ✓”). Shop 1 stops (“stopped ✗”), the Front door goes to the other one (“then I’ll ask Shop 2”), and Kai gets the kettle (“ordered ✓”). So everybody feels safe. Shop 1 comes back. Then the Orders DB stops (“stopped ✗”). Both shops need it (“can’t sell ✗”), and two copies are no better than one (“error page ✗”).

**බලන්න:** දෙවෙනි copy එකක් අරිනවා (“මමත් ඇරලා ✓”). Shop 1 නවතිනවා (“නැවතුණා ✗”), Front door එක අනිත් එකට යනවා (“එහෙනම් Shop 2ගෙන් අහනවා”), Kai ට kettle එක ලැබෙනවා (“order කළා ✓”). ඉතින් හැමෝටම හිත හොඳයි. Shop 1 ආයෙත් එනවා. ඊට පස්සේ Orders DB එක නවතිනවා (“නැවතුණා ✗”). Shops දෙකටම ඒක ඕනේ (“විකුණන්න බැහැ ✗”). Copies දෙකක් තිබ්බත් එකක් තිබ්බා වගේමයි (“error page එකක් ✗”).

#### Beginner

**In simple words**

The ship gets a second engine. If one breaks, the other one goes on. Clever! But both drink from the same tank. And one day, the tank’s empty. Now both engines are quiet.

**Like in real life**

You have two torches, and both use the same kind of battery. There are none left in the drawer.

**සරලව කිව්වොත්**

Ship එකට දෙවෙනි engine එකක් දානවා. එකක් කැඩුණොත් අනිත් එක දිගටම යනවා. නියමයි! ඒත් දෙකම තෙල් බොන්නේ එකම tank එකෙන්. දවසක් tank එක හිස් වෙනවා. දැන් engines දෙකම සද්ද නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Torches දෙකක් තියෙනවා, දෙකටම ඕනේ එකම ජාතියේ battery. ලාච්චුවේ එකක්වත් නැහැ.

#### Advanced

**How it works**

- **By chance, two rarely fail together.** If each server has a bad day once in 10,000 days, both have one on the same day only once in 100 million (Amazon Builders’ Library).
- **That’s only true if they have nothing in common.** One cause that stops both is a correlated failure: the same power, the same network, or the same DNS (Amazon Builders’ Library).
- **The same program is something in common, too.** A bug that stops one copy can stop all of them (Amazon Builders’ Library). See the scenario “The poison order”.
- **So are the people.** Don’t change all copies at the same time. Then a mistake hits only some of them (Amazon Builders’ Library).
- **A second copy must be able to do it all alone.** If both are always more than half busy, one can’t carry the load of two (general). Redundancy will show the kinds of spares, for databases as well.

**Example**

_Two copies, by chance and with one database_

```
a day without the shop, one in…

one copy                      10,000
two copies               100,000,000
two copies, and one
  database that fails
  as often as a copy          10,000
```

**මෙය වැඩ කරන හැටි**

- **අහම්බෙන් දෙකම එකට fail වෙන්නේ කලාතුරකින්:** හැම server එකකටම දවස් 10,000කට එක නරක දවසක් තියෙනවා නම්, දෙකටම එකම දවසේ ඒක වෙන්නේ දවස් මිලියන 100කට සැරයයි (Amazon Builders’ Library).
- **ඒක ඇත්ත වෙන්නේ දෙකට පොදු දෙයක් නැත්නම් විතරයි:** දෙකම නවත්තන එකම හේතුවකට කියන්නේ correlated failure කියලා: එකම current එක, එකම network එක, එකම DNS එක (Amazon Builders’ Library).
- **එකම program එකත් පොදු දෙයක්:** එක copy එකක් නවත්තන bug එකකට ඔක්කොම නවත්තන්න පුළුවන් (Amazon Builders’ Library). “වස order එක” scenario එක බලන්න.
- **මිනිස්සුත් එහෙමයි:** Copies ඔක්කොම එකපාර වෙනස් කරන්න එපා. එතකොට වැරදීමක් වදින්නේ කීපෙකට විතරයි (Amazon Builders’ Library).
- **දෙවෙනි copy එකට ඔක්කොම වැඩ තනියම කරන්න පුළුවන් වෙන්න ඕනේ:** දෙකම හැම වෙලේම බාගෙකට වඩා busy නම්, එකකට දෙකේ වැඩ කරන්න බැහැ (general). Spares ජාති මොනවද කියලා, databases වලටත් එක්ක, Redundancy module එකේ එයි.

**උදාහරණය**

_Copies දෙකක්: අහම්බෙන්, සහ එකම database එකක් එක්ක_

```
a day without the shop, one in…

one copy                      10,000
two copies               100,000,000
two copies, and one
  database that fails
  as often as a copy          10,000
```

_Words to know:_ Redundancy, Failover, Correlated failure · _Message:_ Please write down this order

---

## Keep it small · ප්‍රශ්නේ පොඩියට තියාගන්න

### 4. Walls inside the ship · Ship එක ඇතුළේ බිත්ති

**Watch:** Reviews doesn’t answer today (“no answer…”). Shop 1 can talk on ten lines at a time, and every page asks for the stars. Soon, all ten are waiting for Reviews (“10 of 10 lines busy ✗”). Kai doesn’t need any stars, only a kettle, but there’s no line left to the Orders DB (“can’t buy ✗”). Then Shop 1 gets a wall (“3 lines for Reviews”). Three are stuck, and seven are free. Kai’s page has no stars, but it has a Buy button that works (“no stars, but bought ✓”).

**බලන්න:** අද Reviews එකෙන් උත්තරයක් නැහැ (“උත්තරයක් නැහැ…”). Shop 1ට එක වෙලාවකට කතා කරන්න lines දහයක් තියෙනවා, හැම page එකකටම stars ඕනේ. ටික වෙලාවකින් දහයම Reviews එනකම් ඉන්නවා (“lines 10න් 10ම busy ✗”). Kai ට ඕනේ stars නෙවෙයි, kettle එකක් විතරයි. ඒත් Orders DB එකට කතා කරන්න line එකක් ඉතුරු නැහැ (“ගන්න බැහැ ✗”). ඊට පස්සේ Shop 1ට බිත්තියක් හදනවා (“Reviews වලට lines 3යි”). තුනක් හිර වෙලා, හතක් නිදහස්. Kai ගේ page එකේ stars නැහැ, ඒත් Buy button එක වැඩ (“stars නැහැ, ඒත් ගත්තා ✓”).

#### Beginner

**In simple words**

Inside, a big ship has walls with thick doors. If there’s a hole, only one room gets wet. The doors shut, and the water stays there. The other rooms are dry, and the ship swims on.

**Like in real life**

A lunchbox with little boxes inside. If the yoghurt leaks, the biscuits stay crunchy.

**සරලව කිව්වොත්**

ලොකු ship එකක ඇතුළේ බිත්තියි, ඝනකම දොරවලුයි තියෙනවා. හිලක් ආවොත් තෙමෙන්නේ එක කාමරයක් විතරයි. දොරවල් වැහෙනවා, වතුර එතනම නවතිනවා. අනිත් කාමර වේලිලා, ship එක දිගටම යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඇතුළේ පොඩි පෙට්ටි තියෙන lunch box එකක්. Yoghurt එක හැලුණත්, biscuits ටික තෙමෙන්නේ නැහැ.

#### Advanced

**How it works**

- **A bulkhead** is one of those walls in a ship. In software, each service gets its own share of the connections, so a slow one can use up only its own (Azure docs).
- **What it did here:** with ten lines for everything, 2 of 30 purchases worked. With at most three for Reviews, all 30 did, and most pages came without stars (tried out).
- **When it’s full, say so at once.** Don’t let people queue up for a line. Leave the stars out: see Fallback UI.
- **It goes together with its neighbours.** Timeout Handling frees a line that’s stuck. Circuit Breaker stops asking. But a wall helps from the first second, before anybody has noticed anything (general).
- **Walls can be bigger, too:** separate processes, containers or servers for each group of customers (Azure docs). The price is that free places on one side don’t help the other side (Azure docs).

**Example**

_At most three calls to Reviews at a time_

```
let busy = 0; // calls to Reviews now

async function getReviews() {
  if (busy >= 3) return []; // full

  busy++;
  try {
    return await askReviews();
  } finally {
    busy--;
  }
}
```

**මෙය වැඩ කරන හැටි**

- **Bulkhead එකක් කියන්නේ ship එකක තියෙන ඒ වගේ බිත්තියකට:** Software වලදී හැම service එකකටම connections වලින් තමන්ගේ කොටසක් ලැබෙනවා. ඉතින් හෙමින් යන එකකට ඉවර කරන්න පුළුවන් තමන්ගේ කොටස විතරයි (Azure docs).
- **මෙතනදී වුණ දේ:** හැම දෙයකටම lines දහයක් තියෙද්දී, 30න් 2කට විතරයි kettle එක ගන්න පුළුවන් වුණේ. Reviews වලට වැඩිම තුනයි කියලා දැම්මම 30ටම පුළුවන් වුණා, pages ගොඩක් ආවේ stars නැතුව (try කරලා බැලුවා).
- **පිරිලා නම්, එවෙලේම කියන්න:** Line එකකට queue එකක් හදන්න එපා. Stars නැතුවම page එක පෙන්නන්න: Fallback UI බලන්න.
- **ළඟ ඉන්න අයත් එක්ක හොඳට වැඩ:** Timeout Handling එකෙන් හිරවෙච්ච line එකක් නිදහස් කරනවා. Circuit Breaker එකෙන් අහන එක නවත්තනවා. ඒත් බිත්තියක් පළවෙනි තත්පරේ ඉඳන්ම උදව් වෙනවා, කවුරුත් මුකුත් දකින්නත් කලින් (general).
- **බිත්ති මීටත් වඩා ලොකු වෙන්නත් පුළුවන්:** Customers කණ්ඩායමකට වෙනම processes, containers නැත්නම් servers (Azure docs). ඒකට ගෙවන ගාණ තමයි, එක පැත්තක හිස් තැන් අනිත් පැත්තට උදව් නොවෙන එක (Azure docs).

**උදාහරණය**

_එක වෙලාවකට Reviews වලට calls තුනයි_

```
let busy = 0; // calls to Reviews now

async function getReviews() {
  if (busy >= 3) return []; // full

  busy++;
  try {
    return await askReviews();
  } finally {
    busy--;
  }
}
```

_Words to know:_ Bulkhead, Connection pool · _Message:_ How many stars has the kettle?

---

### 5. The lookout · මුර කරන කෙනා

**Watch:** The Lookout calls the shops every few seconds. Shop 1 crashes (“crashed ✗”), and that’s easy to see (“I saw that ✓”). The next day, Shop 1 is there, but it says nothing (“stuck…”). The Lookout has to guess (“3 calls, no answer”). And on the third day, both answer quickly, but not the same (“kettle: 3 euros”, “kettle: 30 euros”). Everything looks fine to the Lookout (“both answer ✓”). But which one is right (“3 or 30?”)?

**බලන්න:** තත්පර කීපෙකට සැරයක් Lookout එක shops වලට කතා කරනවා. Shop 1 crash වෙනවා (“crash වුණා ✗”), ඒක දකින එක ලේසියි (“ඒක දැක්කා ✓”). ඊළඟ දවසේ Shop 1 ඉන්නවා, ඒත් මුකුත් කියන්නේ නැහැ (“හිර වෙලා…”). Lookout එකට අනුමාන කරන්න වෙනවා (“3 පාරක්, උත්තර නැහැ”). තුන්වෙනි දවසේ දෙන්නම ඉක්මනට උත්තර දෙනවා, ඒත් එකම උත්තරේ නෙවෙයි (“kettle: euros 3යි”, “kettle: euros 30යි”). Lookout එකට නම් ඔක්කොම හරි (“දෙන්නම උත්තර දෙනවා ✓”). ඒත් හරි කවුද (“3ද, 30ද?”)?

#### Beginner

**In simple words**

Up on the mast sits the lookout. A loud bang? Easy, everybody heard that! No sound from the kitchen? Hmm, is the cook asleep? But what if two clocks show different times? You can’t tell which one is right. With three clocks, you can: two of them will agree.

**Like in real life**

A friend who shouts is easy to find in the woods. A friend who’s quiet is harder. And a friend who points the wrong way is the hardest.

**සරලව කිව්වොත්**

Ship එකේ කණුව උඩ මුර කරන කෙනා ඉන්නවා. ලොකු සද්දයක්? ලේසියි, ඒක හැමෝටම ඇහුණා! කුස්සියෙන් සද්දයක් නැද්ද? හ්ම්, cook නිදිද? ඒත් ඔරලෝසු දෙකක වෙලාවල් දෙකක් තිබ්බොත්? හරි එක මොකක්ද කියලා කියන්න බැහැ. ඔරලෝසු තුනක් තිබ්බොත් පුළුවන්: දෙකක් එකම වෙලාව කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කැලේදී කෑගහන යාළුවෙක් හොයාගන්න ලේසියි. සද්ද නැති කෙනා අමාරුයි. වැරදි පාර පෙන්නන කෙනා තමයි අමාරුම.

#### Advanced

**How it works**

- **Three ways to go wrong:** stopping, being silent or late, and answering wrongly. Each is harder to notice than the one before (general).
- **Ask regularly, and don’t panic.** A load balancer typically sends a small request to each server, and leaves a server out after several missing answers in a row (Amazon Builders’ Library).
- **How often?** With a check each second, 93 of 100 orders got through when a copy stopped. Without any check, it was 70 (tried out). Asking more often notices sooner, but takes a short pause for a stop more easily.
- **Silent can mean dead or only slow.** From outside, nobody can tell for sure (general). See the scenario “Two captains”.
- **Two copies can only tell that something’s wrong.** With three, the majority wins, and one wrong answer is outvoted (Wikipedia). Few shops go that far. Most check whether an answer makes sense (general).
- **Health Checks** will show what a good question is.

**Example**

_More than half have to agree_

```
function vote(answers) {
  return answers.find((a) =>
    answers.filter((b) => b === a)
      .length > answers.length / 2);
}

vote([3, 30]);     // undefined
vote([3, 30, 30]); // 30
```

**මෙය වැඩ කරන හැටි**

- **වැරදෙන විදිහ තුනයි:** නවතින එක, උත්තර නොදී හරි පරක්කු වෙලා හරි ඉන්න එක, වැරදි උත්තරයක් දෙන එක. හැම එකක්ම කලින් එකට වඩා දකින්න අමාරුයි (general).
- **නිතර අහන්න, ඒත් බය වෙන්න එපා:** සාමාන්‍යයෙන් load balancer එකක් හැම server එකකටම පොඩි request එකක් යවනවා. දිගටම පාරවල් කීපයක් උත්තර නැත්නම් ඒ server එක අතාරිනවා (Amazon Builders’ Library).
- **කොච්චර නිතරද?** Copy එකක් නැවතුණාම, තත්පරේකට සැරයක් බැලුවොත් orders 100න් 93ක් ගියා. බැලුවේම නැත්නම් 70යි (try කරලා බැලුවා). නිතර ඇහුවොත් ඉක්මනට දැනගන්නවා, ඒත් පොඩි නැවතීමක් ලොකු එකක් කියලා වැරදියට හිතෙන්නත් ලේසියි.
- **සද්ද නැහැ කියන්නේ මැරිලා වෙන්නත් පුළුවන්, හෙමින් වෙන්නත් පුළුවන්:** එළියේ ඉඳන් ඒක හරියටම කියන්න කාටවත් බැහැ (general). “Captains ලා දෙන්නෙක්” scenario එක බලන්න.
- **Copies දෙකකින් කියන්න පුළුවන් මොනවහරි වැරදියි කියලා විතරයි:** තුනක් තිබ්බොත් වැඩි පිරිස දිනනවා, වැරදි උත්තරේ පරදිනවා (Wikipedia). එච්චර දුර යන shops අඩුයි. ගොඩක් අය බලන්නේ උත්තරේ තේරුමක් තියෙනවද කියලා (general).
- **Health Checks:** අහන්න හොඳ ප්‍රශ්නයක් මොකක්ද කියලා ඒ module එකේ එයි.

**උදාහරණය**

_බාගෙකට වඩා එකඟ වෙන්න ඕනේ_

```
function vote(answers) {
  return answers.find((a) =>
    answers.filter((b) => b === a)
      .length > answers.length / 2);
}

vote([3, 30]);     // undefined
vote([3, 30, 30]); // 30
```

_Words to know:_ Failure detection, Health check, Majority vote · _Message:_ Are you there?

---

### 6. Start again, clean · මුල ඉඳන්, අලුතෙන්ම

**Watch:** Shop 1 has been running for weeks, and is all mixed up (“all mixed up ✗”). Nobody knows why. The Lookout doesn’t ask, and starts it again (“start again, clean”). A moment later, Shop 1 is like new (“like new ✓”). But the next day, it stops as soon as it starts (“stopped ✗”). The Lookout tries again, and waits a little longer each time (“10 s, 20 s, 40 s…”). It doesn’t help. So the Lookout calls a person (“that’s enough: Mia!”).

**බලන්න:** Shop 1 සති ගාණක් තිස්සේ දුවනවා, දැන් ඔක්කොම පැටලිලා (“ඔක්කොම පැටලිලා ✗”). ඒ ඇයි කියලා කවුරුත් දන්නේ නැහැ. Lookout එක අහන්නේ නැහැ, ඒක ආයෙත් පටන් ගන්නවා (“මුල ඉඳන් පටන් ගන්න”). පොඩ්ඩකින් Shop 1 අලුත් එකක් වගේ (“අලුත් එකක් වගේ ✓”). ඒත් ඊළඟ දවසේ, පටන් ගත්ත ගමන් ඒක නවතිනවා (“නැවතුණා ✗”). Lookout එක ආයෙත් try කරනවා, හැම පාරම ටිකක් වැඩිපුර ඉඳලා (“තත්පර 10, 20, 40…”). ඒකෙන් වැඩක් නැහැ. ඉතින් Lookout එක මනුස්සයෙක්ට කතා කරනවා (“දැන් ඇති: Mia!”).

#### Beginner

**In simple words**

The pump makes a funny noise. The sailor switches it off, counts to three, and switches it on again. It works! But if it stops again, and again, and again, then switching won’t help. Then you fetch somebody who can mend it.

**Like in real life**

You’ve lost your place while counting. So you start again at one.

**සරලව කිව්වොත්**

Pump එකෙන් අමුතු සද්දයක් එනවා. Sailor ඒක off කරලා, තුනට ගණන් කරලා, ආයෙත් on කරනවා. වැඩ! ඒත් ඒක ආයෙත් ආයෙත් නවතිනවා නම්, off on කරලා වැඩක් නැහැ. එතකොට හදන්න පුළුවන් කෙනෙක් එක්කගෙන එනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගණන් කරද්දී කොතනද හිටියේ කියලා අමතක වුණා. ඉතින් ආයෙත් එකේ ඉඳන් පටන් ගන්නවා.

#### Advanced

**How it works**

- **A restart throws the bad state away,** and goes back to one that’s known to work. It clears faults that come and go. It can’t clear a bug that’s there each time (general).
- **Somebody else has to do it.** In Erlang, a supervisor starts, stops and watches its children, and starts them again when they end (Erlang docs). Kubernetes does it for containers (Kubernetes docs).
- **It’s quick.** A small Node server answered again after about a quarter of a second (tried out). A real one takes longer, because it also has to connect and load.
- **Wait longer each time.** Kubernetes waits 10, 20, 40 seconds and so on, up to five minutes. After ten good minutes, it forgets the past (Kubernetes docs). That’s what CrashLoopBackOff means.
- **Know when to give up.** With Erlang’s defaults, a second restart within five seconds is too many. The supervisor stops, and the one above it decides (Erlang docs).
- **Write down why, before it’s gone.** A restart also wipes away the traces (general).

**Example**

_Start again, and wait longer each time_

```
let delay = 10; // seconds

function start() {
  const shop = fork("shop.js");

  shop.on("exit", () => {
    if (delay >= 300) callMia();
    setTimeout(start, delay * 1000);
    delay = Math.min(delay * 2, 300);
  });
}
```

**මෙය වැඩ කරන හැටි**

- **Restart එකකින් පැටලිච්ච state එක විසි කරනවා:** වැඩ කරනවා කියලා දන්න තැනකට ආපහු යනවා. ඇවිත් යන faults ඒකෙන් හරි යනවා. හැම පාරම තියෙන bug එකක් හරි යන්නේ නැහැ (general).
- **ඒක කරන්න වෙන කෙනෙක් ඕනේ:** Erlang වල supervisor එකක් තමන්ගේ children ලා පටන් ගන්නවා, නවත්තනවා, බලාගන්නවා. ඒ අය ඉවර වුණාම ආයෙත් පටන් ගන්නවා (Erlang docs). Containers වලට ඒක කරන්නේ Kubernetes (Kubernetes docs).
- **ඒක ඉක්මන්:** පොඩි Node server එකක් තත්පර කාලකින් විතර ආයෙත් උත්තර දුන්නා (try කරලා බැලුවා). ඇත්ත එකකට වැඩි වෙලාවක් යනවා, connect වෙන්නත් load වෙන්නත් තියෙන නිසා.
- **හැම පාරම වැඩිපුර ඉන්න:** Kubernetes තත්පර 10, 20, 40 වගේ ඉන්නවා, විනාඩි පහක් වෙනකම්. හොඳට ගියපු විනාඩි දහයකට පස්සේ කලින් ඒවා අමතක කරනවා (Kubernetes docs). CrashLoopBackOff කියන්නේ ඒකට තමයි.
- **අතාරින්න ඕනේ කවදද කියලා දැනගන්න:** Erlang වල defaults එක්ක, තත්පර පහක් ඇතුළත දෙවෙනි restart එකක් කියන්නේ වැඩියි. Supervisor එක නවතිනවා, ඊට උඩ එක තීරණය කරනවා (Erlang docs).
- **හේතුව මැකෙන්න කලින් ලියාගන්න:** Restart එකකින් සලකුණුත් මැකිලා යනවා (general).

**උදාහරණය**

_ආයෙත් පටන් ගන්න, හැම පාරම වැඩිපුර ඉන්න_

```
let delay = 10; // seconds

function start() {
  const shop = fork("shop.js");

  shop.on("exit", () => {
    if (delay >= 300) callMia();
    setTimeout(start, delay * 1000);
    delay = Math.min(delay * 2, 300);
  });
}
```

_Words to know:_ Supervisor, Crash loop, Exponential backoff · _Message:_ Start again

---

## Ready for the next one · ඊළඟ එකට ලෑස්ති

### 7. The logbook · Logbook එක

**Watch:** Kai’s order has three steps: pay, pack and send. Shop 1 does the first one, and writes it down (“1. paid”). Then it stops (“stopped ✗”). Shop 2 takes over, and looks into the logbook first (“what’s done already?”). Paying is done, so it goes on with packing (“then I’ll pack it”), writes that down as well, and sends the parcel (“paid, packed, sent ✓”). Kai has paid once, and gets one kettle (“one kettle, paid once ✓”).

**බලන්න:** Kai ගේ order එකට steps තුනයි: ගෙවන්න, pack කරන්න, යවන්න. Shop 1 පළවෙනි එක කරලා ඒක ලියනවා (“1. ගෙව්වා”). ඊට පස්සේ ඒක නවතිනවා (“නැවතුණා ✗”). Shop 2 වැඩේ බාරගන්නවා, ඒත් මුලින්ම logbook එක බලනවා (“දැනටමත් කළේ මොනවද?”). ගෙවලා ඉවරයි, ඉතින් ඒක pack කරන තැනින් යනවා (“එහෙනම් මම pack කරනවා”), ඒකත් ලියලා, parcel එක යවනවා (“paid, packed, sent ✓”). Kai ගෙව්වේ එක පාරයි, ලැබෙන්නෙත් එක kettle එකයි (“එක පාරයි ගෙව්වේ ✓”).

#### Beginner

**In simple words**

The captain writes everything in a big book: where we are, and what’s done. Then the captain gets a cold and has to go to bed. Another one comes, reads the last page, and sails on. Nobody has to go back to the harbour and start again!

**Like in real life**

A bookmark. You stop reading, and tomorrow you go on from there.

**සරලව කිව්වොත්**

Captain ලොකු පොතක හැම දෙයක්ම ලියනවා: අපි ඉන්නේ කොහෙද, මොනවද කරලා තියෙන්නේ. ඊට පස්සේ captain ට හෙම්බිරිස්සාව හැදිලා නිදාගන්න යනවා. තව කෙනෙක් ඇවිත් අන්තිම පිටුව කියවලා දිගටම යනවා. ආපහු harbour එකට ගිහින් මුල ඉඳන් පටන් ගන්න ඕනේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bookmark එකක්. අද කියවන එක නවත්තනවා, හෙට එතන ඉඳන් යනවා.

#### Advanced

**How it works**

- **What’s only in memory is gone after a crash.** So a copy shouldn’t keep anything that matters to itself. Then any other copy can carry on (general).
- **Save after each step.** Without that, the next copy started from the beginning, and Kai paid twice. With it, Kai paid once (tried out).
- **A small gap stays.** If Shop 1 stops after paying, but before writing it down, Kai still pays twice (tried out). Writing first isn’t better: then it may say “paid” when nobody has.
- **So make it safe to do a step twice.** Send the same order number each time, and the payment service knows it already. See Idempotency.
- **In the browser, too.** Save a long form while people are filling it in, and a crash or a reload won’t cost them everything (general).

**Example**

_Skip what’s done, and write down each step_

```
const steps = { pay, pack, send };

async function work(order) {
  for (const name in steps) {
    if (order.done.includes(name))
      continue;

    await steps[name](order);
    order.done.push(name);
    await save(order); // the logbook
  }
}
```

**මෙය වැඩ කරන හැටි**

- **Memory එකේ විතරක් තියෙන දේ, crash එකකින් පස්සේ නැහැ:** ඉතින් copy එකක් වැදගත් කිසිම දෙයක් තමන් ළඟ විතරක් තියාගන්න හොඳ නැහැ. එතකොට ඕනේම copy එකකට වැඩේ දිගටම කරන්න පුළුවන් (general).
- **හැම step එකකට පස්සේම save කරන්න:** එහෙම නොකරද්දී ඊළඟ copy එක මුල ඉඳන් පටන් ගත්තා, Kai දෙපාරක් ගෙව්වා. Save කරද්දී එක පාරයි ගෙව්වේ (try කරලා බැලුවා).
- **පොඩි හිඩැසක් ඉතුරු වෙනවා:** ගෙව්වට පස්සේ, ඒක ලියන්න කලින් Shop 1 නැවතුණොත්, Kai තාමත් දෙපාරක් ගෙවනවා (try කරලා බැලුවා). මුලින් ලියන එකත් හොඳ නැහැ: එතකොට කවුරුත් ගෙවලා නැතත් “paid” කියලා තියෙන්න පුළුවන්.
- **ඉතින් step එකක් දෙපාරක් කළත් ප්‍රශ්නයක් නැති වෙන්න හදන්න:** හැම පාරම එකම order number එක යවන්න, එතකොට payment service එක ඒක දැනටමත් දන්නවා. Idempotency බලන්න.
- **Browser එකෙත් එහෙමයි:** දිග form එකක් පුරවද්දීම save කරන්න. එතකොට crash එකකින් හරි reload එකකින් හරි ඔක්කොම නැති වෙන්නේ නැහැ (general).

**උදාහරණය**

_කරපු ඒවා මඟහරින්න, හැම step එකක්ම ලියන්න_

```
const steps = { pay, pack, send };

async function work(order) {
  for (const name in steps) {
    if (order.done.includes(name))
      continue;

    await steps[name](order);
    order.done.push(name);
    await save(order); // the logbook
  }
}
```

_Words to know:_ Checkpoint, Stateless service, Idempotency key · _Message:_ Order 7: paid

---

### 8. The lifeboat drill · Lifeboat පුහුණුව

**Watch:** It’s a quiet Tuesday, and Mia has a plan (“drill: stop Shop 1”). Shop 1 is stopped (“stopped on purpose”). Nobody should notice. But the Front door still sends every second order there (“still asking Shop 1”), and Kai notices (“error page ✗”). So Mia ends the drill at once (“stop the drill!”). Now the Front door learns something new (“no answer? ask Shop 2”). The next Tuesday, they do it again (“stopped on purpose”), and Kai just buys a kettle (“didn’t notice ✓”).

**බලන්න:** නිස්කලංක අඟහරුවාදාවක්, Mia ට plan එකක් තියෙනවා (“drill: Shop 1 නවත්තනවා”). Shop 1 නවත්තනවා (“ඕනකමින්ම නැවැත්තුවා”). කාටවත් දැනෙන්න හොඳ නැහැ. ඒත් Front door එක තාමත් orders වලින් බාගයක් එහාට යවනවා (“තාම Shop 1ගෙන් අහනවා”), Kai ට ඒක දැනෙනවා (“error page එකක් ✗”). ඉතින් Mia එවෙලේම drill එක නවත්තනවා (“drill එක නවත්තන්න!”). දැන් Front door එක අලුත් දෙයක් ඉගෙනගන්නවා (“නැද්ද? Shop 2ගෙන් අහනවා”). ඊළඟ අඟහරුවාදා ආයෙත් ඒකම කරනවා (“ඕනකමින්ම නැවැත්තුවා”), Kai නිකන්ම kettle එකක් ගන්නවා (“දැනුණේවත් නැහැ ✓”).

#### Beginner

**In simple words**

The sun’s shining, and the captain rings the bell. “Everybody to the lifeboats!” It’s only practice. And look: one boat won’t come down, because its rope is stuck. Good that we know today, and not in a storm!

**Like in real life**

You try on your raincoat at home, before it rains. Does it still fit?

**සරලව කිව්වොත්**

හොඳට අව්ව තියෙනවා, captain bell එක ගහනවා. “හැමෝම lifeboats වලට!” මේක පුහුණුවක් විතරයි. බලන්න: එක boat එකක් පහළට එන්නේ නැහැ, ඒකේ ලණුව හිර වෙලා. කුණාටුවකදී නෙවෙයි, අද දැනගත්ත එක කොච්චර හොඳද!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වහින්න කලින් ගෙදරදී raincoat එක ඇඳලා බලනවා. තාම හරියනවද?

#### Advanced

**How it works**

- **Chaos engineering:** experiments on a system, to find out whether it really stands up to a bad day (Principles of Chaos).
- **It isn’t just breaking things.** Say what normal looks like, say what you expect, break one thing that could really happen, and compare (Principles of Chaos).
- **What a drill can find:** with two copies and no check, only 70 of 100 orders got through. With one more try at the other copy, all 100 did (tried out).
- **Only try again if it’s safe.** An order that got no answer may have arrived. It needs its order number: see Idempotency.
- **Keep it small, and have a way to stop.** The people who run it have to keep the harm small (Principles of Chaos). Start on a test system, in working hours, with everybody told (general).
- **And then for real, and regularly.** Only the real system has real visitors, and it changes all the time (Principles of Chaos). Graceful Degradation has the same idea, for its simple mode.

**Example**

_Mia’s plan, and what came out_

```
normal     99 of 100 orders work
we expect  no change
we do      stop Shop 1, for 5 minutes
we stop    if it’s under 90 of 100

result     70 of 100: stopped
to do      try the other copy
again      next Tuesday
```

**මෙය වැඩ කරන හැටි**

- **Chaos engineering කියන්නේ මේකටයි:** නරක දවසක් ඇත්තටම දරාගන්න පුළුවන්ද කියලා බලන්න, system එකක් එක්ක කරන experiments (Principles of Chaos).
- **දේවල් කඩන එක විතරක් නෙවෙයි:** සාමාන්‍ය දවසක් කොහොමද කියලා කියන්න, මොකද වෙයි කියලා හිතන්නේ කියලා කියන්න, ඇත්තටම වෙන්න පුළුවන් එක දෙයක් කඩන්න, ඊට පස්සේ සසඳලා බලන්න (Principles of Chaos).
- **Drill එකකින් හොයාගන්න පුළුවන් දේ:** Copies දෙකක් තියාගෙන කවුරුත් බලන්නේ නැතුව, orders 100න් ගියේ 70යි. අනිත් copy එකෙන් තව එක පාරක් ඇහුවම 100ම ගියා (try කරලා බැලුවා).
- **ආයෙත් try කරන්නේ ප්‍රශ්නයක් නැත්නම් විතරයි:** උත්තරයක් නාපු order එකක් ගිහින් තියෙන්නත් පුළුවන්. ඒකට order number එක ඕනේ: Idempotency බලන්න.
- **පොඩියට කරන්න, නවත්තන විදිහකුත් තියාගන්න:** හානිය අඩුවෙන් තියාගන්න එක, ඒක කරන අයගේ වගකීම (Principles of Chaos). Test system එකකින් පටන් ගන්න, වැඩ කරන වෙලාවක, හැමෝටම කියලා (general).
- **ඊට පස්සේ ඇත්ත එකේම, නිතර නිතර:** ඇත්ත visitors ලා ඉන්නේ ඇත්ත system එකේ විතරයි, ඒක හැමදාම වෙනස් වෙනවා (Principles of Chaos). Graceful Degradation module එකෙත් තමන්ගේ සරල විදිහට මේ අදහසම තියෙනවා.

**උදාහරණය**

_Mia ගේ plan එකයි, ප්‍රතිඵලයයි_

```
normal     99 of 100 orders work
we expect  no change
we do      stop Shop 1, for 5 minutes
we stop    if it’s under 90 of 100

result     70 of 100: stopped
to do      try the other copy
again      next Tuesday
```

_Words to know:_ Chaos engineering, Steady state, Blast radius · _Message:_ Please stop

---

## Scenarios

## Scenario: Two captains · Captains ලා දෙන්නෙක්

Shop 1 was only slow, and now both shops do the same job.

Shop 1 හෙමින් විතරයි, දැන් shops දෙකම එකම වැඩේ කරනවා.

### 1. Not dead, only slow · මැරිලා නෙවෙයි, හෙමින් විතරයි

**Watch:** Shop 1 is about to send Kai’s kettle, and freezes (“frozen…”). The Lookout hears nothing, and makes a decision (“Shop 1 is gone”). Shop 2 takes over, and sends the kettle (“sent it ✓”). Then Shop 1 wakes up. It doesn’t know that it was away (“where was I? Sending!”). Now there are two parcels (“sent twice ✗”, “two kettles? ✗”).

**බලන්න:** Shop 1 Kai ගේ kettle එක යවන්න හදද්දීම freeze වෙනවා (“freeze වෙලා…”). Lookout එකට මුකුත් ඇහෙන්නේ නැහැ, ඉතින් තීරණයක් ගන්නවා (“Shop 1 නැතිවුණා”). Shop 2 වැඩේ බාරගෙන kettle එක යවනවා (“යැව්වා ✓”). ඊට පස්සේ Shop 1 ඇහැරෙනවා. තමන් හිටියේ නැහැ කියලා ඒක දන්නේ නැහැ (“කොහෙද හිටියේ? යවනවා!”). දැන් parcels දෙකක් (“දෙපාරක් යැව්වා ✗”, “kettles දෙකක්ද? ✗”).

#### Beginner

**In simple words**

The captain falls asleep, so another one takes the wheel. “Left!” Then the first captain wakes up and calls: “Right!” Two captains, and nobody knows where to go.

**Like in real life**

Two people both think that it’s their turn to feed the cat. Lucky cat!

**සරලව කිව්වොත්**

Captain නින්ද ගිහින්, ඉතින් තව කෙනෙක් wheel එක ගන්නවා. “වමට!” ඊට පස්සේ පළවෙනි captain ඇහැරිලා කෑගහනවා: “දකුණට!” Captains ලා දෙන්නෙක්, කොහාටද යන්නේ කියලා කවුරුත් දන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cat ට කෑම දෙන්න තියෙන්නේ තමන්ගේ වාරේ කියලා දෙන්නෙක්ම හිතනවා. Cat ට නම් හොඳයි!

#### Advanced

**How it works**

- **Two that both think they’re in charge:** that’s called split brain.
- **A long pause is enough,** for example when the program is tidying up its memory, or the computer is busy (general).
- **A time limit alone doesn’t help.** Shop 1’s turn lasted one second, and it froze for two. When it went on, it didn’t look at the clock again, and both sent a kettle (tried out).
- **Looking first isn’t enough, either:** it can freeze right after looking.

**Example**

_Frozen, right after looking_

```
if (await myTurn("order 7")) {
  // Shop 1 freezes here, for 2 s.
  // Its turn ends, and it doesn't
  // know that.
  await sendKettle();
}
```

**මෙය වැඩ කරන හැටි**

- **වැඩේ බාර තමන්ට කියලා දෙන්නෙක්ම හිතනවා:** ඒකට කියන්නේ split brain කියලා.
- **දිග නැවතීමක් ඇති:** උදාහරණයකට, program එක තමන්ගේ memory එක අස් කරද්දී, නැත්නම් computer එක busy වෙලා තියෙද්දී (general).
- **කාල සීමාවක් විතරක් මදි:** Shop 1ගේ වාරේ තත්පරයයි, freeze වෙලා හිටියේ තත්පර දෙකක්. ආයෙත් යද්දී ඒක ඔරලෝසුව බැලුවේ නැහැ, දෙන්නම kettle එකක් ගාණේ යැව්වා (try කරලා බැලුවා).
- **මුලින් බලන එකත් මදි:** බලපු ගමන්ම freeze වෙන්න පුළුවන්.

**උදාහරණය**

_බලපු ගමන්ම freeze වෙනවා_

```
if (await myTurn("order 7")) {
  // Shop 1 freezes here, for 2 s.
  // Its turn ends, and it doesn't
  // know that.
  await sendKettle();
}
```

_Words to know:_ Split brain, Lease · _Message:_ Send Kai’s kettle

---

### 2. The newest number wins · අලුත්ම අංකය දිනනවා

**Watch:** Now each turn has a number, and it goes up each time. Shop 1 had number 1, and freezes again (“number 1, frozen…”). Shop 2 gets the next one (“I’m number 2 ✓”), and the Orders DB remembers it (“newest: 2”). When Shop 1 wakes up and wants to send, the Orders DB says no (“1 is too old: no ✓”). Kai gets one kettle (“one kettle ✓”).

**බලන්න:** දැන් හැම වාරෙකටම අංකයක් තියෙනවා, හැම පාරම ඒක වැඩි වෙනවා. Shop 1ට තිබ්බේ අංක 1, ඒක ආයෙත් freeze වෙනවා (“අංක 1, freeze වෙලා…”). ඊළඟ එක Shop 2ට (“මම අංක 2 ✓”), Orders DB එක ඒක මතක තියාගන්නවා (“අලුත්ම එක: 2”). Shop 1 ඇහැරිලා යවන්න හදද්දී Orders DB එක බැහැ කියනවා (“1 පරණ වැඩියි: බැහැ ✓”). Kai ට ලැබෙන්නේ එක kettle එකයි (“එක kettle එකයි ✓”).

#### Beginner

**In simple words**

Each new captain gets a hat with a number on it. The sailors only listen to the highest number. “Sorry, you’re number one, and we have a number two!”

**Like in real life**

A new timetable at the bus stop. The one with the latest date counts.

**සරලව කිව්වොත්**

හැම අලුත් captain කෙනෙක්ටම අංකයක් තියෙන තොප්පියක් දෙනවා. Sailors ලා අහන්නේ ලොකුම අංකේට විතරයි. “Sorry, ඔයා අංක එක, අපිට අංක දෙකක් ඉන්නවා!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bus halt එකේ අලුත් timetable එකක්. ගණන් ගන්නේ අලුත්ම දවස තියෙන එක.

#### Advanced

**How it works**

- **A fencing token** is a number that grows with each turn. Whoever does the work sends it along (general).
- **The one who receives it has to check it.** With the check, the late one was refused, and one kettle was sent (tried out).
- **The numbers must come from one place** that can’t have two captains itself: a database, or a small group that decides by majority (general).
- **A service outside may not know your numbers.** Give it the order number instead, so that it does the job only once: see Idempotency.

**Example**

_An older number is refused_

```
let newest = 0;

function send(turn, order) {
  if (turn < newest) {
    throw new Error("old turn");
  }
  newest = turn;
  parcels.push(order);
}
```

**මෙය වැඩ කරන හැටි**

- **Fencing token එකක් කියන්නේ:** හැම වාරෙකටම වැඩි වෙන අංකයක්. වැඩේ කරන කෙනා ඒකත් එක්ක යවනවා (general).
- **ඒක බලන්න ඕනේ ලැබෙන කෙනා:** එහෙම බලද්දී, පරක්කු වෙලා ආපු එක හරවලා යැව්වා, kettle එකක් විතරයි ගියේ (try කරලා බැලුවා).
- **අංක එන්න ඕනේ එකම තැනකින්:** ඒ තැනටම captains ලා දෙන්නෙක් ඉන්න බැරි වෙන්න ඕනේ: database එකක්, නැත්නම් වැඩි කැමැත්තෙන් තීරණය කරන පොඩි කණ්ඩායමක් (general).
- **එළියේ service එකක් ඔයාගේ අංක දන්නේ නැති වෙන්න පුළුවන්:** ඒකට ඒ වෙනුවට order number එක දෙන්න, එතකොට වැඩේ කරන්නේ එක පාරයි: Idempotency බලන්න.

**උදාහරණය**

_පරණ අංකයක් හරවලා යවනවා_

```
let newest = 0;

function send(turn, order) {
  if (turn < newest) {
    throw new Error("old turn");
  }
  newest = turn;
  parcels.push(order);
}
```

_Words to know:_ Fencing token, Split brain · _Message:_ Send Kai’s kettle. My number is 1

---

## Scenario: The poison order · වස order එක

One strange order crashes every copy that touches it.

අමුතු order එකක්, ඒක අල්ලන හැම copy එකක්ම crash වෙනවා.

### 1. It breaks every copy · හැම copy එකක්ම කඩනවා

**Watch:** Ten orders are waiting. Number 4 is strange: it has no item. Shop 1 takes it, and crashes (“order 4: crash ✗”). The Lookout starts Shop 1 again, and the order goes to Shop 2. It crashes as well (“order 4: crash ✗”). So the order goes back to the front of the line (“4 first, then 5 to 10”). The Lookout runs from one to the other (“again, and again…”), and Kai’s order, number 7, is stuck behind it (“where’s my kettle? ✗”).

**බලන්න:** Orders දහයක් බලාගෙන ඉන්නවා. 4 වෙනි එක අමුතුයි: ඒකේ item එකක් නැහැ. Shop 1 ඒක අරගෙන crash වෙනවා (“order 4: crash ✗”). Lookout එක Shop 1 ආයෙත් පටන් ගන්නවා, order එක යන්නේ Shop 2ට. ඒකත් crash වෙනවා (“order 4: crash ✗”). ඉතින් order එක ආයෙත් queue එකේ මුලටම යනවා (“මුලින් 4, ඊළඟට 5–10”). Lookout එක එහාට මෙහාට දුවනවා (“ආයෙත්, ආයෙත්…”). Kai ගේ order එක 7 වෙනි එක, ඒක පිටිපස්සේ හිර වෙලා (“මගේ kettle එක කෝ? ✗”).

#### Beginner

**In simple words**

One sailor eats a bad fish, and gets a tummy ache. “Who wants the rest?” The next sailor eats it, too! Please, somebody throw away that fish.

**Like in real life**

One page always jams the printer. You put it back on top, and print again.

**සරලව කිව්වොත්**

Sailor කෙනෙක් නරක් වෙච්ච මාළුවෙක් කාලා බඩේ අමාරුව හැදෙනවා. “ඉතුරු ටික කාටද ඕනේ?” ඊළඟ sailor ත් ඒක කනවා! අනේ, කවුරුහරි ඒ මාළුවා විසි කරන්නකෝ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක කොළයක් හැම පාරම printer එකේ හිර වෙනවා. ඒක ආයෙත් උඩින්ම තියලා print කරනවා.

#### Advanced

**How it works**

- **Google calls it a query of death:** a request whose content crashes the server (Google SRE).
- **More copies don’t help,** because all of them run the same program. That’s a correlated failure again.
- **Restarting doesn’t help, either.** In five seconds, there were 67 crashes, and only 3 of 10 orders got done (tried out).
- **Trying again carries it around:** each new try takes one more copy down.

**Example**

_The same order, for ever_

```
while (true) {
  const order = await queue.first();

  // order 4 has no item: crash
  pack(order.item.name);

  await queue.remove(order);
}
```

**මෙය වැඩ කරන හැටි**

- **Google එකේ මේකට කියන්නේ query of death කියලා:** ඇතුළේ තියෙන දේ නිසා server එක crash කරන request එකක් (Google SRE).
- **Copies වැඩි කරලා වැඩක් නැහැ:** ඔක්කොම දුවන්නේ එකම program එක. මේකත් correlated failure එකක්.
- **Restart කරලත් වැඩක් නැහැ:** තත්පර පහකදී 67 පාරක් crash වුණා, orders 10න් ඉවර වුණේ 3යි (try කරලා බැලුවා).
- **ආයෙත් try කරද්දී ඒක වටේටම යනවා:** හැම අලුත් try එකකින්ම තව copy එකක් වැටෙනවා.

**උදාහරණය**

_එකම order එක, හැමදාටම_

```
while (true) {
  const order = await queue.first();

  // order 4 has no item: crash
  pack(order.item.name);

  await queue.remove(order);
}
```

_Words to know:_ Query of death, Crash loop · _Message:_ Order 4, without an item

---

### 2. Put it aside · පැත්තකින් තියන්න

**Watch:** Now the Orders DB counts the tries (“order 4: try 3 of 3”). One last crash (“order 4: crash ✗”), and the order goes to a place of its own (“order 4: put aside”). The others move up, and are done in no time (“5 to 10: done ✓”). Kai’s kettle is on its way (“there it is ✓”). And Mia gets a note (“Mia, see order 4”).

**බලන්න:** දැන් Orders DB එක tries ගණන් කරනවා (“order 4: try 3න් 3”). අන්තිම පාරටත් crash වෙනවා (“order 4: crash ✗”), ඊට පස්සේ order එක වෙනම තැනකට යනවා (“order 4: පැත්තකට”). අනිත් ඒවා ඉස්සරහට ඇවිත් ඉක්මනටම ඉවර වෙනවා (“5–10: ඉවරයි ✓”). Kai ගේ kettle එක එනවා (“ඔන්න ආවා ✓”). Mia ට note එකක් යනවා (“Mia, order 4 බලන්න”).

#### Beginner

**In simple words**

The cook puts the bad fish into a box, and closes the lid. On it, the cook writes: “Don’t eat! Look at it later.” And everybody else gets soup.

**Like in real life**

The one nut that won’t crack goes to the side, and you eat the others.

**සරලව කිව්වොත්**

Cook ඒ නරක මාළුවා පෙට්ටියකට දාලා වහනවා. උඩින් ලියනවා: “කන්න එපා! පස්සේ බලන්න.” අනිත් හැමෝටම soup ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩන්න බැරි එක nut එක පැත්තකින් තියලා, අනිත් ඒවා කනවා.

#### Advanced

**How it works**

- **Give each order a few tries, and then put it aside.** With three tries, 9 of 10 orders got done, with 3 crashes (tried out). Many message queues can do that, and call the place a dead-letter queue (general).
- **Count before the work starts.** After the crash, it’s too late to count.
- **Somebody has to look there.** Without an alarm, it’s a drawer for lost orders (general).
- **Better still, check orders when they come in,** as in step 1, so that a missing item is an error message and not a crash.

**Example**

_Count first, then work_

```
const order = await queue.first();
order.tries++;
await save(order); // before the work

if (order.tries > 3) {
  await putAside(order); // for Mia
} else {
  pack(order.item.name);
  await queue.remove(order);
}
```

**මෙය වැඩ කරන හැටි**

- **හැම order එකකටම tries කීපයක් දීලා, ඊට පස්සේ පැත්තකින් තියන්න:** Tries තුනක් දුන්නම orders 10න් 9ක් ඉවර වුණා, crash වුණේ 3 පාරයි (try කරලා බැලුවා). Message queues ගොඩකට ඒක පුළුවන්, ඒ තැනට කියන්නේ dead-letter queue කියලා (general).
- **වැඩේ පටන් ගන්න කලින් ගණන් කරන්න:** Crash වුණාට පස්සේ ගණන් කරන්න පරක්කු වැඩියි.
- **කවුරුහරි එතන බලන්න ඕනේ:** Alarm එකක් නැත්නම්, ඒක නැති වෙච්ච orders දාන ලාච්චුවක් විතරයි (general).
- **ඊටත් වඩා හොඳයි, orders එද්දීම ඒවා බලන එක:** පළවෙනි step එකේ වගේ. එතකොට item එකක් අඩු වුණාම එන්නේ error message එකක්, crash එකක් නෙවෙයි.

**උදාහරණය**

_මුලින් ගණන් කරන්න, ඊට පස්සේ වැඩේ_

```
const order = await queue.first();
order.tries++;
await save(order); // before the work

if (order.tries > 3) {
  await putAside(order); // for Mia
} else {
  pack(order.item.name);
  await queue.remove(order);
}
```

_Words to know:_ Dead-letter queue, Query of death · _Message:_ Order 4, without an item

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                        | සිංහල                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                         | Client                                                                                           |
| Simple summary    | A passenger on the ship. If all goes well, they don’t notice anything.                         | Ship එකේ යන passenger කෙනෙක්. ඔක්කොම හොඳට ගියොත් මුකුත් දැනෙන්නේ නැහැ.                                   |
| Like in real life | Like somebody asleep on a night train while the driver changes.                                | රෑ train එකක නිදි කෙනෙක් වගේ: driver මාරු වුණත් දන්නේ නැහැ.                                             |
| What it does      | Shows the shop to Kai; Sends Kai’s order                                                       | Kai ට shop එක පෙන්නනවා; Kai ගේ order එක යවනවා                                                     |
| Talks to          | Front door                                                                                     | Front door                                                                                       |
| Technical summary | The shop’s page in the browser. A fault becomes a failure only when it shows up here.          | Browser එකේ පේන shop එකේ page එක. Fault එකක් failure එකක් වෙන්නේ ඒක මෙතනට ආවොත් විතරයි.                |
| How it works      | It sends each request to the Front door, and never learns which copy of the shop has answered. | හැම request එකක්ම Front door එකට යවනවා. උත්තර දුන්නේ shop එකේ මොන copy එකද කියලා කවදාවත් දැනගන්නේ නැහැ. |
| Responsibilities  | Send the order, with its order number; Show what came back                                     | Order number එකත් එක්ක order එක යවන්න; ආපහු ආපු දේ පෙන්නන්න                                             |
| Inputs            | Kai’s taps; Answers from the shop                                                              | Kai ඔබන දේවල්; Shop එකෙන් එන උත්තර                                                                  |
| Outputs           | Requests to the Front door                                                                     | Front door එකට යන requests                                                                       |
| Examples          | total: 60 ✓; didn’t notice ✓                                                                   | total: 60 ✓; දැනුණේවත් නැහැ ✓                                                                      |
| Advantages        | Doesn’t need to know how many copies there are                                                 | Copies කීයක් තියෙනවද කියලා දැනගන්න ඕනේ නැහැ                                                           |
| Limitations       | Without an answer, it can’t tell whether the order arrived                                     | උත්තරයක් ආවේ නැත්නම්, order එක ගියාද කියලා කියන්න බැහැ                                                   |
| Technologies      | HTML, CSS and JavaScript                                                                       |                                                                                                  |

### Front door (door)

|                   | English                                                                                                                                          | සිංහල                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Kind              | Load balancer                                                                                                                                    | Load balancer                                                                                                 |
| Simple summary    | Shows everybody the way to a room that’s open.                                                                                                   | ඇරලා තියෙන කාමරයකට යන පාර හැමෝටම පෙන්නනවා.                                                                      |
| Like in real life | Like the person at a restaurant’s door who takes you to a free table.                                                                            | Restaurant එකක දොර ළඟ ඉඳන්, හිස් මේසෙකට එක්කගෙන යන කෙනා වගේ.                                                      |
| What it does      | Hands each order to one of the shops                                                                                                             | හැම order එකක්ම එක shop එකකට දෙනවා                                                                             |
| Talks to          | Kai’s page; Shop 1; Shop 2; Lookout                                                                                                              | Kai’s page; Shop 1; Shop 2; Lookout                                                                           |
| Technical summary | Hands each request to one of the copies, and leaves out the ones that don’t answer. It’s a single point of failure itself, unless there are two. | හැම request එකක්ම එක copy එකකට දෙනවා, උත්තර නොදෙන ඒවා අතාරිනවා. දෙකක් නැත්නම්, මේකත් single point of failure එකක්.    |
| How it works      | It has a list of the copies, and takes turns between them. When one doesn’t answer, it takes it off the list, or tries the other one.            | Copies ටිකේ list එකක් තියාගෙන මාරුවෙන් මාරුවට දෙනවා. එකක් උත්තර දුන්නේ නැත්නම් list එකෙන් අයින් කරනවා, නැත්නම් අනිත් එකෙන් අහනවා. |
| Responsibilities  | Share out the requests; Leave out copies that don’t answer; Try another copy, if that’s safe                                                     | Requests බෙදන්න; උත්තර නොදෙන copies අතාරින්න; ප්‍රශ්නයක් නැත්නම් වෙන copy එකකින් අහන්න                                    |
| Inputs            | Requests from browsers; News about which copies are well                                                                                         | Browsers වලින් එන requests; Copies හොඳින්ද කියන ආරංචි                                                               |
| Outputs           | Each request, to one copy                                                                                                                        | හැම request එකක්ම, එක copy එකකට                                                                                |
| Examples          | then I’ll ask Shop 2; no answer? ask Shop 2                                                                                                      | එහෙනම් Shop 2ගෙන් අහනවා; නැද්ද? Shop 2ගෙන් අහනවා                                                                  |
| Advantages        | Copies can come and go, and nobody notices                                                                                                       | Copies එනවා යනවා, කාටවත් දැනෙන්නේ නැහැ                                                                          |
| Limitations       | If there’s only one, everything stops with it                                                                                                    | තියෙන්නේ එකක් විතරක් නම්, ඒකත් එක්ක ඔක්කොම නවතිනවා                                                                      |
| Technologies      | NGINX, HAProxy, A cloud load balancer                                                                                                            |                                                                                                               |

### Shop 1 (shop1)

|                   | English                                                                                                                                      | සිංහල                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                   | Web server                                                                                                             |
| Simple summary    | The first engine.                                                                                                                            | පළවෙනි engine එක.                                                                                                       |
| Like in real life | Like the first of two cashiers in a supermarket.                                                                                             | Supermarket එකක ඉන්න cashiers ලා දෙන්නගෙන් පළවෙනි කෙනා වගේ.                                                                |
| What it does      | Works out the total; Takes orders: pay, pack and send                                                                                        | එකතුව හදනවා; Orders ගන්නවා: ගෙවන්න, pack කරන්න, යවන්න                                                                       |
| Talks to          | Front door; Lookout; Reviews; Orders DB                                                                                                      | Front door; Lookout; Reviews; Orders DB                                                                                |
| Technical summary | A copy of the shop’s server. It keeps nothing important to itself, so it can stop at any time.                                               | Shop එකේ server එකේ copy එකක්. වැදගත් කිසිම දෙයක් තමන් ළඟ විතරක් තියාගන්නේ නැහැ, ඉතින් ඕනේ වෙලාවක නවතින්න පුළුවන්.                      |
| How it works      | It works through an order step by step, and writes each step into the Orders DB. For the stars it asks Reviews, with a few connections only. | Order එකක් step එකෙන් step එක කරනවා, හැම එකක්ම Orders DB එකේ ලියනවා. Stars ඉල්ලන්නේ Reviews එකෙන්, ඒකට connections කීපයක් විතරයි. |
| Responsibilities  | Check what comes in; Write down each step; Limit how much each service may use up                                                            | ඇතුළට එන දේ බලන්න; හැම step එකක්ම ලියන්න; එක service එකකට ගන්න පුළුවන් ප්‍රමාණය සීමා කරන්න                                         |
| Inputs            | Requests from the Front door                                                                                                                 | Front door එකෙන් එන requests                                                                                            |
| Outputs           | Answers for Kai; Orders in the Orders DB                                                                                                     | Kai ට උත්තර; Orders DB එකට orders                                                                                       |
| Examples          | comma? that means 30; 3 lines for Reviews                                                                                                    | comma ද? ඒ කියන්නේ 30; Reviews වලට lines 3යි                                                                              |
| Advantages        | Can be stopped and started without losing an order                                                                                           | Order එකක් නැති වෙන්නේ නැතුව නවත්තලා ආයෙත් පටන් ගන්න පුළුවන්                                                                      |
| Limitations       | Has the same bugs as Shop 2                                                                                                                  | Shop 2 එකේ තියෙන bugs ම මේකෙත් තියෙනවා                                                                                    |
| Technologies      | Node.js, Containers                                                                                                                          |                                                                                                                        |

### Shop 2 (shop2)

|                   | English                                                                                                                               | සිංහල                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Web server                                                                                                                            | Web server                                                                                                               |
| Simple summary    | The second engine, for when the first one stops.                                                                                      | දෙවෙනි engine එක, පළවෙනි එක නැවතුණාම ඕනේ වෙන එක.                                                                            |
| Like in real life | Like the second cashier, who opens when the first one goes home.                                                                      | පළවෙනි cashier ගෙදර ගියාම counter එක අරින දෙවෙනි කෙනා වගේ.                                                                   |
| What it does      | Does the same as Shop 1; Carries on when Shop 1 stops                                                                                 | Shop 1 කරන දේම කරනවා; Shop 1 නැවතුණාම වැඩේ දිගටම කරනවා                                                                     |
| Talks to          | Front door; Lookout; Orders DB                                                                                                        | Front door; Lookout; Orders DB                                                                                           |
| Technical summary | The same program as Shop 1. It helps against everything that hits only one copy, and not against a bug that both have.                | Shop 1 එකේ program එකම තමයි. එක copy එකකට විතරක් වදින දේවල් වලට මේක උදව් වෙනවා, දෙකේම තියෙන bug එකකට උදව් වෙන්නේ නැහැ.            |
| How it works      | It runs all the time, and takes its share of the orders. When it gets an order that somebody has begun, it first reads how far it is. | හැම වෙලේම දුවනවා, orders වලින් තමන්ගේ කොටස ගන්නවා. වෙන කෙනෙක් පටන් ගත්ත order එකක් ලැබුණාම, මුලින්ම ඒක කොතනටද ඇවිත් තියෙන්නේ කියලා කියවනවා. |
| Responsibilities  | Have enough room to do all the work alone; Read the logbook before it carries on                                                      | ඔක්කොම වැඩ තනියම කරන්න ඉඩ තියාගන්න; දිගටම කරන්න කලින් logbook එක කියවන්න                                                            |
| Inputs            | Requests from the Front door                                                                                                          | Front door එකෙන් එන requests                                                                                              |
| Outputs           | Answers for Kai; Orders in the Orders DB                                                                                              | Kai ට උත්තර; Orders DB එකට orders                                                                                         |
| Examples          | open, too ✓; what’s done already?                                                                                                     | මමත් ඇරලා ✓; දැනටමත් කළේ මොනවද?                                                                                            |
| Advantages        | The shop stays open when one copy stops                                                                                               | එක copy එකක් නැවතුණත් shop එක ඇරලා                                                                                          |
| Limitations       | Costs as much as the first one; Needs the same database                                                                               | පළවෙනි එකට යන ගාණම යනවා; ඕනේ එකම database එක                                                                              |
| Technologies      | Node.js, Containers                                                                                                                   |                                                                                                                          |

### Lookout (lookout)

|                   | English                                                                                                                                        | සිංහල                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Kind              | Supervisor                                                                                                                                     | Supervisor                                                                                                            |
| Simple summary    | Sits up on the mast, looks around, and rings the bell.                                                                                         | කණුව උඩ ඉඳන් වටපිට බලනවා, bell එක ගහනවා.                                                                                 |
| Like in real life | Like a lifeguard on a high chair at the pool.                                                                                                  | Pool එක ළඟ උස පුටුවක ඉන්න lifeguard වගේ.                                                                                 |
| What it does      | Asks the shops whether they’re well; Starts them again; Calls Mia                                                                              | Shops හොඳින්ද කියලා අහනවා; ඒවා ආයෙත් පටන් ගන්නවා; Mia ට කතා කරනවා                                                           |
| Talks to          | Front door; Shop 1; Shop 2                                                                                                                     | Front door; Shop 1; Shop 2                                                                                            |
| Technical summary | Checks whether the copies are alive, starts them again with growing pauses, and calls a person when that doesn’t help.                         | Copies පණපිටින්ද කියලා බලනවා, හැම පාරම වැඩිපුර ඉඳලා ආයෙත් පටන් ගන්නවා, ඒකෙන් වැඩක් නැත්නම් මනුස්සයෙක්ට කතා කරනවා.                     |
| How it works      | It sends each copy a small request every few seconds. After several missing answers in a row, it takes the copy for dead, and starts it again. | තත්පර කීපෙකට සැරයක් හැම copy එකකටම පොඩි request එකක් යවනවා. දිගටම පාරවල් කීපයක් උත්තර නැත්නම්, ඒක මැරිලා කියලා හිතලා ආයෙත් පටන් ගන්නවා. |
| Responsibilities  | Notice when a copy stops or goes silent; Start it again, and wait longer each time; Know when to give up                                       | Copy එකක් නැවතුණාම හරි සද්ද නැති වුණාම හරි දැනගන්න; ආයෙත් පටන් ගන්න, හැම පාරම වැඩිපුර ඉන්න; අතාරින්න ඕනේ කවදද කියලා දැනගන්න             |
| Inputs            | Answers from the shops; The news that a process has ended                                                                                      | Shops වලින් එන උත්තර; Process එකක් ඉවර වුණා කියන ආරංචිය                                                                      |
| Outputs           | Restarts; News for the Front door; A call to a person                                                                                          | Restarts; Front door එකට ආරංචි; මනුස්සයෙක්ට call එකක්                                                                      |
| Examples          | 3 calls, no answer; 10 s, 20 s, 40 s…                                                                                                          | 3 පාරක්, උත්තර නැහැ; තත්පර 10, 20, 40…                                                                                   |
| Advantages        | Works at three in the morning, too                                                                                                             | පාන්දර තුනටත් වැඩ කරනවා                                                                                                  |
| Limitations       | Can’t tell slow from dead; Doesn’t notice wrong answers                                                                                        | හෙමින්ද මැරිලාද කියලා කියන්න බැහැ; වැරදි උත්තර අහුවෙන්නේ නැහැ                                                                   |
| Technologies      | Kubernetes, systemd, Erlang supervisors                                                                                                        |                                                                                                                       |

### Reviews (reviews)

|                   | English                                                                                                                            | සිංහල                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Kind              | Service                                                                                                                            | Service                                                                                                  |
| Simple summary    | The flag. Pretty, but the ship sails without it.                                                                                   | කොඩිය. ලස්සනයි, ඒත් ඒක නැතුවත් ship එක යනවා.                                                                   |
| Like in real life | Like the cherry on top of an ice cream.                                                                                            | Ice cream එකක් උඩ තියෙන cherry එක වගේ.                                                                     |
| What it does      | Says how many stars the kettle has                                                                                                 | Kettle එකට stars කීයද කියලා කියනවා                                                                          |
| Talks to          | Shop 1                                                                                                                             | Shop 1                                                                                                   |
| Technical summary | A service of its own for the stars. When it’s slow, it may use up only its own share of the connections.                           | Stars වලට වෙනම තියෙන service එකක්. හෙමින් වුණාම, connections වලින් තමන්ගේ කොටස විතරයි ඉවර කරන්න පුළුවන්.               |
| How it works      | The shop asks it for each page. If too many questions are waiting already, the shop doesn’t ask, and shows the page without stars. | හැම page එකකටම shop එක මේකෙන් අහනවා. දැනටමත් ප්‍රශ්න වැඩියි නම් shop එක අහන්නේ නැහැ, stars නැතුව page එක පෙන්නනවා. |
| Responsibilities  | Give the stars for a product                                                                                                       | Product එකක stars දෙන්න                                                                                   |
| Inputs            | Questions from the shops                                                                                                           | Shops වලින් එන ප්‍රශ්න                                                                                       |
| Outputs           | Stars and reviews                                                                                                                  | Stars සහ reviews                                                                                         |
| Examples          | without me: fine; no answer…                                                                                                       | මම නැතත් කමක් නැහැ; උත්තරයක් නැහැ…                                                                           |
| Advantages        | Can stop without closing the shop                                                                                                  | Shop එක වහන්නේ නැතුව නවතින්න පුළුවන්                                                                            |
| Limitations       | Without a wall, it can hold up everything else                                                                                     | බිත්තියක් නැත්නම්, අනිත් ඔක්කොම හිර කරන්න පුළුවන්                                                                      |
| Technologies      | A service with its own database                                                                                                    |                                                                                                          |

### Orders DB (db)

|                   | English                                                                                                                            | සිංහල                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                           | Database                                                                                                                                |
| Simple summary    | The logbook.                                                                                                                       | Ship එකේ logbook එක.                                                                                                                    |
| Like in real life | Like a bookmark that shows everybody where to read on.                                                                             | කියවන්න ඕනේ කොතන ඉඳන්ද කියලා හැමෝටම පෙන්නන bookmark එකක් වගේ.                                                                                 |
| What it does      | Remembers every order, and how far it is                                                                                           | හැම order එකක්ම, ඒක කොතනටද ඇවිත් තියෙන්නේ කියලත් මතක තියාගන්නවා                                                                                  |
| Talks to          | Shop 1; Shop 2                                                                                                                     | Shop 1; Shop 2                                                                                                                          |
| Technical summary | Holds each order and how far it is, so that any copy can carry on. Both shops share it, and that makes it the next part to double. | හැම order එකක්ම, ඒක කොතනද කියලත් තියාගන්නවා, ඉතින් ඕනේම copy එකකට දිගටම කරන්න පුළුවන්. Shops දෙකම පාවිච්චි කරන්නේ මේක, ඒ නිසා ඊළඟට දෙකක් ඕනේ වෙන්නේ මේකෙන්. |
| How it works      | The shops write each step of an order here as soon as it’s done. It also counts the tries, and refuses changes from an old turn.   | Order එකක step එකක් ඉවර වුණ ගමන් shops ඒක මෙතන ලියනවා. Tries ගණන් කරන්නෙත්, පරණ වාරෙකින් එන වෙනස්කම් හරවලා යවන්නෙත් මේක.                             |
| Responsibilities  | Keep each order’s steps; Refuse an old turn; Put an order aside after a few tries                                                  | හැම order එකකම steps තියාගන්න; පරණ වාරයක් හරවලා යවන්න; Tries කීපෙකට පස්සේ order එකක් පැත්තකින් තියන්න                                               |
| Inputs            | Orders and steps from both shops                                                                                                   | Shops දෙකෙන්ම එන orders සහ steps                                                                                                         |
| Outputs           | How far an order is; The next order                                                                                                | Order එකක් කොතනද කියන එක; ඊළඟ order එක                                                                                                    |
| Examples          | 1. paid; 1 is too old: no ✓                                                                                                        | 1. ගෙව්වා; 1 පරණ වැඩියි: බැහැ ✓                                                                                                            |
| Advantages        | An order survives when a shop stops                                                                                                | Shop එකක් නැවතුණත් order එක බේරෙනවා                                                                                                        |
| Limitations       | While there’s only one, both shops stop with it                                                                                    | තියෙන්නේ එකක් විතරක් නම්, ඒකත් එක්ක shops දෙකම නවතිනවා                                                                                           |
| Technologies      | PostgreSQL, MySQL, A managed cloud database                                                                                        |                                                                                                                                         |

## Words to know

| Term                    | English                                                                                         | සිංහල                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Fault                   | The cause of a problem, such as a bug, a broken disk or a typing mistake.                       | ප්‍රශ්නයක හේතුව: bug එකක්, කැඩිච්ච disk එකක්, type කරද්දී වුණ වැරදීමක් වගේ.                        |
| Error                   | Something wrong inside the system, because of a fault. Nobody may have seen it yet.             | Fault එකක් නිසා system එක ඇතුළේ වැරදිච්ච දෙයක්. තාම කවුරුත් දැකලා නැති වෙන්න පුළුවන්.                |
| Failure                 | The system doesn’t do its job, and people notice.                                               | System එක තමන්ගේ වැඩේ කරන්නේ නැහැ, මිනිස්සුන්ට ඒක දැනෙනවා.                                    |
| Fault tolerance         | Doing the job correctly although some parts are broken.                                         | කොටස් කීපයක් කැඩිලා තිබ්බත්, වැඩේ හරියටම කරන එක.                                               |
| Single point of failure | One part that takes everything down with it when it stops.                                      | නැවතුණාම අනිත් ඔක්කොමත් එක්කගෙන යන එක කොටසක්.                                                 |
| Load balancer           | A part in front of several copies that hands each request to one of them.                       | Copies කීපෙකට ඉස්සරහින් ඉඳන්, හැම request එකක්ම එකකට දෙන කොටසක්.                              |
| Redundancy              | Having more copies of something than you need on a good day.                                    | හොඳ දවසකට ඕනේ ගාණට වඩා copies තියාගන්න එක.                                               |
| Failover                | Switching to another copy when one stops.                                                       | එකක් නැවතුණාම වෙන copy එකකට මාරු වෙන එක.                                                  |
| Correlated failure      | Several parts fail together, because of the same cause.                                         | එකම හේතුවක් නිසා කොටස් කීපයක් එකට fail වෙන එක.                                               |
| Bulkhead                | A wall between parts of a system, so that trouble in one can’t use up what the others need.     | System එකක කොටස් අතර බිත්තියක්. එකක ප්‍රශ්නයකින්, අනිත් ඒවාට ඕනේ දේවල් ඉවර වෙන්නේ නැහැ.             |
| Connection pool         | A fixed number of open connections that are lent out and given back.                            | ඇරලා තියෙන connections නියමිත ගාණක්. ඒවා ඉල්ලගෙන පාවිච්චි කරලා ආපහු දෙනවා.                      |
| Failure detection       | Finding out that a part has stopped, is silent or answers wrongly.                              | කොටසක් නැවතිලාද, සද්ද නැද්ද, වැරදි උත්තර දෙනවද කියලා හොයාගන්න එක.                              |
| Health check            | A small question, asked again and again, to see whether a part is well.                         | කොටසක් හොඳින්ද කියලා බලන්න, ආයෙත් ආයෙත් අහන පොඩි ප්‍රශ්නයක්.                                      |
| Majority vote           | Several copies answer, and the answer that more than half of them give wins.                    | Copies කීපයක් උත්තර දෙනවා, බාගෙකට වඩා දෙන උත්තරේ දිනනවා.                                    |
| Supervisor              | A program that watches other programs, and starts them again when they end.                     | වෙන programs බලාගෙන ඉඳලා, ඒවා ඉවර වුණාම ආයෙත් පටන් ගන්න program එකක්.                       |
| Crash loop              | A program that’s started again and again, and crashes each time.                                | ආයෙත් ආයෙත් පටන් ගන්න, හැම පාරම crash වෙන program එකක්.                                     |
| Exponential backoff     | Waiting twice as long before each new try, up to a limit.                                       | හැම අලුත් try එකකට කලින්ම දෙගුණයක් ඉන්න එක, සීමාවක් වෙනකම්.                                      |
| Checkpoint              | Saved progress, from which the work can go on after a crash.                                    | Save කරපු තැනක්. Crash එකකින් පස්සේ වැඩේ එතන ඉඳන් කරන්න පුළුවන්.                                 |
| Stateless service       | A service that keeps nothing important to itself, so any copy can carry on.                     | වැදගත් කිසිම දෙයක් තමන් ළඟ විතරක් තියාගන්නේ නැති service එකක්, ඉතින් ඕනේම copy එකකට දිගටම කරන්න පුළුවන්. |
| Idempotency key         | A number that stays the same when an order is sent again, so that it’s only done once.          | Order එකක් ආයෙත් යැව්වත් වෙනස් නොවෙන අංකයක්, ඒ නිසා වැඩේ කරන්නේ එක පාරයි.                       |
| Chaos engineering       | Careful experiments that break something on purpose, to see whether the system stands up to it. | System එකට දරාගන්න පුළුවන්ද කියලා බලන්න, ඕනකමින්ම දෙයක් කඩලා පරිස්සමෙන් කරන experiments.           |
| Steady state            | What normal looks like, in numbers, such as 99 of 100 orders that work.                         | සාමාන්‍ය දවසක් කොහොමද කියලා අංක වලින් කියන එක, orders 100න් 99ක් වැඩ වගේ.                      |
| Blast radius            | How much is hit when something goes wrong.                                                      | මොනවහරි වැරදුණාම ඒක කොච්චරකට වදිනවද කියන එක.                                                |
| Split brain             | Two copies both think that they’re in charge.                                                   | වැඩේ බාර තමන්ට කියලා copies දෙකක්ම හිතන එක.                                                |
| Lease                   | The right to do a job for a limited time. After that, somebody else may get it.                 | වැඩක් කරන්න, සීමිත කාලෙකට ලැබෙන අයිතිය. ඊට පස්සේ ඒක වෙන කෙනෙක්ට ලැබෙන්න පුළුවන්.                   |
| Fencing token           | A number that grows with each turn, so that work from an old turn can be refused.               | හැම වාරෙකටම වැඩි වෙන අංකයක්. ඒකෙන් පරණ වාරෙක වැඩ හරවලා යවන්න පුළුවන්.                         |
| Query of death          | A request whose content crashes every server that handles it.                                   | ඇතුළේ තියෙන දේ නිසා, අල්ලන හැම server එකක්ම crash කරන request එකක්.                          |
| Dead-letter queue       | A separate place for work that failed several times, so that a person can look at it.           | පාරවල් කීපයක් fail වුණ වැඩ දාන වෙනම තැනක්, පස්සේ මනුස්සයෙක්ට බලන්න.                              |

## Message captions

| Message          | English                                   | සිංහල                                 |
| ---------------- | ----------------------------------------- | ------------------------------------ |
| two-kettles      | Two kettles: how much is that?            | Kettles දෙකක් කීයද?                    |
| total-nan        | The total: not a number                   | එකතුව: අංකයක් නෙවෙයි                    |
| total-60         | The total: 60 euros                       | එකතුව: euros 60යි                      |
| order            | One kettle, please                        | Kettle එකක් දෙන්න                      |
| ordered          | Ordered!                                  | Order කළා!                           |
| ordered-no-stars | Ordered! And there are no stars today     | Order කළා! අද stars නැහැ             |
| error-page       | Sorry, the shop doesn’t work              | Sorry, shop එක වැඩ නැහැ              |
| how-much         | How much is the kettle?                   | Kettle එක කීයද?                       |
| three-euros      | 3 euros                                   | Euros 3යි                             |
| thirty-euros     | 30 euros                                  | Euros 30යි                            |
| one-parcel       | Your kettle is on its way                 | ඔයාගේ kettle එක එනවා                 |
| two-parcels      | Your kettle is on its way, twice          | ඔයාගේ kettle එක එනවා, දෙපාරක්         |
| get-stars        | How many stars has the kettle?            | Kettle එකට stars කීයද?                |
| save-order       | Please write down this order              | මේ order එක ලියාගන්න                   |
| saved            | It’s written down                         | ලියාගත්තා                              |
| save-paid        | Order 7: paid                             | Order 7: ගෙව්වා                       |
| save-packed      | Order 7: packed as well                   | Order 7: pack කළා                    |
| save-sent        | Order 7: sent as well                     | Order 7: යැව්වා                       |
| read-order       | How far is order 7?                       | Order 7 කොතනටද ඇවිත් තියෙන්නේ?           |
| already-paid     | It’s paid already                         | දැනටමත් ගෙවලා                         |
| are-you-there    | Are you there?                            | ඉන්නවද?                               |
| im-here          | Yes, I’m here                             | ඔව්, මම ඉන්නවා                         |
| start-again      | Start again                               | ආයෙත් පටන් ගන්න                         |
| stop             | Please stop                               | නවතින්න                                |
| take-over        | Order 7 is your job now                   | දැන් order 7 ඔයාගේ වැඩක්               |
| turn-2           | Order 7 is your job now. Your number is 2 | දැන් order 7 ඔයාගේ වැඩක්. ඔයාගේ අංකය 2 |
| send-kettle      | Send Kai’s kettle                         | Kai ගේ kettle එක යවන්න                |
| send-1           | Send Kai’s kettle. My number is 1         | Kai ගේ kettle එක යවන්න. මගේ අංකය 1    |
| send-2           | Send Kai’s kettle. My number is 2         | Kai ගේ kettle එක යවන්න. මගේ අංකය 2    |
| refused          | No, that number’s too old                 | බැහැ, ඒ අංකය පරණ වැඩියි                |
| order-4          | Order 4, without an item                  | Order 4, item එකක් නැහැ               |
| next-orders      | The next order, please                    | ඊළඟ order එක දෙන්න                    |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                 | සිංහල                  |
| --------------- | ----------------------- | --------------------- |
| price-comma     | price: 30,00            | price: 30,00          |
| nan             | 2 × price = NaN         | 2 × price = NaN       |
| total-nan       | total: NaN ✗            | total: NaN ✗          |
| comma-means     | comma? that means 30    | comma ද? ඒ කියන්නේ 30   |
| total-60        | total: 60 ✓             | total: 60 ✓           |
| fine-without    | without me: fine        | මම නැතත් කමක් නැහැ      |
| no-shop         | without me: no shop     | මම නැත්නම් කඩේ නැහැ     |
| no-orders       | without me: no orders   | මම නැත්නම් orders නැහැ  |
| no-way-in       | without me: no way in   | මම නැත්නම් පාරක් නැහැ    |
| stopped         | stopped ✗               | නැවතුණා ✗              |
| error-page      | error page ✗            | error page එකක් ✗      |
| open-too        | open, too ✓             | මමත් ඇරලා ✓            |
| ask-shop2       | then I’ll ask Shop 2    | එහෙනම් Shop 2ගෙන් අහනවා |
| ordered         | ordered ✓               | order කළා ✓           |
| cant-sell       | can’t sell ✗            | විකුණන්න බැහැ ✗          |
| no-answer       | no answer…              | උත්තරයක් නැහැ…          |
| ten-busy        | 10 of 10 lines busy ✗   | lines 10න් 10ම busy ✗  |
| cant-buy        | can’t buy ✗             | ගන්න බැහැ ✗            |
| three-lines     | 3 lines for Reviews     | Reviews වලට lines 3යි  |
| no-stars        | no stars, but bought ✓  | stars නැහැ, ඒත් ගත්තා ✓ |
| crashed         | crashed ✗               | crash වුණා ✗           |
| saw-that        | I saw that ✓            | ඒක දැක්කා ✓            |
| stuck           | stuck…                  | හිර වෙලා…              |
| three-calls     | 3 calls, no answer      | 3 පාරක්, උත්තර නැහැ     |
| three-euros     | kettle: 3 euros         | kettle: euros 3යි      |
| thirty-euros    | kettle: 30 euros        | kettle: euros 30යි     |
| both-answer     | both answer ✓           | දෙන්නම උත්තර දෙනවා ✓    |
| three-or-thirty | 3 or 30?                | 3ද, 30ද?              |
| mixed-up        | all mixed up ✗          | ඔක්කොම පැටලිලා ✗        |
| start-clean     | start again, clean      | මුල ඉඳන් පටන් ගන්න        |
| like-new        | like new ✓              | අලුත් එකක් වගේ ✓         |
| longer          | 10 s, 20 s, 40 s…       | තත්පර 10, 20, 40…      |
| enough          | that’s enough: Mia!     | දැන් ඇති: Mia!          |
| paid            | 1. paid                 | 1. ගෙව්වා              |
| whats-done      | what’s done already?    | දැනටමත් කළේ මොනවද?     |
| then-pack       | then I’ll pack it       | එහෙනම් මම pack කරනවා   |
| all-done        | paid, packed, sent ✓    | paid, packed, sent ✓  |
| paid-once       | one kettle, paid once ✓ | එක පාරයි ගෙව්වේ ✓       |
| drill           | drill: stop Shop 1      | drill: Shop 1 නවත්තනවා |
| on-purpose      | stopped on purpose      | ඕනකමින්ම නැවැත්තුවා       |
| still-asking    | still asking Shop 1     | තාම Shop 1ගෙන් අහනවා   |
| stop-drill      | stop the drill!         | drill එක නවත්තන්න!      |
| ask-other       | no answer? ask Shop 2   | නැද්ද? Shop 2ගෙන් අහනවා |
| didnt-notice    | didn’t notice ✓         | දැනුණේවත් නැහැ ✓        |
| frozen          | frozen…                 | freeze වෙලා…          |
| one-gone        | Shop 1 is gone          | Shop 1 නැතිවුණා         |
| sent-it         | sent it ✓               | යැව්වා ✓               |
| where-was-i     | where was I? Sending!   | කොහෙද හිටියේ? යවනවා!    |
| sent-twice      | sent twice ✗            | දෙපාරක් යැව්වා ✗        |
| two-kettles     | two kettles? ✗          | kettles දෙකක්ද? ✗      |
| number-1        | number 1, frozen…       | අංක 1, freeze වෙලා…   |
| number-2        | I’m number 2 ✓          | මම අංක 2 ✓            |
| newest-2        | newest: 2               | අලුත්ම එක: 2            |
| too-old         | 1 is too old: no ✓      | 1 පරණ වැඩියි: බැහැ ✓    |
| one-kettle      | one kettle ✓            | එක kettle එකයි ✓       |
| crash-4         | order 4: crash ✗        | order 4: crash ✗      |
| four-first      | 4 first, then 5 to 10   | මුලින් 4, ඊළඟට 5–10      |
| again           | again, and again…       | ආයෙත්, ආයෙත්…           |
| where-kettle    | where’s my kettle? ✗    | මගේ kettle එක කෝ? ✗   |
| try-3           | order 4: try 3 of 3     | order 4: try 3න් 3     |
| aside           | order 4: put aside      | order 4: පැත්තකට       |
| five-to-ten     | 5 to 10: done ✓         | 5–10: ඉවරයි ✓          |
| there-it-is     | there it is ✓           | ඔන්න ආවා ✓             |
| mia-four        | Mia, see order 4        | Mia, order 4 බලන්න     |
