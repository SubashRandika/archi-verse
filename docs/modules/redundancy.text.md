# Redundancy module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/redundancy/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [redundancy.md](redundancy.md).

---

## Main path

## How many spares? · Spares කීයක් ඕනේද?

### 1. One more than you need · ඕනේ ගාණට වඩා එකක්

**Watch:** Shop 1 is good at its job (“I can do 50 a second”), and so is Shop 2. Today, everybody wants a kettle (“rush: 70 a second”). Together, that’s easy. Then Shop 1 stops (“stopped ✗”), and Shop 2 gets everything (“70 for 50: too many ✗”). Kai waits and waits (“still waiting… ✗”). For the next rush, there’s a third shop (“one more ✓”). Shop 1 stops again, and the other two share the work (“35 for me ✓”, “35 for me, too ✓”). Kai doesn’t notice a thing (“ordered ✓”).

**බලන්න:** Shop 1 වැඩේට දක්ෂයි (“තත්පරේට 50ක් පුළුවන්”), Shop 2ත් එහෙමයි. අද හැමෝටම kettle එකක් ඕනේ (“සෙනඟ: තත්පරේට 70යි”). දෙන්නම එකතු වුණාම ඒක ලේසියි. ඊට පස්සේ Shop 1 නවතිනවා (“නැවතුණා ✗”), ඔක්කොම එන්නේ Shop 2ට (“50ට 70ක්: වැඩියි ✗”). Kai බලාගෙනම ඉන්නවා (“තාම බලාගෙන… ✗”). ඊළඟ පාර සෙනඟ එද්දී තුන්වෙනි shop එකක් තියෙනවා (“තව එකක් ✓”). Shop 1 ආයෙත් නවතිනවා, අනිත් දෙක වැඩේ බෙදාගන්නවා (“මට 35යි ✓”, “මටත් 35යි ✓”). Kai ට මුකුත් දැනෙන්නේ නැහැ (“order කළා ✓”).

#### Beginner

**In simple words**

Your football team needs five children. You bring exactly five. Then one gets a tummy ache, and now four have to run for five. Puff, puff! Next time, you bring six. Somebody’s got a tummy ache? Never mind, there are still five.

**Like in real life**

You’re making pancakes, and you buy one egg more than you need. One always falls on the floor.

**සරලව කිව්වොත්**

ඔයාගේ football team එකට ළමයි පස්දෙනෙක් ඕනේ. ඔයා හරියටම පස්දෙනෙක් එක්කගෙන එනවා. එක්කෙනෙක්ට බඩේ අමාරුව හැදෙනවා, දැන් හතරදෙනෙක් පස්දෙනෙක්ගේ වැඩේට දුවන්න ඕනේ. හති! ඊළඟ පාර හයදෙනෙක් එක්කගෙන එනවා. කාටහරි බඩේ අමාරුද? කමක් නැහැ, තාම පස්දෙනෙක් ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Pancakes හදන්න ඕනේ ගාණට වඩා බිත්තර එකක් වැඩිපුර ගන්නවා. හැමදාම එකක් බිම වැටෙනවනේ.

#### Advanced

**How it works**

- **N+1:** N is how many you need, and one more is the spare (Wikipedia). Count N at the busiest hour, not on a quiet morning (general).
- **Always count without the one that’s gone.** Two servers that are each 60% busy look relaxed. If one fails, the other would have to do 120% (Azure docs).
- **Too few is worse than a bit slow.** In a rush of 70 a second, one of two shops stopped. After that, only 101 of 259 orders were answered within a second. With three shops, all 259 were (tried out).
- **Have the spare before you need it.** Starting new servers during an outage is less reliable, because you’d be reacting when something is already broken (Amazon Builders’ Library).
- **More copies make the spare cheaper.** With three places, Amazon provides half as much again as it needs, and each place runs at 66% of what it was tested for (Amazon Builders’ Library). With two places, it would have to be double.

**Example**

_As many as you need, and one more_

```
const rush = 70;    // orders a second
const oneShop = 50; // what one can do

const n = Math.ceil(rush / oneShop);
const shops = n + 1; // 2 + 1 = 3
```

**මෙය වැඩ කරන හැටි**

- **N+1:** N කියන්නේ ඕනේ ගාණ, spare එක තව එකක් (Wikipedia). N ගණන් කරන්න ඕනේ සෙනඟ වැඩිම පැයට, නිස්කලංක උදේකට නෙවෙයි (general).
- **හැමදාම ගණන් කරන්න, නැති වෙන එක අතෑරලා:** 60% ගාණේ busy servers දෙකක් බලද්දී නිදහස් වගේ. ඒත් එකක් fail වුණොත් අනිත් එකට 120%ක් කරන්න වෙනවා (Azure docs).
- **මදි වෙන එක, ටිකක් හෙමින් වෙනවට වඩා නරකයි:** තත්පරේට orders 70ක් එද්දී, shops දෙකෙන් එකක් නැවතුණා. ඊට පස්සේ orders 259න් තත්පරයක් ඇතුළත උත්තර ලැබුණේ 101කට විතරයි. Shops තුනක් එක්ක 259ටම ලැබුණා (try කරලා බැලුවා).
- **Spare එක ඕනේ වෙන්න කලින්ම තියාගන්න:** ප්‍රශ්නයක් අස්සේ අලුත් servers පටන් ගන්න එක එච්චර විශ්වාස නැහැ: එතකොට ඔයා වැඩ පටන් ගන්නේ දේවල් කැඩුණට පස්සේ (Amazon Builders’ Library).
- **Copies වැඩි වෙද්දී spare එක ලාබයි:** තැන් තුනක් තියෙද්දී, Amazon ඕනේ ගාණට තව බාගයක් එකතු කරනවා. එතකොට එක තැනක් දුවන්නේ test කරපු ප්‍රමාණෙන් 66%ක් (Amazon Builders’ Library). තැන් දෙකක් විතරක් නම් දෙගුණයක් ඕනේ වෙනවා.

**උදාහරණය**

_ඕනේ ගාණයි, තව එකකුයි_

```
const rush = 70;    // orders a second
const oneShop = 50; // what one can do

const n = Math.ceil(rush / oneShop);
const shops = n + 1; // 2 + 1 = 3
```

_Words to know:_ Redundancy, N+1, Overprovisioning · _Message:_ One kettle, please

---

### 2. Play or wait? · සෙල්ලම් කරනවද, බලාගෙන ඉන්නවද?

**Watch:** There are two ways to have a spare. In the first, everybody plays. The Front door hands out orders in turn (“one for each of you”), and all three are busy (“working ✓”). In the second, Shop 3 only waits (“I’m only waiting…”). Shop 1 stops (“stopped ✗”), and somebody has to call the spare first (“Shop 3, your turn!”). That takes a moment (“just a moment…”). Then Shop 3 joins in (“working ✓”), and Kai gets the kettle (“ordered ✓”).

**බලන්න:** Spare එකක් තියාගන්න විදිහ දෙකයි. පළවෙනි එකේ හැමෝම සෙල්ලම් කරනවා. Front door එක orders මාරුවෙන් මාරුවට දෙනවා (“එක්කෙනාට එක ගාණේ”), තුනම වැඩ (“වැඩ ✓”). දෙවෙනි එකේ Shop 3 බලාගෙන විතරක් ඉන්නවා (“මම බලාගෙන විතරයි…”). Shop 1 නවතිනවා (“නැවතුණා ✗”), මුලින්ම කවුරුහරි spare එකට කතා කරන්න ඕනේ (“Shop 3, ඔයාගේ වාරේ!”). ඒකට පොඩි වෙලාවක් යනවා (“පොඩ්ඩක් ඉන්න…”). ඊට පස්සේ Shop 3 එකතු වෙනවා (“වැඩ ✓”), Kai ට kettle එක ලැබෙනවා (“order කළා ✓”).

#### Beginner

**In simple words**

Do all six children run around on the field? Then nothing happens if one sits down. The others just go on. Or does one wait on the bench? Then somebody has to shout: “Come on, it’s your turn!” And the child on the bench has to put their juice down first.

**Like in real life**

Two tills are open at the supermarket. If one closes, you go to the other. If only one’s open, somebody has to be called first: “Till two, please!”

**සරලව කිව්වොත්**

ළමයි හයදෙනාම ground එකේ දුවනවද? එතකොට එක්කෙනෙක් වාඩි වුණත් ප්‍රශ්නයක් නැහැ, අනිත් අය දිගටම සෙල්ලම් කරනවා. නැත්නම් එක්කෙනෙක් bench එකේ ඉන්නවද? එතකොට කවුරුහරි කෑගහන්න ඕනේ: “එන්න, දැන් ඔයාගේ වාරේ!” ඒ ළමයට මුලින් juice එක පැත්තකින් තියන්නත් ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Supermarket එකේ counters දෙකක් ඇරලා. එකක් වැහුවොත් අනිත් එකට යනවා. ඇරලා තියෙන්නේ එකක් විතරක් නම්, මුලින් කාටහරි කතා කරන්න වෙනවා: “දෙවෙනි counter එකට එන්න!”

#### Advanced

**How it works**

- **Active-active:** all copies work. If one goes, nothing has to be started. The load balancer sends the requests somewhere else (Amazon Builders’ Library).
- **Active-passive:** one works, and the other one waits until the first one fails, or is being looked after (Azure docs). It’s also called active-standby.
- **A copy that works is a copy that’s known to work.** With a waiting one, you find out on the bad day (general). Step 8 does something about that.
- **The trap in active-active:** the spare isn’t visible. If all three get busier and busier, it’s used up one day, and nobody has noticed (general). So keep asking: would it be enough without one?
- **Waiting is right where only one may do the job,** such as a database with a single place for all writes (Amazon Builders’ Library). That’s chapter 2.
- **Safe costs money.** Copies that all work, with room to spare in each, are the most resilient design, and cost more to run (Azure docs).

**Example**

_The two kinds, side by side_

```
               all work   one waits
one stops      skip it    wake it up
does it work?  we see it  we hope so
the danger     no room    no practice
good for       shops      databases
```

**මෙය වැඩ කරන හැටි**

- **Active-active:** Copies ඔක්කොම වැඩ. එකක් නැති වුණාම මුකුත් පටන් ගන්න ඕනේ නැහැ. Load balancer එක requests වෙන තැනකට යවනවා (Amazon Builders’ Library).
- **Active-passive:** එකක් වැඩ කරනවා. අනිත් එක, පළවෙනි එක fail වෙනකම් හරි, ඒක හදන්න නවත්තනකම් හරි බලාගෙන ඉන්නවා (Azure docs). ඒකට active-standby කියලත් කියනවා.
- **වැඩ කරන copy එකක් කියන්නේ, වැඩ කරනවා කියලා දන්න එකක්:** බලාගෙන ඉන්න එකක් ගැන දැනගන්නේ නරක දවසේදී (general). 8 වෙනි step එකේ ඒකට විසඳුමක් තියෙනවා.
- **Active-active වල උගුල:** Spare එක පේන්නේ නැහැ. තුනම ටික ටික busy වුණොත්, දවසක් spare එක ඉවර වෙලා, කවුරුත් ඒක දැකලත් නැහැ (general). ඉතින් දිගටම අහන්න: එකක් නැති වුණත් ඇතිද?
- **වැඩේ කරන්න පුළුවන් එක්කෙනෙක්ට විතරක් නම්, බලාගෙන ඉන්න එක හරි:** ලියන්නේ එකම තැනක වෙන database එකක් වගේ (Amazon Builders’ Library). ඒක 2 වෙනි පරිච්ඡේදයේ එනවා.
- **ආරක්ෂාවට සල්ලි යනවා:** ඔක්කොම වැඩ කරන, හැම එකකම ඉඩ ඉතුරු copies තමයි වැඩියෙන්ම දරාගන්න පුළුවන් විදිහ. ඒත් දුවන්න යන ගාණත් වැඩියි (Azure docs).

**උදාහරණය**

_ජාති දෙක, එක ළඟ_

```
               all work   one waits
one stops      skip it    wake it up
does it work?  we see it  we hope so
the danger     no room    no practice
good for       shops      databases
```

_Words to know:_ Active-active, Active-passive, Standby, Load balancer · _Message:_ It’s your turn, please start

---

### 3. How ready is the spare? · Spare එක කොච්චර ලෑස්තිද?

**Watch:** Shop 3 is the spare, and Shop 1 stops three times (“stopped ✗”). The first time, Shop 3 is off (“switched off”). It has to start, and learn all the prices (“start, read prices…”). Kai waits for ages (“waiting, waiting…”). The second time, it’s on, but it doesn’t know anything yet (“on, but no prices”). It’s quicker, but not quick (“waiting…”). The third time, it has read everything already (“on, prices ready ✓”), and Kai gets an answer at once (“ordered ✓”).

**බලන්න:** Spare එක Shop 3, Shop 1 තුන් පාරක් නවතිනවා (“නැවතුණා ✗”). පළවෙනි පාර Shop 3 off (“off කරලා”). ඒක පටන් අරන්, prices ඔක්කොම ඉගෙනගන්න ඕනේ (“on වෙලා, prices බලලා…”). Kai ගොඩක් වෙලා ඉන්නවා (“බලාගෙන, බලාගෙන…”). දෙවෙනි පාර ඒක on, ඒත් තාම මුකුත් දන්නේ නැහැ (“on, ඒත් prices නැහැ”). කලින්ට වඩා ඉක්මන්, ඒත් ඉක්මනම නැහැ (“බලාගෙන…”). තුන්වෙනි පාර ඔක්කොම කලින්ම කියවලා (“on, prices ලෑස්තියි ✓”), Kai ට එවෙලේම උත්තරේ ලැබෙනවා (“order කළා ✓”).

#### Beginner

**In simple words**

One child is the spare, but still in bed at home. You ring! Then they have to get up, get dressed and come on their bike. That takes ages. Another one’s here already, but in slippers. And the third one has football boots on, and is hopping up and down: “Can I? Can I? Can I?”

**Like in real life**

At the fire station, the boots stand inside the trousers. Jump in, pull up, and off they go!

**සරලව කිව්වොත්**

Spare එක වෙන්න ඕනේ ළමයා තාම ගෙදර නිදි. ඔයා call කරනවා! නැගිටලා, ඇඳුම් ඇඳලා, bicycle එකෙන් එන්න ඕනේ. ඒකට හුඟක් වෙලා යනවා. තව කෙනෙක් දැනටමත් මෙතන, ඒත් slippers පිටින්. තුන්වෙනි කෙනා football boots දාගෙන පැන පැන ඉන්නවා: “මම යන්නද? මම යන්නද? මම යන්නද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fire station එකේ boots තියලා තියෙන්නේ කලිසම ඇතුළෙමයි. පනිනවා, උඩට අදිනවා, යනවා!

#### Advanced

**How it works**

- **Cold, warm and hot:** switched off, half ready, and completely ready (general).
- **Here, the first answer took** 424 ms from switched off, 272 ms from half ready, and 7 ms from ready (tried out). Most of it was reading 300,000 prices. A real server has to boot as well, so cold can mean minutes (general).
- **You pay for waiting less.** On Azure, a warm spare gives the shortest recovery of the designs that wait, and costs the most of them. A cold one is cheaper, and takes longer (Azure docs).
- **Ask what people mean.** On Azure, a warm spare is running, but small, and has to grow first (Azure docs). In PostgreSQL, a warm standby has all the data, and is only moments away from taking over (PostgreSQL docs).
- **Cold needs luck, too.** It has to start on the very day when everything’s going wrong, and when others may want new servers as well (general).

**Example**

_Read the prices before opening_

```
let prices;

async function getPrices() {
  prices ??= await readPrices();
  return prices;
}

// half ready: the first buyer waits
// ready: read them before opening
await getPrices();
server.listen(3000);
```

**මෙය වැඩ කරන හැටි**

- **Cold, warm, hot:** Off කරලා, බාගෙට ලෑස්තියි, සම්පූර්ණයෙන්ම ලෑස්තියි (general).
- **මෙතනදී පළවෙනි උත්තරේට ගිය වෙලාව:** Off එකකින් 424 ms, බාගෙට ලෑස්ති එකකින් 272 ms, ලෑස්ති එකකින් 7 ms (try කරලා බැලුවා). ඒකෙන් වැඩි හරියක් ගියේ prices 300,000ක් කියවන්න. ඇත්ත server එකක් boot වෙන්නත් ඕනේ, ඉතින් cold කියන්නේ විනාඩි ගාණක් වෙන්න පුළුවන් (general).
- **අඩුවෙන් ඉන්න නම් සල්ලි දෙන්න වෙනවා:** Azure වල, බලාගෙන ඉන්න විදිහ වලින් ඉක්මනටම හරි යන්නේ warm spare එක, වැඩිම ගාණ යන්නෙත් ඒකට. Cold එක ලාබයි, ඒත් වැඩි වෙලාවක් යනවා (Azure docs).
- **ඒ වචනෙන් කියන්නේ මොකක්ද කියලා අහන්න:** Azure වල warm spare එකක් දුවනවා, ඒත් පොඩියි, මුලින් ලොකු වෙන්න ඕනේ (Azure docs). PostgreSQL වල warm standby එකක data ඔක්කොම තියෙනවා, වැඩේ බාරගන්න යන්නේ පොඩි වෙලාවයි (PostgreSQL docs).
- **Cold වලට වාසනාවත් ඕනේ:** ඒක පටන් ගන්න ඕනේ ඔක්කොම වරදින දවසේමයි. එදාට අනිත් අයටත් අලුත් servers ඕනේ වෙන්න පුළුවන් (general).

**උදාහරණය**

_අරින්න කලින් prices කියවන්න_

```
let prices;

async function getPrices() {
  prices ??= await readPrices();
  return prices;
}

// half ready: the first buyer waits
// ready: read them before opening
await getPrices();
server.listen(3000);
```

_Words to know:_ Cold standby, Warm standby, Hot standby · _Message:_ What does everything cost?

---

## Two notebooks · පොත් දෙකක්

### 4. Copy the orders · Orders copy කරන්න

**Watch:** Shop 1 stops (“stopped ✗”), and it doesn’t matter. The shops don’t remember anything themselves (“I’ll ask the Orders DB”). But what if the Orders DB stops? Nobody else knows the orders! So it gets a partner (“I write it down, too”). Kai orders. The Orders DB writes it down (“order 7 ✓”), and tells the copy right away (“order 7, too ✓”). Now it’s in two places (“ordered ✓”).

**බලන්න:** Shop 1 නවතිනවා (“නැවතුණා ✗”), ඒත් ඒකෙන් ප්‍රශ්නයක් නැහැ. Shops වලට තමන්ට කියලා මුකුත් මතක නැහැ (“Orders DB එකෙන් අහනවා”). ඒත් Orders DB එක නැවතුණොත්? Orders දන්න වෙන කවුරුත් නැහැ! ඉතින් ඒකට යාළුවෙක් දෙනවා (“මමත් ලියාගන්නවා”). Kai order කරනවා. Orders DB එක ඒක ලියලා (“order 7 ✓”), එවෙලේම copy එකටත් කියනවා (“order 7 මටත් ✓”). දැන් ඒක තැන් දෙකක තියෙනවා (“order කළා ✓”).

#### Beginner

**In simple words**

Two children write down the goals. “Goal!” The first one writes it in their book. The second one looks over, and writes it in theirs. Then the first book falls into a puddle. Oh no! But it’s all right. There’s still the other one.

**Like in real life**

You take a photo of the shopping list. If the paper gets lost, you still know that you need milk.

**සරලව කිව්වොත්**

ළමයි දෙන්නෙක් goals ලියනවා. “Goal!” පළවෙනි කෙනා තමන්ගේ පොතේ ලියනවා. දෙවෙනි කෙනා ඒක බලලා තමන්ගේ පොතේත් ලියනවා. ඊට පස්සේ පළවෙනි පොත වතුර වළකට වැටෙනවා. අයියෝ! ඒත් කමක් නැහැ, අනිත් පොත තියෙනවනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Shopping list එකේ photo එකක් ගන්නවා. කොළේ නැති වුණත්, කිරි ඕනේ කියලා ඔයා දන්නවා.

#### Advanced

**How it works**

- **A shop that remembers nothing is easy to replace.** Keep state out of the servers, because any of them may fail or be replaced at any time (Azure docs). See Session and Cookie Authentication for logins.
- **A database is hard to replace,** because every change has to reach the copy. Usually, there’s one place for all the writing, the primary, and the replicas follow it (Amazon Builders’ Library).
- **How PostgreSQL does it:** the primary writes a log of all its changes. The copy receives that log, and applies it all the time (PostgreSQL docs).
- **The copy can help out.** It can answer reading questions, but it’s a little behind, typically by less than a second (PostgreSQL docs). So don’t ask it for the order that you’ve only just saved.
- **More than one place for writing** is possible, but then somebody has to sort out changes that don’t fit together (general). Replication will show how.
- **A cache can lose its data,** because you can fetch it again: see Distributed Caching. An order can’t be fetched again.

**Example**

_A PostgreSQL copy that follows_

```
# the copy's settings (PostgreSQL)
primary_conninfo = 'host=orders-db'

# and an empty file in its folder:
# standby.signal = "I follow"

-- who are you?
SELECT pg_is_in_recovery();
-- true: the copy, still following
```

**මෙය වැඩ කරන හැටි**

- **මුකුත් මතක තියාගන්නේ නැති shop එකක් මාරු කරන්න ලේසියි:** Servers ඇතුළේ state තියාගන්න එපා. ඕනේ වෙලාවක ඒ එකක් fail වෙන්න හරි මාරු කරන්න හරි පුළුවන් (Azure docs). Logins වලට Session and Cookie Authentication බලන්න.
- **Database එකක් මාරු කරන්න අමාරුයි:** හැම වෙනසක්ම copy එකටත් යන්න ඕනේ. සාමාන්‍යයෙන් ලියන්නේ එක තැනක, ඒ primary එක. Replicas යන්නේ ඒකේ පස්සෙන් (Amazon Builders’ Library).
- **PostgreSQL කරන විදිහ:** Primary එක තමන්ගේ වෙනස්කම් ඔක්කොම log එකක ලියනවා. Copy එක ඒ log එක අරගෙන දිගටම ඒ දේම කරනවා (PostgreSQL docs).
- **Copy එකට උදව් කරන්නත් පුළුවන්:** ඒකට කියවන ප්‍රශ්න වලට උත්තර දෙන්න පුළුවන්, ඒත් ටිකක් පස්සෙන්, සාමාන්‍යයෙන් තත්පරේකටත් වඩා අඩුවෙන් (PostgreSQL docs). ඉතින් දැන්ම save කරපු order එකක් ඒකෙන් අහන්න එපා.
- **ලියන තැන් එකකට වඩා තියාගන්නත් පුළුවන්:** ඒත් එතකොට එකිනෙකට නොගැළපෙන වෙනස්කම් කවුරුහරි බේරන්න ඕනේ (general). ඒක Replication module එකේ එයි.
- **Cache එකකට data නැති වුණාට කමක් නැහැ:** ඒවා ආයෙත් ගේන්න පුළුවන්: Distributed Caching බලන්න. Order එකක් ආයෙත් ගේන්න බැහැ.

**උදාහරණය**

_පස්සෙන් යන PostgreSQL copy එකක්_

```
# the copy's settings (PostgreSQL)
primary_conninfo = 'host=orders-db'

# and an empty file in its folder:
# standby.signal = "I follow"

-- who are you?
SELECT pg_is_in_recovery();
-- true: the copy, still following
```

_Words to know:_ Stateless service, Primary, Replica, Replication · _Message:_ Something new: please write it down, too

---

### 5. Say yes now, or wait? · දැන්ම හරි කියනවද, ඉන්නවද?

**Watch:** Kai orders, and the Orders DB answers at once (“yes! I’ll pass it on”). Kai’s happy (“ordered ✓”). Then the Orders DB stops, before it has passed anything on (“stopped ✗”). The copy has never heard of it (“order 8? What’s that? ✗”). And Kai waits for a kettle that nobody knows about (“where’s my kettle? ✗”). So next time, the Orders DB waits (“wait for the copy…”). Only when the copy has it, too (“I’ve got it ✓”), does Kai get a yes (“ordered, a bit later ✓”).

**බලන්න:** Kai order කරනවා, Orders DB එක එවෙලේම උත්තර දෙනවා (“හරි! පස්සේ කියන්නම්”). Kai ට සතුටුයි (“order කළා ✓”). ඒත් copy එකට මුකුත් කියන්න කලින් Orders DB එක නවතිනවා (“නැවතුණා ✗”). Copy එක ඒ ගැන අහලවත් නැහැ (“order 8? ඒ මොකක්ද? ✗”). කවුරුත් නොදන්න kettle එකක් එනකම් Kai බලාගෙන ඉන්නවා (“මගේ kettle එක කෝ? ✗”). ඉතින් ඊළඟ පාර Orders DB එක ඉන්නවා (“copy එක ලියනකම්…”). Copy එකටත් ඒක ලැබුණට පස්සේ විතරයි (“මමත් ලියාගත්තා ✓”) Kai ට හරි කියන්නේ (“ටිකක් පහුවෙලා, හරි ✓”).

#### Beginner

**In simple words**

“Goal!” The first child writes it down, and shouts: “Done!” But then the book falls into the puddle, and the other child hasn’t written it yet. Who scored? Nobody knows! So they make a rule: we shout “Done!” when it’s in both books. That takes a bit longer, but it’s really true.

**Like in real life**

Granny says on the phone: “Say it back to me!” Only then do you know that she’s got the right day.

**සරලව කිව්වොත්**

“Goal!” පළවෙනි ළමයා ඒක ලියලා කෑගහනවා: “හරි!” ඒත් පොත වතුර වළට වැටෙනවා, අනිත් ළමයා තාම ඒක ලියලා නැහැ. Goal එක ගැහුවේ කවුද? කවුරුත් දන්නේ නැහැ! ඉතින් නීතියක් හදාගන්නවා: “හරි!” කියන්නේ පොත් දෙකේම ලිව්වට පස්සේ. ඒකට ටිකක් වැඩිපුර වෙලා යනවා, ඒත් දැන් ඒක ඇත්තටම හරි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ආච්චි phone එකෙන් කියනවා: “මම කිව්ව එක ආපහු කියන්නකෝ!” එතකොටයි ඔයා හරි දවස අහගත්තා කියලා දන්නේ.

#### Advanced

**How it works**

- **Yes at once is asynchronous.** It’s PostgreSQL’s default. If the primary crashes, orders that it had already confirmed can be gone. The longer the copy’s delay, the more of them (PostgreSQL docs).
- **Waiting is synchronous.** Each save waits until it’s on both disks. An order is lost only if both crash at the same time (PostgreSQL docs).
- **Each yes costs a trip there and back.** With a copy 100 ms away, a yes took 125 ms instead of 2. But no confirmed order was lost, instead of 3 or 4 of 64 (simulated).
- **And if only the copy stops?** Then nobody got a yes any more: 0 of 20 orders. PostgreSQL also warns that saves may never finish then (PostgreSQL docs). With two copies, and waiting for either one, all 20 worked (simulated).
- **You can choose each time.** An order waits. A chat message needn’t (PostgreSQL docs).

**Example**

_Wait for a copy, or don’t_

```
-- wait until one of two copies has it
ALTER SYSTEM
  SET synchronous_standby_names
  = 'ANY 1 (copy1, copy2)';
SELECT pg_reload_conf();

-- a chat message needn't wait for it
BEGIN;
SET LOCAL synchronous_commit = local;
INSERT INTO chat VALUES ('Hello!');
COMMIT;
```

**මෙය වැඩ කරන හැටි**

- **එවෙලේම හරි කියන එක asynchronous:** PostgreSQL වල default එක ඒක. Primary එක crash වුණොත්, දැනටමත් හරි කියපු orders නැති වෙන්න පුළුවන්. Copy එක පස්සෙන් ඉන්න තරමට නැති වෙන ගාණ වැඩියි (PostgreSQL docs).
- **ඉන්න එක synchronous:** හැම save එකක්ම disks දෙකේම තියෙනකම් ඉන්නවා. Order එකක් නැති වෙන්නේ දෙකම එකම වෙලාවේ crash වුණොත් විතරයි (PostgreSQL docs).
- **හරි කියන හැම පාරකටම ගමනක් යනවා, එහාටයි මෙහාටයි:** Copy එක 100 ms දුරින් තියෙද්දී, හරි කියන්න 2 ms වෙනුවට 125 ms ගියා. ඒත් හරි කියපු order එකක්වත් නැති වුණේ නැහැ. කලින් 64න් 3ක් 4ක් නැති වුණා (simulated).
- **නැවතුණේ copy එක විතරක් නම්?** එතකොට කාටවත් හරි කියන්නේ නැහැ: orders 20න් 0යි. එහෙම වුණොත් save එකක් කවදාවත් ඉවර නොවෙන්න පුළුවන් කියලා PostgreSQL එකත් කියනවා (PostgreSQL docs). Copies දෙකක් තියාගෙන, ඕනේම එකක් එනකම් හිටියම 20ම හරි ගියා (simulated).
- **හැම පාරම තෝරන්න පුළුවන්:** Order එකක් ඉන්නවා. Chat message එකකට ඉන්න ඕනේ නැහැ (PostgreSQL docs).

**උදාහරණය**

_Copy එකක් එනකම් ඉන්න, නැත්නම් යන්න_

```
-- wait until one of two copies has it
ALTER SYSTEM
  SET synchronous_standby_names
  = 'ANY 1 (copy1, copy2)';
SELECT pg_reload_conf();

-- a chat message needn't wait for it
BEGIN;
SET LOCAL synchronous_commit = local;
INSERT INTO chat VALUES ('Hello!');
COMMIT;
```

_Words to know:_ Asynchronous replication, Synchronous replication · _Message:_ I’ve written it down, too

---

### 6. Changing over · මාරු වෙන වෙලාව

**Watch:** The Orders DB stops (“stopped ✗”), and the copy takes over (“now I’m in charge ✓”). Everything’s fine! Or is it? Nobody has told the shops (“Orders DB? Hello? ✗”), and Kai can’t buy anything (“can’t buy ✗”). So Shop 3 learns to ask both (“who’s in charge?”). The copy answers, and saves the order (“ordered ✓”). Later, the Orders DB wakes up. It doesn’t take its old place back (“now I’m the copy”).

**බලන්න:** Orders DB එක නවතිනවා (“නැවතුණා ✗”), copy එක වැඩේ බාරගන්නවා (“දැන් වැඩේ බාර මට ✓”). ඔක්කොම හරි! ඇත්තටම? Shops වලට කවුරුත් කියලා නැහැ (“Orders DB? Hello? ✗”), Kai ට මුකුත් ගන්න බැහැ (“ගන්න බැහැ ✗”). ඉතින් Shop 3 දෙන්නගෙන්ම අහන්න ඉගෙනගන්නවා (“වැඩේ බාර කාටද?”). Copy එක උත්තර දීලා order එක save කරනවා (“order කළා ✓”). පස්සේ Orders DB එක ආයෙත් එනවා. ඒක තමන්ගේ පරණ තැන ආපහු ගන්නේ නැහැ (“දැන් copy එක මම”).

#### Beginner

**In simple words**

The child with the book has to go home. “Now I’m the one who writes!” says the other. But the children on the field don’t know that. They still shout to the empty bench: “Goal! Hello? Did you write that down?” Somebody has to tell them who’s got the book now.

**Like in real life**

Your friend has moved house. The new house is lovely, but if you don’t know the address, you’ll ring at the wrong door.

**සරලව කිව්වොත්**

පොත තියෙන ළමයට ගෙදර යන්න වෙනවා. “දැන් ලියන්නේ මම!” කියලා අනිත් කෙනා කියනවා. ඒත් ground එකේ ඉන්න ළමයි ඒක දන්නේ නැහැ. එයාලා තාම හිස් bench එකට කෑගහනවා: “Goal! Hello? ඒක ලිව්වද?” දැන් පොත කා ළඟද කියලා කවුරුහරි කියන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

යාළුවා ගෙදර මාරු කරලා. අලුත් ගෙදර හරි ලස්සනයි, ඒත් address එක දන්නේ නැත්නම් ඔයා bell එක ගහන්නේ වැරදි ගෙදරක.

#### Advanced

**How it works**

- **A failover is three jobs:** somebody notices, the copy takes charge, and everybody learns where to write. The third one is easy to forget (general).
- **Taking charge is called promotion.** In PostgreSQL, pg_ctl promote or pg_promote() does it (PostgreSQL docs).
- **Do it without people.** Automate the failover of a database (Azure docs). But two that both think they’re in charge are worse than none: see “Two captains” in Fault Tolerance.
- **How do the shops find out?** Amazon’s database service points the same DNS name to the new primary (Amazon Builders’ Library). DNS answers are kept for a while, so keep that time short (general). Or the shops know both addresses, and ask.
- **What it did here:** the copy took charge a second after the stop. With one fixed address, 17 of 66 orders worked. With both, 49 did (simulated).
- **There’s still a gap.** Orders in that second have to be sent again. Give them an order number, so that none counts twice (general): see Idempotency.

**Example**

_Try both databases_

```
const both = ["orders-db", "copy"];

async function save(order) {
  for (const db of both) {
    try {
      // gives up after a second
      return await write(db, order);
    } catch {} // gone, or only a copy
  }
  throw new Error("try again later");
}
```

**මෙය වැඩ කරන හැටි**

- **Failover එකක වැඩ තුනක් තියෙනවා:** කවුරුහරි දකින්න ඕනේ, copy එක වැඩේ බාරගන්න ඕනේ, ලියන්න ඕනේ කොහෙද කියලා හැමෝම දැනගන්න ඕනේ. තුන්වෙනි එක අමතක වෙන්න ලේසියි (general).
- **වැඩේ බාරගන්න එකට කියන්නේ promotion කියලා:** PostgreSQL වල ඒක කරන්නේ pg_ctl promote නැත්නම් pg_promote() (PostgreSQL docs).
- **මිනිස්සු නැතුව ඒක වෙන්න හදන්න:** Database එකක failover එක automatic කරන්න (Azure docs). ඒත් වැඩේ බාර තමන්ට කියලා දෙන්නෙක් හිතන එක, කවුරුත් නැතිවෙනවට වඩා නරකයි: Fault Tolerance එකේ “Captains ලා දෙන්නෙක්” බලන්න.
- **Shops දැනගන්නේ කොහොමද?** Amazon එකේ database service එක ඒ DNS name එකම අලුත් primary එකට හරවනවා (Amazon Builders’ Library). DNS උත්තර ටික වෙලාවක් තියාගන්නවා, ඉතින් ඒ වෙලාව අඩුවෙන් තියන්න (general). නැත්නම් shops addresses දෙකම දැනගෙන අහනවා.
- **මෙතනදී වුණ දේ:** නැවතිලා තත්පරේකට පස්සේ copy එක වැඩේ බාරගත්තා. එක address එකක් විතරක් දන්නකොට orders 66න් 17යි හරි ගියේ. දෙකම දන්නකොට 49යි (simulated).
- **තාම පොඩි හිඩැසක් තියෙනවා:** ඒ තත්පරේ orders ආයෙත් යවන්න ඕනේ. එකක්වත් දෙපාරක් ගණන් නොවෙන්න order number එකක් දෙන්න (general): Idempotency බලන්න.

**උදාහරණය**

_Databases දෙකම try කරන්න_

```
const both = ["orders-db", "copy"];

async function save(order) {
  for (const db of both) {
    try {
      // gives up after a second
      return await write(db, order);
    } catch {} // gone, or only a copy
  }
  throw new Error("try again later");
}
```

_Words to know:_ Failover, Promotion · _Message:_ Are you only a copy?

---

## Spares you can trust · විශ්වාස කරන්න පුළුවන් spares

### 7. Not on the same bus · එකම bus එකේ එපා

**Watch:** Three shops, two databases, and all of them in the same building. Then the lights go out there (“no power ✗”). Five parts, and none is left (“nobody’s there ✗”). So they move to three towns (“in the north”, “in the south”, “in the east”). The lights go out in the north again (“no power ✗”). This time, there’s enough left (“now I’m in charge ✓”), and Kai gets the kettle (“ordered ✓”). Only the Front door is thinking (“and who’s my spare?”).

**බලන්න:** Shops තුනයි, databases දෙකයි, ඔක්කොම එකම building එකේ. එතන current එක යනවා (“current නැහැ ✗”). කොටස් පහයි, එකක්වත් ඉතුරු නැහැ (“කවුරුත් නැහැ ✗”). ඉතින් ඒවා නගර තුනකට යනවා (“උතුරේ”, “දකුණේ”, “නැගෙනහිර”). උතුරේ ආයෙත් current එක යනවා (“current නැහැ ✗”). මේ පාර ඇති තරම් ඉතුරුයි (“දැන් වැඩේ බාර මට ✓”), Kai ට kettle එක ලැබෙනවා (“order කළා ✓”). Front door එක විතරක් කල්පනා කරනවා (“මගේ spare එක කවුද?”).

#### Beginner

**In simple words**

The whole team goes to the match on one bus, with the substitutes and both books. The bus breaks down. And now nobody’s on the field! Next time, they come in three cars. If one breaks down, there are still enough children to play.

**Like in real life**

A spare key is a good idea. But not on the same key ring!

**සරලව කිව්වොත්**

මුළු team එකම match එකට යන්නේ එක bus එකෙන්, substitutes ලයි පොත් දෙකයිත් එක්කම. Bus එක කැඩෙනවා. දැන් ground එකේ කවුරුත් නැහැ! ඊළඟ පාර එන්නේ cars තුනකින්. එකක් කැඩුණත් සෙල්ලම් කරන්න ඇති තරම් ළමයි ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Spare යතුරක් හොඳ අදහසක්. ඒත් ඒකත් එකම key ring එකේ දාන්න එපා!

#### Advanced

**How it works**

- **Copies only help if they don’t fail together.** Fault Tolerance shows the causes that stop several at once. Here, it’s about where you put them.
- **Availability zones** are made for that. They don’t share power, and they’re far enough apart for one storm, but near enough for fast lines (Amazon Builders’ Library).
- **Further away is safer, and slower.** A copy in another part of the country survives more, but each trip takes longer (Azure docs). If a yes waits for the copy, you feel it: see step 5.
- **Count again:** if a whole place goes, is the rest enough? That’s step 1, with places instead of shops.
- **Don’t change them all on the same day.** Amazon updates two zones on different days, so that a bad update stays in one (Amazon Builders’ Library).
- **The Front door needs a spare, too.** Amazon used to have two load balancers in a pair, and DNS moved everybody to the second one if the first failed (Amazon Builders’ Library).
- **Look at where they really are.** Two copies may have ended up on the same machine (general).

**Example**

_What’s in one place only?_

```
const where = {
  shops: ["north", "south", "east"],
  orders: ["north", "south"],
  frontDoor: ["north"],
};

for (const part in where) {
  const places = new Set(where[part]);
  if (places.size < 2)
    console.log(part, "has no spare");
}
// frontDoor has no spare
```

**මෙය වැඩ කරන හැටි**

- **Copies වලින් වැඩක් වෙන්නේ එකට fail නොවෙනවා නම් විතරයි:** එකපාර කීපයක් නවත්තන හේතු Fault Tolerance එකේ තියෙනවා. මෙතන බලන්නේ ඒවා තියන්නේ කොහෙද කියලා.
- **Availability zones හදලා තියෙන්නේ ඒකට:** ඒවාට current එක පොදු නැහැ. එක කුණාටුවකට දෙකටම වදින්න බැරි තරම් දුරයි, ඒත් වේගවත් lines වලට ළඟයි (Amazon Builders’ Library).
- **දුර වැඩි වෙද්දී ආරක්ෂිතයි, ඒත් හෙමින්:** රටේ වෙන පැත්තක තියෙන copy එකක් ගොඩක් දේවල් වලින් බේරෙනවා, ඒත් හැම ගමනකටම වැඩි වෙලාවක් යනවා (Azure docs). හරි කියන්න copy එක එනකම් ඉන්නවා නම් ඒක දැනෙනවා: 5 වෙනි step එක බලන්න.
- **ආයෙත් ගණන් කරන්න:** මුළු තැනක්ම නැති වුණොත් ඉතුරු ටික ඇතිද? ඒක 1 වෙනි step එකමයි, shops වෙනුවට තැන්.
- **ඔක්කොම එකම දවසේ වෙනස් කරන්න එපා:** Amazon එකේ zones දෙකක් update කරන්නේ දවස් දෙකක. එතකොට නරක update එකක් එක තැනකට විතරයි වදින්නේ (Amazon Builders’ Library).
- **Front door එකටත් spare එකක් ඕනේ:** Amazon එකේ ඉස්සර load balancers දෙකක් ජෝඩුවකට තිබ්බා. පළවෙනි එක fail වුණාම DNS එකෙන් හැමෝම දෙවෙනි එකට මාරු කළා (Amazon Builders’ Library).
- **ඇත්තටම ඒවා තියෙන්නේ කොහෙද කියලා බලන්න:** Copies දෙකක් එකම machine එකකට ගිහින් තියෙන්නත් පුළුවන් (general).

**උදාහරණය**

_එක තැනක විතරක් තියෙන්නේ මොනවද?_

```
const where = {
  shops: ["north", "south", "east"],
  orders: ["north", "south"],
  frontDoor: ["north"],
};

for (const part in where) {
  const places = new Set(where[part]);
  if (places.size < 2)
    console.log(part, "has no spare");
}
// frontDoor has no spare
```

_Words to know:_ Availability zone, Correlated failure, Single point of failure · _Message:_ One kettle, please

---

### 8. Let everyone play · හැමෝටම සෙල්ලම් කරන්න දෙන්න

**Watch:** The copy has waited for a year, and nobody has looked at it (“waiting for a year…”). The Orders DB stops (“stopped ✗”). The copy wants to take over, but it can’t (“old password ✗”). Kai can’t buy anything (“can’t buy ✗”). So there’s a new rule: they swap on the first Tuesday of each month, on purpose (“your turn today!”, “in charge ✓”). Kai buys a kettle, and doesn’t notice (“ordered ✓”). And when the Orders DB really stops one day (“stopped ✗”), nobody gets a fright (“I did that on Tuesday ✓”).

**බලන්න:** Copy එක අවුරුද්දක් බලාගෙන ඉඳලා, කවුරුත් ඒක දිහා බලලා නැහැ (“අවුරුද්දක් බලාගෙන…”). Orders DB එක නවතිනවා (“නැවතුණා ✗”). Copy එකට වැඩේ බාරගන්න ඕනේ, ඒත් බැහැ (“පරණ password එකක් ✗”). Kai ට මුකුත් ගන්න බැහැ (“ගන්න බැහැ ✗”). ඉතින් අලුත් නීතියක් එනවා: හැම මාසෙම පළවෙනි අඟහරුවාදා, ඕනකමින්ම මාරු වෙනවා (“අද ඔයාගේ වාරේ!”, “වැඩේ බාර මට ✓”). Kai kettle එකක් ගන්නවා, මුකුත් දැනෙන්නේ නැහැ (“order කළා ✓”). දවසක් Orders DB එක ඇත්තටම නැවතුණාම (“නැවතුණා ✗”), කවුරුත් බය වෙන්නේ නැහැ (“අඟහරුවාදාත් කළා ✓”).

#### Beginner

**In simple words**

One child sits on the bench all summer. Then, at last: “It’s your turn!” But the boots don’t fit any more, because feet grow. Ouch! So now everybody plays a bit in each match. And if the boots are too small, you notice in time.

**Like in real life**

The spare tyre in the car. When did anybody last look at it? Oh dear, it’s flat.

**සරලව කිව්වොත්**

එක ළමයෙක් මුළු නිවාඩුවම bench එකේ. අන්තිමට: “දැන් ඔයාගේ වාරේ!” ඒත් කකුල් ලොකු වෙන නිසා boots දැන් හරියන්නේ නැහැ. ආව්! ඉතින් දැන් හැම match එකකම හැමෝම ටිකක් සෙල්ලම් කරනවා. Boots පොඩි නම් ඒක වෙලාවට දැනගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එකේ spare wheel එක. ඒක අන්තිමට බැලුවේ කවදද? අයියෝ, හුළං බැහැලා.

#### Advanced

**How it works**

- **A spare that nobody uses gets old:** passwords, settings and versions change, and the disk becomes too small (general).
- **Copies that all work are checked all day long,** by the people who use them (general).
- **For the others, there’s the switchover:** a change-over on purpose, in a quiet hour. First wait until the copy has everything, and then swap. So nothing gets lost (general).
- **Leave them swapped** until the next time. Then both have shown that they can do it (general).
- **When the spare’s in use, you don’t have one.** Repair the other one soon, and let an alarm remind you (general).
- **Breaking something on purpose** goes one step further: see the lifeboat drill in Fault Tolerance.

**Example**

_The plan for Tuesday_

```
first Tuesday of the month, 10:00

1  has the copy got everything?
2  no new orders for a moment
3  the copy takes charge
4  the shops write there
5  the other one follows

found   the copy has an old password
to do   change it in both, each time
```

**මෙය වැඩ කරන හැටි**

- **කවුරුත් පාවිච්චි නොකරන spare එකක් පරණ වෙනවා:** Passwords, settings, versions වෙනස් වෙනවා, disk එක පොඩි වැඩි වෙනවා (general).
- **ඔක්කොම වැඩ කරන copies දවස පුරාම check වෙනවා:** ඒක කරන්නේ ඒවා පාවිච්චි කරන මිනිස්සුමයි (general).
- **අනිත් ඒවාට switchover එක තියෙනවා:** නිස්කලංක වෙලාවක, ඕනකමින්ම කරන මාරුවක්. මුලින් copy එකට ඔක්කොම ලැබෙනකම් ඉන්න, ඊට පස්සේ මාරු වෙන්න. එතකොට මුකුත් නැති වෙන්නේ නැහැ (general).
- **ඊළඟ පාර වෙනකම් මාරු කරලම තියන්න:** එතකොට දෙකටම ඒක පුළුවන් කියලා පෙන්නලා ඉවරයි (general).
- **Spare එක පාවිච්චි කරද්දී, ඔයාට spare එකක් නැහැ:** අනිත් එක ඉක්මනට හදන්න, මතක් කරන්න alarm එකකුත් දාන්න (general).
- **ඕනකමින්ම දෙයක් කඩන එක තව step එකක් ඉස්සරහට:** Fault Tolerance එකේ lifeboat පුහුණුව බලන්න.

**උදාහරණය**

_අඟහරුවාදාට plan එක_

```
first Tuesday of the month, 10:00

1  has the copy got everything?
2  no new orders for a moment
3  the copy takes charge
4  the shops write there
5  the other one follows

found   the copy has an old password
to do   change it in both, each time
```

_Words to know:_ Switchover, Standby · _Message:_ Now you’re in charge

---

## Scenarios

## Scenario: The copied mistake · Copy වෙච්ච වැරදීම

Somebody deletes all the orders, and the copy deletes them, too.

කවුරුහරි orders ඔක්කොම මකනවා, copy එකත් ඒවා මකනවා.

### 1. The copy does it, too · Copy එකත් ඒකම කරනවා

**Watch:** Somebody wants to delete one test order, and types the wrong thing (“delete all orders ✗”). The copy is quick, and does what it’s told (“deleted, too ✗”). There are two notebooks, and both are empty. Shop 2 looks for Kai’s order (“no orders at all ✗”), and Kai gets a fright (“where’s my order? ✗”).

**බලන්න:** කාටහරි ඕනේ test order එකක් මකන්න, ඒත් type කරන්නේ වැරදි දෙයක් (“orders ඔක්කොම මකන්න ✗”). Copy එක ඉක්මන්, කියන දේ කරනවා (“මමත් මැකුවා ✗”). පොත් දෙකක් තියෙනවා, දෙකම හිස්. Shop 2 Kai ගේ order එක හොයනවා (“order එකක්වත් නැහැ ✗”), Kai බය වෙනවා (“මගේ order එක කෝ? ✗”).

#### Beginner

**In simple words**

One child rubs out the whole page by mistake. The other one looks over, and rubs out theirs, too. “But I always do the same as you!”

**Like in real life**

You delete a photo on the phone. Then it’s gone on the tablet, too.

**සරලව කිව්වොත්**

එක ළමයෙක් අත්වැරදීමෙන් මුළු පිටුවම මකනවා. අනිත් කෙනා ඒක බලලා තමන්ගේ එකත් මකනවා. “ඔයා කරන දේමනේ මම හැමදාම කරන්නේ!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Phone එකේ photo එකක් delete කරනවා. එතකොට tablet එකෙනුත් ඒක යනවා.

#### Advanced

**How it works**

- **A copy helps when a machine is lost. It doesn’t help when somebody makes a mistake,** because a wrong change is a change as well (general).
- **The better the copy follows, the less time you have** to stop it.
- **It has happened:** in 2017, somebody at GitLab emptied the folder of the wrong database, the primary. The copy had been emptied just before, to set it up again (GitLab).
- **Make it hard to do by accident,** with a lock against deleting. But locks don’t replace backups (Azure docs).

**Example**

_The same change, twice_

```
const db = new Map([[7, "kettle"]]);
const copy = new Map(db);

function run(change) {
  change(db);
  change(copy); // the same, at once
}

run((orders) => orders.clear());
copy.size; // 0
```

**මෙය වැඩ කරන හැටි**

- **Machine එකක් නැති වුණාම copy එකක් උදව් වෙනවා, කවුරුහරි වැරැද්දක් කළාම උදව් වෙන්නේ නැහැ:** වැරදි වෙනසකුත් වෙනසක්මයි (general).
- **Copy එක හොඳට පස්සෙන් එන තරමට:** ඒක නවත්තන්න තියෙන වෙලාව අඩුයි.
- **මේක ඇත්තටම වෙලා තියෙනවා:** 2017දී GitLab එකේ කෙනෙක් වැරදි database එකේ folder එක හිස් කළා, ඒ primary එකේ. Copy එක ආයෙත් මුල ඉඳන් හදන්න ඊට ටිකකට කලින් හිස් කරලයි තිබ්බේ (GitLab).
- **අත්වැරදීමෙන් කරන්න අමාරු කරන්න:** Delete කරන්න බැරි වෙන lock එකක් දාන්න. ඒත් backups වෙනුවට locks පාවිච්චි කරන්න බැහැ (Azure docs).

**උදාහරණය**

_එකම වෙනස, දෙපාරක්_

```
const db = new Map([[7, "kettle"]]);
const copy = new Map(db);

function run(change) {
  change(db);
  change(copy); // the same, at once
}

run((orders) => orders.clear());
copy.size; // 0
```

_Words to know:_ Replication, Backup · _Message:_ Delete all the orders

---

### 2. Yesterday’s notebook · ඊයේ පොත

**Watch:** Luckily, there’s a third notebook in a drawer (“last night’s backup”). It doesn’t know about today yet. But all of today’s changes are on a list, and they’re done again, one by one, up to just before the mistake (“+ today, until 14:59 ✓”). Then the copy gets everything, too (“order 7, too ✓”), and Kai can breathe again (“there it is ✓”).

**බලන්න:** වාසනාවකට ලාච්චුවක තුන්වෙනි පොතක් තියෙනවා (“ඊයේ රෑ backup එක”). ඒක තාම අද ගැන මුකුත් දන්නේ නැහැ. ඒත් අද වෙච්ච වෙනස්කම් ඔක්කොම list එකක තියෙනවා. ඒවා එකින් එක ආයෙත් කරනවා, වැරැද්දට පොඩ්ඩකට කලින් වෙනකම් (“+ අද, 14:59 වෙනකම් ✓”). ඊට පස්සේ copy එකටත් ඔක්කොම ලැබෙනවා (“order 7 මටත් ✓”), Kai ට ආයෙත් හිත හොඳයි (“ඔන්න තියෙනවා ✓”).

#### Beginner

**In simple words**

Every evening, the teacher takes a photo of the page, and puts it in a drawer. Nobody can rub it out there. So the children copy it from the photo, and add today’s goals.

**Like in real life**

A saved game. You go back to the last good place, and play from there.

**සරලව කිව්වොත්**

හැමදාම හවස teacher පිටුවේ photo එකක් අරන් ලාච්චුවක දානවා. එතන ඒක කාටවත් මකන්න බැහැ. ඉතින් ළමයි photo එක බලලා ආයෙත් ලියනවා, අද goals ටිකත් එකතු කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Save කරපු game එකක්. අන්තිම හොඳ තැනට ආපහු ගිහින් එතන ඉඳන් සෙල්ලම් කරනවා.

#### Advanced

**How it works**

- **A backup is from earlier, and lies somewhere else,** where the same mistake can’t reach it (general).
- **Backup plus the list of changes** lets you stop at any moment, such as a second before the mistake: that’s point-in-time recovery (general).
- **It takes longer than a change-over,** so you need both. PostgreSQL’s documentation calls it a solution for disasters, not for high availability (PostgreSQL docs). At GitLab, copying the data back took around 18 hours (GitLab).
- **Try it out before you need it.** GitLab’s daily backups weren’t there at all. They’d failed, and the warning mails had been rejected (GitLab).

**Example**

_A backup, and today’s changes_

```
// last night
const orders = new Map(backup);

// and today, up to the mistake
for (const c of changes) {
  if (c.time >= "15:00") break;
  orders.set(c.id, c.item);
}
```

**මෙය වැඩ කරන හැටි**

- **Backup එකක් කලින් දවසක එකක්, තියෙන්නෙත් වෙන තැනක:** ඒ වැරැද්දට එතනට යන්න බැහැ (general).
- **Backup එකයි, වෙනස්කම් list එකයි:** දෙකම තියෙනවා නම් ඕනේ මොහොතක නවතින්න පුළුවන්, වැරැද්දට තත්පරේකට කලිනුත්. ඒකට කියන්නේ point-in-time recovery කියලා (general).
- **මාරුවකට වඩා වැඩි වෙලාවක් යනවා:** ඉතින් දෙකම ඕනේ. PostgreSQL docs වල කියන්නේ මේක ලොකු විනාශ වලට විසඳුමක්, high availability වලට නෙවෙයි කියලා (PostgreSQL docs). GitLab එකේ data ආපහු copy කරන්න පැය 18ක් විතර ගියා (GitLab).
- **ඕනේ වෙන්න කලින් try කරලා බලන්න:** GitLab එකේ දවස ගාණේ backups තිබ්බෙම නැහැ. ඒවා fail වෙලා, ඒක කියන්න යවපු mails ත් reject වෙලා (GitLab).

**උදාහරණය**

_Backup එකයි, අද වෙනස්කමුයි_

```
// last night
const orders = new Map(backup);

// and today, up to the mistake
for (const c of changes) {
  if (c.time >= "15:00") break;
  orders.set(c.id, c.item);
}
```

_Words to know:_ Backup, Point-in-time recovery · _Message:_ Order 7 is here: a kettle

---

## Scenario: The notebook that stopped · නැවතිච්ච පොත

The copy stopped following three weeks ago, and nobody has noticed.

සති තුනකට කලින් copy එක ලියන එක නවත්තලා, කවුරුත් දැකලා නැහැ.

### 1. Three weeks behind · සති තුනක් පස්සෙන්

**Watch:** The line between the two breaks (“no news from there…”). The Orders DB goes on as always (“order 7, 8, 9… ✓”), and Kai can buy things (“ordered ✓”). So nobody notices. Three weeks later, the Orders DB stops (“stopped ✗”). The copy takes charge, but its last page is old (“three weeks old ✗”). Kai’s order isn’t in there (“my order’s gone? ✗”).

**බලන්න:** දෙක අතර line එක කැඩෙනවා (“ආරංචියක් නැහැ…”). Orders DB එක වෙනදා වගේම යනවා (“order 7, 8, 9… ✓”), Kai ට දේවල් ගන්නත් පුළුවන් (“order කළා ✓”). ඉතින් කවුරුත් ඒක දකින්නේ නැහැ. සති තුනකට පස්සේ Orders DB එක නවතිනවා (“නැවතුණා ✗”). Copy එක වැඩේ බාරගන්නවා, ඒත් ඒකේ අන්තිම පිටුව පරණයි (“සති තුනක් පරණයි ✗”). Kai ගේ order එක ඒකේ නැහැ (“මගේ order එක නැද්ද? ✗”).

#### Beginner

**In simple words**

The second child has fallen asleep on the bench. Nobody notices, because the first one’s still writing. Then you need the second book, and the last goal in it is from ages ago!

**Like in real life**

A tear-off calendar that still says March. It hangs there nicely, but nobody has torn off a page.

**සරලව කිව්වොත්**

දෙවෙනි ළමයට bench එකේම නින්ද ගිහින්. පළවෙනි කෙනා දිගටම ලියන නිසා කවුරුත් ඒක දකින්නේ නැහැ. ඊට පස්සේ දෙවෙනි පොත ඕනේ වෙනවා, ඒකේ අන්තිම goal එක හුඟක් පරණ එකක්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තාම මාර්තු මාසේ පෙන්නන calendar එකක්. ලස්සනට එල්ලිලා තියෙනවා, ඒත් කවුරුත් පිටුවක් ඉරලා නැහැ.

#### Advanced

**How it works**

- **If a yes doesn’t wait for the copy, everything goes on without it.** So nothing hurts, and nobody looks (general).
- **Running isn’t the same as following.** The copy still answers, only with old orders (general).
- **It happened at GitLab:** there was too much work, the copy fell behind, and the changes that it still needed had been removed already (GitLab).
- **After that, it can’t just catch up.** It needs a complete new copy (GitLab).

**Example**

_Nobody looked_

```
day   orders   in the copy
 1      1000          1000
 2      1080          1000  (!)
 3      1150          1000  (!)
21      2600          1000  (!)

the shop works, so nobody looks
```

**මෙය වැඩ කරන හැටි**

- **හරි කියන්න copy එක එනකම් ඉන්නේ නැත්නම්, ඒක නැතුවත් ඔක්කොම දිගටම යනවා:** ඉතින් කාටවත් රිදෙන්නේ නැහැ, කවුරුත් බලන්නෙත් නැහැ (general).
- **දුවනවා කියන්නේ පස්සෙන් එනවා කියන එක නෙවෙයි:** Copy එක තාම උත්තර දෙනවා, ඒත් පරණ orders එක්ක (general).
- **GitLab එකේ වුණෙත් මේක:** වැඩ වැඩි වෙලා copy එක පස්සට වැටුණා. ඒකට තව ඕනේ වෙලා තිබ්බ වෙනස්කම් ඒ වෙද්දී අයින් කරලා (GitLab).
- **ඊට පස්සේ ඒකට නිකන්ම ළං වෙන්න බැහැ:** මුල ඉඳන්ම අලුත් copy එකක් ඕනේ (GitLab).

**උදාහරණය**

_කවුරුත් බැලුවේ නැහැ_

```
day   orders   in the copy
 1      1000          1000
 2      1080          1000  (!)
 3      1150          1000  (!)
21      2600          1000  (!)

the shop works, so nobody looks
```

_Words to know:_ Replication lag, Asynchronous replication · _Message:_ We don’t know that order

---

### 2. How far behind? · කොච්චර පස්සෙන්ද?

**Watch:** Now somebody compares the two, every minute (“I’m at order 9”, “I’m at order 7”). That doesn’t match, so there’s an alarm (“2 behind: call Mia!”). Mia mends the line, and the copy catches up (“at order 9, too ✓”). When the Orders DB stops, that’s no trouble (“stopped ✗”), and Kai’s order is there (“there it is ✓”).

**බලන්න:** දැන් හැම විනාඩියකටම සැරයක් කවුරුහරි දෙක සසඳලා බලනවා (“මම order 9 ළඟ”, “මම order 7 ළඟ”). ගැළපෙන්නේ නැහැ, ඉතින් alarm එකක් යනවා (“2ක් පස්සෙන්: Mia!”). Mia line එක හදනවා, copy එක ළං වෙනවා (“මමත් order 9 ළඟ ✓”). Orders DB එක නැවතුණාම දැන් ඒක ප්‍රශ්නයක් නෙවෙයි (“නැවතුණා ✗”), Kai ගේ order එක තියෙනවා (“ඔන්න තියෙනවා ✓”).

#### Beginner

**In simple words**

Now and then, somebody asks: “How many goals have you got?” “Nine!” “And you?” “Seven!” Aha! Then they look what’s missing, and write it down quickly.

**Like in real life**

Two clocks in the kitchen. You look at both now and then, so you notice when one has stopped.

**සරලව කිව්වොත්**

ඉඳලා හිටලා කවුරුහරි අහනවා: “ඔයා ළඟ goals කීයද?” “නමයයි!” “ඔයා ළඟ?” “හතයි!” ආහා! එතකොට අඩු මොනවද කියලා බලලා ඉක්මනට ලියාගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුස්සියේ ඔරලෝසු දෙකක්. ඉඳලා හිටලා දෙකම බලන නිසා, එකක් නැවතුණාම ඔයා දැනගන්නවා.

#### Advanced

**How it works**

- **Measure the distance.** In PostgreSQL, compare where the primary is in its log with what the copy has received (PostgreSQL docs). The view pg_stat_replication has a row for each copy that’s connected.
- **No row is an alarm, too:** then nobody’s following (general).
- **Test the alarm as well.** GitLab’s warning mails about the backups never arrived (GitLab).
- **Is the copy far behind? Then don’t let it take charge by itself.** A person should decide what’s worse: waiting, or losing orders (general).

**Example**

_How far is each copy?_

```
-- how many bytes behind?
SELECT application_name,
  pg_wal_lsn_diff(
    pg_current_wal_lsn(),
    replay_lsn
  ) AS behind
FROM pg_stat_replication;

-- no row? Then nobody follows!
```

**මෙය වැඩ කරන හැටි**

- **දුර මනින්න:** PostgreSQL වල, primary එක තමන්ගේ log එකේ ඉන්න තැනයි, copy එකට ලැබිලා තියෙන තැනයි සසඳන්න (PostgreSQL docs). Connect වෙලා ඉන්න හැම copy එකකටම pg_stat_replication view එකේ row එකක් තියෙනවා.
- **Row එකක් නැත්නම් ඒකත් alarm එකක්:** එතකොට පස්සෙන් එන කවුරුත් නැහැ (general).
- **Alarm එකත් test කරන්න:** GitLab එකේ backups ගැන ගිය warning mails කවදාවත් ලැබුණේ නැහැ (GitLab).
- **Copy එක ගොඩක් පස්සෙන් නම්, තනියම වැඩේ බාරගන්න දෙන්න එපා:** වඩා නරක ඉන්න එකද, orders නැති වෙන එකද කියලා මනුස්සයෙක් තීරණය කරන්න ඕනේ (general).

**උදාහරණය**

_හැම copy එකක්ම කොච්චර දුරද?_

```
-- how many bytes behind?
SELECT application_name,
  pg_wal_lsn_diff(
    pg_current_wal_lsn(),
    replay_lsn
  ) AS behind
FROM pg_stat_replication;

-- no row? Then nobody follows!
```

_Words to know:_ Replication lag, Replica · _Message:_ Something new: please write it down, too

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                | සිංහල                                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                 | Client                                                                                                                                |
| Simple summary    | Watches the match. If the substitutes are good, nobody up here notices anything.                                                       | Match එක බලන කෙනා. Substitutes ලා හොඳ නම්, මෙතන කාටවත් මුකුත් දැනෙන්නේ නැහැ.                                                                |
| Like in real life | Like somebody in the audience who only sees that the play goes on.                                                                     | නාට්‍යයක් බලන කෙනෙක් වගේ: දකින්නේ නාට්‍යය දිගටම යනවා කියලා විතරයි.                                                                              |
| What it does      | Shows the shop to Kai; Sends Kai’s order                                                                                               | Kai ට shop එක පෙන්නනවා; Kai ගේ order එක යවනවා                                                                                          |
| Talks to          | Front door                                                                                                                             | Front door                                                                                                                            |
| Technical summary | The shop’s page in the browser. It shows whether a spare took over in time, and it can send an order again if it has a number.         | Browser එකේ පේන shop එකේ page එක. Spare එක වෙලාවට ආවද කියලා පේන්නේ මෙතනින්. අංකයක් තියෙනවා නම් order එකක් ආයෙත් යවන්නත් පුළුවන්.                    |
| How it works      | It sends each request to the Front door, waits for a while, and shows the answer or an error. It never learns which copy has answered. | හැම request එකක්ම Front door එකට යවලා, ටික වෙලාවක් ඉඳලා, උත්තරේ හරි error එකක් හරි පෙන්නනවා. උත්තර දුන්නේ මොන copy එකද කියලා කවදාවත් දැනගන්නේ නැහැ. |
| Responsibilities  | Send the order, with its order number; Give up after a while, and say so                                                               | Order number එකත් එක්ක order එක යවන්න; ටික වෙලාවකින් අතෑරලා, ඒක කියන්න                                                                        |
| Inputs            | Kai’s taps; Answers from the shop                                                                                                      | Kai ඔබන දේවල්; Shop එකෙන් එන උත්තර                                                                                                       |
| Outputs           | Requests to the Front door                                                                                                             | Front door එකට යන requests                                                                                                            |
| Examples          | still waiting… ✗; ordered ✓                                                                                                            | තාම බලාගෙන… ✗; order කළා ✓                                                                                                            |
| Advantages        | Doesn’t need to know how many copies there are                                                                                         | Copies කීයක් තියෙනවද කියලා දැනගන්න ඕනේ නැහැ                                                                                                |
| Limitations       | Without an answer, it can’t tell whether the order arrived                                                                             | උත්තරයක් ආවේ නැත්නම්, order එක ගියාද කියලා කියන්න බැහැ                                                                                        |
| Technologies      | HTML, CSS and JavaScript                                                                                                               |                                                                                                                                       |

### Front door (door)

|                   | English                                                                                                                          | සිංහල                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Kind              | Load balancer                                                                                                                    | Load balancer                                                                               |
| Simple summary    | The coach. Says who plays, and calls the next one.                                                                               | Coach. සෙල්ලම් කරන්නේ කවුද කියලා කියනවා, ඊළඟ කෙනාට කතා කරනවා.                                     |
| Like in real life | Like a teacher who sends each child to a table with a free chair.                                                                | හැම ළමයෙක්ම හිස් පුටුවක් තියෙන මේසෙකට යවන teacher කෙනෙක් වගේ.                                       |
| What it does      | Hands each order to one of the shops; Calls the spare when it’s needed                                                           | හැම order එකක්ම එක shop එකකට දෙනවා; ඕනේ වුණාම spare එකට කතා කරනවා                             |
| Talks to          | Kai’s page; Shop 1; Shop 2; Shop 3                                                                                               | Kai’s page; Shop 1; Shop 2; Shop 3                                                          |
| Technical summary | Hands requests to the shops that work, and leaves out the one that doesn’t. It needs a spare in another place itself.            | වැඩ කරන shops වලට requests දෙනවා, වැඩ නොකරන එක අතාරිනවා. මේකටත් වෙන තැනක spare එකක් ඕනේ.       |
| How it works      | It knows all the shops, and takes turns between them. When one stops answering, it shares out that shop’s part among the others. | Shops ඔක්කොම දන්නවා, මාරුවෙන් මාරුවට දෙනවා. එකක් උත්තර දෙන එක නැවැත්තුවාම, ඒකේ කොටස අනිත් ඒවාට බෙදනවා. |
| Responsibilities  | Share out the requests; Leave out a shop that has stopped; Send requests to a spare that takes over                              | Requests බෙදන්න; නැවතිච්ච shop එකක් අතාරින්න; වැඩේ බාරගන්න spare එකට requests යවන්න                 |
| Inputs            | Requests from browsers; News about which shops are well                                                                          | Browsers වලින් එන requests; Shops හොඳින්ද කියන ආරංචි                                              |
| Outputs           | Each request, to one shop                                                                                                        | හැම request එකක්ම, එක shop එකකට                                                              |
| Examples          | rush: 70 a second; Shop 3, your turn!                                                                                            | සෙනඟ: තත්පරේට 70යි; Shop 3, ඔයාගේ වාරේ!                                                       |
| Advantages        | If all copies work, nothing has to be started when one stops                                                                     | Copies ඔක්කොම වැඩ කරනවා නම්, එකක් නැවතුණාම මුකුත් පටන් ගන්න ඕනේ නැහැ                                 |
| Limitations       | If there’s only one, everything stops with it                                                                                    | තියෙන්නේ එකක් විතරක් නම්, ඒකත් එක්ක ඔක්කොම නවතිනවා                                                    |
| Technologies      | NGINX, HAProxy, A cloud load balancer                                                                                            |                                                                                             |

### Shop 1 (shop1)

|                   | English                                                                                                                                   | සිංහල                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Kind              | Web server                                                                                                                                | Web server                                                                                                         |
| Simple summary    | A player. In this story, always the one with the tummy ache.                                                                              | Player කෙනෙක්. මේ කතාවේ හැමදාම බඩේ අමාරුව හැදෙන කෙනා.                                                                |
| Like in real life | Like the first of three cooks in a kitchen.                                                                                               | කුස්සියක ඉන්න cooks ලා තුන්දෙනාගෙන් පළවෙනි කෙනා වගේ.                                                                       |
| What it does      | Takes orders, as long as it’s well                                                                                                        | හොඳින් ඉන්නකම් orders ගන්නවා                                                                                            |
| Talks to          | Front door; Orders DB                                                                                                                     | Front door; Orders DB                                                                                              |
| Technical summary | One copy of the shop’s server. It keeps no orders itself, so the others can go on without it.                                             | Shop එකේ server එකේ copy එකක්. Orders තමන් ළඟ තියාගන්නේ නැහැ, ඉතින් ඒක නැතුවත් අනිත් ඒවාට දිගටම යන්න පුළුවන්.                     |
| How it works      | It gets a share of the requests, and saves each order in the Orders DB. Nothing is lost when it stops, apart from what it was just doing. | Requests වලින් තමන්ගේ කොටස අරගෙන, හැම order එකක්ම Orders DB එකේ save කරනවා. නැවතුණාම නැති වෙන්නේ එවෙලේ කර කර හිටපු දේ විතරයි. |
| Responsibilities  | Handle its share of the requests; Keep nothing to itself                                                                                  | Requests වලින් තමන්ගේ කොටස කරන්න; තමන් ළඟ මුකුත් තියාගන්න එපා                                                                |
| Inputs            | Requests from the Front door                                                                                                              | Front door එකෙන් එන requests                                                                                        |
| Outputs           | Answers for Kai; Orders in the Orders DB                                                                                                  | Kai ට උත්තර; Orders DB එකට orders                                                                                   |
| Examples          | I can do 50 a second; in the north                                                                                                        | තත්පරේට 50ක් පුළුවන්; උතුරේ                                                                                              |
| Advantages        | Easy to replace, because it remembers nothing                                                                                             | මුකුත් මතක තියාගන්නේ නැති නිසා, මාරු කරන්න ලේසියි                                                                             |
| Limitations       | Can only do so much in a second                                                                                                           | තත්පරේකට කරන්න පුළුවන් ගාණක් තියෙනවා                                                                                      |
| Technologies      | Node.js, Containers                                                                                                                       |                                                                                                                    |

### Shop 2 (shop2)

|                   | English                                                                                                                                                | සිංහල                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Web server                                                                                                                                             | Web server                                                                                                                           |
| Simple summary    | Another player, who can do just the same.                                                                                                              | ඒ දේම කරන්න පුළුවන් තව player කෙනෙක්.                                                                                                     |
| Like in real life | Like the second cook, who knows all the same recipes.                                                                                                  | ඒ recipes ම දන්න දෙවෙනි cook වගේ.                                                                                                      |
| What it does      | Takes orders; Does more when Shop 1 stops                                                                                                              | Orders ගන්නවා; Shop 1 නැවතුණාම වැඩිපුර කරනවා                                                                                             |
| Talks to          | Front door; Orders DB                                                                                                                                  | Front door; Orders DB                                                                                                                |
| Technical summary | The same program. Without room to spare, it’s overloaded as soon as Shop 1 is gone.                                                                    | ඒ program එකම තමයි. ඉඩ ඉතුරු කරලා නැත්නම්, Shop 1 නැති වුණ ගමන් වැඩ වැඩි වෙනවා.                                                               |
| How it works      | It runs all the time, and gets its share. When a shop stops, its share grows at once. If that’s more than it can do, a line forms, and people give up. | හැම වෙලේම දුවනවා, තමන්ගේ කොටස ගන්නවා. Shop එකක් නැවතුණ ගමන් ඒ කොටස ලොකු වෙනවා. ඒක පුළුවන් ගාණට වඩා වැඩි නම් queue එකක් හැදෙනවා, මිනිස්සු අතෑරලා යනවා. |
| Responsibilities  | Handle its share of the requests; Have room for a bit more                                                                                             | Requests වලින් තමන්ගේ කොටස කරන්න; තව ටිකකට ඉඩ තියාගන්න                                                                                      |
| Inputs            | Requests from the Front door                                                                                                                           | Front door එකෙන් එන requests                                                                                                          |
| Outputs           | Answers for Kai; Orders in the Orders DB                                                                                                               | Kai ට උත්තර; Orders DB එකට orders                                                                                                     |
| Examples          | 70 for 50: too many ✗; 35 for me ✓                                                                                                                     | 50ට 70ක්: වැඩියි ✗; මට 35යි ✓                                                                                                            |
| Advantages        | Is at work already when it’s needed                                                                                                                    | ඕනේ වෙද්දී දැනටමත් වැඩ කරනවා                                                                                                            |
| Limitations       | Two aren’t enough if both are needed                                                                                                                   | දෙකම ඕනේ නම්, දෙකක් මදි                                                                                                                 |
| Technologies      | Node.js, Containers                                                                                                                                    |                                                                                                                                      |

### Shop 3 (shop3)

|                   | English                                                                                                                                     | සිංහල                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                  | Web server                                                                                                                    |
| Simple summary    | One more than you need. That’s the whole trick.                                                                                             | ඕනේ ගාණට වඩා එකක් වැඩිපුර. රහස ඒක තමයි.                                                                                           |
| Like in real life | Like one more umbrella by the door, just in case.                                                                                           | වැස්සොත් කියලා දොර ළඟ තියාගන්න තව කුඩයක් වගේ.                                                                                        |
| What it does      | Helps out when another shop stops; Works along, or waits until it’s called                                                                  | වෙන shop එකක් නැවතුණාම උදව් කරනවා; එකට වැඩ කරනවා, නැත්නම් කතා කරනකම් ඉන්නවා                                                          |
| Talks to          | Front door; Orders DB; Orders copy                                                                                                          | Front door; Orders DB; Orders copy                                                                                            |
| Technical summary | The +1 in N+1. It either works all the time, or waits: cold, warm or hot.                                                                   | N+1 වල +1 මේක. හැම වෙලේම වැඩ කරනවා, නැත්නම් බලාගෙන ඉන්නවා: cold, warm, නැත්නම් hot.                                                |
| How it works      | If it works along, a stop only means a bigger share. If it waits, it first has to start and read the prices, unless it has done so already. | එකට වැඩ කරනවා නම්, එකක් නැවතුණාම තමන්ගේ කොටස ලොකු වෙනවා විතරයි. බලාගෙන ඉන්නවා නම්, මුලින් පටන් අරන් prices කියවන්න වෙනවා, කලින්ම ඒක කරලා නැත්නම්. |
| Responsibilities  | Be ready in time; Have everything it needs before it’s called; Know where to write after a change-over                                      | වෙලාවට ලෑස්ති වෙන්න; කතා කරන්න කලින්ම ඕනේ දේවල් ඔක්කොම ළඟ තියාගන්න; මාරුවකට පස්සේ ලියන්න ඕනේ කොහෙද කියලා දැනගන්න                              |
| Inputs            | Requests from the Front door                                                                                                                | Front door එකෙන් එන requests                                                                                                   |
| Outputs           | Answers for Kai; Orders in the database that’s in charge                                                                                    | Kai ට උත්තර; වැඩේ බාර database එකට orders                                                                                      |
| Examples          | one more ✓; on, prices ready ✓                                                                                                              | තව එකක් ✓; on, prices ලෑස්තියි ✓                                                                                                  |
| Advantages        | One shop may stop, even in a rush                                                                                                           | සෙනඟ වැඩි වෙලාවකත් shop එකකට නවතින්න පුළුවන්                                                                                         |
| Limitations       | Costs money on good days, too; Isn’t tested while it only waits                                                                             | හොඳ දවස් වලටත් සල්ලි යනවා; බලාගෙන විතරක් ඉන්නකම් test වෙන්නේ නැහැ                                                                      |
| Technologies      | Node.js, Containers, An auto-scaling group                                                                                                  |                                                                                                                               |

### Orders DB (db)

|                   | English                                                                                                                                            | සිංහල                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Kind              | Database                                                                                                                                           | Database                                                                                                     |
| Simple summary    | The child with the book. Everybody calls their goals to this one.                                                                                  | පොත තියෙන ළමයා. හැමෝම goals කියන්නේ මෙයාට.                                                                      |
| Like in real life | Like the one family calendar that everybody writes on.                                                                                             | ගෙදර හැමෝම ලියන එකම calendar එක වගේ.                                                                          |
| What it does      | Writes down every order; Tells the copy about it                                                                                                   | හැම order එකක්ම ලියනවා; ඒක copy එකටත් කියනවා                                                                     |
| Talks to          | Shop 1; Shop 2; Shop 3; Orders copy                                                                                                                | Shop 1; Shop 2; Shop 3; Orders copy                                                                          |
| Technical summary | The primary: the only place for writing. It passes each change on to the copy.                                                                     | Primary එක: ලියන්නේ මෙතන විතරයි. හැම වෙනසක්ම copy එකට යවනවා.                                                      |
| How it works      | It writes each change into a log, and sends that log to the copy. It says yes at once, or waits until the copy has the change on its disk as well. | හැම වෙනසක්ම log එකක ලියලා, ඒ log එක copy එකට යවනවා. එවෙලේම හරි කියනවා, නැත්නම් copy එකේ disk එකේත් ඒක තියෙනකම් ඉන්නවා. |
| Responsibilities  | Take all the writes; Pass each change on; Wait for the copy, where it matters                                                                      | ලියන ඒවා ඔක්කොම බාරගන්න; හැම වෙනසක්ම copy එකට යවන්න; වැදගත් තැන් වලදී copy එක එනකම් ඉන්න                               |
| Inputs            | Orders from all the shops                                                                                                                          | Shops ඔක්කොම එවන orders                                                                                       |
| Outputs           | Answers for the shops; A log of all changes, for the copy                                                                                          | Shops වලට උත්තර; Copy එකට, හැම වෙනසක්ම තියෙන log එකක්                                                            |
| Examples          | yes! I’ll pass it on; wait for the copy…                                                                                                           | හරි! පස්සේ කියන්නම්; copy එක ලියනකම්…                                                                               |
| Advantages        | One place for writing, so there’s no quarrel about what’s right                                                                                    | ලියන්නේ එක තැනක නිසා, හරි එක මොකක්ද කියලා රණ්ඩුවක් නැහැ                                                               |
| Limitations       | When it stops, nobody can order until the copy is in charge                                                                                        | නැවතුණාම, copy එක වැඩේ බාරගන්නකම් කාටවත් order කරන්න බැහැ                                                         |
| Technologies      | PostgreSQL, MySQL, A managed cloud database                                                                                                        |                                                                                                              |

### Orders copy (copy)

|                   | English                                                                                                                      | සිංහල                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                     | Database                                                                                                         |
| Simple summary    | The child with the second book, who writes everything down as well.                                                          | දෙවෙනි පොත තියෙන ළමයා, හැම දෙයක්ම මෙයත් ලියනවා.                                                                       |
| Like in real life | Like a friend who takes the same notes in class.                                                                             | පන්තියේදී ඒ notes ම ගන්න යාළුවෙක් වගේ.                                                                                 |
| What it does      | Writes down each order, too; Takes over when the Orders DB stops                                                             | හැම order එකක්ම මේකත් ලියනවා; Orders DB එක නැවතුණාම වැඩේ බාරගන්නවා                                                    |
| Talks to          | Orders DB; Shop 3                                                                                                            | Orders DB; Shop 3                                                                                                |
| Technical summary | A replica. It follows the primary, can take over, and must be measured and tried out. It isn’t a backup.                     | Replica එකක්. Primary එක කරන දේ කරනවා, ඒකේ වැඩේ බාරගන්න පුළුවන්. මනින්නත් ඕනේ, try කරලා බලන්නත් ඕනේ. මේක backup එකක් නෙවෙයි. |
| How it works      | It receives the primary’s log, and applies each change. When it’s promoted, it stops following, and takes the writes itself. | Primary එකේ log එක අරගෙන, හැම වෙනසක්ම තමන්ගේ එකෙත් කරනවා. Promote කළාම පස්සෙන් යන එක නවත්තලා, ලියන ඒවා තමන්ම බාරගන්නවා.   |
| Responsibilities  | Follow closely; Say how far it is; Take charge when it’s told to                                                             | ළඟින්ම පස්සෙන් යන්න; කොතනද ඉන්නේ කියලා කියන්න; කිව්වම වැඩේ බාරගන්න                                                           |
| Inputs            | The log from the Orders DB                                                                                                   | Orders DB එකෙන් එන log එක                                                                                         |
| Outputs           | Every order, once it’s in charge                                                                                             | වැඩේ බාරගත්තට පස්සේ, හැම order එකක්ම                                                                                |
| Examples          | now I’m in charge ✓; three weeks old ✗                                                                                       | දැන් වැඩේ බාර මට ✓; සති තුනක් පරණයි ✗                                                                                 |
| Advantages        | The orders survive when a database stops                                                                                     | Database එකක් නැවතුණත් orders බේරෙනවා                                                                               |
| Limitations       | Copies mistakes as well; Can fall behind without anybody noticing                                                            | වැරදිත් copy කරනවා; කාටවත් නොදැනී පස්සට වැටෙන්න පුළුවන්                                                                   |
| Technologies      | PostgreSQL streaming replication, A standby in another zone                                                                  |                                                                                                                  |

## Words to know

| Term                     | English                                                                                                  | සිංහල                                                                                         |
| ------------------------ | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Redundancy               | Having more copies of something than you need on a good day.                                             | හොඳ දවසකට ඕනේ ගාණට වඩා copies තියාගන්න එක.                                                     |
| N+1                      | As many as you need, and one more as a spare.                                                            | ඕනේ ගාණයි, spare එකක් විදිහට තව එකකුයි.                                                            |
| Overprovisioning         | Paying for more room than you need today, so that the rest can carry the load.                           | අදට ඕනේ ප්‍රමාණයට වඩා ඉඩ ගන්න එක. එකක් නැවතුණාම අනිත් ඒවාට වැඩේ කරගන්න පුළුවන්.                        |
| Active-active            | All copies work all the time. If one goes, the others take its share.                                    | Copies ඔක්කොම හැම වෙලේම වැඩ. එකක් නැති වුණොත් ඒකේ කොටස අනිත් ඒවා ගන්නවා.                             |
| Active-passive           | One copy works, and another one waits until it’s needed.                                                 | එක copy එකක් වැඩ කරනවා, තව එකක් ඕනේ වෙනකම් බලාගෙන ඉන්නවා.                                        |
| Standby                  | A copy that waits, and takes over when the working one stops.                                            | බලාගෙන ඉඳලා, වැඩ කරන එක නැවතුණාම වැඩේ බාරගන්න copy එකක්.                                        |
| Load balancer            | A part in front of several copies that hands each request to one of them.                                | Copies කීපෙකට ඉස්සරහින් ඉඳන්, හැම request එකක්ම එකකට දෙන කොටසක්.                                    |
| Cold standby             | A spare that’s switched off. It’s cheap, and takes longest to get ready.                                 | Off කරලා තියෙන spare එකක්. ලාබයි, ඒත් ලෑස්ති වෙන්න වැඩිම වෙලාවක් යනවා.                                |
| Warm standby             | A spare that’s running, but isn’t completely ready. What’s missing depends on who’s talking.             | දුවනවා, ඒත් සම්පූර්ණයෙන්ම ලෑස්ති නැති spare එකක්. අඩු මොනවද කියන එක, කියන කෙනා අනුව වෙනස් වෙනවා.            |
| Hot standby              | A spare that’s completely ready. In PostgreSQL, one that also answers reading questions.                 | සම්පූර්ණයෙන්ම ලෑස්ති spare එකක්. PostgreSQL වල නම්, කියවන ප්‍රශ්න වලටත් උත්තර දෙන එකක්.                    |
| Stateless service        | A service that keeps nothing important to itself, so any copy can carry on.                              | වැදගත් කිසිම දෙයක් තමන් ළඟ විතරක් තියාගන්නේ නැති service එකක්, ඉතින් ඕනේම copy එකකට දිගටම කරන්න පුළුවන්.       |
| Primary                  | The database that takes all the writes.                                                                  | ලියන ඒවා ඔක්කොම බාරගන්න database එක.                                                            |
| Replica                  | A copy of a database that follows the primary, and can take over from it.                                | Primary එකේ පස්සෙන් යන, ඒකේ වැඩේ බාරගන්න පුළුවන් database copy එකක්.                                |
| Replication              | Passing each change on to one or more copies, all the time.                                              | හැම වෙනසක්ම copy එකකට හරි කීපෙකට හරි දිගටම යවන එක.                                                |
| Asynchronous replication | Saying yes first, and telling the copy afterwards. It’s fast, and the newest changes can get lost.       | මුලින් හරි කියලා, copy එකට පස්සේ කියන එක. වේගවත්, ඒත් අලුත්ම වෙනස්කම් නැති වෙන්න පුළුවන්.                      |
| Synchronous replication  | Saying yes only when the copy has the change, too. It’s safer, and slower.                               | Copy එකටත් වෙනස ලැබුණට පස්සේ විතරක් හරි කියන එක. ආරක්ෂිතයි, ඒත් හෙමින්.                                   |
| Failover                 | Switching to another copy when one stops.                                                                | එකක් නැවතුණාම වෙන copy එකකට මාරු වෙන එක.                                                        |
| Promotion                | Making a copy the new primary, so that it takes the writes.                                              | Copy එකක් අලුත් primary එක කරන එක. එතකොට ලියන ඒවා බාරගන්නේ ඒකෙන්.                                  |
| Availability zone        | One or more data centres with their own power, far enough from the others that they don’t fail together. | තමන්ගේම current තියෙන data centre එකක් හරි කීපයක් හරි. අනිත් ඒවාත් එක්ක එකට fail නොවෙන්න තරම් දුරින් තියෙනවා. |
| Correlated failure       | Several parts fail together, because of the same cause.                                                  | එකම හේතුවක් නිසා කොටස් කීපයක් එකට fail වෙන එක.                                                     |
| Single point of failure  | One part that takes everything down with it when it stops.                                               | නැවතුණාම අනිත් ඔක්කොමත් එක්කගෙන යන එක කොටසක්.                                                       |
| Switchover               | A change-over on purpose, at a time that you choose.                                                     | තමන් තෝරගත්ත වෙලාවක, ඕනකමින්ම කරන මාරුවක්.                                                         |
| Backup                   | The data as it was at an earlier time, kept somewhere else.                                              | කලින් වෙලාවක තිබ්බ විදිහටම, වෙන තැනක තියාගත්ත data.                                                  |
| Point-in-time recovery   | Loading a backup, and repeating the changes since then up to a chosen moment.                            | Backup එකක් load කරලා, ඊට පස්සේ වෙනස්කම් තෝරගත්ත මොහොතක් වෙනකම් ආයෙත් කරන එක.                        |
| Replication lag          | How far a copy is behind the primary.                                                                    | Copy එකක් primary එකට කොච්චර පස්සෙන්ද කියන එක.                                                    |

## Message captions

| Message      | English                                  | සිංහල                        |
| ------------ | ---------------------------------------- | --------------------------- |
| order        | One kettle, please                       | Kettle එකක් දෙන්න             |
| ordered      | Ordered!                                 | Order කළා!                  |
| error-page   | Sorry, the shop doesn’t work             | Sorry, shop එක වැඩ නැහැ     |
| where-order  | Where’s my order?                        | මගේ order එක කෝ?            |
| order-6      | Order 6 is here: a cup                   | ඔන්න order 6: cup එකක්        |
| order-7      | Order 7 is here: a kettle                | ඔන්න order 7: kettle එකක්     |
| not-found    | We don’t know that order                 | එහෙම order එකක් අපි දන්නේ නැහැ |
| please-start | It’s your turn, please start             | දැන් ඔයාගේ වාරේ, පටන් ගන්න     |
| read-prices  | What does everything cost?               | හැම දෙයක්ම කීයද?              |
| prices       | All the prices                           | Prices ඔක්කොම                |
| save-order   | Please write down this order             | මේ order එක ලියාගන්න          |
| saved        | It’s written down                        | ලියාගත්තා                     |
| read-order   | Which orders has Kai got?                | Kai ගේ orders මොනවද?        |
| no-rows      | None at all                              | එකක්වත් නැහැ                  |
| in-charge    | Are you only a copy?                     | ඔයා copy එකක් විතරද?          |
| i-am         | No, I’m in charge                        | නැහැ, වැඩේ බාර මට           |
| pass-on      | Something new: please write it down, too | අලුත් එකක්: ඔයත් ලියාගන්න         |
| copy-has-it  | I’ve written it down, too                | මමත් ලියාගත්තා                 |
| take-charge  | Now you’re in charge                     | දැන් වැඩේ බාර ඔයාට           |
| delete-all   | Delete all the orders                    | Orders ඔක්කොම මකන්න           |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                 | සිංහල                  |
| --------------- | ----------------------- | --------------------- |
| can-50          | I can do 50 a second    | තත්පරේට 50ක් පුළුවන්       |
| rush-70         | rush: 70 a second       | සෙනඟ: තත්පරේට 70යි      |
| stopped         | stopped ✗               | නැවතුණා ✗              |
| too-many        | 70 for 50: too many ✗   | 50ට 70ක්: වැඩියි ✗       |
| still-waiting   | still waiting… ✗        | තාම බලාගෙන… ✗         |
| one-more        | one more ✓              | තව එකක් ✓              |
| 35-for-me       | 35 for me ✓             | මට 35යි ✓              |
| 35-too          | 35 for me, too ✓        | මටත් 35යි ✓             |
| ordered         | ordered ✓               | order කළා ✓           |
| one-each        | one for each of you     | එක්කෙනාට එක ගාණේ       |
| working         | working ✓               | වැඩ ✓                 |
| only-waiting    | I’m only waiting…       | මම බලාගෙන විතරයි…       |
| your-turn       | Shop 3, your turn!      | Shop 3, ඔයාගේ වාරේ!   |
| a-moment        | just a moment…          | පොඩ්ඩක් ඉන්න…            |
| switched-off    | switched off            | off කරලා              |
| start-read      | start, read prices…     | on වෙලා, prices බලලා… |
| waiting-waiting | waiting, waiting…       | බලාගෙන, බලාගෙන…       |
| no-prices       | on, but no prices       | on, ඒත් prices නැහැ    |
| waiting         | waiting…                | බලාගෙන…               |
| prices-ready    | on, prices ready ✓      | on, prices ලෑස්තියි ✓    |
| ask-db          | I’ll ask the Orders DB  | Orders DB එකෙන් අහනවා  |
| write-too       | I write it down, too    | මමත් ලියාගන්නවා          |
| order-7         | order 7 ✓               | order 7 ✓             |
| order-7-too     | order 7, too ✓          | order 7 මටත් ✓         |
| pass-it-on      | yes! I’ll pass it on    | හරි! පස්සේ කියන්නම්        |
| what-8          | order 8? What’s that? ✗ | order 8? ඒ මොකක්ද? ✗   |
| where-kettle    | where’s my kettle? ✗    | මගේ kettle එක කෝ? ✗   |
| wait-for-copy   | wait for the copy…      | copy එක ලියනකම්…        |
| got-it          | I’ve got it ✓           | මමත් ලියාගත්තා ✓         |
| ordered-later   | ordered, a bit later ✓  | ටිකක් පහුවෙලා, හරි ✓      |
| in-charge-now   | now I’m in charge ✓     | දැන් වැඩේ බාර මට ✓     |
| db-hello        | Orders DB? Hello? ✗     | Orders DB? Hello? ✗   |
| cant-buy        | can’t buy ✗             | ගන්න බැහැ ✗            |
| who-in-charge   | who’s in charge?        | වැඩේ බාර කාටද?        |
| now-the-copy    | now I’m the copy        | දැන් copy එක මම        |
| no-power        | no power ✗              | current නැහැ ✗        |
| nobody-there    | nobody’s there ✗        | කවුරුත් නැහැ ✗           |
| north           | in the north            | උතුරේ                  |
| south           | in the south            | දකුණේ                  |
| east            | in the east             | නැගෙනහිර               |
| my-spare        | and who’s my spare?     | මගේ spare එක කවුද?     |
| waiting-a-year  | waiting for a year…     | අවුරුද්දක් බලාගෙන…        |
| old-password    | old password ✗          | පරණ password එකක් ✗    |
| your-turn-today | your turn today!        | අද ඔයාගේ වාරේ!        |
| in-charge       | in charge ✓             | වැඩේ බාර මට ✓         |
| did-on-tuesday  | I did that on Tuesday ✓ | අඟහරුවාදාත් කළා ✓       |
| delete-all      | delete all orders ✗     | orders ඔක්කොම මකන්න ✗   |
| deleted-too     | deleted, too ✗          | මමත් මැකුවා ✗           |
| no-orders       | no orders at all ✗      | order එකක්වත් නැහැ ✗    |
| where-order     | where’s my order? ✗     | මගේ order එක කෝ? ✗    |
| last-backup     | last night’s backup     | ඊයේ රෑ backup එක      |
| plus-today      | + today, until 14:59 ✓  | + අද, 14:59 වෙනකම් ✓   |
| there-it-is     | there it is ✓           | ඔන්න තියෙනවා ✓          |
| no-news         | no news from there…     | ආරංචියක් නැහැ…          |
| order-7-8-9     | order 7, 8, 9… ✓        | order 7, 8, 9… ✓      |
| weeks-old       | three weeks old ✗       | සති තුනක් පරණයි ✗         |
| order-gone      | my order’s gone? ✗      | මගේ order එක නැද්ද? ✗  |
| im-at-9         | I’m at order 9          | මම order 9 ළඟ         |
| im-at-7         | I’m at order 7          | මම order 7 ළඟ         |
| behind-2        | 2 behind: call Mia!     | 2ක් පස්සෙන්: Mia!        |
| at-9-too        | at order 9, too ✓       | මමත් order 9 ළඟ ✓      |
