# Timeout Handling module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/timeout-handling/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [timeout-handling.md](timeout-handling.md).

---

## Main path

## How long to wait · කොච්චර වෙලා ඉන්නවද

### 1. Waiting for ever · හැමදාටම බලාගෙන

**Watch:** Kai presses Buy (“buying…”). The Shop API asks the Stock service, which is stuck today (“stuck ✗”). Nobody told the Shop API when to stop waiting, so it waits, and everybody who comes after Kai waits too (“50 waiting, no limit ✗”). Then it gets a limit (“2 s, and that’s enough”), and Kai soon hears something (“sorry, try later”).

**බලන්න:** Kai Buy ඔබනවා (“ගන්නවා…”). Shop API එක Stock service එකෙන් අහනවා, ඒක අද හිරවෙලා (“හිරවෙලා ✗”). කොච්චර වෙලා ඉන්නද කියලා Shop API එකට කවුරුත් කියලා නැහැ, ඉතින් ඒක බලාගෙන ඉන්නවා. Kai ට පස්සේ එන හැමෝමත් බලාගෙන ඉන්නවා (“50ක් සීමාවක් නැතුව ✗”). ඊට පස්සේ ඒකට සීමාවක් දානවා (“තත්පර 2යි, ඒ ඇති”), Kai ට ඉක්මනට උත්තරයක් එනවා (“පස්සේ එන්න, සමාවෙන්න”).

#### Beginner

**In simple words**

You ring the pizza shop. It rings, and rings, and rings. If you never put the phone down, you’ll be standing there all night, and nobody else at home can use the phone! So decide before you ring: “Ten rings. Then I’ll make some toast.”

**Like in real life**

A bus that doesn’t come. After a quarter of an hour, you start walking.

**සරලව කිව්වොත්**

ඔයා pizza කඩේට call එකක් ගන්නවා. ඒක ring වෙනවා, ring වෙනවා, ring වෙනවා. Phone එක තිබ්බේම නැත්නම් මුළු රෑම එතන හිටගෙන ඉන්න වෙනවා, ගෙදර අනිත් අයට phone එක ගන්නත් බැහැ! ඉතින් call එක ගන්න කලින්ම හිතාගන්න: “දහ පාරක් ring වෙනකම් ඉන්නවා. ඊට පස්සේ මම toast හදාගන්නවා.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එන්නේම නැති bus එකක්. පැය කාලක් ඉඳලා, ඇවිදින්න පටන් ගන්නවා.

#### Advanced

**How it works**

- **Many things wait for ever, unless you say otherwise.** gRPC sets no deadline by default (gRPC docs), and PostgreSQL sets no limit on a query (PostgreSQL docs). Nor does fetch() (Request Cancellation).
- **Waiting isn’t free.** Whoever’s waiting holds on to a connection and some memory (Google SRE).
- **It spreads to things that work.** Six stuck requests filled a browser’s connections to one site, and a quick seventh was still waiting after 8 seconds. With a 2-second limit on the six, it got through after 2 (tried out, with HTTP/1.1).
- **So put a limit on every call to another program,** even on the same computer (AWS).

**Example**

_Without a limit, and with one_

```
// waits for ever
await fetch("/stock/kettle");

// waits for two seconds
await fetch("/stock/kettle", {
  signal: AbortSignal.timeout(2000),
});
```

**මෙය වැඩ කරන හැටි**

- **ඔයා නොකිව්වොත්, ගොඩක් දේවල් හැමදාටම බලාගෙන ඉන්නවා:** gRPC වල default එකෙන් deadline එකක් නැහැ (gRPC docs), PostgreSQL වල query එකකට සීමාවක් නැහැ (PostgreSQL docs). fetch() එකටත් නැහැ (Request Cancellation).
- **බලාගෙන ඉන්න එක නොමිලේ නෙවෙයි:** බලාගෙන ඉන්න කෙනා connection එකකුයි memory ටිකකුයි අල්ලගෙන ඉන්නවා (Google SRE).
- **ඒක හොඳට වැඩ කරන දේවල් වලටත් පැතිරෙනවා:** හිරවුණ requests හයකින් browser එකක එක site එකකට තියෙන connections ඔක්කොම පිරුණා. ඉක්මන් හත්වෙනි එක තත්පර 8කට පස්සෙත් බලාගෙන හිටියා. හයටම තත්පර 2ක සීමාවක් දැම්මම, ඒක තත්පර 2කින් ගියා (try කරලා බැලුවා, HTTP/1.1 වලින්).
- **ඉතින් වෙන program එකකට කරන හැම call එකකටම සීමාවක් දාන්න:** ඒ computer එකේම තිබ්බත් (AWS).

**උදාහරණය**

_සීමාවක් නැතුව, සීමාවක් එක්ක_

```
// waits for ever
await fetch("/stock/kettle");

// waits for two seconds
await fetch("/stock/kettle", {
  signal: AbortSignal.timeout(2000),
});
```

_Words to know:_ Timeout · _Message:_ How many kettles are left?

---

### 2. Which wait? · බලාගෙන ඉන්නේ මොකක් එනකම්ද?

**Watch:** The Shop API calls Payments, four times. The first time, nobody’s there (“nobody there”, “connect: up to 1 s”). The second time, somebody is, but the answer doesn’t come (“thinking…”, “first answer: up to 4 s”). The third time, the answer starts, and then stops (“stopped halfway”, “silence: up to 2 s”). The fourth time, it all arrives, a bit at a time, and there’s a limit for that as well (“all of it: up to 6 s”).

**බලන්න:** Shop API එක Payments වලට හතර පාරක් කතා කරනවා. පළවෙනි පාර එතන කවුරුත් නැහැ (“කවුරුත් නැහැ”, “connect: 1 s වෙනකම්”). දෙවෙනි පාර කෙනෙක් ඉන්නවා, ඒත් උත්තරයක් එන්නේ නැහැ (“හිතනවා…”, “මුල් උත්තරේ: 4 s”). තුන්වෙනි පාර උත්තරේ පටන් ගෙන, මැදදී නවතිනවා (“මැදදී නැවතුණා”, “නිශ්ශබ්දව: 2 s වෙනකම්”). හතරවෙනි පාර ටික ටික ඔක්කොම එනවා, ඒකටත් සීමාවක් තියෙනවා (“ඔක්කොමටම: 6 s”).

#### Beginner

**In simple words**

There are lots of ways to wait for a pizza. Nobody picks up the phone. Or they do, but no pizza comes. Or it comes one slice at a time, and after the third slice, nothing! You wouldn’t wait the same time for each of those.

**Like in real life**

A train. It may not come. It may come, and not open its doors. Or it may stop between two stations.

**සරලව කිව්වොත්**

Pizza එකක් එනකම් ඉන්න විදි ගොඩක් තියෙනවා. සමහර වෙලාවට කවුරුත් phone එක ගන්නේ නැහැ. සමහර වෙලාවට ගන්නවා, ඒත් pizza එක එන්නේ නැහැ. නැත්නම් එක කෑල්ල ගාණේ එනවා, තුන්වෙනි කෑල්ලෙන් පස්සේ මුකුත් නැහැ! ඒ හැම එකකටම ඔයා ඉන්නේ එකම වෙලාවක් නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කෝච්චියක්. ඒක එන්නේ නැති වෙන්න පුළුවන්. ඇවිත් දොරවල් අරින්නේ නැති වෙන්න පුළුවන්. නැත්නම් stations දෙකක් මැද නවතින්න පුළුවන්.

#### Advanced

**How it works**

- **Connecting should be quick,** so its limit can be short. AWS sets one for connecting, and another for the request.
- **Silence is different from slowness.** An answer that took 4.9 seconds, a bit at a time, got past a 1-second limit on silence, but not a 3-second limit on the whole trip (tried out).
- **Know what yours measures.** nginx’s proxy_read_timeout counts the time between two reads, “not for the transmission of the whole response” (nginx docs). AbortSignal.timeout() counts the whole trip, and Node.js’s timeout option counts silence (tried out).
- **Use two:** one for silence, to notice trouble early, and one for the whole trip, so that it ends (general).

**Example**

_Two different waits_

```
# nginx, in front of the Shop API

# to connect
proxy_connect_timeout 1s;

# between two reads,
# not for the whole answer
proxy_read_timeout 8s;
```

**මෙය වැඩ කරන හැටි**

- **Connect වෙන එක ඉක්මන් වෙන්න ඕනේ:** ඉතින් ඒකේ සීමාව කෙටි වෙන්න පුළුවන්. AWS එකේ connect වෙන්න එකකුයි, request එකට තව එකකුයි දානවා.
- **නිශ්ශබ්දව ඉන්න එකයි හෙමින් යන එකයි දෙකක්:** ටික ටික තත්පර 4.9ක් තිස්සේ ආපු උත්තරයක්, නිශ්ශබ්ද වෙලාවට දාපු තත්පර 1ක සීමාවෙන් ගියා. ඒත් මුළු ගමනට දාපු තත්පර 3ක සීමාවෙන් ගියේ නැහැ (try කරලා බැලුවා).
- **ඔයාගේ එක මනින්නේ මොකක්ද කියලා දැනගන්න:** nginx වල proxy_read_timeout මනින්නේ reads දෙකක් අතර වෙලාව, “not for the transmission of the whole response” (nginx docs). AbortSignal.timeout() මුළු ගමනම මනිනවා, Node.js වල timeout option එක මනින්නේ නිශ්ශබ්ද වෙලාව (try කරලා බැලුවා).
- **දෙකක් දාන්න:** අවුල ඉක්මනට දැනගන්න නිශ්ශබ්ද වෙලාවට එකක්, කවදාහරි ඉවර වෙන්න මුළු ගමනට එකක් (general).

**උදාහරණය**

_වෙනස් වෙලාවල් දෙකක්_

```
# nginx, in front of the Shop API

# to connect
proxy_connect_timeout 1s;

# between two reads,
# not for the whole answer
proxy_read_timeout 8s;
```

_Words to know:_ Connect timeout, Idle timeout · _Message:_ A bit of the answer

---

### 3. Not too short, not too long · කෙටි වැඩිත් නැහැ, දිග වැඩිත් නැහැ

**Watch:** The Stock service usually answers quickly (“usually 0.12 s”), but now and then it takes longer. With a very short limit, the Shop API keeps giving up on answers that were nearly there (“0.16 s: too short ✗”). With a very long one, a stuck answer holds it up (“30 s: too long”). Then somebody looks at how long the answers really take (“1.2 s: just right ✓”).

**බලන්න:** Stock service එක සාමාන්‍යයෙන් ඉක්මනට උත්තර දෙනවා (“සාමාන්‍යයෙන් 0.12 s”), ඒත් ඉඳහිට ටිකක් වෙලා යනවා. සීමාව ගොඩක් කෙටි වුණාම, එන්න ඔන්න මෙන්න තිබ්බ උත්තරත් Shop API එක අතහරිනවා (“0.16 s: කෙටි වැඩියි ✗”). ගොඩක් දිග වුණාම, හිරවුණ උත්තරයක් නිසා ඒකටත් ඉන්න වෙනවා (“30 s: දිග වැඩියි”). ඊට පස්සේ උත්තර වලට ඇත්තටම යන වෙලාව කවුරුහරි බලනවා (“1.2 s: හරියටම හරි ✓”).

#### Beginner

**In simple words**

How long does a pizza take? If you put the phone down after a minute, you’ll never get one, even though it’s in the oven! And if you wait until bedtime, you’ll go to bed hungry. So think: how long does it nearly always take? Then wait a little longer than that.

**Like in real life**

A friend who’s usually five minutes late. You give them ten.

**සරලව කිව්වොත්**

Pizza එකකට කොච්චර වෙලා යනවද? විනාඩියකින් phone එක තිබ්බොත්, pizza එක oven එකේ තිබ්බත් ඔයාට ඒක කවදාවත් ලැබෙන්නේ නැහැ! නිදාගන්න වෙලාව වෙනකම් හිටියොත්, බඩගින්නේ නිදාගන්න වෙනවා. ඉතින් හිතන්න: හැම වෙලේම වගේ යන්නේ කොච්චර වෙලාවක්ද? ඊට වඩා පොඩ්ඩක් වැඩිපුර ඉන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැමදාම වගේ විනාඩි පහක් පරක්කු වෙන යාළුවෙක්. ඔයා එයාට විනාඩි දහයක් දෙනවා.

#### Advanced

**How it works**

- **Start with real answer times.** Decide how many good answers you can bear to lose, such as 1 in 1,000, and look up that percentile: p99.9 (AWS).
- **Never use the average.** Of 100,000 made-up times, a limit at the average cut off one in three. At p99.9, it was 1 in 1,000 (tried out).
- **Too short makes more work,** because people and programs try again (AWS). Too long keeps everybody waiting for something that’s broken.
- **Leave some room** if the times are all very alike, or a small slowdown will cut off a lot of them at once. Over the internet, allow for slow networks too (both AWS). Look again when the service changes (general).

**Example**

_Choosing the number_

```
100,000 made-up answer times

p50          120 ms
average      160 ms
p99          689 ms
p99.9      1,200 ms  ← the limit

limit at the average:
  1 in 3 good answers lost
```

**මෙය වැඩ කරන හැටි**

- **ඇත්ත වෙලාවල් වලින් පටන් ගන්න:** හොඳ උත්තර කීයක් නැති වුණාට කමක් නැද්ද කියලා තීරණය කරන්න, 1,000කට 1ක් වගේ. ඒ percentile එක බලන්න: p99.9 (AWS).
- **Average එක පාවිච්චි කරන්නම එපා:** හදාගත්තු වෙලාවල් 100,000කින්, average එකේ තිබ්බ සීමාවකින් තුනෙන් එකක් කැපුණා. p99.9 වලදී 1,000කට 1යි (try කරලා බැලුවා).
- **කෙටි වැඩි වුණාම වැඩ වැඩි වෙනවා:** මිනිස්සුයි programs ටිකයි ආයෙත් try කරන නිසා (AWS). දිග වැඩි වුණාම, කැඩිච්ච දෙයක් එනකම් හැමෝටම ඉන්න වෙනවා.
- **ටිකක් ඉඩ තියන්න:** වෙලාවල් ඔක්කොම එක වගේ නම්, පොඩ්ඩක් හෙමින් වුණත් ගොඩක් එකපාර කැපෙන්න පුළුවන්. Internet එක හරහා නම් හෙමින් networks වලටත් ඉඩ තියන්න (දෙකම AWS). Service එක වෙනස් වුණාම ආයෙත් බලන්න (general).

**උදාහරණය**

_ගාණ තෝරන හැටි_

```
100,000 made-up answer times

p50          120 ms
average      160 ms
p99          689 ms
p99.9      1,200 ms  ← the limit

limit at the average:
  1 in 3 good answers lost
```

_Words to know:_ Percentile, False timeout · _Message:_ Seven left

---

## Limits that fit together · එකට ගැළපෙන සීමා

### 4. One budget · මුළු වැඩේටම එක budget එකයි

**Watch:** To sell a kettle, the Shop API makes three calls, one after another. Each has a limit of 5 seconds, and today, each takes 4.5. No limit’s broken, but Kai has waited for ages (“14 seconds…”). So the next time, the whole job gets one budget (“8 s for everything”). The first call spends some of it (“3.5 s left”). When it’s all gone, the Shop API stops, and says so (“an answer after 8 s”).

**බලන්න:** Kettle එකක් විකුණන්න, Shop API එක calls තුනක් එකින් එක කරනවා. හැම එකකටම තත්පර 5ක සීමාවක් තියෙනවා, අද හැම එකකටම 4.5ක් යනවා. කිසිම සීමාවක් පැනලා නැහැ, ඒත් Kai ගොඩක් වෙලා බලාගෙන හිටියා (“තත්පර 14ක්…”). ඉතින් ඊළඟ පාර මුළු වැඩේටම එක budget එකක් දෙනවා (“ඔක්කොමටම තත්පර 8යි”). පළවෙනි call එකෙන් ඒකෙන් ටිකක් වියදම් වෙනවා (“තව තත්පර 3.5යි”). ඔක්කොම ඉවර වුණාම Shop API එක නවත්තලා, ඒක කියනවා (“තත්පර 8න් උත්තරයක්”).

#### Beginner

**In simple words**

The film starts at eight. If they take ages to pick up the phone, there’s less time left for the pizza. If the oven’s slow, there’s even less time to eat it. But when it’s eight o’clock, it’s eight o’clock!

**Like in real life**

Pocket money. What you spend on sweets, you can’t spend on a comic.

**සරලව කිව්වොත්**

Film එක පටන් ගන්නේ අටට. Phone එක ගන්න ගොඩක් වෙලා ගියොත්, pizza එකට ඉතුරු වෙන්නේ ටික වෙලාවයි. Oven එක හෙමින් නම්, කන්න ඉතුරු වෙන්නේ ඊටත් අඩුවෙන්. ඒත් අට වුණාම, අට තමයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අතේ තියෙන සල්ලි. Sweets වලට වියදම් කරපු ගාණෙන් comic එකක් ගන්න බැහැ.

#### Advanced

**How it works**

- **Limits add up.** Three calls of 4.5 seconds, each inside its own limit of 5, took 14 seconds together (tried out, at a tenth of the size).
- **Set one deadline at the start,** and give each call only what’s left. If 7 of 30 seconds are gone, the next call gets 23 (Google SRE).
- **Pass it on** (Request Cancellation). gRPC sends the time that’s left, and not the time on the clock, because two computers’ clocks may differ (gRPC docs).
- **Retries spend the same budget** (Retry and Exponential Backoff). If there isn’t enough left, don’t start (Google SRE).

**Example**

_Eight seconds for all three_

```
const end = Date.now() + 8000;

const left = () =>
  AbortSignal.timeout(
    Math.max(0, end - Date.now()));

await checkStock({ signal: left() });
await saveOrder({ signal: left() });
await pay({ signal: left() });
```

**මෙය වැඩ කරන හැටි**

- **සීමා එකතු වෙනවා:** තත්පර 4.5 ගාණේ calls තුනක්, හැම එකක්ම තමන්ගේ 5 සීමාව ඇතුළේ, එකට තත්පර 14ක් ගියා (දහයෙන් එකකට අඩු කරලා try කරලා බැලුවා).
- **පටන් ගන්නකොටම එක deadline එකක් දාන්න:** හැම call එකකටම දෙන්න ඉතුරු ටික විතරයි. තත්පර 30න් 7ක් ගිහින් නම්, ඊළඟ call එකට 23යි (Google SRE).
- **ඒක ඊළඟ කෙනාටත් කියන්න:** විස්තර Request Cancellation module එකේ. gRPC යවන්නේ ඉතුරු වෙලාව, ඔරලෝසුවේ වෙලාව නෙවෙයි. Computers දෙකක ඔරලෝසු වෙනස් වෙන්න පුළුවන් නිසා (gRPC docs).
- **Retries යන්නෙත් ඒ budget එකෙන්මයි:** විස්තර Retry and Exponential Backoff module එකේ. ඉතුරු වෙලාව මදි නම්, පටන් ගන්න එපා (Google SRE).

**උදාහරණය**

_තුනටම තත්පර අටයි_

```
const end = Date.now() + 8000;

const left = () =>
  AbortSignal.timeout(
    Math.max(0, end - Date.now()));

await checkStock({ signal: left() });
await saveOrder({ signal: left() });
await pay({ signal: left() });
```

_Words to know:_ Deadline, Time budget · _Message:_ Time ran out, and here’s why

---

### 5. The outside waits longest · එළියෙන්ම ඉන්න කෙනා වැඩියෙන්ම ඉන්නවා

**Watch:** Payments is stuck. Kai’s page waits for 5 seconds, and the Shop API for 10. So the page gives up first, without knowing why (“gave up: no idea why ✗”), while the Shop API goes on waiting for nobody (“still waiting…”). Then the limits are put in order (“my limit: 10 s”, “my limit: 8 s”, “my limit: 6 s”). Now the Shop API gives up first, and there’s still time to tell Kai (“Payments is slow”, “now I know why ✓”).

**බලන්න:** Payments හිරවෙලා. Kai ගේ page එක තත්පර 5ක් ඉන්නවා, Shop API එක 10ක් ඉන්නවා. ඉතින් මුලින්ම අතහරින්නේ page එක, ඒ ඇයි කියලා දන්නෙත් නැතුව (“අතහැරියා, හේතුව නැහැ ✗”). Shop API එක තාම කවුරුත් නැති කෙනෙක් වෙනුවෙන් බලාගෙන ඉන්නවා (“තාම බලාගෙන…”). ඊට පස්සේ සීමා පිළිවෙලට දානවා (“මගේ සීමාව: 10 s”, “මගේ සීමාව: 8 s”, “මගේ සීමාව: 6 s”). දැන් මුලින්ම අතහරින්නේ Shop API එක, Kai ට කියන්න තව වෙලාව තියෙනවා (“Payments හෙමින්”, “දැන් හේතුව දන්නවා ✓”).

#### Beginner

**In simple words**

Dad’s on the phone to the pizza shop, and you’re waiting for Dad. If you wander off first, Dad comes to tell you, “No pizza tonight”, and you’re not there! So the one who’s furthest from the pizza waits the longest.

**Like in real life**

Homework. You finish it before bedtime, so that somebody still has time to look at it.

**සරලව කිව්වොත්**

තාත්තා pizza කඩේට කතා කරනවා, ඔයා තාත්තා එනකම් ඉන්නවා. ඔයා කලින් ගියොත්, තාත්තා ඇවිත් “අද pizza නැහැ” කියනකොට ඔයා එතන නැහැ! ඉතින් pizza එකට දුරින්ම ඉන්න කෙනා තමයි වැඩියෙන්ම ඉන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Homework. නිදාගන්න කලින් ඉවර කරන්නේ, කාටහරි ඒක බලන්න වෙලාව ඉතුරු වෙන්නයි.

#### Advanced

**How it works**

- **The wrong way round, nobody learns anything.** The page only got a TimeoutError, and the API went on for twice as long. The right way round, the page got a 504 that said “Payments is slow” (tried out).
- **Work from the inside out,** and add a little at each layer, for the journey and the work (Google SRE).
- **Look for limits that nobody chose.** nginx stops after 60 seconds of silence, and so does an AWS load balancer, unless you change them (nginx and AWS docs).
- **A 504 comes from a layer in the middle.** It means that the server behind it didn’t answer in time (MDN).

**Example**

_The right order, and the wrong one_

```
✓  Kai’s page       10 s
     Proxy           8 s
       Shop API      6 s

✗  Kai’s page        5 s
     Shop API       10 s
```

**මෙය වැඩ කරන හැටි**

- **වැරදි පැත්තට දැම්මොත්, කවුරුත් මුකුත් දැනගන්නේ නැහැ:** page එකට ආවේ TimeoutError එකක් විතරයි, API එක ඒ වගේ දෙගුණයක් වෙලා වැඩ කළා. හරි පැත්තට දැම්මම, “Payments is slow” කියන 504 එකක් page එකට ආවා (try කරලා බැලුවා).
- **ඇතුළේ ඉඳන් එළියට හදන්න:** හැම තට්ටුවකදීම, ගමනටයි වැඩේටයි පොඩ්ඩක් එකතු කරන්න (Google SRE).
- **කවුරුත් තෝරපු නැති සීමා හොයන්න:** ඔයා වෙනස් කළේ නැත්නම්, තත්පර 60ක් නිශ්ශබ්ද වුණාම nginx නවත්තනවා, AWS load balancer එකකුත් එහෙමයි (nginx සහ AWS docs).
- **504 එකක් එන්නේ මැද තියෙන තට්ටුවකින්:** ඒකේ තේරුම, පිටිපස්සේ තියෙන server එක වෙලාවට උත්තර දුන්නේ නැහැ කියන එක (MDN).

**උදාහරණය**

_හරි පිළිවෙලයි, වැරදි එකයි_

```
✓  Kai’s page       10 s
     Proxy           8 s
       Shop API      6 s

✗  Kai’s page        5 s
     Shop API       10 s
```

_Words to know:_ 504 Gateway Timeout · _Message:_ Time ran out, and here’s why

---

### 6. Really stop · ඇත්තටම නවත්තන්න

**Watch:** Kai looks for an old order. It’s a big search, and Kai gives up (“never mind”). But nobody tells the Shop database (“still searching…”), and soon it’s full of searches that nobody wants (“busy for nobody ✗”). The next time, the Shop API notices that Kai has gone, and passes it on (“Kai’s gone: stop”). The database stops, and has time for somebody else (“stopped ✓”).

**බලන්න:** Kai පරණ order එකක් හොයනවා. ඒක ලොකු search එකක්, Kai අතහරිනවා (“එපා, කමක් නැහැ”). ඒත් Shop database එකට කවුරුත් කියන්නේ නැහැ (“තාම හොයනවා…”), ටිකකින් ඒක කාටවත් ඕනේ නැති searches වලින් පිරෙනවා (“කාටවත් නැති වැඩ ✗”). ඊළඟ පාර, Kai ගියා කියලා Shop API එක දැනගෙන, ඒක ඊළඟට කියනවා (“Kai ගියා: නවත්තන්න”). Database එක නවත්තලා, වෙන කෙනෙක්ට වෙලාව දෙනවා (“නැවැත්තුවා ✓”).

#### Beginner

**In simple words**

You get tired of waiting, and make some toast. But did you tell the pizza shop? If you didn’t, they’re still making your pizza, and somebody else is waiting for theirs!

**Like in real life**

Leaving the bathroom, and leaving the tap running.

**සරලව කිව්වොත්**

බලාගෙන ඉඳලා එපා වෙලා, ඔයා toast හදාගන්නවා. ඒත් ඒක pizza කඩේට කිව්වද? කිව්වේ නැත්නම්, එයාලා තාම ඔයාගේ pizza එක හදනවා, වෙන කෙනෙක් තමන්ගේ එක එනකම් ඉන්නවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නාන කාමරෙන් එළියට ආවා, ඒත් tap එක ඇරලා.

#### Advanced

**How it works**

- **Giving up only stops the waiting.** The caller left after 5 of 20 pieces of work, and the server did all 20. When it listened for the connection closing, it stopped at 5 (tried out).
- **Give the database a limit, too.** statement_timeout stops a query that takes too long, and lock_timeout one that’s waiting for somebody else’s lock. Both are off by default (PostgreSQL docs).
- **Set them for one connection or one kind of user,** not for the whole server, where they’d hit the nightly jobs too. PostgreSQL’s docs advise against that.
- **Some work should finish anyway,** such as a payment that has already started (general).

**Example**

_Stop the work, too_

```
-- SQL, for this connection only
SET statement_timeout = '3s';
SET lock_timeout = '1s';

// Node.js: has the caller gone?
res.on("close", () => {
  if (!res.writableFinished) stop();
});
```

**මෙය වැඩ කරන හැටි**

- **අතහැරියම නවතින්නේ බලාගෙන ඉන්න එක විතරයි:** වැඩ කෑලි 20න් 5කට පස්සේ අහපු කෙනා ගියා, ඒත් server එක 20ම කළා. Connection එක වැහෙනවද කියලා බලාගෙන හිටියම, 5න් නැවතුණා (try කරලා බැලුවා).
- **Database එකටත් සීමාවක් දෙන්න:** ගොඩක් වෙලා යන query එකක් statement_timeout එකෙන් නවතිනවා, වෙන කෙනෙක්ගේ lock එකක් එනකම් ඉන්න එකක් lock_timeout එකෙන් නවතිනවා. දෙකම default එකෙන් off (PostgreSQL docs).
- **ඒවා දාන්න එක connection එකකට, නැත්නම් එක user වර්ගයකට:** මුළු server එකටම දැම්මොත් රෑට දුවන jobs වලටත් වදිනවා. එහෙම කරන්න එපා කියලා PostgreSQL docs කියනවා.
- **සමහර වැඩ කොහොමත් ඉවර කරන්න ඕනේ:** දැනටමත් පටන් ගත්තු ගෙවීමක් වගේ (general).

**උදාහරණය**

_වැඩෙත් නවත්තන්න_

```
-- SQL, for this connection only
SET statement_timeout = '3s';
SET lock_timeout = '1s';

// Node.js: has the caller gone?
res.on("close", () => {
  if (!res.writableFinished) stop();
});
```

_Words to know:_ Statement timeout · _Message:_ A big search through every order

---

## When time runs out · වෙලාව ඉවර වුණාම

### 7. “Too late” isn’t “no” · “පරක්කුයි” කියන්නේ “නැහැ” නෙවෙයි

**Watch:** The Shop API asks Payments for the money, and waits. Time runs out (“no answer in time”). A moment later, Payments finishes (“paid ✓”). If the page said that it didn’t work, Kai would pay again. So it says what it knows (“we’re checking…”). The Shop API asks what happened to order 42 (“42? Paid, once ✓”), and now Kai can be told (“it’s yours ✓”).

**බලන්න:** Shop API එක Payments වලින් සල්ලි ඉල්ලලා, බලාගෙන ඉන්නවා. වෙලාව ඉවර වෙනවා (“වෙලාවට උත්තර නැහැ”). ඊට ටිකකට පස්සේ Payments ඉවර කරනවා (“ගෙව්වා ✓”). ගෙවීම හරි ගියේ නැහැ කියලා page එක කිව්වොත්, Kai ආයෙත් ගෙවයි. ඉතින් ඒක දන්න දේ විතරක් කියනවා (“අපි බලනවා…”). Order 42 ට මොකද වුණේ කියලා Shop API එක අහනවා (“42? ගෙව්වා, එක පාරයි ✓”), දැන් Kai ට කියන්න පුළුවන් (“දැන් ඔයාගේ ✓”).

#### Beginner

**In simple words**

You put the phone down before they said, “OK!” Is a pizza coming, or isn’t it? You don’t know! If you just order again, you may get two. So ring them, and ask: “Is there a pizza for Kai?”

**Like in real life**

A letter that nobody has answered. That doesn’t mean it never arrived.

**සරලව කිව්වොත්**

එයාලා “හරි!” කියන්න කලින් ඔයා phone එක තිබ්බා. Pizza එකක් එනවද, නැද්ද? ඔයා දන්නේ නැහැ! නිකම්ම ආයෙත් order කළොත් දෙකක් එන්න පුළුවන්. ඉතින් call එකක් අරන් අහන්න: “Kai ට pizza එකක් තියෙනවද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුත් උත්තර එවලා නැති ලියුමක්. ඒ කියන්නේ ඒක ලැබුණේ නැහැ කියන එක නෙවෙයි.

#### Advanced

**How it works**

- **A timeout has three meanings:** it never arrived, it’s still being done, or it’s done and the answer got lost. “A timeout or failure doesn’t necessarily mean that side effects haven’t happened” (AWS).
- **Ask more than once.** With a limit of 1 second and a payment that took 1.2, the page got a TimeoutError. Asked straight away, the server said “unknown”. Asked again half a second later, it said “paid” (tried out).
- **So don’t write “Payment failed”.** Say that you’re checking, and then check (general).
- **Give the order an ID first.** Then you can ask about it, and try again safely (Idempotency).

**Example**

_Find out, don’t guess_

```
try {
  await pay(id, { signal });
} catch (e) {
  if (e.name !== "TimeoutError")
    throw e;

  // not “failed”: find out
  showChecking();
  await askUntilKnown(id);
}
```

**මෙය වැඩ කරන හැටි**

- **Timeout එකකට තේරුම් තුනක් තියෙනවා:** ඒක ගියේම නැහැ, තාම කරනවා, නැත්නම් කරලා ඉවරයි, ඒත් උත්තරේ නැති වුණා. “A timeout or failure doesn’t necessarily mean that side effects haven’t happened” (AWS).
- **එක පාරකට වඩා අහන්න:** සීමාව තත්පර 1යි, ගෙවීමට 1.2ක් ගියා, page එකට ආවේ TimeoutError එකක්. එවෙලේම ඇහුවම server එක කිව්වේ “unknown” කියලා. තත්පර බාගෙකට පස්සේ ඇහුවම කිව්වේ “paid” කියලා (try කරලා බැලුවා).
- **ඉතින් “Payment failed” කියලා ලියන්න එපා:** අපි බලනවා කියලා කියලා, ඇත්තටම බලන්න (general).
- **මුලින්ම order එකට ID එකක් දෙන්න:** එතකොට ඒ ගැන අහන්නත් පුළුවන්, බය නැතුව ආයෙත් try කරන්නත් පුළුවන් (Idempotency).

**උදාහරණය**

_අනුමාන කරන්න එපා, හොයලා බලන්න_

```
try {
  await pay(id, { signal });
} catch (e) {
  if (e.name !== "TimeoutError")
    throw e;

  // not “failed”: find out
  showChecking();
  await askUntilKnown(id);
}
```

_Words to know:_ Unknown outcome · _Message:_ Order 42 is paid

---

### 8. What Kai sees · Kai ට පේන දේ

**Watch:** Kai presses Buy, and the button changes at once (“0.1 s: pressed”). After a second, the page says something (“1 s: working on it…”). After five, it offers a way out (“5 s: still going. Stop?”). This is going to take a while, so the Shop API doesn’t keep Kai waiting at all. It writes the order down (“order 42: paying”), and answers (“202: I’m on it”). Kai can go and do something else (“we’ll let you know ✓”).

**බලන්න:** Kai Buy ඔබනවා, button එක එවෙලේම වෙනස් වෙනවා (“0.1 s: එබුවා”). තත්පරයකට පස්සේ page එක මොනවා හරි කියනවා (“1 s: වැඩේ වෙනවා…”). පහකට පස්සේ නවත්තන්න ඉඩ දෙනවා (“5 s: තාම. නවත්තමුද?”). මේකට ටිකක් වෙලා යනවා, ඉතින් Shop API එක Kai ව තියාගෙන ඉන්නේ නැහැ. Order එක ලියාගෙන (“order 42: ගෙවනවා”), උත්තර දෙනවා (“202: භාරගත්තා”). Kai ට ගිහින් වෙන දෙයක් කරන්න පුළුවන් (“අපි කියන්නම් ✓”).

#### Beginner

**In simple words**

Waiting’s much easier when somebody talks to you. “It’s in the oven!” “Five more minutes!” And if it’s going to take ages, they say, “Go and play. We’ll ring the bell.”

**Like in real life**

A lift with a light that shows which floor it’s on.

**සරලව කිව්වොත්**

කවුරුහරි කතා කරනවා නම් බලාගෙන ඉන්න එක ගොඩක් ලේසියි. “ඒක oven එකේ!” “තව විනාඩි පහයි!” ගොඩක් වෙලා යනවා නම් එයාලා කියනවා: “ගිහින් සෙල්ලම් කරන්න. අපි bell එක ගහන්නම්.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දැන් ඉන්න තට්ටුව light එකකින් පෙන්නන lift එකක්.

#### Advanced

**How it works**

- **0.1, 1 and 10 seconds.** Up to 0.1 feels instant. Up to 1, people don’t lose their thread. After 10, they go and do something else (NN/g).
- **So say more as time goes on.** Under a second, nothing special. After that, show that it’s working. After 10, show how far it’s got, and a way to stop (NN/g).
- **For long jobs, don’t hold the line.** Answer 202 Accepted, which means “I’ve got it, but it isn’t done” (MDN), and give an address where the page can ask how it’s going.
- **Say what to do next.** “Error 504” doesn’t help Kai (general). Fallback UI will go further.

**Example**

_A job that takes a while_

```
POST /orders
  202 Accepted
  Location: /orders/42

GET /orders/42
  { "state": "paying" }

GET /orders/42
  { "state": "paid" }
```

**මෙය වැඩ කරන හැටි**

- **තත්පර 0.1, 1, 10:** 0.1 වෙනකම් එවෙලේම වගේ. 1 වෙනකම් හිතන දේ නැති වෙන්නේ නැහැ. 10න් පස්සේ මිනිස්සු වෙන දෙයක් කරන්න යනවා (NN/g).
- **ඉතින් වෙලාව යනකොට වැඩිපුර කියන්න:** තත්පරයකට අඩු නම් විශේෂ දෙයක් ඕනේ නැහැ. ඊට පස්සේ වැඩේ වෙනවා කියලා පෙන්නන්න. 10න් පස්සේ කොච්චර දුරට ගිහින්ද කියලයි, නවත්තන විදිහයි පෙන්නන්න (NN/g).
- **දිග වැඩ වලට line එක අල්ලගෙන ඉන්න එපා:** 202 Accepted කියලා උත්තර දෙන්න. ඒකේ තේරුම “මට ලැබුණා, ඒත් තාම ඉවර නැහැ” (MDN). කොහොමද යන්නේ කියලා අහන්න page එකට address එකකුත් දෙන්න.
- **ඊළඟට කරන්න ඕනේ දේ කියන්න:** “Error 504” කියලා Kai ට වැඩක් නැහැ (general). Fallback UI module එකේ තව විස්තර තියෙයි.

**උදාහරණය**

_ටිකක් වෙලා යන වැඩක්_

```
POST /orders
  202 Accepted
  Location: /orders/42

GET /orders/42
  { "state": "paying" }

GET /orders/42
  { "state": "paid" }
```

_Words to know:_ 202 Accepted · _Message:_ I’ve got it. Ask here how it’s going

---

## Scenarios

## Scenario: The door that shut too soon · කලින්ම වැහුණ දොර

A quiet connection is shut just as it’s used again, and Kai sees an error.

නිශ්ශබ්ද connection එකක් ආයෙත් ගන්නකොටම වැහෙනවා, Kai ට error එකක් පේනවා.

### 1. An error, now and then · ඉඳහිට එන error එකක්

**Watch:** The Proxy keeps its connection to the Shop API open, so that it can use it again (“kept, to use again”). The Shop API shuts it after 5 quiet seconds (“5 s quiet: shutting”). And at that very moment, the Proxy sends Kai’s order along it (“502 ✗”). Kai sees an error, and nobody can say why (“an error, just once ✗”).

**බලන්න:** ආයෙත් පාවිච්චි කරන්න, Proxy එක Shop API එකට තියෙන connection එක ඇරලා තියාගන්නවා (“ආයෙත් ගන්න තියාගත්තා”). තත්පර 5ක් නිශ්ශබ්ද වුණාම Shop API එක ඒක වහනවා (“5 s නිශ්ශබ්දයි: වහනවා”). හරියටම ඒ මොහොතේ Proxy එක Kai ගේ order එක ඒකෙන් යවනවා (“502 ✗”). Kai ට error එකක් පේනවා, ඇයි කියලා කාටවත් කියන්න බැහැ (“එක පාරක් error එකක් ✗”).

#### Beginner

**In simple words**

The pizza shop’s open, and you run to the door. And just as you reach for the handle, click! They’ve locked it. One second earlier, and you’d have been inside.

**Like in real life**

A lift whose doors close just as you get there.

**සරලව කිව්වොත්**

Pizza කඩේ ඇරලා, ඔයා දොර ළඟට දුවනවා. Handle එකට අත තියනකොටම, ක්ලික්! එයාලා lock කළා. තත්පරයක් කලින් ආවා නම් ඔයා ඇතුළේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා ළඟට එනකොටම දොරවල් වැහෙන lift එකක්.

#### Advanced

**How it works**

- **Connections are kept open to save time,** and each side has a limit for a quiet one. If the server’s is shorter, it sometimes shuts the connection just as a request sets off. An AWS load balancer then answers 502 (AWS docs).
- **The usual settings do this:** Node.js shuts a quiet connection after 5 seconds, and an AWS load balancer keeps it for 60 (Node.js and AWS docs).
- **It’s rare, and hard to find.** With the worst possible timing, 60 of 3,000 requests failed (tried out). The Shop API never saw them, so its logs say nothing (general).

**Example**

_Both at the same moment_

```
0.0 s  a request, and its answer
5.0 s  Shop API: quiet. I’ll shut it
5.0 s  Proxy: here’s another one!
       → 502

Shop API   5 s  (Node.js default)
Proxy     60 s  (AWS default)
```

**මෙය වැඩ කරන හැටි**

- **Connections ඇරලා තියන්නේ වෙලාව ඉතුරු කරගන්න:** නිශ්ශබ්ද එකක් තියාගන්න කාලෙට දෙපැත්තටම සීමාවක් තියෙනවා. Server එකේ එක කෙටි නම්, සමහර වෙලාවට request එකක් පිටත් වෙනකොටම ඒක connection එක වහනවා. එතකොට AWS load balancer එකක් 502 කියලා උත්තර දෙනවා (AWS docs).
- **සාමාන්‍ය settings වලින්ම මේක වෙනවා:** Node.js නිශ්ශබ්ද connection එකක් තත්පර 5කින් වහනවා, AWS load balancer එකක් 60ක් තියාගන්නවා (Node.js සහ AWS docs).
- **කලාතුරකින් වෙන්නේ, හොයාගන්න අමාරුයි:** නරකම වෙලාවටම යැව්වම, requests 3,000න් 60ක් fail වුණා (try කරලා බැලුවා). Shop API එක ඒවා දැක්කේම නැහැ, ඉතින් ඒකේ logs වල මුකුත් නැහැ (general).

**උදාහරණය**

_දෙකම එක මොහොතේ_

```
0.0 s  a request, and its answer
5.0 s  Shop API: quiet. I’ll shut it
5.0 s  Proxy: here’s another one!
       → 502

Shop API   5 s  (Node.js default)
Proxy     60 s  (AWS default)
```

_Words to know:_ Keep-alive, 502 Bad Gateway · _Message:_ The Proxy couldn’t get an answer

---

### 2. Let the caller shut the door · දොර වහන්න අහන කෙනාට දෙන්න

**Watch:** Now the Shop API waits longer than the Proxy does (“65 s quiet is fine”). So it’s always the Proxy that shuts a quiet connection (“60 s quiet: I’ll shut it”), and it never sends anything along one that it has shut. Kai’s next order gets a new one (“no more surprises ✓”).

**බලන්න:** දැන් Shop API එක Proxy එකට වඩා වැඩි වෙලාවක් ඉන්නවා (“65 s වෙනකම් ඇරලා”). ඉතින් නිශ්ශබ්ද connection එකක් හැම වෙලේම වහන්නේ Proxy එක (“60 s ගියා: මම වහනවා”), තමන් වහපු එකකින් ඒක මුකුත් යවන්නේ නැහැ. Kai ගේ ඊළඟ order එකට අලුත් එකක් ලැබෙනවා (“ආයෙත් errors නැහැ ✓”).

#### Beginner

**In simple words**

Now you’ve got the key. The shop’s door stays open until you’ve gone home.

**Like in real life**

A shopkeeper who locks up when the last customer has gone.

**සරලව කිව්වොත්**

දැන් යතුර ඔයා ළඟ. ඔයා ගෙදර යනකම් කඩේ දොර ඇරලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අන්තිම customer ගියාට පස්සේ කඩේ වහන මුදලාලි කෙනෙක්.

#### Advanced

**How it works**

- **Whoever sends the requests should shut the connection.** So the server’s limit has to be longer than the load balancer’s (AWS docs).
- **That’s the opposite of step 5.** There, the outside waits longest for an answer. Here, the inside keeps a quiet connection longest.
- **It worked:** when the server kept connections for longer, none of 3,000 requests failed (tried out).
- **Newer versions of Node.js** wait one extra second by default, to make this rarer (Node.js docs). It doesn’t replace the right order.

**Example**

_In the Shop API_

```
const server =
  http.createServer(app);

// longer than the Proxy’s 60 s
server.keepAliveTimeout = 65_000;
```

**මෙය වැඩ කරන හැටි**

- **Connection එක වහන්න ඕනේ requests යවන කෙනා:** ඉතින් server එකේ සීමාව load balancer එකේ එකට වඩා දිග වෙන්න ඕනේ (AWS docs).
- **මේක step 5 එකේ අනිත් පැත්ත:** එතන උත්තරයක් එනකම් වැඩියෙන්ම ඉන්නේ එළියේ කෙනා. මෙතන නිශ්ශබ්ද connection එකක් වැඩියෙන්ම තියාගන්නේ ඇතුළේ කෙනා.
- **ඒක වැඩ කළා:** server එක connections වැඩි වෙලාවක් තියාගත්තම, requests 3,000න් එකක්වත් fail වුණේ නැහැ (try කරලා බැලුවා).
- **Node.js අලුත් versions:** මේක අඩු කරන්න default එකෙන් තව තත්පරයක් ඉන්නවා (Node.js docs). ඒත් හරි පිළිවෙල වෙනුවට ඒක මදි.

**උදාහරණය**

_Shop API එකේ_

```
const server =
  http.createServer(app);

// longer than the Proxy’s 60 s
server.keepAliveTimeout = 65_000;
```

_Words to know:_ Keep-alive · _Message:_ Buy the kettle

---

## Scenario: The day everything was a bit slow · හැමදේම ටිකක් හෙමින් වුණ දවස

The shop works harder than ever, and every answer comes too late.

Shop එක වෙනදට වඩා වැඩ කරනවා, ඒත් හැම උත්තරයක්ම පරක්කුයි.

### 1. Every answer’s too late · හැම උත්තරයක්ම පරක්කුයි

**Watch:** It’s the day of the sale. Each order takes the Shop API a little longer than usual (“a bit slower today”), so a queue forms. Kai’s page waits for one second, and gives up (“1 s: gave up ✗”). But the Shop API doesn’t know that. It works through the queue, in order, and every answer comes too late (“busy, but too late ✗”).

**බලන්න:** අද sale එක තියෙන දවස. හැම order එකකටම Shop API එකට සාමාන්‍ය වෙලාවට වඩා ටිකක් වැඩියෙන් යනවා (“අද ටිකක් හෙමින්”), ඉතින් පෝලිමක් හැදෙනවා. Kai ගේ page එක තත්පරයක් ඉඳලා අතහරිනවා (“1 s: අතහැරියා ✗”). ඒත් Shop API එක ඒක දන්නේ නැහැ. ඒක පෝලිමේ පිළිවෙලටම වැඩ කරනවා, හැම උත්තරයක්ම පරක්කු වෙලා එනවා (“වැඩ, ඒත් පරක්කුයි ✗”).

#### Beginner

**In simple words**

It’s the pizza shop’s busiest night, and every pizza takes a little longer. So people give up, and go home, just before theirs is ready. The baker bakes all night long, and nobody eats!

**Like in real life**

Answering a birthday invitation the day after the party.

**සරලව කිව්වොත්**

අද pizza කඩේට සෙනඟ වැඩිම රෑ, හැම pizza එකකටම ටිකක් වැඩියෙන් වෙලා යනවා. ඉතින් තමන්ගේ එක හැදෙන්න පොඩ්ඩකට කලින් මිනිස්සු අතහැරලා ගෙදර යනවා. Pizza හදන කෙනා මුළු රෑම හදනවා, ඒත් කවුරුත් කන්නේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Birthday party එකට එනවද කියලා, party එකට පහුවදා උත්තර දෙන එක.

#### Advanced

**How it works**

- **A little slower was enough.** With 10 workers, 100 orders a second and a limit of 1 second, nearly all of 2,000 orders were in time at 80 ms each. At 125 ms each, 267 were (tried out, simulated).
- **It never stopped working.** It answered 1,491 orders, but 1,224 of them too late. That work “is then wasted” (Google SRE).
- **Trying again makes it worse,** because every retry joins the queue.

**Example**

_The same shop, a little slower_

```
10 workers, 100 orders a second,
limit 1 s, 2,000 orders

               in time
80 ms each       1,990
125 ms each        267
```

**මෙය වැඩ කරන හැටි**

- **පොඩ්ඩක් හෙමින් වුණාම ඇති:** workers 10යි, තත්පරේට orders 100යි, සීමාව තත්පර 1යි. එකකට 80 ms යනකොට orders 2,000න් ඔක්කොම වගේ වෙලාවට ආවා. 125 ms යනකොට ආවේ 267යි (simulate කරලා බැලුවා).
- **ඒක වැඩ නැවැත්තුවේම නැහැ:** orders 1,491කට උත්තර දුන්නා, ඒත් 1,224ක් පරක්කුයි. ඒ වැඩ “is then wasted” (Google SRE).
- **ආයෙත් try කළාම තවත් නරකයි:** හැම retry එකක්ම පෝලිමට එකතු වෙන නිසා.

**උදාහරණය**

_ඒ shop එකම, පොඩ්ඩක් හෙමින්_

```
10 workers, 100 orders a second,
limit 1 s, 2,000 orders

               in time
80 ms each       1,990
125 ms each        267
```

_Words to know:_ Goodput · _Message:_ The kettle is Kai’s

---

### 2. Skip what’s too late · පරක්කු වැඩි ඒවා මගහරින්න

**Watch:** Now the Shop API looks at each order before it starts. If nobody can still be waiting for it, it’s left out (“too old: skip it”). The others are done in time (“2 in 3 in time ✓”), and Kai gets the kettle (“it’s yours ✓”).

**බලන්න:** දැන් Shop API එක හැම order එකක්ම පටන් ගන්න කලින් බලනවා. ඒක එනකම් තාම කවුරුත් ඉන්න බැරි නම්, ඒක අතහරිනවා (“පරණ වැඩියි: මගහරිමු”). අනිත් ඒවා වෙලාවට ඉවරයි (“තුනෙන් දෙකක් වෙලාවට ✓”), Kai ට kettle එක ලැබෙනවා (“දැන් ඔයාගේ ✓”).

#### Beginner

**In simple words**

The baker looks at the names. “Mia? Gone home. Sam? Gone home. Kai? Still here!” So the baker makes Kai’s pizza next, and Kai eats it while it’s hot.

**Like in real life**

A doctor’s waiting room, where they call the people who are still there.

**සරලව කිව්වොත්**

Pizza හදන කෙනා නම් ටික බලනවා. “Mia? ගෙදර ගිහින්. Sam? ගෙදර ගිහින්. Kai? තාම ඉන්නවා!” ඉතින් ඊළඟට හදන්නේ Kai ගේ pizza එක, Kai ඒක රස්නෙට කනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තාම ඉන්න අයට විතරක් කතා කරන, doctor ගේ waiting room එකක්.

#### Advanced

**How it works**

- **Check before you start.** Is there enough time left to finish? If not, don’t begin (Google SRE).
- **It made five times the difference:** 1,364 of the 2,000 orders were in time, instead of 267 (tried out, simulated).
- **A longer limit doesn’t help** when there’s more work than anybody can do. The queue just grows until that’s too short as well (general).
- **It’s kinder to say no at once,** with a 503, than to say nothing for a second (general).

**Example**

_Is anybody still waiting?_

```
const age = Date.now() - order.at;

if (age + usualTime > limit) {
  skip(order); // nobody’s waiting
} else {
  await handle(order);
}
```

**මෙය වැඩ කරන හැටි**

- **පටන් ගන්න කලින් බලන්න:** ඉවර කරන්න වෙලාව ඉතුරුද? නැත්නම් පටන් ගන්න එපා (Google SRE).
- **පස් ගුණයක වෙනසක්:** orders 2,000න් 267ක් වෙනුවට 1,364ක් වෙලාවට ආවා (simulate කරලා බැලුවා).
- **සීමාව දිග කළාට වැඩක් නැහැ:** කාටවත් කරන්න බැරි තරම් වැඩ තියෙනවා නම් පෝලිම දිගින් දිගටම දිග වෙනවා, අන්තිමට ඒ සීමාවත් මදි (general).
- **එවෙලේම බැහැ කියන එක වඩා හොඳයි:** තත්පරයක් නිශ්ශබ්දව ඉන්නවට වඩා 503 එකක් දෙන්න (general).

**උදාහරණය**

_තාම කවුරුහරි ඉන්නවද?_

```
const age = Date.now() - order.at;

if (age + usualTime > limit) {
  skip(order); // nobody’s waiting
} else {
  await handle(order);
}
```

_Words to know:_ Load shedding · _Message:_ Buy the kettle

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                   | සිංහල                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Kind              | Web page                                                                                                                  | Web page                                                                                           |
| Simple summary    | Kai, who’s hungry, and has rung the pizza shop.                                                                           | බඩගිනි වෙලා, pizza කඩේට call එකක් ගත්තු Kai.                                                            |
| Like in real life | Like someone who decides how many times to let it ring.                                                                   | කී පාරක් ring වෙනකම් ඉන්නවද කියලා තීරණය කරන කෙනෙක් වගේ.                                                   |
| What it does      | Waits the longest; Tells Kai what’s going on                                                                              | වැඩියෙන්ම බලාගෙන ඉන්නවා; මොකද වෙන්නේ කියලා Kai ට කියනවා                                                  |
| Talks to          | Proxy                                                                                                                     | Proxy                                                                                              |
| Technical summary | The shop’s page. It’s on the outside, so it waits longest, and it’s the only part that can tell Kai what’s going on.      | Shop එකේ page එක. මේක එළියෙන්ම තියෙන නිසා වැඩියෙන්ම ඉන්නේ මේක. මොකද වෙන්නේ කියලා Kai ට කියන්න පුළුවන් මේකට විතරයි. |
| How it works      | It sends the order with a time limit. If the time runs out, it doesn’t guess: it says that it’s checking, and asks again. | කාල සීමාවක් එක්ක order එක යවනවා. වෙලාව ඉවර වුණොත් අනුමාන කරන්නේ නැහැ: බලනවා කියලා කියලා, ආයෙත් අහනවා.        |
| Responsibilities  | Have the longest limit; Say what’s happening while Kai waits                                                              | දිගම සීමාව තියාගන්න; Kai ඉන්නකම් වෙන දේ කියන්න                                                             |
| Inputs            | Kai’s taps; Answers from the shop                                                                                         | Kai ගේ taps; Shop එකෙන් එන උත්තර                                                                     |
| Outputs           | Requests, each with a limit                                                                                               | හැම එකකටම සීමාවක් තියෙන requests                                                                      |
| Examples          | 1 s: working on it…; we’re checking…                                                                                      | 1 s: වැඩේ වෙනවා…; අපි බලනවා…                                                                        |
| Advantages        | Can offer Kai a way out                                                                                                   | නවත්තන්න Kai ට ඉඩ දෙන්න පුළුවන්                                                                          |
| Limitations       | Can’t tell a slow server from a broken one                                                                                | Server එක හෙමින්ද කැඩිලද කියලා කියන්න බැහැ                                                               |
| Technologies      | Any modern browser                                                                                                        |                                                                                                    |

### Proxy (proxy)

|                   | English                                                                                                                                    | සිංහල                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Kind              | In front of the Shop API                                                                                                                   | Shop API එකට ඉස්සරහින්                                                                                                 |
| Simple summary    | Dad, who’s holding the phone for you.                                                                                                      | ඔයා වෙනුවෙන් phone එක අල්ලගෙන ඉන්න තාත්තා.                                                                               |
| Like in real life | Like someone who asks for you, and passes the answer back.                                                                                 | ඔයා වෙනුවෙන් අහලා, උත්තරේ ආපහු කියන කෙනෙක් වගේ.                                                                           |
| What it does      | Passes requests on; Says so when no answer comes                                                                                           | Requests එහාට යවනවා; උත්තරයක් ආවේ නැත්නම් ඒක කියනවා                                                                      |
| Talks to          | Kai’s page; Shop API                                                                                                                       | Kai’s page; Shop API                                                                                                |
| Technical summary | Passes requests on to the Shop API, and answers 504 or 502 when that goes wrong. It has time limits of its own, even if nobody chose them. | Requests Shop API එකට යවනවා, ඒක වැරදුණොත් 504 හෝ 502 කියලා උත්තර දෙනවා. කවුරුත් තෝරලා නැතත්, මේකට තමන්ගේම කාල සීමා තියෙනවා.    |
| How it works      | It keeps connections to the Shop API open, and uses them again. If an answer takes too long, it stops waiting and answers for itself.      | Shop API එකට තියෙන connections ඇරලා තියාගෙන, ආයෙත් පාවිච්චි කරනවා. උත්තරයකට ගොඩක් වෙලා ගියොත්, ඉන්න එක නවත්තලා තමන්ම උත්තර දෙනවා. |
| Responsibilities  | Pass requests on; Shut quiet connections before the Shop API does                                                                          | Requests එහාට යවන්න; නිශ්ශබ්ද connections Shop API එකට කලින් වහන්න                                                         |
| Inputs            | Requests from Kai’s page                                                                                                                   | Kai’s page එකෙන් එන requests                                                                                         |
| Outputs           | Requests to the Shop API; 504 and 502 errors                                                                                               | Shop API එකට requests; 504 සහ 502 errors                                                                            |
| Examples          | my limit: 8 s; 502 ✗                                                                                                                       | මගේ සීමාව: 8 s; 502 ✗                                                                                                |
| Advantages        | One place to set limits for the whole site                                                                                                 | මුළු site එකටම සීමා දාන්න එක තැනක්                                                                                       |
| Limitations       | Its default limits can surprise you                                                                                                        | ඒකේ default සීමා ඔයා නොහිතපු ඒවා වෙන්න පුළුවන්                                                                             |
| Technologies      | nginx, A load balancer, A CDN                                                                                                              |                                                                                                                     |

### Shop API (api)

|                   | English                                                                                                                   | සිංහල                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                | Web server                                                                                         |
| Simple summary    | The person who takes your order, and shouts it to the kitchen.                                                            | ඔයාගේ order එක අරන්, kitchen එකට කෑගහලා කියන කෙනා.                                                   |
| Like in real life | Like a waiter who keeps an eye on the clock.                                                                              | ඔරලෝසුව දිහා බලාගෙන ඉන්න waiter කෙනෙක් වගේ.                                                            |
| What it does      | Asks the others for help; Decides how long to wait for each                                                               | අනිත් අයගෙන් උදව් ඉල්ලනවා; හැම එකකටම කොච්චර වෙලා ඉන්නවද කියලා තීරණය කරනවා                                   |
| Talks to          | Proxy; Stock service; Payments; Shop database                                                                             | Proxy; Stock service; Payments; Shop database                                                      |
| Technical summary | Does the job. It calls the other services, and decides how much of the time budget each one gets.                         | වැඩේ කරන්නේ මේක. අනිත් services වලට කතා කරලා, time budget එකෙන් හැම එකකටම කොච්චර දෙනවද කියලා තීරණය කරනවා. |
| How it works      | It works out a deadline when an order arrives, and gives each call only what’s left. If Kai goes, it stops the work, too. | Order එකක් ආවම deadline එකක් හදාගෙන, හැම call එකකටම ඉතුරු ටික විතරක් දෙනවා. Kai ගියොත් වැඩෙත් නවත්තනවා.       |
| Responsibilities  | Share out the time budget; Stop work that nobody’s waiting for                                                            | Time budget එක බෙදන්න; කවුරුත් බලාගෙන නැති වැඩ නවත්තන්න                                                   |
| Inputs            | Orders, through the Proxy                                                                                                 | Proxy එක හරහා එන orders                                                                            |
| Outputs           | Calls to the other services; An answer, in time                                                                           | අනිත් services වලට calls; වෙලාවට උත්තරයක්                                                              |
| Examples          | 8 s for everything; too old: skip it                                                                                      | ඔක්කොමටම තත්පර 8යි; පරණ වැඩියි: මගහරිමු                                                                   |
| Advantages        | Knows why something’s late, and can say so                                                                                | පරක්කු ඇයි කියලා දන්නවා, ඒක කියන්නත් පුළුවන්                                                                  |
| Limitations       | Only as quick as the services it asks                                                                                     | ඒක අහන services තරම් විතරයි වේගවත්                                                                     |
| Technologies      | Node.js, Any web server                                                                                                   |                                                                                                    |

### Stock service (stock)

|                   | English                                                                                                                                   | සිංහල                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Kind              | Web service                                                                                                                               | Web service                                                                                         |
| Simple summary    | The person who looks whether there’s any cheese left.                                                                                     | Cheese ඉතුරුද කියලා බලන කෙනා.                                                                          |
| Like in real life | Like a friend who’s usually quick, but not always.                                                                                        | සාමාන්‍යයෙන් ඉක්මන්, ඒත් හැම වෙලේම නැති යාළුවෙක් වගේ.                                                       |
| What it does      | Counts what’s left                                                                                                                        | ඉතුරු ගාණ ගණන් කරනවා                                                                                   |
| Talks to          | Shop API                                                                                                                                  | Shop API                                                                                            |
| Technical summary | Says how many kettles are left. It’s usually quick, and now and then it isn’t, which is why its limit has to come from real answer times. | Kettles කීයක් ඉතුරුද කියලා කියනවා. සාමාන්‍යයෙන් ඉක්මන්, ඒත් ඉඳහිට නැහැ. ඒ නිසා ඒකේ සීමාව හදන්න ඕනේ ඇත්ත වෙලාවල් වලින්. |
| How it works      | Most answers take about 120 ms. A few take ten times as long, for reasons the caller can’t see.                                           | ගොඩක් උත්තර වලට 120 ms විතර යනවා. ටිකකට දස ගුණයක් යනවා, ඒ ඇයි කියලා අහන කෙනාට පේන්නේ නැහැ.                   |
| Responsibilities  | Say how many are left                                                                                                                     | ඉතුරු ගාණ කියන්න                                                                                        |
| Inputs            | Questions from the Shop API                                                                                                               | Shop API එකෙන් එන ප්‍රශ්න                                                                              |
| Outputs           | A number                                                                                                                                  | ගාණක්                                                                                                |
| Examples          | usually 0.12 s; stuck ✗                                                                                                                   | සාමාන්‍යයෙන් 0.12 s; හිරවෙලා ✗                                                                         |
| Advantages        | Can be asked again safely                                                                                                                 | බය නැතුව ආයෙත් අහන්න පුළුවන්                                                                              |
| Limitations       | When it’s stuck, its callers can get stuck too                                                                                            | ඒක හිරවුණාම, අහන අයත් හිරවෙන්න පුළුවන්                                                                      |
| Technologies      | Any web service                                                                                                                           |                                                                                                     |

### Payments (payments)

|                   | English                                                                                                                 | සිංහල                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web service                                                                                                             | Web service                                                                                                            |
| Simple summary    | The person at the till.                                                                                                 | සල්ලි ගන්න තැන ඉන්න කෙනා.                                                                                                  |
| Like in real life | Like a till that may ring after you’ve walked away.                                                                     | ඔයා ගියාට පස්සෙත් bill එක ගහන්න පුළුවන් cashier කෙනෙක් වගේ.                                                                    |
| What it does      | Takes the money; Remembers what’s been paid                                                                             | සල්ලි ගන්නවා; ගෙවපු ඒවා මතක තියාගන්නවා                                                                                       |
| Talks to          | Shop API                                                                                                                | Shop API                                                                                                               |
| Technical summary | Takes the money. It can finish after everybody has stopped waiting, so a timeout here means “don’t know”, and not “no”. | සල්ලි ගන්නවා. හැමෝම බලාගෙන ඉන්න එක නැවැත්තුවට පස්සෙත් මේක ඉවර කරන්න පුළුවන්. ඉතින් මෙතන timeout එකක් කියන්නේ “දන්නේ නැහැ”, “නැහැ” නෙවෙයි. |
| How it works      | Each payment has an ID, so the Shop API can ask later what happened to it, and won’t pay twice if it tries again.       | හැම ගෙවීමකටම ID එකක් තියෙනවා. ඉතින් මොකද වුණේ කියලා Shop API එකට පස්සේ අහන්න පුළුවන්, ආයෙත් try කළත් දෙපාරක් ගෙවෙන්නේ නැහැ.            |
| Responsibilities  | Take each payment once; Answer questions about it later                                                                 | හැම ගෙවීමක්ම එක පාරක් ගන්න; පස්සේ ඒ ගැන අහන දේට උත්තර දෙන්න                                                                   |
| Inputs            | Payments, each with an ID                                                                                               | හැම එකකටම ID එකක් තියෙන ගෙවීම්                                                                                             |
| Outputs           | Paid, or not                                                                                                            | ගෙව්වද නැද්ද කියන එක                                                                                                      |
| Examples          | paid ✓; 42? Paid, once ✓                                                                                                | ගෙව්වා ✓; 42? ගෙව්වා, එක පාරයි ✓                                                                                          |
| Advantages        | Can be asked what happened                                                                                              | මොකද වුණේ කියලා අහන්න පුළුවන්                                                                                                |
| Limitations       | Often slow, and out of the shop’s control                                                                               | ගොඩක් වෙලාවට හෙමින්, shop එකට පාලනය කරන්න බැහැ                                                                             |
| Technologies      | A payment provider’s API                                                                                                |                                                                                                                        |

### Shop database (db)

|                   | English                                                                                                                   | සිංහල                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                  | Database එක                                                                                       |
| Simple summary    | The big book with everybody’s orders in it.                                                                               | හැමෝගෙම orders තියෙන ලොකු පොත.                                                                      |
| Like in real life | Like someone who goes on looking until you tell them to stop.                                                             | නවත්තන්න කියනකම් දිගටම හොයන කෙනෙක් වගේ.                                                                 |
| What it does      | Keeps the orders; Finds old ones                                                                                          | Orders තියාගන්නවා; පරණ ඒවා හොයලා දෙනවා                                                              |
| Talks to          | Shop API                                                                                                                  | Shop API                                                                                          |
| Technical summary | Keeps the orders. It goes on with a query until it’s done, unless it has a limit, or somebody cancels it.                 | Orders තියාගන්නවා. සීමාවක් නැත්නම්, කවුරුවත් cancel කළේ නැත්නම්, query එකක් ඉවර වෙනකම්ම දිගටම කරනවා.            |
| How it works      | It doesn’t know that the person who asked has gone. A statement timeout stops a query that takes too long, whoever asked. | අහපු කෙනා ගිහින් කියලා මේක දන්නේ නැහැ. Statement timeout එකක්, කවුරු ඇහුවත්, ගොඩක් වෙලා යන query එකක් නවත්තනවා. |
| Responsibilities  | Keep the orders; Stop when told to                                                                                        | Orders තියාගන්න; නවත්තන්න කිව්වම නවත්තන්න                                                                 |
| Inputs            | Queries from the Shop API                                                                                                 | Shop API එකෙන් එන queries                                                                          |
| Outputs           | Orders                                                                                                                    | Orders                                                                                            |
| Examples          | still searching…; stopped ✓                                                                                               | තාම හොයනවා…; නැවැත්තුවා ✓                                                                           |
| Advantages        | Can have limits of its own                                                                                                | තමන්ගේම සීමා දාගන්න පුළුවන්                                                                             |
| Limitations       | No limit by default, in PostgreSQL                                                                                        | PostgreSQL වල default එකෙන් සීමාවක් නැහැ                                                             |
| Technologies      | PostgreSQL, Any SQL database                                                                                              |                                                                                                   |

## Words to know

| Term                | English                                                                                    | සිංහල                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Timeout             | A limit on how long to wait for something before giving up.                                | අතහරින්න කලින්, දෙයක් එනකම් කොච්චර වෙලා ඉන්නවද කියන සීමාව.                       |
| Connect timeout     | How long to wait for the other side to pick up at all.                                     | අනිත් පැත්තෙන් උත්තර දෙන්න පටන් ගන්නකම්ම ඉන්න වෙලාව.                             |
| Idle timeout        | How long a connection may stay silent before somebody closes it.                           | කවුරුහරි වහන්න කලින්, connection එකක් නිශ්ශබ්දව තියෙන්න පුළුවන් වෙලාව.                |
| Percentile          | A way to describe times: if p99 is 700 ms, then 99 answers in 100 are at least that quick. | වෙලාවල් විස්තර කරන විදිහක්: p99 එක 700 ms නම්, උත්තර 100න් 99ක් ඒ තරම්වත් වේගවත්.   |
| False timeout       | Giving up on an answer that was fine, and would have come.                                 | එන්න තිබ්බ, හොඳ උත්තරයක් අතහරින එක.                                          |
| Deadline            | A moment by which something has to be finished.                                            | දෙයක් ඉවර වෙන්න ඕනේ මොහොත.                                               |
| Time budget         | The time for a whole job, which all of its parts have to share.                            | මුළු වැඩේටම තියෙන වෙලාව. ඒකේ හැම කොටසක්ම ඒක බෙදාගන්න ඕනේ.                   |
| 504 Gateway Timeout | A server in the middle says that the one behind it didn’t answer in time.                  | පිටිපස්සේ ඉන්න server එක වෙලාවට උත්තර දුන්නේ නැහැ කියලා මැද server එකක් කියන එක. |
| Statement timeout   | A database’s own limit on how long one query may run.                                      | එක query එකක් කොච්චර වෙලා දුවන්න පුළුවන්ද කියලා database එකේම තියෙන සීමාව.       |
| Unknown outcome     | Not knowing whether something happened, because no answer came.                            | උත්තරයක් ආවේ නැති නිසා, දෙයක් වුණාද නැද්ද කියලා නොදන්න එක.                      |
| 202 Accepted        | An answer that means: I’ve got your request, but it isn’t finished yet.                    | Request එක ලැබුණා, ඒත් තාම ඉවර නැහැ කියන උත්තරයක්.                          |
| Keep-alive          | Leaving a connection open after an answer, so that the next request can use it.            | ඊළඟ request එකටත් ගන්න, උත්තරයකට පස්සේ connection එක ඇරලා තියන එක.          |
| 502 Bad Gateway     | A server in the middle says that it got no proper answer from the one behind it.           | පිටිපස්සේ ඉන්න එකෙන් හරි උත්තරයක් ආවේ නැහැ කියලා මැද server එකක් කියන එක.         |
| Goodput             | The work that was useful to somebody, and not only the work that was done.                 | කරපු වැඩ ඔක්කොම නෙවෙයි, කාටහරි ප්‍රයෝජනවත් වුණ වැඩ විතරක්.                      |
| Load shedding       | Leaving some work out on purpose, so that the rest can be done in time.                    | ඉතුරු ඒවා වෙලාවට කරන්න, සමහර වැඩ හිතලම අතහරින එක.                           |

## Message captions

| Message         | English                              | සිංහල                               |
| --------------- | ------------------------------------ | ---------------------------------- |
| buy             | Buy the kettle                       | Kettle එක ගන්න                      |
| find            | Find my old order                    | මගේ පරණ order එක හොයන්න             |
| gone            | Kai has gone                         | Kai ගිහින්                            |
| ask-stock       | How many kettles are left?           | Kettles කීයක් ඉතුරුද?                  |
| pay             | Take the money for order 42          | Order 42 ට සල්ලි ගන්න                 |
| ask-42          | What happened to order 42?           | Order 42 ට මොකද වුණේ?               |
| save-order      | Write order 42 down                  | Order 42 ලියාගන්න                    |
| search          | A big search through every order     | හැම order එකක්ම බලන ලොකු search එකක්  |
| cancel          | Stop searching                       | හොයන එක නවත්තන්න                     |
| ok-stock        | Seven left                           | හතක් ඉතුරුයි                           |
| ok-saved        | Written down                         | ලියාගත්තා                            |
| ok-paid         | Paid                                 | ගෙව්වා                              |
| ok-42           | Order 42 is paid                     | Order 42 ගෙවලා                     |
| ok-bought       | The kettle is Kai’s                  | Kettle එක දැන් Kai ගේ               |
| a-bit           | A bit of the answer                  | උත්තරේ කෑල්ලක්                        |
| sorry           | Sorry, try again later               | සමාවෙන්න, පස්සේ try කරන්න             |
| gateway-timeout | Time ran out, and here’s why         | වෙලාව ඉවරයි, මෙන්න හේතුව              |
| still-checking  | We’re checking                       | අපි බලනවා                           |
| accepted        | I’ve got it. Ask here how it’s going | ලැබුණා. කොහොමද යන්නේ කියලා මෙතනින් අහන්න |
| bad-gateway     | The Proxy couldn’t get an answer     | Proxy එකට උත්තරයක් ගන්න බැරි වුණා       |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                  | සිංහල                 |
| --------------- | ------------------------ | -------------------- |
| buying          | buying…                  | ගන්නවා…               |
| stuck           | stuck ✗                  | හිරවෙලා ✗             |
| fifty           | 50 waiting, no limit ✗   | 50ක් සීමාවක් නැතුව ✗     |
| enough          | 2 s, and that’s enough   | තත්පර 2යි, ඒ ඇති        |
| sorry           | sorry, try later         | පස්සේ එන්න, සමාවෙන්න    |
| nobody          | nobody there             | කවුරුත් නැහැ            |
| connect         | connect: up to 1 s       | connect: 1 s වෙනකම්   |
| thinking        | thinking…                | හිතනවා…               |
| first-answer    | first answer: up to 4 s  | මුල් උත්තරේ: 4 s        |
| halfway         | stopped halfway          | මැදදී නැවතුණා          |
| silence         | silence: up to 2 s       | නිශ්ශබ්දව: 2 s වෙනකම්    |
| all-of-it       | all of it: up to 6 s     | ඔක්කොමටම: 6 s         |
| usually         | usually 0.12 s           | සාමාන්‍යයෙන් 0.12 s    |
| too-short       | 0.16 s: too short ✗      | 0.16 s: කෙටි වැඩියි ✗   |
| too-long        | 30 s: too long           | 30 s: දිග වැඩියි        |
| just-right      | 1.2 s: just right ✓      | 1.2 s: හරියටම හරි ✓    |
| fourteen        | 14 seconds…              | තත්පර 14ක්…            |
| eight           | 8 s for everything       | ඔක්කොමටම තත්පර 8යි      |
| left            | 3.5 s left               | තව තත්පර 3.5යි         |
| eight-answer    | an answer after 8 s      | තත්පර 8න් උත්තරයක්       |
| gave-up         | gave up: no idea why ✗   | අතහැරියා, හේතුව නැහැ ✗ |
| still-waiting   | still waiting…           | තාම බලාගෙන…          |
| limit-10        | my limit: 10 s           | මගේ සීමාව: 10 s       |
| limit-8         | my limit: 8 s            | මගේ සීමාව: 8 s        |
| limit-6         | my limit: 6 s            | මගේ සීමාව: 6 s        |
| slow            | Payments is slow         | Payments හෙමින්        |
| know-why        | now I know why ✓         | දැන් හේතුව දන්නවා ✓     |
| never-mind      | never mind               | එපා, කමක් නැහැ        |
| still-searching | still searching…         | තාම හොයනවා…          |
| busy            | busy for nobody ✗        | කාටවත් නැති වැඩ ✗      |
| kai-gone        | Kai’s gone: stop         | Kai ගියා: නවත්තන්න      |
| stopped         | stopped ✓                | නැවැත්තුවා ✓           |
| no-answer       | no answer in time        | වෙලාවට උත්තර නැහැ     |
| paid            | paid ✓                   | ගෙව්වා ✓              |
| checking        | we’re checking…          | අපි බලනවා…            |
| paid-once       | 42? Paid, once ✓         | 42? ගෙව්වා, එක පාරයි ✓ |
| yours           | it’s yours ✓             | දැන් ඔයාගේ ✓          |
| pressed         | 0.1 s: pressed           | 0.1 s: එබුවා          |
| one-second      | 1 s: working on it…      | 1 s: වැඩේ වෙනවා…     |
| five-seconds    | 5 s: still going. Stop?  | 5 s: තාම. නවත්තමුද?    |
| paying          | order 42: paying         | order 42: ගෙවනවා     |
| accepted        | 202: I’m on it           | 202: භාරගත්තා         |
| let-know        | we’ll let you know ✓     | අපි කියන්නම් ✓           |
| kept            | kept, to use again       | ආයෙත් ගන්න තියාගත්තා     |
| shutting        | 5 s quiet: shutting      | 5 s නිශ්ශබ්දයි: වහනවා    |
| bad-gateway     | 502 ✗                    | 502 ✗                |
| just-once       | an error, just once ✗    | එක පාරක් error එකක් ✗  |
| quiet-fine      | 65 s quiet is fine       | 65 s වෙනකම් ඇරලා      |
| i-shut          | 60 s quiet: I’ll shut it | 60 s ගියා: මම වහනවා   |
| no-surprises    | no more surprises ✓      | ආයෙත් errors නැහැ ✓   |
| slower          | a bit slower today       | අද ටිකක් හෙමින්          |
| one-gave-up     | 1 s: gave up ✗           | 1 s: අතහැරියා ✗       |
| busy-late       | busy, but too late ✗     | වැඩ, ඒත් පරක්කුයි ✗      |
| too-old         | too old: skip it         | පරණ වැඩියි: මගහරිමු      |
| two-in-three    | 2 in 3 in time ✓         | තුනෙන් දෙකක් වෙලාවට ✓   |
