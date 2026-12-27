# Health Checks module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/health-checks/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [health-checks.md](health-checks.md).

---

## Main path

## What to ask · අහන්න ඕනේ මොනවද?

### 1. Are you okay? · ඔයා හොඳින්ද?

**Watch:** The Front door sends people to both shops in turn. Then Shop 1 gets stuck (“stuck…”). It doesn’t tell anybody, so Kai is sent there all the same, and waits for nothing (“no answer ✗”). From now on, the Front door asks both shops, again and again (“are you okay?”). Shop 2 answers (“I’m okay ✓”). Shop 1 doesn’t, twice in a row. So the Front door leaves it out (“a break for Shop 1”), and sends Kai to Shop 2 (“bought ✓”).

**බලන්න:** Front door එක මිනිස්සු shops දෙකටම මාරුවෙන් මාරුවට යවනවා. ඊට පස්සේ Shop 1 හිරවෙනවා (“හිරවෙලා…”). ඒක කාටවත් කියන්නේ නැහැ, ඉතින් Kai ව එතනටම යවනවා, Kai නිකන් බලාගෙන ඉන්නවා (“උත්තරයක් නැහැ ✗”). දැන් ඉඳන් Front door එක shops දෙකෙන්ම ආයෙ ආයෙත් අහනවා (“ඔයා හොඳින්ද?”). Shop 2 උත්තර දෙනවා (“මම හොඳින් ✓”). Shop 1 එක දිගට දෙපාරක් උත්තර දෙන්නේ නැහැ. ඉතින් Front door එක ඒක අතාරිනවා (“Shop 1ට විවේකයක්”), Kai ව Shop 2ට යවනවා (“ගත්තා ✓”).

#### Beginner

**In simple words**

The class is on a trip. Every few minutes, the teacher calls: “Is everybody okay?” “Yes!” “Yes!” “Yes!” And one child says nothing. Oh! That child is sitting on a stone, and can’t go on. It’s good that somebody asked, because the child didn’t say anything.

**Like in real life**

A sleepover. “Are you still awake?” No answer is an answer, too.

**සරලව කිව්වොත්**

පන්තියම trip එකක් ගිහින්. විනාඩි කීපෙකට සැරයක් teacher කෑගහනවා: “හැමෝම හොඳින්ද?” “ඔව්!” “ඔව්!” “ඔව්!” එක ළමයෙක් මුකුත් කියන්නේ නැහැ. අයියෝ! ඒ ළමයා ගලක් උඩ වාඩි වෙලා, තව යන්න බැහැ. කවුරුහරි ඇහුව එක හොඳයි, ළමයා තනියම කිව්වේ නැහැනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

යාළුවෙක්ගේ ගෙදර නිදාගන්න ගිහින්. “තාම ඇහැරිලාද?” උත්තරයක් නැති එකත් උත්තරයක්.

#### Advanced

**How it works**

- **A health check is a small question** that a load balancer asks each server regularly, to find out where it can send people (Amazon Builders’ Library).
- **Why ask?** Broken servers often don’t simply stop. They stay, and do harm, sometimes more than you’d expect from one server (Amazon Builders’ Library).
- **What it’s worth:** one of two shops was stuck for 9 of 10 seconds. Without a check, 110 of 200 requests were answered. With a check each second, it was 184 (tried out).
- **It has its own address,** often /health (Azure docs). 200 means yes, and 503 means not now.
- **The way back:** the load balancer goes on asking. Amazon’s takes a server out after 2 misses in a row, and back in after 5 good answers, unless you change that (AWS docs).
- **More about noticing** is in Fault Tolerance. Here, it’s about the question, and what you do with the answer (general).

**Example**

_The question, and who asks it_

```
// in the shop
if (req.url === "/health")
  return res.end("ok");

// at the front door, every second
async function check(shop) {
  const ok =
    await ask(shop, "/health");
  if (ok) shop.misses = 0;
  else shop.misses++;

  shop.open = shop.misses < 2;
}
```

**මෙය වැඩ කරන හැටි**

- **Health check එකක් කියන්නේ පොඩි ප්‍රශ්නයක්:** Load balancer එක හැම server එකකින්ම ඒක දිගටම අහනවා, මිනිස්සු යවන්න පුළුවන් කොහෙටද කියලා දැනගන්න (Amazon Builders’ Library).
- **අහන්නේ ඇයි?** කැඩිච්ච servers හුඟක් වෙලාවට නිකන්ම නවතින්නේ නැහැ. ඒවා ඉඳගෙනම කරදර කරනවා, සමහර වෙලාවට එක server එකකින් හිතෙනවට වඩා වැඩියෙන් (Amazon Builders’ Library).
- **ඒකෙන් ලැබෙන දේ:** Shops දෙකෙන් එකක් තත්පර 10න් 9ක් හිරවෙලා හිටියා. Check එකක් නැතුව requests 200න් 110කට උත්තර ලැබුණා. තත්පරේකට සැරයක් ඇහුවම 184කට (try කරලා බැලුවා).
- **ඒකට තමන්ගේම address එකක් තියෙනවා:** ගොඩක් වෙලාවට /health (Azure docs). 200 කියන්නේ ඔව්, 503 කියන්නේ දැන් බැහැ.
- **ආපහු එන විදිහ:** Load balancer එක දිගටම අහනවා. Amazon එකේ එක, වෙනස් කළේ නැත්නම්, එක දිගට miss 2කින් server එක අතාරිනවා, හොඳ උත්තර 5කින් ආපහු ගන්නවා (AWS docs).
- **දැනගන්න එක ගැන තව දේවල්:** ඒවා තියෙන්නේ Fault Tolerance එකේ. මෙතන කතා කරන්නේ ප්‍රශ්නය ගැනයි, උත්තරෙන් කරන දේ ගැනයි (general).

**උදාහරණය**

_ප්‍රශ්නයයි, ඒක අහන කෙනයි_

```
// in the shop
if (req.url === "/health")
  return res.end("ok");

// at the front door, every second
async function check(shop) {
  const ok =
    await ask(shop, "/health");
  if (ok) shop.misses = 0;
  else shop.misses++;

  shop.open = shop.misses < 2;
}
```

_Words to know:_ Health check, Health endpoint, Load balancer · _Message:_ Are you okay?

---

### 2. A nod isn’t enough · ඔළුව වැනුවට මදි

**Watch:** The disk of Shop 1 is broken, and it can’t read its prices any more. The Front door asks, and Shop 1 nods (“I’m okay ✓”). So Kai is sent there, to look at a raincoat, and gets an error (“error page ✗”). That was the wrong question. The Front door thinks of a better one (“what’s a raincoat?”). Shop 2 knows (“25 euros ✓”). Shop 1 doesn’t (“can’t read prices ✗”), and is left out. Now Kai gets an answer (“25 euros ✓”).

**බලන්න:** Shop 1 එකේ disk එක කැඩිලා, දැන් ඒකට prices කියවන්න බැහැ. Front door එක අහනවා, Shop 1 ඔළුව වනනවා (“මම හොඳින් ✓”). ඉතින් raincoat එකක් බලන්න Kai ව එතනට යවනවා, ලැබෙන්නේ error එකක් (“error page එකක් ✗”). ඒ ඇහුවේ වැරදි ප්‍රශ්නයක්. Front door එක ඊට වඩා හොඳ එකක් හිතනවා (“raincoat කියන්නේ?”). Shop 2 ඒක දන්නවා (“euros 25යි ✓”). Shop 1 දන්නේ නැහැ (“prices කියවන්න බැහැ ✗”), ඒක අතාරිනවා. දැන් Kai ට උත්තරයක් ලැබෙනවා (“euros 25යි ✓”).

#### Beginner

**In simple words**

“Are you okay?” asks the teacher. The child nods. But the child’s always nodding, because there’s music in those headphones! So the teacher asks something else: “Can you show me your lunchbox?” Now you can see who’s really listening, and who’s left the lunchbox on the bus.

**Like in real life**

You try a torch in the shop. The click isn’t enough. You want to see light.

**සරලව කිව්වොත්**

“ඔයා හොඳින්ද?” කියලා teacher අහනවා. ළමයා ඔළුව වනනවා. ඒත් headphones වල සින්දු යන නිසා ඒ ළමයා හැම වෙලේම ඔළුව වනනවා! ඉතින් teacher වෙන දෙයක් අහනවා: “ඔයාගේ lunchbox එක පෙන්නන්නකෝ?” දැන් පේනවා ඇත්තටම අහගෙන ඉන්නේ කවුද, lunchbox එක bus එකේ දාලා ආවේ කවුද කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේදී torch එකක් try කරනවා. Click සද්දේ මදි. එළිය දකින්න ඕනේ.

#### Advanced

**How it works**

- **A weak question gets a weak answer.** One of two shops couldn’t read its prices. With a check that only says “I’m here”, 100 of 200 requests worked. With one that reads a price, 180 did (tried out).
- **Three depths** (Amazon Builders’ Library): is it there at all (liveness)? Does everything work that belongs to this server alone, such as its disk (local)? And can it reach the others (dependency)? The third one is tricky: see step 5.
- **An open port says very little.** In Kubernetes, a TCP check passes even if the server closes the connection again right away (Kubernetes docs).
- **It happened at Amazon.** A bug made some web servers send empty error pages. The check saw that the program was running and answering, but not that the answers were wrong (Amazon Builders’ Library).
- **Only read.** A check shouldn’t change any real data, or start anything (Azure docs).
- **And keep it small.** Checks that do a lot, very often, take away what the customers need (Azure docs).

**Example**

_A weak question, and a better one_

```
// weak: only says "I'm here"
const nod = () => 200;

// better: does a small piece of work
async function health() {
  try {
    const p = await readPrice("coat");
    return p > 0 ? 200 : 503;
  } catch {
    return 503;
  }
}
```

**මෙය වැඩ කරන හැටි**

- **දුර්වල ප්‍රශ්නෙකට ලැබෙන්නේ දුර්වල උත්තරයක්:** Shops දෙකෙන් එකකට prices කියවන්න බැරි වුණා. “මම ඉන්නවා” කියලා විතරක් කියන check එකකින් requests 200න් 100ක් හරි ගියා. Price එකක් කියවන එකකින් 180ක් (try කරලා බැලුවා).
- **ගැඹුර තුනක්:** ඒක ඉන්නවද (liveness)? Disk එක වගේ, ඒ server එකට විතරක් අයිති දේවල් වැඩද (local)? අනිත් අයට කතා කරන්න පුළුවන්ද (dependency)? තුන්වෙනි එක ටිකක් අමාරුයි: 5 වෙනි step එක බලන්න (Amazon Builders’ Library).
- **Port එකක් ඇරලා තියෙනවා කියන එකෙන් හුඟක් දේවල් කියන්නේ නැහැ:** Kubernetes වල TCP check එකක්, server එක connection එක එවෙලේම ආයෙත් වැහුවත් pass වෙනවා (Kubernetes docs).
- **Amazon එකෙත් ඒක වුණා:** Bug එකක් නිසා web servers කීපයක් හිස් error pages යැව්වා. Program එක දුවනවා, උත්තර දෙනවා කියලා check එක දැක්කා, ඒත් උත්තර වැරදියි කියලා දැක්කේ නැහැ (Amazon Builders’ Library).
- **කියවන්න විතරයි:** Check එකකින් ඇත්ත data වෙනස් කරන්නවත්, මුකුත් පටන් ගන්නවත් හොඳ නැහැ (Azure docs).
- **පොඩියට තියාගන්න:** නිතරම හුඟක් දේවල් කරන checks, customers ලාට ඕනේ දේවල් ගන්නවා (Azure docs).

**උදාහරණය**

_දුර්වල ප්‍රශ්නයක්, ඊට වඩා හොඳ එකක්_

```
// weak: only says "I'm here"
const nod = () => 200;

// better: does a small piece of work
async function health() {
  try {
    const p = await readPrice("coat");
    return p > 0 ? 200 : 503;
  } catch {
    return 503;
  }
}
```

_Words to know:_ Liveness, Local health check, Dependency · _Message:_ I can’t read my prices

---

### 3. Awake, or ready? · ඇහැරිලාද, ලෑස්තිද?

**Watch:** Shop 1 has just started, and it’s reading its prices. Two are asking now. The Caretaker wants to know if it’s awake (“are you awake?”), and the Front door wants to know if it’s ready (“are you ready?”). Shop 1 answers both (“awake, not ready yet”). So nobody restarts it, and nobody sends it any customers. Kai goes to Shop 2 (“bought ✓”). A little later, Shop 1 has read everything (“ready ✓”). On another day, it’s stuck, and doesn’t answer at all (“stuck ✗”). Now the Caretaker does something (“I’ll restart you!”), and Shop 1 starts again (“ready ✓”).

**බලන්න:** Shop 1 දැන් පටන් ගත්තා විතරයි, prices කියවනවා. දැන් අහන්නේ දෙන්නෙක්. Caretaker ට දැනගන්න ඕනේ ඇහැරිලාද කියලා (“ඇහැරිලාද?”), Front door එකට දැනගන්න ඕනේ ලෑස්තිද කියලා (“ලෑස්තිද?”). Shop 1 දෙන්නටම උත්තර දෙනවා (“ඇහැරිලා, ලෑස්ති නැහැ”). ඉතින් කවුරුත් ඒක restart කරන්නෙත් නැහැ, customers ලා යවන්නෙත් නැහැ. Kai යන්නේ Shop 2ට (“ගත්තා ✓”). ටිකකින් Shop 1 ඔක්කොම කියවලා ඉවරයි (“ලෑස්තියි ✓”). වෙන දවසක ඒක හිරවෙලා, කොහෙත්ම උත්තර දෙන්නේ නැහැ (“හිරවෙලා ✗”). දැන් Caretaker මොකක්හරි කරනවා (“මම restart කරන්නම්!”), Shop 1 ආයෙත් පටන් ගන්නවා (“ලෑස්තියි ✓”).

#### Beginner

**In simple words**

In the morning, there are two questions. “Are you awake?” “Yes…” “Are your shoes on?” “No!” Then the child’s awake, but can’t go out yet. So we wait a bit. Nobody has to wake that child again! You only do that with somebody who’s still snoring.

**Like in real life**

The oven’s on, but it isn’t hot yet. Don’t put the cake in. And don’t buy a new oven, either.

**සරලව කිව්වොත්**

උදේට ප්‍රශ්න දෙකක් තියෙනවා. “ඇහැරිලාද?” “ඔව්…” “සපත්තු දාලද?” “නැහැ!” එතකොට ළමයා ඇහැරිලා, ඒත් තාම එළියට යන්න බැහැ. ඉතින් අපි ටිකක් ඉන්නවා. ඒ ළමයව ආයෙත් ඇහැරවන්න ඕනේ නැහැ! එහෙම කරන්නේ තාම ගොරවන කෙනෙක්ට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Oven එක on, ඒත් තාම රත් වෙලා නැහැ. දැන්ම cake එක දාන්න එපා. ඒකට අලුත් oven එකක් ගන්නත් එපා.

#### Advanced

**How it works**

- **Two questions, two reactions** (Kubernetes docs). Liveness: if not, the container is restarted. Readiness: if not, it gets no requests, but goes on running, and is asked again.
- **A third one for the start.** Until the startup probe has passed once, the other two don’t run (Kubernetes docs).
- **Impatience is dangerous.** A shop needed 3 seconds to get ready, and was restarted after 2. In 15 seconds, it was restarted 6 times, and never got ready. With time to start, it took 3.3 seconds (tried out).
- **Too early isn’t good, either.** Customers were sent to a new shop at once, and 20 or 21 of 120 got an error. When it said itself that it was ready, it was none (tried out).
- **Restart only if that helps,** for example if a program is stuck for good. Wrong liveness checks can make a failure spread (Kubernetes docs).
- **A common pattern:** the same cheap address for both, but the restart needs more misses (Kubernetes docs). So the shop is left out first, and restarted only later.

**Example**

_Three questions in Kubernetes_

```
startupProbe:  # up to 5 minutes
  httpGet: { path: /live, port: 80 }
  periodSeconds: 10
  failureThreshold: 30

livenessProbe:  # no? restart
  httpGet: { path: /live, port: 80 }
  periodSeconds: 10

readinessProbe: # no? no customers
  httpGet: { path: /ready, port: 80 }
  periodSeconds: 5
```

**මෙය වැඩ කරන හැටි**

- **ප්‍රශ්න දෙකයි, කරන දේවලුත් දෙකයි:** Liveness: නැත්නම්, container එක restart කරනවා. Readiness: නැත්නම්, requests යවන්නේ නැහැ, ඒත් ඒක දිගටම දුවනවා, ආයෙත් අහනවා (Kubernetes docs).
- **පටන් ගන්න වෙලාවට තුන්වෙනි එකක්:** Startup probe එක එක පාරක් pass වෙනකම් අනිත් දෙක දුවන්නේ නැහැ (Kubernetes docs).
- **ඉවසීම නැති එක භයානකයි:** Shop එකකට ලෑස්ති වෙන්න තත්පර 3ක් ඕනේ, ඒත් 2කින් restart කළා. තත්පර 15ක් ඇතුළත 6 පාරක් restart වෙලා, කවදාවත් ලෑස්ති වුණේ නැහැ. පටන් ගන්න වෙලාව දුන්නම තත්පර 3.3යි ගියේ (try කරලා බැලුවා).
- **කලින් වැඩි වුණත් හොඳ නැහැ:** අලුත් shop එකකට එවෙලේම customers ලා යැව්වා, 120න් 20කට 21කට error එකක් ආවා. තමන්ම ලෑස්තියි කියනකම් හිටියම එකක්වත් නැහැ (try කරලා බැලුවා).
- **Restart කරන්නේ ඒකෙන් හරි යනවා නම් විතරයි:** Program එකක් සම්පූර්ණයෙන්ම හිරවෙලා වගේ වෙලාවක. වැරදි liveness checks නිසා fail එකක් පැතිරෙන්න පුළුවන් (Kubernetes docs).
- **නිතර පාවිච්චි කරන විදිහක්:** දෙකටම එකම ලේසි address එක, ඒත් restart කරන්න වැඩි miss ගාණක් ඕනේ (Kubernetes docs). ඉතින් shop එක මුලින් අතාරිනවා, restart කරන්නේ ඊට පස්සේ.

**උදාහරණය**

_Kubernetes වල ප්‍රශ්න තුන_

```
startupProbe:  # up to 5 minutes
  httpGet: { path: /live, port: 80 }
  periodSeconds: 10
  failureThreshold: 30

livenessProbe:  # no? restart
  httpGet: { path: /live, port: 80 }
  periodSeconds: 10

readinessProbe: # no? no customers
  httpGet: { path: /ready, port: 80 }
  periodSeconds: 5
```

_Words to know:_ Liveness, Readiness, Startup probe · _Message:_ Not now

---

## What to do with the answer · උත්තරෙන් කරන්නේ මොකක්ද?

### 4. One sneeze isn’t the flu · එක කිඹුහුමක් උණක් නෙවෙයි

**Watch:** Shop 1 is tidying up its memory, and that takes a second (“a short pause…”). At that very moment, the Front door asks. It’s strict (“one miss: out! ✗”). Now Shop 2 has to do everything (“all of them? Phew!”), and Shop 1 doesn’t understand it (“I only sneezed!”). So the Front door learns to count. The next pause comes (“one miss… I’ll wait”), and Shop 1 is back in time (“here I am ✓”). But one day, Shop 1 really stops (“stopped ✗”). Then the Front door is sure (“three misses: out”), and Kai doesn’t notice much (“bought ✓”).

**බලන්න:** Shop 1 memory එක අස් කරනවා, ඒකට තත්පරයක් යනවා (“පොඩි විවේකයක්…”). හරියටම ඒ වෙලාවෙම Front door එක අහනවා. ඒක හරි සැරයි (“එක miss එකයි: out! ✗”). දැන් Shop 2ට ඔක්කොම කරන්න වෙනවා (“ඔක්කොම මටද? හති!”), Shop 1ට මේක තේරෙන්නේ නැහැ (“කිඹුහුමක් විතරයි!”). ඉතින් Front door එක ගණන් කරන්න ඉගෙනගන්නවා. ඊළඟ විවේකෙත් එනවා (“එකයි… තව ඉන්නම්”), Shop 1 වෙලාවට ආපහු එනවා (“මෙන්න මම ✓”). ඒත් දවසක් Shop 1 ඇත්තටම නවතිනවා (“නැවතුණා ✗”). එතකොට Front door එකට හරියටම විශ්වාසයි (“miss තුනයි: out”), Kai ට ලොකුවට දැනෙන්නේ නැහැ (“ගත්තා ✓”).

#### Beginner

**In simple words**

Achoo! “Are you ill? Then you have to go home!” No, no, it was only one sneeze. The teacher waits a bit. One sneeze is nothing. But achoo, achoo, achoo, and a hot forehead? Then somebody calls Mum.

**Like in real life**

You don’t cancel a picnic because of one cloud. If the whole sky’s grey, you do.

**සරලව කිව්වොත්**

හචිස්! “ඔයාට අසනීපද? එහෙනම් ගෙදර යන්න ඕනේ!” නැහැ නැහැ, ඒ එක කිඹුහුමක් විතරයි. Teacher ටිකක් ඉන්නවා. එක කිඹුහුමක් මුකුත් නෙවෙයි. ඒත් හචිස්, හචිස්, හචිස්, නළලත් රත් වෙලාද? එතකොට අම්මට කතා කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක වලාකුළක් දැක්කා කියලා picnic එක නවත්තන්නේ නැහැ. අහසම කළු නම් නවත්තනවා.

#### Advanced

**How it works**

- **Three numbers decide:** how often you ask, how long you wait for an answer, and how many misses in a row count (AWS docs).
- **Strict or calm?** Asked every second, with half a second of patience (tried out). Out after 1 miss: a real stop was found in 0.5 to 1.5 seconds. But 6 or 7 of 10 shops were left out because of a pause of 1.2 seconds. Out after 3 misses: no false alarm in 10, but a real stop took 2.5 to 3.5 seconds.
- **Look at what’s set.** Amazon’s load balancer asks every 30 seconds, and 2 misses count (AWS docs). Kubernetes asks every 10 seconds, and 3 count (Kubernetes docs). NGINX Plus asks every 5 seconds, and 1 counts (NGINX docs).
- **Work out the longest time:** interval times misses, plus the patience. With Amazon’s settings, that’s 65 seconds in which people can still be sent to a stopped shop (general).
- **Come back gently.** A shop that’s just recovered is easily overwhelmed. So NGINX Plus can give it a little more work each second, which is called slow start (NGINX docs).

**Example**

_How long until somebody notices?_

```
// seconds until a stop is noticed
const longest = (every, n, wait) =>
  every * n + wait;

longest(1, 1, 0.5); // 1.5  strict
longest(1, 3, 0.5); // 3.5  calm
longest(10, 3, 1);  // 31   Kubernetes
longest(30, 2, 5);  // 65   Amazon
```

**මෙය වැඩ කරන හැටි**

- **තීරණය කරන ගණන් තුනක්:** කොච්චර නිතර අහනවද, උත්තරයක් එනකම් කොච්චර ඉන්නවද, එක දිගට miss කීයක් ගණන් ගන්නවද (AWS docs).
- **සැරද, සන්සුන්ද?** තත්පරේකට සැරයක් ඇහුවා, උත්තරේට තත්පර බාගයක් දුන්නා (try කරලා බැලුවා). Miss 1කින් out කළාම, ඇත්ත නැවතීමක් තත්පර 0.5ත් 1.5ත් අතර හම්බුණා. ඒත් තත්පර 1.2ක විවේකයක් නිසා shops 10න් 6ක් 7ක් අතෑරියා. Miss 3කින් out කළාම, 10න් එකක්වත් බොරු alarm නැහැ, ඒත් ඇත්ත නැවතීමකට තත්පර 2.5ත් 3.5ත් අතර ගියා.
- **දැන් දාලා තියෙන ගණන් බලන්න:** Amazon එකේ load balancer එක තත්පර 30කට සැරයක් අහනවා, miss 2ක් ගණන් (AWS docs). Kubernetes තත්පර 10කට සැරයක්, 3ක් ගණන් (Kubernetes docs). NGINX Plus තත්පර 5කට සැරයක්, 1යි ගණන් (NGINX docs).
- **වැඩිම වෙලාව හදලා බලන්න:** Interval එක miss ගාණෙන් වැඩි කරලා, උත්තරේට ඉන්න වෙලාවත් එකතු කරන්න. Amazon එකේ ගණන් වලින් තත්පර 65යි. ඒ වෙනකම් නැවතිච්ච shop එකකට මිනිස්සු යවන්න පුළුවන් (general).
- **ආපහු එන්නේ හෙමින්:** දැන්ම හොඳ වෙච්ච shop එකකට ලේසියෙන්ම වැඩ වැඩි වෙනවා. ඉතින් NGINX Plus එකට තත්පරෙන් තත්පරේ ටික ටික වැඩ වැඩි කරන්න පුළුවන්, ඒකට slow start කියනවා (NGINX docs).

**උදාහරණය**

_කවුරුහරි දකින්න කොච්චර වෙලා යනවද?_

```
// seconds until a stop is noticed
const longest = (every, n, wait) =>
  every * n + wait;

longest(1, 1, 0.5); // 1.5  strict
longest(1, 3, 0.5); // 3.5  calm
longest(10, 3, 1);  // 31   Kubernetes
longest(30, 2, 5);  // 65   Amazon
```

_Words to know:_ Interval, Timeout, Failure threshold, False alarm · _Message:_ Are you okay?

---

### 5. The bus is late · Bus එක පරක්කුයි

**Watch:** The Orders DB stops (“stopped ✗”). Both shops are fine. But their health check asks the database as well, so both say no (“no Orders DB ✗”). The Caretaker means well (“I’ll restart you!”), and restarts both, which doesn’t help at all. Kai only wanted to look at a raincoat (“shop closed ✗”). So the shops answer only for themselves from now on (“I’m okay ✓”). The Orders DB is still gone. But Kai can look around (“25 euros, buy later ✓”).

**බලන්න:** Orders DB එක නවතිනවා (“නැවතුණා ✗”). Shops දෙකම හොඳින්. ඒත් ඒවායේ health check එකෙන් database එක ගැනත් අහනවා, ඉතින් දෙකම බැහැ කියනවා (“Orders DB එක නැහැ ✗”). Caretaker හිතන්නේ හොඳක් (“මම restart කරන්නම්!”), දෙකම restart කරනවා, ඒකෙන් කිසිම වැඩක් වෙන්නේ නැහැ. Kai ට ඕනේ වුණේ raincoat එකක් බලන්න විතරයි (“shop එක වහලා ✗”). ඉතින් දැන් ඉඳන් shops උත්තර දෙන්නේ තමන් ගැන විතරයි (“මම හොඳින් ✓”). Orders DB එක තාම නැහැ. ඒත් Kai ට බලන්න පුළුවන් (“25යි, ගන්නේ පස්සේ ✓”).

#### Beginner

**In simple words**

The bus is late. “Is everybody okay?” “No! No! No!” shout all the children. So should they all go home, and come back again? That won’t make the bus any faster! The children are fine. So the teacher says: “We’re waiting for the bus. Who’d like to play until then?”

**Like in real life**

The power’s out in the whole street. A new lamp won’t help.

**සරලව කිව්වොත්**

Bus එක පරක්කුයි. “හැමෝම හොඳින්ද?” “නැහැ! නැහැ! නැහැ!” ළමයි ඔක්කොම කෑගහනවා. ඉතින් හැමෝම ගෙදර ගිහින් ආයෙත් එන්න ඕනේද? එහෙම කළාට bus එක ඉක්මන් වෙන්නේ නැහැ! ළමයි හොඳින්. ඉතින් teacher කියනවා: “අපි bus එක එනකම් ඉන්නවා. ඒ වෙනකම් සෙල්ලම් කරන්න කැමති කවුද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පාරේ ගෙවල් ඔක්කොමටම current නැහැ. අලුත් bulb එකකින් වැඩක් නැහැ.

#### Advanced

**How it works**

- **If everybody asks the same database, everybody fails together.** The database was gone for 5 of 10 seconds. With a check that asks it, and a door that closes, 109 of 200 people could look at a raincoat. Without that question, all 200 could (tried out).
- **Restarting makes it worse.** There were 4 restarts, and only 107 could look (tried out). A restart doesn’t repair a shared database, so liveness shouldn’t ask about others (Azure docs).
- **Nobody could buy in those seconds,** whatever the check did. That’s what a database outage means, and no check changes it (tried out).
- **For readiness, the advice differs.** Kubernetes and Azure say that it may ask for what the shop can’t work without. Amazon keeps its fast checks to what belongs to the server, and leaves deeper questions to a system that sees everybody (all three in their docs).
- **A rule of thumb:** would another copy do better? If yes, leave this one out. If not, tell people (general).
- **Don’t make “sometimes” into “always”.** A shop needs the database for buying, not for looking. A check that asks for it makes it necessary for everything (Amazon Builders’ Library).

**Example**

_Three answers, for three listeners_

```
// for the Caretaker: is it stuck?
const live = () => 200;

// for the Front door: only about me
const ready = () =>
  pricesRead ? 200 : 503;

// for Mia: everything, and an alarm
const report = async () => ({
  prices: pricesRead,
  ordersDb: await reach("orders-db"),
});
```

**මෙය වැඩ කරන හැටි**

- **හැමෝම එකම database එකෙන් අහනවා නම්, හැමෝම එකට fail වෙනවා:** Database එක තත්පර 10න් 5ක් තිබ්බේ නැහැ. ඒකෙන් අහන check එකකුයි, වහන door එකකුයි එක්ක, මිනිස්සු 200න් 109කට raincoat එකක් බලන්න පුළුවන් වුණා. ඒ ප්‍රශ්නය නැතුව 200ටම පුළුවන් වුණා (try කරලා බැලුවා).
- **Restart කළාම තව නරකයි:** Restarts 4ක් වුණා, බලන්න පුළුවන් වුණේ 107කට විතරයි (try කරලා බැලුවා). බෙදාගන්න database එකක් restart එකකින් හැදෙන්නේ නැහැ, ඉතින් liveness එකෙන් අනිත් අය ගැන අහන්න එපා (Azure docs).
- **ඒ තත්පර වල කාටවත් ගන්න බැහැ:** Check එකෙන් මොනවා කළත් එහෙමයි. Database එකක් නැති වුණාම වෙන්නේ ඒක, check එකකින් ඒක වෙනස් කරන්න බැහැ (try කරලා බැලුවා).
- **Readiness වලට දෙන උපදෙස් එකිනෙකට වෙනස්:** Shop එකට නැතුවම බැරි දේවල් ගැන අහන්න පුළුවන් කියලා Kubernetes එකයි Azure එකයි කියනවා. Amazon එකේ ඉක්මන් checks බලන්නේ server එකට අයිති දේවල් විතරයි, ගැඹුරු ප්‍රශ්න හැමෝවම පේන system එකකට දෙනවා (තුනම තමන්ගේ docs වල).
- **මතක තියාගන්න ලේසි නීතියක්:** වෙන copy එකක් මේක මීට වඩා හොඳට කරයිද? ඔව් නම්, මේක අතාරින්න. නැත්නම්, මිනිස්සුන්ට කියන්න (general).
- **“සමහර වෙලාවට” කියන එක “හැමදාම” කරන්න එපා:** Shop එකකට database එක ඕනේ ගන්න වෙලාවට, බලන්න නෙවෙයි. Check එකකින් ඒක ගැන ඇහුවොත්, ඔක්කොටම ඒක නැතුව බැරි වෙනවා (Amazon Builders’ Library).

**උදාහරණය**

_අහන තුන්දෙනාට උත්තර තුනක්_

```
// for the Caretaker: is it stuck?
const live = () => 200;

// for the Front door: only about me
const ready = () =>
  pricesRead ? 200 : 503;

// for Mia: everything, and an alarm
const report = async () => ({
  prices: pricesRead,
  ordersDb: await reach("orders-db"),
});
```

_Words to know:_ Dependency, Deep check, Cascading failure · _Message:_ Are you there?

---

### 6. Is everybody ill? · හැමෝටම අසනීපද?

**Watch:** Mia changes the question, and makes a typing mistake (“what’s a raincot?”). Neither shop has ever heard of that (“I don’t know that ✗”). So the Front door leaves out both, and nobody’s left (“nobody left: closed ✗”). Kai can’t get in (“shop closed ✗”), and both shops are bored. The next time, the Front door thinks first (“all ill? I doubt that”). It sends Kai to Shop 1 anyway, and that works (“bought ✓”). And it calls Mia, to have a look at the question (“Mia, please look!”).

**බලන්න:** Mia ප්‍රශ්නය වෙනස් කරනවා, type කරද්දී වරදිනවා (“raincot කියන්නේ?”). Shops දෙකම එහෙම එකක් අහලවත් නැහැ (“ඒක දන්නේ නැහැ ✗”). ඉතින් Front door එක දෙකම අතාරිනවා, කවුරුත් ඉතුරු නැහැ (“කවුරුත් නැහැ: වහලා ✗”). Kai ට ඇතුළට එන්න බැහැ (“shop එක වහලා ✗”), shops දෙකම නිකන් ඉන්නවා. ඊළඟ පාර Front door එක මුලින් හිතනවා (“ඔක්කොම අසනීපද? බොරු”). ඒක කොහොමහරි Kai ව Shop 1ට යවනවා, ඒක හරි යනවා (“ගත්තා ✓”). ප්‍රශ්නය බලන්න කියලා Mia ටත් කතා කරනවා (“Mia, පොඩ්ඩක් බලන්න!”).

#### Beginner

**In simple words**

The teacher takes everybody’s temperature. 45 degrees! 45 degrees! 45 degrees! Goodness, does everybody have to go to hospital? But the children are hopping around and laughing. So the teacher has a look at the thermometer. It’s broken!

**Like in real life**

The kitchen scales say that an apple weighs three kilos. You don’t doubt the apple.

**සරලව කිව්වොත්**

Teacher හැමෝගෙම උණ බලනවා. 45යි! 45යි! 45යි! අම්මෝ, හැමෝම hospital යන්න ඕනේද? ඒත් ළමයි පැන පැන හිනාවෙනවා. ඉතින් teacher thermometer එක දිහා බලනවා. ඒක කැඩිලා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Apple එකක් කිලෝ තුනයි කියලා කුස්සියේ තරාදිය කියනවා. ඔයා සැක කරන්නේ apple එක නෙවෙයි.

#### Advanced

**How it works**

- **If one fails, it’s the server. If all fail at once, it’s probably something else:** the question, the network, or something that they share (general).
- **Fail open:** if no server is healthy, Amazon’s load balancer sends requests to all of them (AWS docs). Azure’s App Service doesn’t leave out all of them, either (Azure docs).
- **What it’s worth:** the database outage from step 5, with the same strict check, but a door that stays open. Now all 200 people could look at a raincoat, instead of 109 (tried out).
- **It’s a safety net, not a plan.** If the database only fails now and then, shops go in and out all the time, and never all at once. Then nothing opens (Amazon Builders’ Library).
- **Limit the machine.** Automatic restarts need a limit. If it’s reached, they should stop, and call a person (Amazon Builders’ Library).
- **Not everywhere.** If you can’t check whether somebody may come in, the door stays shut. That’s called fail closed (general).

**Example**

_If nobody’s well, take them all_

```
function whoGetsWork(shops) {
  const well =
    shops.filter((s) => s.ok);
  if (well.length > 0) return well;

  callMia("Are all of them ill?");
  return shops; // better than nobody
}
```

**මෙය වැඩ කරන හැටි**

- **එකක් fail නම් ඒ server එක. ඔක්කොම එකට fail නම් වෙන දෙයක්:** ප්‍රශ්නය වෙන්න පුළුවන්, network එක වෙන්න පුළුවන්, නැත්නම් හැමෝම බෙදාගන්න දෙයක් (general).
- **Fail open:** හොඳ server එකක්වත් නැත්නම්, Amazon එකේ load balancer එක requests යවන්නේ ඔක්කොටම (AWS docs). Azure වල App Service එකත් ඔක්කොම අතාරින්නේ නැහැ (Azure docs).
- **ඒකෙන් ලැබෙන දේ:** 5 වෙනි step එකේ database එක නැති වුණ වෙලාවම, ඒ සැර check එකම, ඒත් දැන් door එක ඇරලා. 109ක් වෙනුවට 200ටම raincoat එකක් බලන්න පුළුවන් වුණා (try කරලා බැලුවා).
- **ඒක ආරක්ෂාවට තියෙන දැලක්, plan එකක් නෙවෙයි:** Database එක වරින් වර විතරක් fail වෙනවා නම්, shops නිතරම එනවා යනවා, ඒත් කවදාවත් ඔක්කොම එකට නෙවෙයි. එතකොට මුකුත් ඇරෙන්නේ නැහැ (Amazon Builders’ Library).
- **Machine එකටත් සීමාවක් දාන්න:** තනියම වෙන restarts වලට සීමාවක් ඕනේ. ඒකට ආවම, නවත්තලා මනුස්සයෙක්ට කතා කරන්න ඕනේ (Amazon Builders’ Library).
- **හැම තැනකටම හොඳ නැහැ:** කෙනෙක්ට ඇතුළට එන්න පුළුවන්ද කියලා බලන්න බැරි නම්, door එක වහලම තියනවා. ඒකට fail closed කියනවා (general).

**උදාහරණය**

_කවුරුත් හොඳින් නැත්නම්, ඔක්කොම ගන්න_

```
function whoGetsWork(shops) {
  const well =
    shops.filter((s) => s.ok);
  if (well.length > 0) return well;

  callMia("Are all of them ill?");
  return shops; // better than nobody
}
```

_Words to know:_ Fail open, Fail closed, False alarm · _Message:_ What’s a raincot?

---

## Checks you can trust · විශ්වාස කරන්න පුළුවන් checks

### 7. Too busy to answer · උත්තර දෙන්න බැරි තරම් busy

**Watch:** There’s a sale (“everybody at once!”). Both shops have a long line. The Front door asks Shop 1 if it’s okay, and the question has to wait in line, too (“40 before you…”). It takes too long, so Shop 1 is left out, in the middle of the rush (“no answer: out ✗”). Now all of them go to Shop 2 (“80 in line ✗”), and Kai waits and waits (“still waiting… ✗”). At the next sale, two things are different. The question goes first (“I’m okay, just busy ✓”), and each shop lets only 20 people wait (“20 in line, no more ✓”). Nobody’s left out, and Kai gets a raincoat (“bought ✓”).

**බලන්න:** Sale එකක් (“හැමෝම එකපාර!”). Shops දෙකේම දිග queues. Front door එක Shop 1 එකෙන් හොඳින්ද කියලා අහනවා, ඒ ප්‍රශ්නයත් queue එකේ ඉන්න ඕනේ (“ඔයාට කලින් 40ක්…”). ඒකට වෙලා වැඩියි, ඉතින් සෙනඟ මැදම Shop 1 අතාරිනවා (“උත්තර නැහැ: out ✗”). දැන් ඔක්කොම යන්නේ Shop 2ට (“queue එකේ 80ක් ✗”), Kai බලාගෙනම ඉන්නවා (“තාම බලාගෙන… ✗”). ඊළඟ sale එකේ වෙනස්කම් දෙකක් තියෙනවා. ප්‍රශ්නය යන්නේ ඉස්සරහින්ම (“හොඳින්, busy විතරයි ✓”), හැම shop එකකම queue එකේ ඉන්න දෙන්නේ 20කට විතරයි (“queue එකේ 20යි, ඇති ✓”). කාවවත් අතාරින්නේ නැහැ, Kai ට raincoat එකක් ලැබෙනවා (“ගත්තා ✓”).

#### Beginner

**In simple words**

One child is carrying five bags. “Are you okay?” Puff, puff… no answer. “Then sit down!” says the teacher. And now the next child has to carry ten bags. Oh dear! It’s better if you always answer first: “I’m fine, only busy!” And nobody has to carry more than three.

**Like in real life**

A cashier with a long line. If you stand at the very back to ask how it’s going, you’ll have to wait for the answer.

**සරලව කිව්වොත්**

එක ළමයෙක් bags පහක් උස්සගෙන යනවා. “ඔයා හොඳින්ද?” හති, හති… උත්තරයක් නැහැ. “එහෙනම් වාඩි වෙන්න!” කියලා teacher කියනවා. දැන් ඊළඟ ළමයට bags දහයක් උස්සන්න වෙනවා. අයියෝ! හැමදාම මුලින්ම උත්තර දෙන එක හොඳයි: “මම හොඳින්, busy විතරයි!” කාටවත් තුනකට වඩා උස්සන්නත් එපා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දිග queue එකක් තියෙන cashier කෙනෙක්. කොහොමද කියලා අහන්න ඔයා අන්තිමටම ගිහින් හිටගත්තොත්, උත්තරේට හුඟක් වෙලා ඉන්න වෙනවා.

#### Advanced

**How it works**

- **A busy server isn’t a broken one.** But it answers the check too late, and is left out, just when you need everybody. The others get more, and are next. It’s a downward spiral (Amazon Builders’ Library).
- **So the check goes first.** Always let it in, and keep a few workers free for it (Amazon Builders’ Library).
- **That alone isn’t enough.** 130 requests a second, for two shops that manage 100 (tried out). The check waits in line: 318 of 520 were answered within a second, and shops were left out 3 times. The check goes first: nobody was left out, but only 292 or 296 were answered, because the lines got too long. The check goes first, and at most 20 wait: 411.
- **Saying no quickly is part of it.** The others got a 503 at once, and could try again later. See Graceful Degradation (general).
- **Never restart because of a rush.** Kubernetes warns about that: fewer servers, more work for the rest (Kubernetes docs).
- **Answer from memory.** Do bigger checks in the background, and remember the result (Amazon Builders’ Library). But remember when it was, too. An old yes isn’t a yes.

**Example**

_The check goes first, and the line is short_

```
let inLine = 0;

async function handle(req, res) {
  if (req.url === "/live")
    return res.end("ok"); // first

  if (inLine >= 20) {
    res.statusCode = 503;
    return res.end("try again later");
  }
  inLine++;
  try {
    await sell(req, res);
  } finally {
    inLine--;
  }
}
```

**මෙය වැඩ කරන හැටි**

- **Busy server එකක් කියන්නේ කැඩිච්ච එකක් නෙවෙයි:** ඒත් ඒක check එකට උත්තර දෙන්නේ පරක්කු වෙලා, ඉතින් හැමෝම ඕනේම වෙලාවේ ඒක අතාරිනවා. අනිත් ඒවාට තව වැඩ එනවා, ඊළඟට ඒවා. එන්න එන්නම පහළට යනවා (Amazon Builders’ Library).
- **ඉතින් check එක යන්නේ ඉස්සරහින්:** ඒකට හැම වෙලේම ඇතුළට එන්න දෙන්න, ඒකට workers ලා කීපදෙනෙක් නිදහස් කරලා තියන්න (Amazon Builders’ Library).
- **ඒක විතරක් මදි:** තත්පරේට 100ක් කරන්න පුළුවන් shops දෙකකට තත්පරේට 130ක් යැව්වා (try කරලා බැලුවා). Check එක queue එකේ ඉන්දැද්දී, 520න් 318කට තත්පරයක් ඇතුළත උත්තර ලැබුණා, shops අතෑරියා 3 පාරක්. Check එක ඉස්සරහින් යද්දී, කාවවත් අතෑරියේ නැහැ, ඒත් queues දිග වැඩි නිසා උත්තර ලැබුණේ 292කට 296කට විතරයි. Check එක ඉස්සරහින් යද්දී, වැඩිම 20ක් queue එකේ ඉන්දැද්දී, 411කට.
- **ඉක්මනට බැහැ කියන එකත් මේකේ කොටසක්:** අනිත් අයට එවෙලේම 503 එකක් ලැබුණා, පස්සේ ආයෙත් try කරන්න පුළුවන්. Graceful Degradation බලන්න (general).
- **සෙනඟ වැඩියි කියලා කවදාවත් restart කරන්න එපා:** Kubernetes එකත් ඒ ගැන අනතුරු අඟවනවා: servers අඩුයි, ඉතුරු ඒවාට වැඩ වැඩියි (Kubernetes docs).
- **මතකෙන් උත්තර දෙන්න:** ලොකු checks background එකේ කරලා, result එක මතක තියාගන්න (Amazon Builders’ Library). ඒත් ඒක කවද්ද කියලත් මතක තියාගන්න. පරණ ඔව් එකක් ඔව් එකක් නෙවෙයි.

**උදාහරණය**

_Check එක ඉස්සරහින්, queue එක කොටයි_

```
let inLine = 0;

async function handle(req, res) {
  if (req.url === "/live")
    return res.end("ok"); // first

  if (inLine >= 20) {
    res.statusCode = 503;
    return res.end("try again later");
  }
  inLine++;
  try {
    await sell(req, res);
  } finally {
    inLine--;
  }
}
```

_Words to know:_ Overload, Load shedding, Cascading failure · _Message:_ Too many people, please try again later

---

### 8. Look at real customers · ඇත්ත customers ලා දිහා බලන්න

**Watch:** The Front door asks, and both shops give good answers (“both okay ✓”). But Shop 1 has an old password for the Orders DB. It can show prices, but it can’t save any orders. Kai wants to buy, and gets an error (“error page ✗”). And so does the next one, and the next. No check asks about that! But the Front door watches, too (“3 errors at Shop 1!”). It gives Shop 1 a break, without waiting for the next check (“having a break…”). Kai tries again, and gets to Shop 2 (“bought ✓”).

**බලන්න:** Front door එක අහනවා, shops දෙකම හොඳ උත්තර දෙනවා (“දෙන්නම හොඳින් ✓”). ඒත් Shop 1 ළඟ තියෙන්නේ Orders DB එකේ පරණ password එකක්. ඒකට prices පෙන්නන්න පුළුවන්, ඒත් order එකක්වත් save කරන්න බැහැ. Kai ට ගන්න ඕනේ, ලැබෙන්නේ error එකක් (“error page එකක් ✗”). ඊළඟ කෙනාටත් එහෙමයි, ඊට පස්සේ කෙනාටත් එහෙමයි. කිසිම check එකක් ඒ ගැන අහන්නේ නැහැ! ඒත් Front door එක බලාගෙනත් ඉන්නවා (“Shop 1 errors 3ක්!”). ඊළඟ check එක එනකම් ඉන්නේ නැතුව Shop 1ට විවේකයක් දෙනවා (“විවේක ගන්නවා…”). Kai ආයෙත් try කරනවා, යන්නේ Shop 2ට (“ගත්තා ✓”).

#### Beginner

**In simple words**

“Are you okay?” “Yes!” says the child. But the teacher has eyes, too. That child is limping! So there’s a stone in that shoe. Asking is good. Asking and looking is better.

**Like in real life**

It says “complete” on the box with the jigsaw puzzle. You only know that when the last piece is in.

**සරලව කිව්වොත්**

“ඔයා හොඳින්ද?” “ඔව්!” ළමයා කියනවා. ඒත් teacher ට ඇසුත් තියෙනවා. ඒ ළමයා නොණ්ඩි ගහනවා! එහෙනම් සපත්තුවේ ගලක්. අහන එක හොඳයි. අහලා බලන එක ඊටත් වඩා හොඳයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Jigsaw puzzle එකේ පෙට්ටියේ ලියලා තියෙනවා “complete” කියලා. ඒක ඔයා දැනගන්නේ අන්තිම කෑල්ලත් දැම්මමයි.

#### Advanced

**How it works**

- **Active checks ask. Passive checks watch** what happens to real requests. NGINX does that by itself: after one failed attempt, a server gets a break of 10 seconds (NGINX docs).
- **What it’s worth:** a shop broke, and was asked every 5 seconds. 189 or 191 of 280 requests worked. With a break after 3 errors in a row, 277 did (tried out).
- **You need both.** Watching costs a few people an error, and shows nothing at night, when nobody comes. Asking is free for them, but only finds what you ask for (general).
- **Compare them with each other.** Is one shop slower than the others, or strangely fast? Then have a look at it, even if it says yes (Amazon Builders’ Library).
- **Ask from outside, too,** from where your customers are. Then you’ll also notice a wrong address, or a certificate that’s run out (Azure docs).
- **Don’t tell strangers too much.** In public, “yes” or “no” is enough. Details such as versions and names are only for people who are logged in (Azure docs).
- **Circuit Breaker** is the same idea, on the caller’s side (general).

**Example**

_Count the errors of real requests_

```
// after each real request
function watch(shop, worked) {
  if (worked) shop.errors = 0;
  else shop.errors++;

  if (shop.errors < 3) return;
  shop.open = false;
  setTimeout(() => {
    shop.errors = 0;
    shop.open = true; // another try
  }, 10_000);
}
```

**මෙය වැඩ කරන හැටි**

- **Active checks අහනවා. Passive checks බලනවා:** ඒ බලන්නේ ඇත්ත requests වලට වෙන දේ. NGINX ඒක තනියම කරනවා: එක පාරක් fail වුණාම server එකකට තත්පර 10ක විවේකයක් දෙනවා (NGINX docs).
- **ඒකෙන් ලැබෙන දේ:** Shop එකක් කැඩුණා, තත්පර 5කට සැරයක් ඇහුවා. Requests 280න් 189ක් 191ක් හරි ගියා. එක දිගට errors 3කට පස්සේ විවේකයක් දුන්නම 277ක් (try කරලා බැලුවා).
- **දෙකම ඕනේ:** බලාගෙන ඉන්න එකෙන් කීපදෙනෙක්ට error එකක් එනවා, කවුරුත් එන්නේ නැති රෑට මුකුත් පේන්නෙත් නැහැ. අහන එකෙන් එයාලට කරදරයක් නැහැ, ඒත් හොයාගන්නේ අහන දේ විතරයි (general).
- **එකිනෙකට සංසන්දනය කරන්න:** එක shop එකක් අනිත් ඒවාට වඩා හෙමින්ද, නැත්නම් අමුතු විදිහට වේගවත්ද? එහෙනම් ඒක හොඳයි කිව්වත් පොඩ්ඩක් බලන්න (Amazon Builders’ Library).
- **එළියේ ඉඳනුත් අහන්න:** Customers ලා ඉන්න තැන් වල ඉඳන්. එතකොට වැරදි address එකක්, කල් ඉකුත් වෙච්ච certificate එකක් වගේ දේවලුත් පේනවා (Azure docs).
- **නොදන්න අයට හුඟක් දේවල් කියන්න එපා:** හැමෝටම පේන තැන “ඔව්” හරි “නැහැ” හරි ඇති. Versions, නම් වගේ විස්තර log in වෙලා ඉන්න අයට විතරයි (Azure docs).
- **Circuit Breaker:** ඒකත් මේ අදහසමයි, කතා කරන කෙනාගේ පැත්තෙන් (general).

**උදාහරණය**

_ඇත්ත requests වල errors ගණන් කරන්න_

```
// after each real request
function watch(shop, worked) {
  if (worked) shop.errors = 0;
  else shop.errors++;

  if (shop.errors < 3) return;
  shop.open = false;
  setTimeout(() => {
    shop.errors = 0;
    shop.open = true; // another try
  }, 10_000);
}
```

_Words to know:_ Active health check, Passive health check, Anomaly detection · _Message:_ Sorry, something went wrong

---

## Scenarios

## Scenario: The fastest shop · වේගවත්ම shop එක

A broken shop is done so quickly that it gets nearly all the customers.

කැඩිච්ච shop එකක් හරි ඉක්මනට ඉවර කරන නිසා, customers ලා ඔක්කොම වගේ යන්නේ එතනට.

### 1. Errors are quick · Errors ඉක්මන්

**Watch:** The Front door is clever, and sends people to the shop with the least to do (“who has the least?”). Shop 2 is working (“one moment, please”). Shop 1 is broken, and is done at once each time (“error! Next! Error! ✗”). So it’s always free, and gets nearly everybody (“Shop 1 is so quick!”). Kai’s one of them (“error page ✗”).

**බලන්න:** Front door එක දක්ෂයි, මිනිස්සු යවන්නේ අඩුම වැඩ තියෙන shop එකට (“අඩුම වැඩ කාටද?”). Shop 2 වැඩ කරනවා (“පොඩ්ඩක් ඉන්න…”). Shop 1 කැඩිලා, හැම පාරම එවෙලේම ඉවරයි (“error! ඊළඟ! Error! ✗”). ඉතින් ඒක හැම වෙලේම නිදහස්, හැමෝම වගේ යන්නේ එතනට (“Shop 1 හරි ඉක්මන්!”). Kai ත් ඒ ගොල්ලන්ගෙන් කෙනෙක් (“error page එකක් ✗”).

#### Beginner

**In simple words**

The children are looking for ten different leaves. “Done!” calls one after a second. Great, then you can have the next basket! “Done!” And the next! Goodness, that’s quick. Then the teacher looks into the baskets. They’re all empty.

**Like in real life**

The shortest line at the ice cream stand. Everybody runs there. Then you find out why it’s so short: the ice cream’s all gone.

**සරලව කිව්වොත්**

ළමයි කොළ ජාති දහයක් හොයනවා. “ඉවරයි!” තත්පරෙන් එක්කෙනෙක් කෑගහනවා. නියමයි, එහෙනම් ඊළඟ කූඩෙත් ගන්න! “ඉවරයි!” ඊළඟ එකත්! අම්මෝ, හරි ඉක්මන්නේ. ඊට පස්සේ teacher කූඩ ඇතුළ බලනවා. ඔක්කොම හිස්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Ice cream කඩේ කොටම queue එක. හැමෝම එතනට දුවනවා. ඊට පස්සේ තේරෙනවා ඒක කොට ඇයි කියලා: ice cream ඉවරයි.

#### Advanced

**How it works**

- **A broken server is often a fast one,** because an error is less work than an answer. If the load balancer prefers whoever has the fewest open requests, the broken one attracts them all, like a black hole (Amazon Builders’ Library).
- **Measured with four shops, one of them broken:** in turn, it got 125 of 500 requests. By fewest open requests, it got 288 or 289 (tried out).
- **It happened at Amazon,** with the empty error pages from step 2 (Amazon Builders’ Library).

**Example**

_Who has the least to do?_

```
const leastBusy = (shops) =>
  shops.reduce((a, b) =>
    b.open < a.open ? b : a);

// 50 ms for an answer: 4 are open
// 1 ms for an error: none is open
leastBusy([
  { name: "well", open: 4 },
  { name: "broken", open: 0 },
]).name; // broken
```

**මෙය වැඩ කරන හැටි**

- **කැඩිච්ච server එකක් හුඟක් වෙලාවට වේගවත් එකක්:** උත්තරයකට වඩා error එකකට වැඩ අඩුයි. ඉවර නොවෙච්ච requests අඩුම එකට load balancer එක කැමති නම්, කැඩිච්ච එක ඔක්කොම ඇදගන්නවා, black hole එකක් වගේ (Amazon Builders’ Library).
- **Shops හතරකින් මැන්නා, එකක් කැඩිලා:** මාරුවෙන් මාරුවට යවද්දී, ඒකට requests 500න් 125ක් ගියා. ඉවර නොවෙච්ච ඒවා අඩුම එකට යවද්දී 288ක් 289ක් ගියා (try කරලා බැලුවා).
- **Amazon එකෙත් ඒක වුණා:** 2 වෙනි step එකේ කිව්ව හිස් error pages එක්ක (Amazon Builders’ Library).

**උදාහරණය**

_අඩුම වැඩ තියෙන්නේ කාටද?_

```
const leastBusy = (shops) =>
  shops.reduce((a, b) =>
    b.open < a.open ? b : a);

// 50 ms for an answer: 4 are open
// 1 ms for an error: none is open
leastBusy([
  { name: "well", open: 4 },
  { name: "broken", open: 0 },
]).name; // broken
```

_Words to know:_ Least requests, Black hole · _Message:_ Sorry, something went wrong

---

### 2. Quick isn’t the same as well · ඉක්මන් කියන්නේ හොඳින් කියන එක නෙවෙයි

**Watch:** First, Shop 1 slows down its errors, so that they take as long as an answer (“error… slowly…”). Now it only gets its share. But the Front door can do more than that, and asks a real question (“what’s a raincoat?”). Shop 1 doesn’t know (“can’t read prices ✗”), and is left out. Kai gets to Shop 2 (“bought ✓”).

**බලන්න:** මුලින්ම Shop 1 තමන්ගේ errors හෙමින් යවනවා, උත්තරයකට යන වෙලාවම යන විදිහට (“error… හෙමින්…”). දැන් ඒකට ලැබෙන්නේ තමන්ගේ කොටස විතරයි. ඒත් Front door එකට ඊට වඩා දෙයක් කරන්න පුළුවන්, ඒක ඇත්ත ප්‍රශ්නයක් අහනවා (“raincoat කියන්නේ?”). Shop 1 දන්නේ නැහැ (“prices කියවන්න බැහැ ✗”), ඒක අතාරිනවා. Kai යන්නේ Shop 2ට (“ගත්තා ✓”).

#### Beginner

**In simple words**

Now the teacher looks into the basket before handing out the next one. No leaves? Then no new basket. “Come here, let’s look together at what’s wrong.”

**Like in real life**

Who hands in the maths test after a minute? A genius, or somebody who hasn’t turned the page over. So you look inside.

**සරලව කිව්වොත්**

දැන් teacher ඊළඟ කූඩේ දෙන්න කලින් මේකේ ඇතුළ බලනවා. කොළ නැද්ද? එහෙනම් අලුත් කූඩයක් නැහැ. “එන්නකෝ, මොකක්ද වැරදිලා තියෙන්නේ කියලා අපි එකට බලමු.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

විනාඩියකින් maths paper එක දෙන්නේ කවුද? හරිම දක්ෂයෙක්, නැත්නම් කොළේ අනිත් පැත්ත නොබලපු කෙනෙක්. ඉතින් ඇතුළ බලනවා.

#### Advanced

**How it works**

- **Slow errors take away the attraction.** Amazon sometimes delays them until they take as long as a normal answer (Amazon Builders’ Library). Here, that brought the broken shop back from 288 or 289 requests to 125, its normal share (tried out).
- **But its share still fails.** Only a check that does a small piece of work takes it out: see step 2.
- **Notice when a shop is too fast.** Alarms usually only ring for slow (general).

**Example**

_An error that takes its time_

```
const usual = 50; // ms for an answer

async function fail(res, started) {
  const took = Date.now() - started;
  await wait(usual - took);
  res.statusCode = 500;
  res.end("error");
}
```

**මෙය වැඩ කරන හැටි**

- **හෙමින් එන errors වලට කවුරුත් ඇදෙන්නේ නැහැ:** Amazon එකේ සමහර වෙලාවට errors පරක්කු කරනවා, සාමාන්‍ය උත්තරයකට යන වෙලාවම යනකම් (Amazon Builders’ Library). මෙතනදී කැඩිච්ච shop එකට ගිය requests 288, 289 ඉඳන් සාමාන්‍ය කොටස වෙන 125ට ආවා (try කරලා බැලුවා).
- **ඒත් ඒ කොටස තාම fail:** ඒක අයින් කරන්න පුළුවන් පොඩි වැඩක් කරලා බලන check එකකට විතරයි: 2 වෙනි step එක බලන්න.
- **Shop එකක් වේගවත් වැඩි නම් ඒකත් බලන්න:** Alarms සාමාන්‍යයෙන් වදින්නේ හෙමින් වුණාම විතරයි (general).

**උදාහරණය**

_වෙලාව ගන්න error එකක්_

```
const usual = 50; // ms for an answer

async function fail(res, started) {
  const took = Date.now() - started;
  await wait(usual - took);
  res.statusCode = 500;
  res.end("error");
}
```

_Words to know:_ Black hole, Anomaly detection · _Message:_ I can’t read my prices

---

## Scenario: The polite goodbye · ලස්සනට bye කියන එක

A shop has to stop for an update, and nobody should lose an order.

Update එකකට shop එකක් නවත්තන්න ඕනේ, ඒත් කාගෙවත් order එකක් නැති වෙන්න බැහැ.

### 1. Just switched off · නිකන්ම off කළා

**Watch:** Shop 1 gets a new version today. Kai’s order is just being worked on there (“Kai’s order…”). Then somebody simply switches it off (“switched off ✗”). The order is lost (“no answer ✗”). And because the Front door hasn’t asked again yet, it sends the next ones there, too (“Shop 1? Hello?”).

**බලන්න:** අද Shop 1ට අලුත් version එකක් එනවා. දැන් එතන Kai ගේ order එක කර කර ඉන්නේ (“Kai ගේ order එක…”). එතකොටම කවුරුහරි ඒක නිකන්ම off කරනවා (“off කළා ✗”). Order එක නැති වෙනවා (“උත්තරයක් නැහැ ✗”). Front door එක තාම ආයෙත් අහලා නැති නිසා, ඊළඟ අයවත් එතනටම යවනවා (“Shop 1? Hello?”).

#### Beginner

**In simple words**

One child is holding the rope for the others who are climbing up. Then somebody calls: “Come, we’re going home!” And the child lets go. Oops! Everybody’s sitting on their bottoms.

**Like in real life**

Somebody pulls the tablecloth away while you’re still eating.

**සරලව කිව්වොත්**

උඩට නගින අයට එක ළමයෙක් ලණුව අල්ලගෙන ඉන්නවා. එතකොට කවුරුහරි කෑගහනවා: “එන්න, අපි ගෙදර යනවා!” ළමයා ලණුව අතාරිනවා. අයියෝ! හැමෝම බිම වාඩි වෙලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා තාම කකා ඉන්දැද්දී කවුරුහරි මේස රෙද්ද අදිනවා.

#### Advanced

**How it works**

- **Most stops are on purpose.** Every update stops each copy once (general).
- **Two things go wrong:** requests that it’s working on are cut off, and until the next check, new ones are still sent there (general).
- **Measured:** both shops were replaced, one after the other. With simply switching off, 10 of 320 requests were lost in one run, and 34 in the other (tried out).

**Example**

_One second at the door_

```
10:00:00.0  Kai's order arrives
10:00:00.1  switched off    (lost!)
10:00:00.2  the next one    (lost!)
10:00:01.0  the door asks: no answer
            now it knows
```

**මෙය වැඩ කරන හැටි**

- **වැඩි හරියක් නවත්තන්නේ ඕනකමින්මයි:** හැම update එකකදීම හැම copy එකක්ම එක පාරක් නවතිනවා (general).
- **වරදින දේවල් දෙකක්:** කර කර හිටපු requests මැදින් කැඩෙනවා, ඊළඟ check එක වෙනකම් අලුත් ඒවත් එතනටම යනවා (general).
- **මැන්නා:** Shops දෙකම එකකට පස්සේ එකක් මාරු කළා. නිකන්ම off කළාම, එක පාරක requests 320න් 10ක් නැති වුණා, අනිත් පාර 34ක් (try කරලා බැලුවා).

**උදාහරණය**

_Door එක ළඟ තත්පරයක්_

```
10:00:00.0  Kai's order arrives
10:00:00.1  switched off    (lost!)
10:00:00.2  the next one    (lost!)
10:00:01.0  the door asks: no answer
            now it knows
```

_Words to know:_ Deployment, Connection draining · _Message:_ One raincoat, please

---

### 2. First close the door · මුලින් දොර වහන්න

**Watch:** This time, Shop 1 says early on that it’s leaving (“no new ones, please”). It isn’t stuck, and it goes on working. The Front door asks, and understands (“then to Shop 2”). Shop 1 finishes Kai’s order in peace (“bought ✓”). Only then does it stop (“all done, bye!”). A little later, the new version is there (“new, and ready ✓”).

**බලන්න:** මේ පාර Shop 1 යන්න කලින්ම ඒක කියනවා (“අලුත් අය එපා, please”). ඒක හිරවෙලා නැහැ, දිගටම වැඩ කරනවා. Front door එක අහලා තේරුම් ගන්නවා (“එහෙනම් Shop 2ට”). Shop 1 Kai ගේ order එක හෙමින් සැරේ ඉවර කරනවා (“ගත්තා ✓”). නවතින්නේ ඊට පස්සේ (“ඔක්කොම ඉවරයි, bye!”). ටිකකින් අලුත් version එක එනවා (“අලුත්, ලෑස්තියි ✓”).

#### Beginner

**In simple words**

“I have to go soon!” says the child with the rope. So nobody new starts climbing. The last ones come up. “Everybody there? Bye then!” And nobody falls down.

**Like in real life**

The swimming pool. “We’re closing soon!” Nobody new gets in, but you may finish your length.

**සරලව කිව්වොත්**

“මට තව ටිකකින් යන්න වෙනවා!” ලණුව තියෙන ළමයා කියනවා. ඉතින් අලුතින් කවුරුත් නගින්නේ නැහැ. අන්තිම අයත් උඩට එනවා. “හැමෝම ආවද? එහෙනම් bye!” කවුරුත් වැටෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Swimming pool එක. “අපි දැන් වහනවා!” අලුතින් කාටවත් එන්න බැහැ, ඒත් ඔයාට දැන් පීනන වාරේ ඉවර කරන්න පුළුවන්.

#### Advanced

**How it works**

- **The right order:** say that you’re not ready, go on working until the door has noticed, finish what you’ve started, and only then stop (general). This way, none of 320 requests was lost (tried out).
- **Kubernetes does the first part itself.** If a pod is deleted, it’s marked as not ready, and gets no more normal requests (Kubernetes docs).
- **But it doesn’t wait forever.** Unless you change it, it has 30 seconds to stop, and then it’s forced to (Kubernetes docs).
- **For load balancers,** this is called draining (AWS docs).

**Example**

_Goodbye, in the right order_

```
process.on("SIGTERM", async () => {
  ready = false;    // 1. say so
  await wait(5000); // 2. door asks
  server.close(() => // 3. finish
    process.exit(0)); // 4. goodbye
});
```

**මෙය වැඩ කරන හැටි**

- **හරි පිළිවෙල:** ලෑස්ති නැහැ කියලා කියන්න, door එක ඒක දකිනකම් දිගටම වැඩ කරන්න, පටන් ගත්ත ඒවා ඉවර කරන්න, ඊට පස්සේ විතරක් නවතින්න (general). මේ විදිහට requests 320න් එකක්වත් නැති වුණේ නැහැ (try කරලා බැලුවා).
- **පළවෙනි කොටස Kubernetes තනියම කරනවා:** Pod එකක් delete කළාම ඒක ලෑස්ති නැහැ කියලා ලකුණු වෙනවා, සාමාන්‍ය requests ආයෙත් එන්නේ නැහැ (Kubernetes docs).
- **ඒත් හැමදාටම ඉන්නේ නැහැ:** වෙනස් කළේ නැත්නම් නවතින්න තත්පර 30ක් දෙනවා, ඊට පස්සේ බලෙන් නවත්තනවා (Kubernetes docs).
- **Load balancers වල:** මේකට කියන්නේ draining කියලා (AWS docs).

**උදාහරණය**

_හරි පිළිවෙලට bye කියන්න_

```
process.on("SIGTERM", async () => {
  ready = false;    // 1. say so
  await wait(5000); // 2. door asks
  server.close(() => // 3. finish
    process.exit(0)); // 4. goodbye
});
```

_Words to know:_ Graceful shutdown, Connection draining, Readiness · _Message:_ Not now

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                                        | සිංහල                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                         | Client                                                                                                                                                                 |
| Simple summary    | Wants a raincoat. If the asking works well, Kai doesn’t notice any of it.                                                                                                      | Raincoat එකක් ඕනේ කෙනා. අහන එක හොඳට යනවා නම්, Kai ට මුකුත් දැනෙන්නේ නැහැ.                                                                                                    |
| Like in real life | Like a parent at home who only wants to know if the trip went well.                                                                                                            | Trip එක හොඳට ගියාද කියලා විතරක් දැනගන්න ඕනේ ගෙදර ඉන්න අම්මා කෙනෙක් වගේ.                                                                                                        |
| What it does      | Shows the shop to Kai; Sends Kai’s order                                                                                                                                       | Kai ට shop එක පෙන්නනවා; Kai ගේ order එක යවනවා                                                                                                                           |
| Talks to          | Front door                                                                                                                                                                     | Front door                                                                                                                                                             |
| Technical summary | The shop’s page in the browser. What happens here is what counts in the end, whatever the checks say.                                                                          | Browser එකේ පේන shop එකේ page එක. Checks මොනවා කිව්වත්, අන්තිමට වැදගත් වෙන්නේ මෙතන වෙන දේ.                                                                                    |
| How it works      | It sends each request to the Front door, waits for a while, and shows the answer or an error. It doesn’t know which shop has answered, or that anybody asks them how they are. | හැම request එකක්ම Front door එකට යවලා, ටික වෙලාවක් ඉඳලා, උත්තරේ හරි error එකක් හරි පෙන්නනවා. උත්තර දුන්නේ මොන shop එකද කියලාවත්, shops ගෙන් හොඳින්ද කියලා කවුරුහරි අහනවා කියලාවත් දන්නේ නැහැ. |
| Responsibilities  | Send the order, with its order number; Give up after a while, and say so                                                                                                       | Order number එකත් එක්ක order එක යවන්න; ටික වෙලාවකින් අතෑරලා, ඒක කියන්න                                                                                                         |
| Inputs            | Kai’s taps; Answers from the shop                                                                                                                                              | Kai ඔබන දේවල්; Shop එකෙන් එන උත්තර                                                                                                                                        |
| Outputs           | Requests to the Front door                                                                                                                                                     | Front door එකට යන requests                                                                                                                                             |
| Examples          | no answer ✗; bought ✓                                                                                                                                                          | උත්තරයක් නැහැ ✗; ගත්තා ✓                                                                                                                                                  |
| Advantages        | Shows what customers really get                                                                                                                                                | Customers ලාට ඇත්තටම ලැබෙන දේ පේනවා                                                                                                                                     |
| Limitations       | Can’t tell which shop is in trouble                                                                                                                                            | අමාරුවේ ඉන්නේ මොන shop එකද කියලා කියන්න බැහැ                                                                                                                                |
| Technologies      | HTML, CSS and JavaScript                                                                                                                                                       |                                                                                                                                                                        |

### Front door (door)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Load balancer                                                                                                                                                                   | Load balancer                                                                                                                                      |
| Simple summary    | The teacher. Asks everybody, and looks as well.                                                                                                                                 | Teacher. හැමෝගෙන්ම අහනවා, බලනවත් එක්ක.                                                                                                                |
| Like in real life | Like a teacher who counts the children at every corner.                                                                                                                         | හැම හන්දියකදීම ළමයි ගණන් කරන teacher කෙනෙක් වගේ.                                                                                                         |
| What it does      | Asks the shops if they’re okay; Sends people only to a shop that’s ready                                                                                                        | Shops ගෙන් හොඳින්ද කියලා අහනවා; ලෑස්ති shop එකකට විතරක් මිනිස්සු යවනවා                                                                                         |
| Talks to          | Kai’s page; Shop 1; Shop 2                                                                                                                                                      | Kai’s page; Shop 1; Shop 2                                                                                                                         |
| Technical summary | Sends requests only to shops that are ready. It asks regularly, watches real requests, and stays open if all of them seem ill.                                                  | Requests යවන්නේ ලෑස්ති shops වලට විතරයි. දිගටම අහනවා, ඇත්ත requests දිහා බලනවා, ඔක්කොම අසනීපයි වගේ පේනවා නම් ඇරලම තියනවා.                                       |
| How it works      | It sends each shop a small request at a fixed interval, and counts the misses in a row. After enough of them, it leaves the shop out, but goes on asking until it’s well again. | හැම shop එකකටම නියමිත වෙලාවකට සැරයක් පොඩි request එකක් යවලා, එක දිගට miss වෙන ගාණ ගණන් කරනවා. ඒ ගාණ ඇති වුණාම shop එක අතාරිනවා, ඒත් ආයෙත් හොඳ වෙනකම් අහනවා.     |
| Responsibilities  | Ask each shop regularly; Leave out a shop after enough misses, and let it back in; Count the errors of real requests; Stay open if all checks fail at once                      | හැම shop එකකින්ම දිගටම අහන්න; Miss ගාණ ඇති වුණාම shop එක අතාරින්න, හොඳ වුණාම ආපහු ගන්න; ඇත්ත requests වල errors ගණන් කරන්න; Checks ඔක්කොම එකට fail වුණොත් ඇරලම තියන්න |
| Inputs            | Requests from browsers; Answers to the health checks                                                                                                                            | Browsers වලින් එන requests; Health checks වලට එන උත්තර                                                                                                |
| Outputs           | Each request, to one shop; Health checks to every shop                                                                                                                          | හැම request එකක්ම, එක shop එකකට; හැම shop එකකටම health checks                                                                                       |
| Examples          | are you okay?; a break for Shop 1                                                                                                                                               | ඔයා හොඳින්ද?; Shop 1ට විවේකයක්                                                                                                                         |
| Advantages        | Customers don’t notice when one shop is in trouble                                                                                                                              | එක shop එකක් අමාරුවේ වැටුණත් customers ලාට දැනෙන්නේ නැහැ                                                                                                |
| Limitations       | Only finds what it asks for; Needs some time until it’s sure                                                                                                                    | හොයාගන්නේ අහන දේ විතරයි; හරියටම දැනගන්න ටික වෙලාවක් යනවා                                                                                                  |
| Technologies      | NGINX, HAProxy, A cloud load balancer                                                                                                                                           |                                                                                                                                                    |

### Shop 1 (shop1)

|                   | English                                                                                                                                                                       | සිංහල                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                                                    | Web server                                                                                                                                                        |
| Simple summary    | A child on the trip. In this story, always the one with the stone in the shoe.                                                                                                | Trip එකේ ඉන්න ළමයෙක්. මේ කතාවේ හැමදාම සපත්තුවට ගලක් යන්නේ මෙයාගේ.                                                                                                       |
| Like in real life | Like a friend who doesn’t say that something hurts, unless you ask.                                                                                                           | අහන්නේ නැත්නම්, රිදෙනවා කියලා කියන්නේ නැති යාළුවෙක් වගේ.                                                                                                                    |
| What it does      | Shows raincoats, and sells them; Says how it is when somebody asks                                                                                                            | Raincoats පෙන්නලා විකුණනවා; කවුරුහරි ඇහුවම කොහොමද කියලා කියනවා                                                                                                             |
| Talks to          | Front door; Caretaker; Orders DB                                                                                                                                              | Front door; Caretaker; Orders DB                                                                                                                                  |
| Technical summary | One copy of the shop’s server. It answers whether it’s alive and whether it’s ready, and speaks only for itself.                                                              | Shop එකේ server එකේ copy එකක්. පණ තියෙනවද, ලෑස්තිද කියලා උත්තර දෙනවා. කතා කරන්නේ තමන් ගැන විතරයි.                                                                           |
| How it works      | It has two small addresses for checks. One only says that the program answers. The other one says whether it can serve customers now. Both are quick, and don’t wait in line. | Checks වලට පොඩි addresses දෙකක් තියෙනවා. එකකින් කියන්නේ program එක උත්තර දෙනවා කියලා විතරයි. අනිත් එකෙන් දැන් customers ලා ගන්න පුළුවන්ද කියලා කියනවා. දෙකම ඉක්මන්, queue එකේ ඉන්නේ නැහැ. |
| Responsibilities  | Answer the checks quickly, even in a rush; Say it’s ready only when it is; Say so before it stops, and finish its work                                                        | සෙනඟ වැඩි වෙලාවකත් checks වලට ඉක්මනට උත්තර දෙන්න; ලෑස්ති වුණාම විතරක් ලෑස්තියි කියන්න; නවතින්න කලින් ඒක කියලා, වැඩ ඉවර කරන්න                                                           |
| Inputs            | Requests from the Front door; Health checks                                                                                                                                   | Front door එකෙන් එන requests; Health checks                                                                                                                        |
| Outputs           | Answers for Kai; Yes or no to a check                                                                                                                                         | Kai ට උත්තර; Check එකකට ඔව් හරි නැහැ හරි                                                                                                                              |
| Examples          | awake, not ready yet; can’t read prices ✗                                                                                                                                     | ඇහැරිලා, ලෑස්ති නැහැ; prices කියවන්න බැහැ ✗                                                                                                                            |
| Advantages        | Can tell others about trouble that nobody sees from outside                                                                                                                   | එළියට පේන්නේ නැති ප්‍රශ්නයක් අනිත් අයට කියන්න පුළුවන්                                                                                                                          |
| Limitations       | May not know that it’s broken; Can’t answer when it’s stuck                                                                                                                   | තමන් කැඩිලා කියලා නොදන්න පුළුවන්; හිරවෙලා නම් උත්තර දෙන්න බැහැ                                                                                                               |
| Technologies      | Node.js, Containers                                                                                                                                                           |                                                                                                                                                                   |

### Shop 2 (shop2)

|                   | English                                                                                                                                            | සිංහල                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                         | Web server                                                                                                                    |
| Simple summary    | The other child, who has to carry more if the first one sits down.                                                                                 | අනිත් ළමයා. පළවෙනි කෙනා වාඩි වුණොත් මෙයාට වැඩිපුර උස්සන්න වෙනවා.                                                                        |
| Like in real life | Like a friend who takes your bag for a while.                                                                                                      | ටික වෙලාවකට ඔයාගේ bag එක අරගන්න යාළුවෙක් වගේ.                                                                                     |
| What it does      | Shows raincoats, and sells them; Does more when Shop 1 has a break                                                                                 | Raincoats පෙන්නලා විකුණනවා; Shop 1 විවේක ගනිද්දී වැඩිපුර කරනවා                                                                         |
| Talks to          | Front door; Caretaker; Orders DB                                                                                                                   | Front door; Caretaker; Orders DB                                                                                              |
| Technical summary | The same program. It takes over the work when Shop 1 is left out, so every false alarm costs it something.                                         | ඒ program එකම තමයි. Shop 1 අතෑරියම ඒකේ වැඩ බාරගන්නේ මේක, ඉතින් හැම බොරු alarm එකකින්ම මේකට වැඩ වැඩි වෙනවා.                             |
| How it works      | It gets half of the requests, and all of them when Shop 1 is out. If the line gets too long, it says no at once instead of letting everybody wait. | Requests වලින් බාගයක් ගන්නවා, Shop 1 නැති වෙලාවට ඔක්කොම ගන්නවා. Queue එක දිග වැඩි වුණොත්, හැමෝම බලාගෙන ඉන්න තියන්නේ නැතුව එවෙලේම බැහැ කියනවා. |
| Responsibilities  | Handle its share of the requests; Let only a few people wait in line; Answer the checks for itself                                                 | Requests වලින් තමන්ගේ කොටස කරන්න; Queue එකේ ටික දෙනෙක්ට විතරක් ඉන්න දෙන්න; Checks වලට තමන් ගැන උත්තර දෙන්න                                 |
| Inputs            | Requests from the Front door; Health checks                                                                                                        | Front door එකෙන් එන requests; Health checks                                                                                    |
| Outputs           | Answers for Kai; Yes or no to a check                                                                                                              | Kai ට උත්තර; Check එකකට ඔව් හරි නැහැ හරි                                                                                          |
| Examples          | all of them? Phew!; 20 in line, no more ✓                                                                                                          | ඔක්කොම මටද? හති!; queue එකේ 20යි, ඇති ✓                                                                                           |
| Advantages        | Keeps the shop open while the other one recovers                                                                                                   | අනිත් එක හොඳ වෙනකම් shop එක ඇරලා තියනවා                                                                                           |
| Limitations       | Can be next if it gets too much                                                                                                                    | වැඩ වැඩි වුණොත් ඊළඟට වැටෙන්නේ මේක වෙන්න පුළුවන්                                                                                       |
| Technologies      | Node.js, Containers                                                                                                                                |                                                                                                                               |

### Caretaker (caretaker)

|                   | English                                                                                                                                         | සිංහල                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Orchestrator                                                                                                                                    | Orchestrator                                                                                                                    |
| Simple summary    | The helper, who wakes up whoever has fallen asleep. But not somebody who’s only tying their shoes!                                              | නින්ද ගිය අයව ඇහැරවන උදව්කාරයා. ඒත් සපත්තු ලේස් ගැටගහන කෙනෙක්ව නෙවෙයි!                                                                    |
| Like in real life | Like somebody who turns a stuck toy off and on again.                                                                                           | හිරවෙච්ච toy එකක් off කරලා ආයෙත් on කරන කෙනෙක් වගේ.                                                                                  |
| What it does      | Asks each shop if it’s awake; Restarts a shop that’s stuck                                                                                      | හැම shop එකකින්ම ඇහැරිලාද කියලා අහනවා; හිරවෙච්ච shop එකක් restart කරනවා                                                                |
| Talks to          | Shop 1; Shop 2                                                                                                                                  | Shop 1; Shop 2                                                                                                                  |
| Technical summary | Asks each shop if it’s alive, and restarts it if it isn’t. In Kubernetes, that’s the kubelet’s job.                                             | හැම shop එකකටම පණ තියෙනවද කියලා අහලා, නැත්නම් restart කරනවා. Kubernetes වල මේක kubelet එකේ වැඩේ.                                    |
| How it works      | It asks regularly, and counts the misses. A new shop first gets time to start. After too many misses, it stops the program and starts it again. | දිගටම අහනවා, miss වෙන ගාණ ගණන් කරනවා. අලුත් shop එකකට මුලින්ම පටන් ගන්න වෙලාව දෙනවා. Miss ගාණ වැඩි වුණාම program එක නවත්තලා ආයෙත් පටන් ගන්නවා. |
| Responsibilities  | Give a new shop time to start; Restart a shop that’s stuck for good; Leave a shop alone that’s only busy or waiting                             | අලුත් shop එකකට පටන් ගන්න වෙලාව දෙන්න; සම්පූර්ණයෙන්ම හිරවෙච්ච shop එකක් restart කරන්න; Busy වෙලා හරි බලාගෙන හරි විතරක් ඉන්න shop එකකට අත තියන්න එපා |
| Inputs            | Answers to the liveness checks                                                                                                                  | Liveness checks වලට එන උත්තර                                                                                                     |
| Outputs           | Restarts                                                                                                                                        | Restarts                                                                                                                        |
| Examples          | are you awake?; I’ll restart you!                                                                                                               | ඇහැරිලාද?; මම restart කරන්නම්!                                                                                                     |
| Advantages        | Repairs a stuck program without waking anybody at night                                                                                         | රෑට කාවවත් ඇහැරවන්නේ නැතුව හිරවෙච්ච program එකක් හදනවා                                                                                |
| Limitations       | Can’t repair something that all shops share; Makes things worse if it asks the wrong question                                                   | Shops ඔක්කොම බෙදාගන්න දෙයක් හදන්න බැහැ; වැරදි ප්‍රශ්නය ඇහුවොත් තත්ත්වේ තව නරක කරනවා                                                        |
| Technologies      | Kubernetes, systemd, A cloud’s auto-scaling group                                                                                               |                                                                                                                                 |

### Orders DB (db)

|                   | English                                                                                                                                                    | සිංහල                                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                   | Database                                                                                                                         |
| Simple summary    | The bus that everybody is waiting for. If it’s late, that isn’t the children’s fault.                                                                      | හැමෝම බලාගෙන ඉන්න bus එක. ඒක පරක්කු නම්, ඒක ළමයින්ගේ වැරැද්දක් නෙවෙයි.                                                                    |
| Like in real life | Like the one water tap that the whole class drinks from.                                                                                                   | පන්තියම වතුර බොන එකම tap එක වගේ.                                                                                                    |
| What it does      | Writes down every order                                                                                                                                    | හැම order එකක්ම ලියනවා                                                                                                             |
| Talks to          | Shop 1; Shop 2                                                                                                                                             | Shop 1; Shop 2                                                                                                                   |
| Technical summary | Something that both shops share. If their checks ask for it, both fail together.                                                                           | Shops දෙකම බෙදාගන්න දෙයක්. Checks වලින් මේක ගැන ඇහුවොත්, දෙකම එකට fail වෙනවා.                                                          |
| How it works      | Both shops save their orders here. They need it for buying, but not for showing a raincoat. So when it stops, the shops can still do a part of their work. | Shops දෙකම orders save කරන්නේ මෙතන. ඒක ඕනේ ගන්න වෙලාවට, raincoat එකක් පෙන්නන්න නෙවෙයි. ඉතින් මේක නැවතුණත් shops වලට වැඩෙන් කොටසක් කරන්න පුළුවන්. |
| Responsibilities  | Keep the orders; Have its own health check                                                                                                                 | Orders තියාගන්න; තමන්ගේම health check එකක් තියාගන්න                                                                                    |
| Inputs            | Orders from both shops                                                                                                                                     | Shops දෙකෙන් එන orders                                                                                                            |
| Outputs           | A yes for each saved order                                                                                                                                 | Save කරපු හැම order එකකටම හරි කියන එක                                                                                               |
| Examples          | stopped ✗                                                                                                                                                  | නැවතුණා ✗                                                                                                                         |
| Advantages        | One place where all the orders are                                                                                                                         | Orders ඔක්කොම තියෙන එකම තැන                                                                                                        |
| Limitations       | When it’s gone, no shop can sell anything                                                                                                                  | මේක නැති වුණාම කිසිම shop එකකට මුකුත් විකුණන්න බැහැ                                                                                        |
| Technologies      | PostgreSQL, MySQL, A managed cloud database                                                                                                                |                                                                                                                                  |

## Words to know

| Term                 | English                                                                           | සිංහල                                                                 |
| -------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Health check         | A small question, asked regularly, to find out if a server can do its work.       | Server එකකට වැඩ කරන්න පුළුවන්ද කියලා දැනගන්න දිගටම අහන පොඩි ප්‍රශ්නයක්.         |
| Health endpoint      | The address where a server answers health checks, such as /health.                | Server එකක් health checks වලට උත්තර දෙන address එක, /health වගේ.       |
| Load balancer        | A part in front of several copies that hands each request to one of them.         | Copies කීපෙකට ඉස්සරහින් ඉඳන්, හැම request එකක්ම එකකට දෙන කොටසක්.            |
| Liveness             | Is the program there, and does it answer? If not, a restart may help.             | Program එක ඉන්නවද, උත්තර දෙනවද? නැත්නම් restart එකකින් හරි යන්න පුළුවන්.        |
| Local health check   | A check of what belongs to one server alone, such as its disk.                    | Disk එක වගේ, එක server එකකට විතරක් අයිති දේවල් බලන check එකක්.             |
| Dependency           | Something else that a service needs for its work, such as a database.             | Service එකකට වැඩ කරන්න ඕනේ වෙන දෙයක්, database එකක් වගේ.                |
| Readiness            | Can the server take requests right now? If not, it’s left out for a while.        | Server එකට දැන් requests ගන්න පුළුවන්ද? බැරි නම් ටික වෙලාවකට අතාරිනවා.        |
| Startup probe        | A check that gives a program time to start before the other checks begin.         | අනිත් checks පටන් ගන්න කලින්, program එකකට පටන් ගන්න වෙලාව දෙන check එකක්.    |
| Interval             | The time from one check to the next.                                              | එක check එකක ඉඳන් ඊළඟ එකට තියෙන වෙලාව.                                 |
| Timeout              | How long you wait for an answer before it counts as a miss.                       | Miss එකක් විදිහට ගණන් කරන්න කලින්, උත්තරයක් එනකම් ඉන්න වෙලාව.                   |
| Failure threshold    | How many misses in a row it takes until something is done about it.               | මොකක්හරි කරන්න කලින් එක දිගට කී පාරක් miss වෙන්න ඕනේද කියන ගාණ.                |
| False alarm          | A check says that something’s broken, but it isn’t. Also called a false positive. | කැඩිලා කියලා check එක කියනවා, ඒත් කැඩිලා නැහැ. False positive කියලත් කියනවා. |
| Deep check           | A check that also asks the parts a server depends on, such as its database.       | Server එකට ඕනේ අනිත් කොටස් ගෙනුත් අහන check එකක්, database එක වගේ.         |
| Cascading failure    | One failure causes the next one, until much more is down than at the start.       | එක fail එකකින් ඊළඟ එක වෙලා, අන්තිමට මුලදීට වඩා හුඟක් දේවල් නැවතෙන එක.         |
| Fail open            | If the check can’t be trusted, let everything through.                            | Check එක විශ්වාස කරන්න බැරි නම්, ඔක්කොටම යන්න දෙන එක.                       |
| Fail closed          | If the check can’t be trusted, let nothing through.                               | Check එක විශ්වාස කරන්න බැරි නම්, කාටවත් යන්න නොදෙන එක.                      |
| Overload             | More work arrives than a server can do in the same time.                          | Server එකකට ඒ වෙලාවේ කරන්න පුළුවන් ගාණට වඩා වැඩ එන එක.                   |
| Load shedding        | Saying no to some requests at once, so that the others get an answer in time.     | අනිත් අයට වෙලාවට උත්තර දෙන්න, requests සමහරකට එවෙලේම බැහැ කියන එක.        |
| Active health check  | Asking a server on purpose, even if no customer is there.                         | Customer කෙනෙක් නැති වෙලාවකත්, ඕනකමින්ම server එකකින් අහන එක.               |
| Passive health check | Watching how real requests go, and drawing conclusions from that.                 | ඇත්ත requests යන විදිහ බලලා, ඒකෙන් තීරණය කරන එක.                          |
| Anomaly detection    | Comparing servers with each other, to find the one that behaves strangely.        | Servers එකිනෙකට සංසන්දනය කරලා, අමුතු විදිහට හැසිරෙන එක හොයන එක.             |
| Least requests       | Sending each request to the server with the fewest unfinished ones.               | ඉවර නොකරපු requests අඩුම server එකට ඊළඟ request එක යවන එක.             |
| Black hole           | A broken server that attracts more and more requests, because it fails so fast.   | හරි ඉක්මනට fail වෙන නිසා, තව තවත් requests ඇදගන්න කැඩිච්ච server එකක්.       |
| Deployment           | Bringing a new version of a program to the servers.                               | Program එකක අලුත් version එකක් servers වලට දාන එක.                      |
| Connection draining  | Sending a server nothing new, and letting it finish what it has started.          | Server එකට අලුත් මුකුත් නොයවා, පටන් ගත්ත ඒවා ඉවර කරන්න දෙන එක.               |
| Graceful shutdown    | Stopping in a way that no work is lost: finish first, and then stop.              | වැඩක්වත් නැති නොවෙන විදිහට නවත්තන එක: මුලින් ඉවර කරලා, ඊට පස්සේ නවතින්න.         |

## Message captions

| Message      | English                                   | සිංහල                           |
| ------------ | ----------------------------------------- | ------------------------------ |
| look         | What’s a raincoat, and what does it cost? | Raincoat එකක් කියන්නේ මොකක්ද, කීයද? |
| price        | A raincoat, 25 euros                      | Raincoat එකක්, euros 25යි        |
| order        | One raincoat, please                      | Raincoat එකක් දෙන්න              |
| ordered      | Bought!                                   | ගත්තා!                          |
| error-page   | Sorry, something went wrong               | Sorry, මොකක්හරි වැරදුණා           |
| try-later    | Too many people, please try again later   | සෙනඟ වැඩියි, පස්සේ ආයෙත් එන්න       |
| are-you-okay | Are you okay?                             | ඔයා හොඳින්ද?                     |
| yes          | Yes!                                      | ඔව්!                            |
| no           | No, I can’t                               | නැහැ, බැහැ                     |
| awake        | Are you awake?                            | ඇහැරිලාද ඉන්නේ?                  |
| awake-yes    | Yes, I’m awake                            | ඔව්, ඇහැරිලා                     |
| ready        | Are you ready for customers?              | Customers ලාට ලෑස්තිද?           |
| not-yet      | Not now                                   | දැන් බැහැ                       |
| cant-read    | I can’t read my prices                    | මට prices කියවන්න බැහැ           |
| typo         | What’s a raincot?                         | Raincot එකක් කියන්නේ මොකක්ද?       |
| dont-know    | I’ve never heard of that                  | එහෙම එකක් අහලවත් නැහැ            |
| restart      | Stop, and start again                     | නවත්තලා ආයෙත් පටන් ගන්න            |
| save-order   | Please write down this order              | මේ order එක ලියාගන්න             |
| saved        | It’s written down                         | ලියාගත්තා                        |
| db-there     | Are you there?                            | ඉන්නවද?                         |
| old-password | That password is wrong                    | Password එක වැරදියි              |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English               | සිංහල                 |
| --------------- | --------------------- | -------------------- |
| stuck-dots      | stuck…                | හිරවෙලා…              |
| no-answer       | no answer ✗           | උත්තරයක් නැහැ ✗        |
| are-you-okay    | are you okay?         | ඔයා හොඳින්ද?           |
| im-okay         | I’m okay ✓            | මම හොඳින් ✓            |
| break-shop1     | a break for Shop 1    | Shop 1ට විවේකයක්       |
| bought          | bought ✓              | ගත්තා ✓               |
| error-page      | error page ✗          | error page එකක් ✗     |
| what-raincoat   | what’s a raincoat?    | raincoat කියන්නේ?      |
| 25-euros        | 25 euros ✓            | euros 25යි ✓          |
| cant-read       | can’t read prices ✗   | prices කියවන්න බැහැ ✗  |
| are-you-awake   | are you awake?        | ඇහැරිලාද?             |
| are-you-ready   | are you ready?        | ලෑස්තිද?               |
| awake-not-ready | awake, not ready yet  | ඇහැරිලා, ලෑස්ති නැහැ    |
| ready           | ready ✓               | ලෑස්තියි ✓              |
| stuck           | stuck ✗               | හිරවෙලා ✗             |
| restart-you     | I’ll restart you!     | මම restart කරන්නම්!    |
| short-pause     | a short pause…        | පොඩි විවේකයක්…          |
| one-miss-out    | one miss: out! ✗      | එක miss එකයි: out! ✗  |
| all-of-them     | all of them? Phew!    | ඔක්කොම මටද? හති!       |
| only-sneezed    | I only sneezed!       | කිඹුහුමක් විතරයි!          |
| one-miss-wait   | one miss… I’ll wait   | එකයි… තව ඉන්නම්         |
| here-i-am       | here I am ✓           | මෙන්න මම ✓            |
| stopped         | stopped ✗             | නැවතුණා ✗             |
| three-misses    | three misses: out     | miss තුනයි: out        |
| no-db           | no Orders DB ✗        | Orders DB එක නැහැ ✗  |
| shop-closed     | shop closed ✗         | shop එක වහලා ✗       |
| buy-later       | 25 euros, buy later ✓ | 25යි, ගන්නේ පස්සේ ✓     |
| what-raincot    | what’s a raincot?     | raincot කියන්නේ?       |
| dont-know       | I don’t know that ✗   | ඒක දන්නේ නැහැ ✗       |
| nobody-left     | nobody left: closed ✗ | කවුරුත් නැහැ: වහලා ✗    |
| all-ill         | all ill? I doubt that | ඔක්කොම අසනීපද? බොරු     |
| mia-look        | Mia, please look!     | Mia, පොඩ්ඩක් බලන්න!     |
| everybody       | everybody at once!    | හැමෝම එකපාර!         |
| 40-before       | 40 before you…        | ඔයාට කලින් 40ක්…        |
| no-answer-out   | no answer: out ✗      | උත්තර නැහැ: out ✗     |
| 80-in-line      | 80 in line ✗          | queue එකේ 80ක් ✗      |
| still-waiting   | still waiting… ✗      | තාම බලාගෙන… ✗        |
| okay-busy       | I’m okay, just busy ✓ | හොඳින්, busy විතරයි ✓    |
| 20-in-line      | 20 in line, no more ✓ | queue එකේ 20යි, ඇති ✓  |
| both-okay       | both okay ✓           | දෙන්නම හොඳින් ✓         |
| 3-errors        | 3 errors at Shop 1!   | Shop 1 errors 3ක්!    |
| having-break    | having a break…       | විවේක ගන්නවා…          |
| who-least       | who has the least?    | අඩුම වැඩ කාටද?        |
| one-moment      | one moment, please    | පොඩ්ඩක් ඉන්න…           |
| error-next      | error! Next! Error! ✗ | error! ඊළඟ! Error! ✗ |
| so-quick        | Shop 1 is so quick!   | Shop 1 හරි ඉක්මන්!      |
| error-slowly    | error… slowly…        | error… හෙමින්…         |
| kais-order      | Kai’s order…          | Kai ගේ order එක…     |
| switched-off    | switched off ✗        | off කළා ✗            |
| shop1-hello     | Shop 1? Hello?        | Shop 1? Hello?       |
| no-new          | no new ones, please   | අලුත් අය එපා, please   |
| to-shop2        | then to Shop 2        | එහෙනම් Shop 2ට        |
| all-done        | all done, bye!        | ඔක්කොම ඉවරයි, bye!     |
| new-ready       | new, and ready ✓      | අලුත්, ලෑස්තියි ✓         |
