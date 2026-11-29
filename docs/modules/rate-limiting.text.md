# Rate Limiting module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/rate-limiting/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [rate-limiting.md](rate-limiting.md).

---

## Main path

## Why limit · Limit එකක් ඕනේ ඇයි

### 1. No limit · Limit එකක් නැහැ

**Watch:** The Scraper bot sends request after request, and the gateway passes every one to Products, which slows down (“400 req/s · slow”). The Shopper’s one request comes back late too (“slow · 2.4 s”).

**බලන්න:** Scraper bot request එකට පස්සේ request එක යවනවා, gateway එක හැම එකක්ම Products ට යවනවා, ඒක හෙමින් වෙනවා (“400 req/s · හෙමින්”). Shopper ගේ එක request එකත් පරක්කු වෙලා එනවා (“හෙමින් · 2.4 s”).

#### Beginner

**In simple words**

There is one slide in the playground and lots of children. One big kid runs round and slides again, and again, and again. Everyone else waits and waits.

**Like in real life**

One person at the buffet piling up ten plates while the queue behind them stops.

**සරලව කිව්වොත්**

Playground එකේ තියෙන්නේ එක slide එකයි, ළමයි ගොඩයි. එක ලොකු ළමයෙක් දුවගෙන ගිහින් ආයෙත්, ආයෙත්, ආයෙත් slide කරනවා. අනිත් හැමෝම බලාගෙන ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Buffet එකේ එක්කෙනෙක් plates දහයක් පුරවනකොට පිටිපස්සේ queue එක නැවතිලා.

#### Advanced

**How it works**

A service has a fixed capacity: threads, database connections, CPU. Without a limit, any one caller can use all of it, by accident (a bug in a loop) or on purpose (scraping, credential stuffing, a denial-of-service attack).

Everyone else’s latency rises with it, and requests start to time out.

**Example**

Products serves about 200 requests a second comfortably. The bot alone sends 400.

_Latency while the bot runs_

```
caller        requests/s   p95 latency
scraper bot   400          2.4 s
shopper       0.2          2.4 s   ← pays for the bot's traffic
```

**මෙය වැඩ කරන හැටි**

Service එකකට තියෙන්නේ ස්ථාවර capacity එකක්: threads, database connections, CPU. Limit එකක් නැත්නම්, ඕනෑම එක caller කෙනෙක්ට ඒ ඔක්කොම පාවිච්චි කරන්න පුළුවන්, අහම්බෙන් (loop එකක bug එකක්) හරි හිතාමතාම (scraping, credential stuffing, denial-of-service attack එකක්) හරි.

අනිත් හැමෝගෙම latency එකත් එක්කම වැඩි වෙනවා, requests time out වෙන්නත් පටන් ගන්නවා.

**උදාහරණය**

Products තත්පරයකට requests 200 ක් විතර පහසුවෙන් බලාගන්නවා. Bot තනියම 400 ක් යවනවා.

_Bot run වෙනකොට latency_

```
caller        requests/s   p95 latency
scraper bot   400          2.4 s
shopper       0.2          2.4 s   ← pays for the bot's traffic
```

_Words to know:_ Capacity, Noisy neighbour · _Message:_ The Scraper bot asks for a page of products

---

### 2. A limit per caller · Caller කෙනෙක්ට limit එකක්

**Watch:** The gateway’s Rate limit station now checks each request. The bot’s first five pass (“bot: 5 of 5”); the rest come straight back as 429 and never reach Products. The Shopper’s request passes, and Products stays calm.

**බලන්න:** දැන් gateway එකේ Rate limit station එක හැම request එකක්ම check කරනවා. Bot ගේ පළවෙනි පහ යනවා (“bot: 5 න් 5”); ඉතුරු ඒවා 429 විදිහට කෙළින්ම ආපහු එනවා, Products ට යන්නේම නැහැ. Shopper ගේ request එක යනවා, Products සන්සුන්.

#### Beginner

**In simple words**

Now a grown-up stands by the slide and counts: “Five turns each, then wait.” The big kid has to wait, and everyone else gets a turn.

**Like in real life**

“Maximum two tickets per person” at a concert sale.

**සරලව කිව්වොත්**

දැන් ලොකු කෙනෙක් slide එක ළඟ ඉඳන් ගණන් කරනවා: “එක්කෙනෙක්ට වාර පහයි, ඊට පස්සේ ඉන්න.” ලොකු ළමයාට ඉන්න වෙනවා, අනිත් හැමෝටම වාරයක් ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Concert ticket sale එකක “එක්කෙනෙක්ට උපරිම tickets දෙකයි”.

#### Advanced

**How it works**

A rate limiter counts requests per caller and rejects those over the limit. Rejecting at the edge, in the gateway, is cheap: no work for Products and no database query.

Who “the caller” is comes first. Each choice has a catch:

- **API key:** clearest for partners and apps, but a leaked key works for anyone.
- **User ID:** fair per person, but only after authentication.
- **IP address:** works for anonymous traffic, but many people can share one address (an office, a mobile carrier) and attackers can switch addresses.

Real systems combine them: a generous limit per IP before login, a limit per user or key after it, and a global ceiling that protects the service itself.

**Example**

_One limit per API key_

```
key_bot_7f3a   requests 1–5 → 200   requests 6–40 → 429
key_shop_19c2  request  1   → 200
```

**මෙය වැඩ කරන හැටි**

Rate limiter එකක් caller කෙනෙක්ට requests ගණන් කරලා limit එකට වඩා ඒවා reject කරනවා. Edge එකේදී, gateway එකේදී reject කරන එක ලාභයි: Products ට වැඩක් නැහැ, database query එකක් නැහැ.

“Caller” කවුද කියන එක තමයි මුලින්ම. හැම විකල්පයකටම අවුලක් තියෙනවා:

- **API key:** partners සහ apps වලට හොඳම පැහැදිලියි, ඒත් leak වුණු key එකක් ඕනෑම කෙනෙක්ට වැඩ කරනවා.
- **User ID:** එක මිනිහෙක්ට සාධාරණයි, ඒත් authentication එකෙන් පස්සේ විතරයි.
- **IP address:** anonymous traffic වලට වැඩ කරනවා, ඒත් ගොඩක් අයට එක address එකක් share වෙන්න පුළුවන් (office එකක්, mobile carrier කෙනෙක්), attackers ලට addresses මාරු කරන්නත් පුළුවන්.

ඇත්ත systems මේවා එකතු කරනවා: login වෙන්න කලින් IP එකකට ලිහිල් limit එකක්, ඊට පස්සේ user හරි key එකකට limit එකක්, service එකම ආරක්ෂා කරන global ceiling එකක්.

**උදාහරණය**

_API key එකකට එක limit එකක්_

```
key_bot_7f3a   requests 1–5 → 200   requests 6–40 → 429
key_shop_19c2  request  1   → 200
```

_Words to know:_ Rate limit, Rate-limit key, 429 Too Many Requests · _Message:_ 429: no token left, with when to try again

---

## How to count · ගණන් කරන හැටි

### 3. Fixed window · Fixed window

**Watch:** The bot sends five requests and the gateway’s count climbs to “bot: 5 of 5 this window”; the sixth gets a 429. Then a new 10-second window starts at zero, and the bot’s next request passes.

**බලන්න:** Bot requests පහක් යවනවා, gateway එකේ ගාණ “මේ window එකේ bot: 5 න් 5” දක්වා යනවා; හයවෙනි එකට 429. ඊට පස්සේ තත්පර 10 ක අලුත් window එකක් බිංදුවෙන් පටන් ගන්නවා, bot ගේ ඊළඟ request එක යනවා.

#### Beginner

**In simple words**

The grown-up has a sand timer. Each child gets five turns until the sand runs out. Then the timer is turned over, and everyone starts again from zero.

**Like in real life**

Your phone plan’s 5 GB a month, which starts again on the 1st.

**සරලව කිව්වොත්**

ලොකු කෙනා ළඟ වැලි ඔරලෝසුවක් තියෙනවා. වැලි ඉවර වෙනකම් හැම ළමයෙක්ටම වාර පහයි. ඊට පස්සේ ඔරලෝසුව පෙරළනවා, හැමෝම ආයෙත් බිංදුවෙන් පටන් ගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ phone plan එකේ මාසෙට 5 GB, 1 වෙනිදා ආයෙත් පටන් ගන්නවා.

#### Advanced

**How it works**

A fixed-window counter keeps one number per caller per window. The window’s start time is part of the key, so each new window starts at zero by itself, and old keys expire. Redis documents this as its rate-limiter pattern: INCR and EXPIRE together in one MULTI/EXEC.

It is simple and cheap: one number and one round trip per request. The 429 can say exactly when the window ends (Retry-After: 7).

**Example**

_A fixed window in Redis_

```
const window = Math.floor(Date.now() / 10_000); // the current 10-second window
const key = `rl:${apiKey}:${window}`;
// INCR is atomic; MULTI/EXEC runs it with EXPIRE, so no key is left without an expiry
const [count] = await redis.multi().incr(key).expire(key, 10).exec();
if (count > 5) return tooManyRequests({ retryAfter: secondsLeftInWindow() });
```

**මෙය වැඩ කරන හැටි**

Fixed-window counter එකක් caller කෙනෙක්ට window එකකට එක අංකයක් තියාගන්නවා. Window එක පටන් ගත්ත වෙලාව key එකේ කොටසක්, ඒ නිසා හැම අලුත් window එකක්ම තනියම බිංදුවෙන් පටන් ගන්නවා, පරණ keys expire වෙනවා. Redis මේක එයාලගේ rate-limiter pattern එක විදිහට document කරනවා: එකම MULTI/EXEC එකක INCR සහ EXPIRE.

සරලයි, ලාභයි: request එකකට එක අංකයක් සහ එක round trip එකක්. Window එක ඉවර වෙන්නේ කවද්ද කියලා 429 එකට හරියටම කියන්න පුළුවන් (Retry-After: 7).

**උදාහරණය**

_Redis එකේ fixed window එකක්_

```
const window = Math.floor(Date.now() / 10_000); // the current 10-second window
const key = `rl:${apiKey}:${window}`;
// INCR is atomic; MULTI/EXEC runs it with EXPIRE, so no key is left without an expiry
const [count] = await redis.multi().incr(key).expire(key, 10).exec();
if (count > 5) return tooManyRequests({ retryAfter: secondsLeftInWindow() });
```

_Words to know:_ Fixed window, Counter · _Message:_ 429: over the limit for this window

---

### 4. The burst at the window edge · Window එකේ කෙළවරේ burst එක

**Watch:** The bot sends five requests in the last second of a window, and five more as the next one starts. All ten pass: Products gets “10 in 1 s · 2× the limit”.

**බලන්න:** Bot window එකක අන්තිම තත්පරයේදී requests පහක් යවනවා, ඊළඟ එක පටන් ගන්නකොට තව පහක්. දහයම යනවා: Products ට “1 s න් 10 · limit එක 2×”.

#### Beginner

**In simple words**

The big kid waits until the sand has almost run out and takes five quick turns. The timer turns over, and they take five more straight away. That’s ten turns in a row!

**Like in real life**

Using your whole month’s data on the 31st, and a whole month’s worth again on the 1st.

**සරලව කිව්වොත්**

ලොකු ළමයා වැලි ඉවර වෙන්න ටිකකට කලින් වෙනකම් ඉඳලා ඉක්මනට වාර පහක් ගන්නවා. ඔරලෝසුව පෙරළනවා, එයා කෙළින්ම තව පහක් ගන්නවා. එක දිගට වාර දහයක්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මාසෙම data ටික 31 වෙනිදා පාවිච්චි කරලා, 1 වෙනිදා ආයෙත් මාසෙකට ඇති ටිකක් පාවිච්චි කරනවා.

#### Advanced

**How it works**

A fixed window limits each window, not every 10-second stretch. A caller can send the full limit at the end of one window and again at the start of the next: twice the limit in a moment.

Sliding windows fix this:

- **Sliding window log:** keep each request’s time and count those in the last 10 seconds. Exact, but it stores one entry per request.
- **Sliding window counter:** keep the current and previous windows' counts, and weight the previous one by how much of it still overlaps. Nearly exact, with two numbers. Cloudflare describes using this approach.

**Example**

_A sliding window counter at 10:00:12_

```
previous window: 5 requests   current window: 2 requests
at 10:00:12 the previous window still covers 8 of the last 10 seconds
estimate = 5 × 0.8 + 2 = 6   > 5 → 429
```

**මෙය වැඩ කරන හැටි**

Fixed window එකක් සීමා කරන්නේ හැම window එකක්ම, හැම තත්පර 10 ක කාලයක්ම නෙවෙයි. Caller කෙනෙක්ට එක window එකක අගදී මුළු limit එකම, ඊළඟ එකේ මුලදී ආයෙත් මුළු limit එකම යවන්න පුළුවන්: මොහොතකින් limit එක දෙගුණයක්.

Sliding windows මේක හදනවා:

- **Sliding window log:** හැම request එකකම වෙලාව තියාගෙන අන්තිම තත්පර 10 ඇතුළත ඒවා ගණන් කරනවා. නිවැරදියි, ඒත් request එකකට එක entry එකක් තියාගන්නවා.
- **Sliding window counter:** දැන් සහ කලින් windows වල ගාණ තියාගෙන, කලින් එකට තවමත් overlap වෙන ප්‍රමාණයට බර දෙනවා. අංක දෙකකින්, ගොඩක් දුරට නිවැරදියි. Cloudflare මේ ක්‍රමය පාවිච්චි කරන හැටි විස්තර කරනවා.

**උදාහරණය**

_10:00:12 ට sliding window counter එකක්_

```
previous window: 5 requests   current window: 2 requests
at 10:00:12 the previous window still covers 8 of the last 10 seconds
estimate = 5 × 0.8 + 2 = 6   > 5 → 429
```

_Words to know:_ Window boundary burst, Sliding window log, Sliding window counter · _Message:_ The Scraper bot asks for a page of products

---

### 5. Token bucket · Token bucket

**Watch:** The app’s bucket starts full (“app: tokens × 5”). A screen sends four requests at once: each takes a token, and all pass. One token comes back. The next screen gets two through; the other two get 429 (“app: empty”).

**බලන්න:** App එකේ bucket එක පිරිලා පටන් ගන්නවා (“app: tokens × 5”). Screen එකක් එක පාර requests හතරක් යවනවා: හැම එකක්ම token එකක් අරන් යනවා. එක token එකක් ආපහු එනවා. ඊළඟ screen එකේ දෙකක් යනවා; අනිත් දෙකට 429 (“app: හිස්”).

#### Beginner

**In simple words**

Now each child has a jar that holds five tickets, and one slide costs one ticket. A grown-up drops in a new ticket every two minutes, but the jar never holds more than five.

You can take a few slides in a row if you’ve saved tickets, but you can’t slide all day.

**Like in real life**

A coffee loyalty card: you can save stamps, but the card only holds so many.

**සරලව කිව්වොත්**

දැන් හැම ළමයෙක්ටම tickets පහක් දාන්න පුළුවන් භාජනයක් තියෙනවා, එක slide එකකට එක ticket එකයි. ලොකු කෙනෙක් විනාඩි දෙකකට සැරයක් අලුත් ticket එකක් දානවා, ඒත් භාජනේ පහට වඩා කවදාවත් පිරෙන්නේ නැහැ.

Tickets ඉතුරු කරලා තියෙනවා නම් එක දිගට slide කීපයක් යන්න පුළුවන්, ඒත් දවස පුරාම බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Coffee loyalty card එකක්: stamps ඉතුරු කරන්න පුළුවන්, ඒත් card එකේ තියෙන්නේ සීමිත ඉඩක්.

#### Advanced

**How it works**

A token bucket has two numbers:

- **Capacity b:** how big a burst is allowed (5 requests at once).
- **Refill rate r:** the long-run rate (one token every 2 seconds, 5 per 10 seconds).

Bursts up to b pass, so a screen that loads four things at once isn’t punished, but the average can never go above r. Nothing ticks in the background: the bucket stores its token count and when it was last updated, and works out the refill when the next request arrives.

AWS API Gateway throttles with a token bucket (a “rate” and a “burst”). NGINX’s limit_req is a leaky bucket instead: requests queue and leave at a fixed rate, which smooths the traffic for the service rather than allowing bursts.

**Example**

_Taking a token_

```
function take(bucket: { tokens: number; updated: number }, now: number): boolean {
  const refill = (now - bucket.updated) / 2000; // one token every 2 s
  bucket.tokens = Math.min(5, bucket.tokens + refill);
  bucket.updated = now;
  if (bucket.tokens < 1) return false; // → 429
  bucket.tokens -= 1;
  return true;
}
```

**මෙය වැඩ කරන හැටි**

Token bucket එකකට අංක දෙකක් තියෙනවා:

- **Capacity b:** කොච්චර ලොකු burst එකකට ඉඩ දෙනවද (එක පාර requests 5).
- **Refill rate r:** දිගුකාලීන rate එක (තත්පර 2 කට එක token එකක්, තත්පර 10 කට 5).

b දක්වා bursts යනවා, ඒ නිසා එක පාර දේවල් හතරක් load කරන screen එකකට දඬුවම් නැහැ, ඒත් සාමාන්‍යය කවදාවත් r ට වඩා යන්නේ නැහැ. පිටිපස්සේ කිසිම දෙයක් tick වෙන්නේ නැහැ: bucket එක එයාගේ token ගාණයි අන්තිමට update කරපු වෙලාවයි තියාගෙන, ඊළඟ request එක එනකොට refill එක හදනවා.

AWS API Gateway throttle කරන්නේ token bucket එකකින් (“rate” එකක් සහ “burst” එකක්). NGINX ගේ limit_req ඒ වෙනුවට leaky bucket එකක්: requests queue එකකට වැටිලා ස්ථාවර වේගයකින් යනවා, ඒකෙන් bursts වලට ඉඩ දෙනවා වෙනුවට service එකට traffic සමතලා කරනවා.

**උදාහරණය**

_Token එකක් ගන්න හැටි_

```
function take(bucket: { tokens: number; updated: number }, now: number): boolean {
  const refill = (now - bucket.updated) / 2000; // one token every 2 s
  bucket.tokens = Math.min(5, bucket.tokens + refill);
  bucket.updated = now;
  if (bucket.tokens < 1) return false; // → 429
  bucket.tokens -= 1;
  return true;
}
```

_Words to know:_ Token bucket, Burst capacity, Refill rate, Leaky bucket · _Message:_ The Shopper app asks for a page of products

---

## In practice · ඇත්ත ලෝකයේදී

### 6. Telling the client · Client ට කියන එක

**Watch:** The bot’s bucket is empty, so its request comes back as a 429 (“429 · Retry-After: 2”). Pause and click the packet to read the whole answer.

**බලන්න:** Bot ගේ bucket එක හිස්, ඒ නිසා එයාගේ request එක 429 විදිහට ආපහු එනවා (“429 · Retry-After: 2”). Pause කරලා packet එක click කරලා මුළු උත්තරේම කියවන්න.

#### Beginner

**In simple words**

The grown-up doesn’t just say “no!”. They say “No more tickets right now. Come back in two minutes.” Now the big kid knows exactly when to try again.

**Like in real life**

A shop sign that says “Back in 10 minutes” instead of just a locked door.

**සරලව කිව්වොත්**

ලොකු කෙනා “බැහැ!” කියලා විතරක් කියන්නේ නැහැ. “දැන් tickets නැහැ. විනාඩි දෙකකින් එන්න” කියනවා. දැන් ලොකු ළමයා දන්නවා ආයෙත් try කරන්න ඕනේ හරියටම කවද්ද කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වහපු දොරක් විතරක් නෙවෙයි, “විනාඩි 10 කින් එනවා” කියන කඩේ board එකක්.

#### Advanced

**How it works**

A good rejection tells the client what to do next:

- **429 Too Many Requests:** the caller sent too much (RFC 6585). Unlike 503, it is about this caller, not the server’s health.
- **Retry-After:** how long to wait, in seconds or as an HTTP date (RFC 9110).
- **The allowance:** what is left, so clients slow down before they hit the limit. Many APIs use their own headers, such as GitHub’s x-ratelimit-remaining; the IETF’s RateLimit and RateLimit-Policy headers are still a draft.

A problem-details body (application/problem+json) adds a sentence a person can read.

**Example**

_The 429_

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 2
RateLimit-Policy: "per-key";q=5;w=10
RateLimit: "per-key";a=0;w=2
Content-Type: application/problem+json
```

**මෙය වැඩ කරන හැටි**

හොඳ rejection එකක් client ට ඊළඟට කරන්න ඕනේ දේ කියනවා:

- **429 Too Many Requests:** caller ගොඩක් යැව්වා (RFC 6585). 503 වගේ නෙවෙයි, මේක මේ caller ගැන, server එකේ සෞඛ්‍යය ගැන නෙවෙයි.
- **Retry-After:** කොච්චර ඉන්න ඕනෙද, තත්පර වලින් හරි HTTP date එකක් විදිහට හරි (RFC 9110).
- **Allowance එක:** ඉතුරු කොච්චරද කියලා, ඒ නිසා clients limit එකට වදින්න කලින් වේගය අඩු කරනවා. ගොඩක් APIs එයාලගේම headers පාවිච්චි කරනවා, GitHub ගේ x-ratelimit-remaining වගේ; IETF එකේ RateLimit සහ RateLimit-Policy headers තවමත් draft එකක්.

Problem-details body එකක් (application/problem+json) මිනිහෙක්ට කියවන්න පුළුවන් වාක්‍යයක් එකතු කරනවා.

**උදාහරණය**

_429 එක_

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 2
RateLimit-Policy: "per-key";q=5;w=10
RateLimit: "per-key";a=0;w=2
Content-Type: application/problem+json
```

_Words to know:_ Retry-After, RateLimit headers, Problem details · _Message:_ 429: no token left, with when to try again

---

### 7. Many gateway copies · Gateway copies ගොඩක්

**Watch:** The bot’s requests take turns between the two gateway copies. Both ask the Counter store for a token from the same bucket, so the bot gets five through in total (“from the bot × 5”), not five each.

**බලන්න:** Bot ගේ requests gateway copies දෙක අතරේ මාරුවෙන් මාරුවට යනවා. දෙකම Counter store එකෙන් එකම bucket එකේ token එකක් ඉල්ලනවා, ඒ නිසා bot ට මුළු ගාණම පහයි (“bot ගෙන් × 5”), එකකට පහ ගානේ නෙවෙයි.

#### Beginner

**In simple words**

Now there are two grown-ups, one at each end of the slide. If each kept their own list, the big kid could get five turns from each! So they share one list on a board in the middle, and both write on it.

**Like in real life**

Two cashiers checking the same “one per customer” list.

**සරලව කිව්වොත්**

දැන් slide එකේ කෙළවරවල් දෙකේ ලොකු දෙන්නෙක් ඉන්නවා. දෙන්නම තමන්ගේම list එකක් තියාගත්තොත්, ලොකු ළමයාට එක්කෙනෙක්ගෙන් පහ ගානේ ගන්න පුළුවන්! ඒ නිසා දෙන්නම මැද තියෙන board එකක එකම list එකක ලියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cashiers දෙන්නෙක් එකම “එක්කෙනෙක්ට එකයි” list එක check කරනවා.

#### Advanced

**How it works**

Gateways run as several copies behind a load balancer. A limit kept in each copy’s memory is really the limit times the number of copies (the scenario shows this). For one limit across every copy, the buckets live in a shared store such as Redis.

The update must be atomic. INCR is atomic by itself; a token bucket’s refill, check and take run as one Lua script on the Redis server, so nothing can happen in between.

- **An extra round trip:** on every request, well under a millisecond inside one data centre.
- **When the store is down:** fail open (allow everything, protect availability) or fail closed (reject everything, protect the service). Most choose open, with a local limit as a backstop.
- **Local first:** some systems check a local limit in each copy and a global one in a central service, as Envoy’s local and global rate limiting do.

**Example**

_Without an atomic update_

```
copy A: read tokens = 1          copy B: read tokens = 1
copy A: write 0, allow           copy B: write 0, allow
→ 2 requests on 1 token
```

**මෙය වැඩ කරන හැටි**

Gateways load balancer එකක් පිටිපස්සේ copies කීපයක් විදිහට run වෙනවා. හැම copy එකකම memory එකේ තියාගන්න limit එකක් ඇත්තටම limit එක copies ගාණෙන් ගුණ කළාම (scenario එක මේක පෙන්නනවා). හැම copy එකකටම එක limit එකකට, buckets තියෙන්නේ Redis වගේ shared store එකක.

Update එක atomic වෙන්නම ඕනේ. INCR තනියම atomic; token bucket එකක refill, check සහ take Redis server එකේ එක Lua script එකක් විදිහට run වෙනවා, ඒ නිසා මැද්දෙන් කිසිම දෙයක් වෙන්න බැහැ.

- **අමතර round trip එකක්:** හැම request එකකටම, එක data centre එකක් ඇතුළේ millisecond එකකටත් වඩා ගොඩක් අඩුයි.
- **Store එක down වුණාම:** fail open (හැමදේටම යන්න දෙනවා, availability ආරක්ෂා කරනවා) හරි fail closed (හැමදේම reject කරනවා, service එක ආරක්ෂා කරනවා). ගොඩක් අය open තෝරනවා, backstop එකක් විදිහට local limit එකකුත් එක්ක.
- **මුලින්ම local:** සමහර systems හැම copy එකකම local limit එකකුයි මධ්‍යම service එකක global එකකුයි check කරනවා, Envoy ගේ local සහ global rate limiting වගේ.

**උදාහරණය**

_Atomic update එකක් නැතුව_

```
copy A: read tokens = 1          copy B: read tokens = 1
copy A: write 0, allow           copy B: write 0, allow
→ 2 requests on 1 token
```

_Words to know:_ Shared counter store, Atomic update, Fail open, Fail closed · _Message:_ The gateway asks the Counter store for a token

---

### 8. The front end’s side · Front end එකේ පැත්ත

**Watch:** The app’s bucket is empty. Its “load more” gets a 429 with Retry-After: 2, so it shows a calm notice (“Busy, trying again in 2 s”), sends nothing while it waits, then tries once and gets its data.

**බලන්න:** App එකේ bucket එක හිස්. එයාගේ “load more” එකට Retry-After: 2 එක්ක 429 එකක් එනවා, ඒ නිසා සන්සුන් notice එකක් පෙන්නනවා (“Busy, තත්පර 2 කින් ආයෙත්”), ඉන්න ගමන් මුකුත් යවන්නේ නැහැ, ඊට පස්සේ එක පාරක් try කරලා data ගන්නවා.

#### Beginner

**In simple words**

You were told “come back in two minutes”, so you go and play on the swings, and come back when the time is up. Then you get your turn straight away.

**Like in real life**

A parking machine that says “come back at 2 o’clock”, so you go for a walk instead of pressing the button again and again.

**සරලව කිව්වොත්**

ඔයාට “විනාඩි දෙකකින් එන්න” කිව්වා, ඒ නිසා ඔයා swing එකේ සෙල්ලම් කරලා, වෙලාව ඉවර වුණාම එනවා. එතකොට කෙළින්ම වාරය ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“2 ට එන්න” කියන parking machine එකක්, ඒ නිසා button එක ආයෙ ආයෙත් ඔබනවා වෙනුවට ඔයා ඇවිදින්න යනවා.

#### Advanced

**How it works**

The front end decides how a limit feels to the user:

- **Honour Retry-After:** as the minimum wait, plus a little random jitter so many clients don’t return at the same moment (see Retry and Exponential Backoff).
- **Never retry a 429 in a tight loop:** each attempt costs a round trip and battery. GitHub warns that continuing to make requests while rate limited may get an integration banned.
- **Avoid making your own bursts:** batch requests, cache answers, debounce search boxes and cap how many requests run at once.
- **Tell the user calmly:** “Busy right now, trying again in 2 s”, with the button disabled while waiting, not a red error.

**Example**

_Waiting as told_

```
async function getProducts(page: number): Promise<Products> {
  const response = await fetch(`/products?page=${page}`);
  if (response.status !== 429) return response.json();
  const wait = Number(response.headers.get("Retry-After")) || 5; // seconds
  notify(`Busy right now, trying again in ${wait} s`);
  await sleep(wait * 1000 + Math.random() * 500); // + jitter
  return getProducts(page); // a real client also caps the retries
}
```

**මෙය වැඩ කරන හැටි**

Limit එකක් user ට දැනෙන්නේ කොහොමද කියලා තීරණය කරන්නේ front end එක:

- **Retry-After අහන්න:** අවම ඉන්න වෙලාව විදිහට, clients ගොඩක් එකම මොහොතේ ආපහු නොඑන්න පොඩි random jitter එකකුත් එක්ක (Retry and Exponential Backoff බලන්න).
- **429 එකක් කවදාවත් tight loop එකක retry කරන්න එපා:** හැම උත්සාහයකටම round trip එකකුයි battery එකකුයි යනවා. Rate limit වෙලා ඉන්නකොට දිගටම requests යැව්වොත් integration එක ban වෙන්න පුළුවන් කියලා GitHub අනතුරු අඟවනවා.
- **තමන්ගේම bursts හදන්න එපා:** requests batch කරන්න, උත්තර cache කරන්න, search boxes debounce කරන්න, එක පාර run වෙන requests ගාණ සීමා කරන්න.
- **User ට සන්සුන්ව කියන්න:** “Busy right now, trying again in 2 s”, ඉන්න ගමන් button එක disable කරලා, රතු error එකක් නෙවෙයි.

**උදාහරණය**

_කියපු විදිහට ඉන්න එක_

```
async function getProducts(page: number): Promise<Products> {
  const response = await fetch(`/products?page=${page}`);
  if (response.status !== 429) return response.json();
  const wait = Number(response.headers.get("Retry-After")) || 5; // seconds
  notify(`Busy right now, trying again in ${wait} s`);
  await sleep(wait * 1000 + Math.random() * 500); // + jitter
  return getProducts(page); // a real client also caps the retries
}
```

_Words to know:_ Client-side throttling, Jitter · _Message:_ 429: no token left, with when to try again

---

## Scenarios

## Scenario: The client ignores 429 · Client එක 429 ගණන් ගන්නේ නැහැ

The app retries the moment each 429 arrives and gets nothing sooner. Then it waits as told, and one request does the job.

App එක හැම 429 එකක්ම ආපු ගමන් ආයෙත් try කරනවා, ඒත් ඉක්මනට මුකුත් ලැබෙන්නේ නැහැ. ඊට පස්සේ කියපු විදිහට ඉන්නවා, එක request එකකින් වැඩේ ඉවරයි.

### 1. Retrying straight away · කෙළින්ම ආයෙත් try කරන එක

**Watch:** The app retries the moment each 429 arrives. The answers keep coming back as 429 (“429 × 6”) and the gateway keeps checking for nothing, until a token comes back and one request finally passes.

**බලන්න:** හැම 429 එකක්ම ආපු ගමන් app එක ආයෙත් try කරනවා. උත්තර දිගටම 429 විදිහට එනවා (“429 × 6”), gateway එක නිකම් check කරනවා, token එකක් ආපහු ඇවිත් අන්තිමට එක request එකක් යනකම්.

#### Beginner

**In simple words**

You ask “can I go now? can I go now? can I go now?” The answer is still “not yet”, and now the grown-up is tired too.

**Like in real life**

Pressing the lift button again and again: the lift doesn’t come any faster.

**සරලව කිව්වොත්**

ඔයා “දැන් යන්න පුළුවන්ද? දැන් යන්න පුළුවන්ද? දැන් යන්න පුළුවන්ද?” කියලා අහනවා. උත්තරේ තවමත් “තාම නැහැ”, දැන් ලොකු කෙනාටත් මහන්සියි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lift button එක ආයෙ ආයෙත් ඔබනවා: lift එක ඉක්මනට එන්නේ නැහැ.

#### Advanced

**How it works**

With a token bucket, a rejected request takes no token, so hammering doesn’t make the wait longer by itself. It still wastes the client’s battery and data, and the gateway’s work.

With a fixed window whose counter goes up before the check (step 3), every rejected attempt counts too. And some APIs go further: GitHub warns that continuing to make requests while rate limited may get an integration banned.

**Example**

_Six requests for nothing_

```
0.0 s  GET /products?page=4  → 429
0.3 s  GET /products?page=4  → 429
0.6 s  GET /products?page=4  → 429
…      (6 requests, 6 × 429)
2.0 s  GET /products?page=4  → 200
```

**මෙය වැඩ කරන හැටි**

Token bucket එකක reject වුණු request එකක් token එකක් ගන්නේ නැහැ, ඒ නිසා ගහන එකෙන් තනියම ඉන්න වෙලාව දිග වෙන්නේ නැහැ. ඒත් client ගේ battery එකයි data එකයි, gateway එකේ වැඩයි නාස්ති වෙනවා.

Check එකට කලින් counter එක වැඩි වෙන fixed window එකක (step 3), reject වුණු හැම උත්සාහයක්ම ගණන් වෙනවා. සමහර APIs ඊටත් වඩා යනවා: rate limit වෙලා ඉන්නකොට දිගටම requests යැව්වොත් integration එක ban වෙන්න පුළුවන් කියලා GitHub අනතුරු අඟවනවා.

**උදාහරණය**

_මුකුත් නැතුව requests හයක්_

```
0.0 s  GET /products?page=4  → 429
0.3 s  GET /products?page=4  → 429
0.6 s  GET /products?page=4  → 429
…      (6 requests, 6 × 429)
2.0 s  GET /products?page=4  → 200
```

_Words to know:_ 429 Too Many Requests, Retry-After · _Message:_ 429: no token left, with when to try again

---

### 2. Waiting as told · කියපු විදිහට ඉන්න එක

**Watch:** The same 429, but the app reads Retry-After: 2, shows a notice and waits. When it tries again, a token is there, and one request does the job.

**බලන්න:** එකම 429 එක, ඒත් app එක Retry-After: 2 කියවලා, notice එකක් පෙන්නලා ඉන්නවා. ආයෙත් try කරනකොට token එකක් තියෙනවා, එක request එකකින් වැඩේ ඉවරයි.

#### Beginner

**In simple words**

You wait until the grown-up’s timer is done, and then you get your turn straight away. One question instead of a dozen.

**Like in real life**

Coming back when the shop sign said it would open.

**සරලව කිව්වොත්**

ලොකු කෙනාගේ timer එක ඉවර වෙනකම් ඔයා ඉන්නවා, ඊට පස්සේ කෙළින්ම වාරය ලැබෙනවා. ප්‍රශ්න දොළහක් වෙනුවට එකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේ board එකේ ඇරෙනවා කියපු වෙලාවට ආපහු එනවා.

#### Advanced

**How it works**

One request after the wait instead of a dozen during it. With many clients, jitter spreads the returns out, so they don’t all arrive the moment tokens come back.

**Example**

_One request after the wait_

```
0.0 s  GET /products?page=4  → 429  Retry-After: 2
       wait 2 s + up to 0.5 s of jitter
2.3 s  GET /products?page=4  → 200
```

**මෙය වැඩ කරන හැටි**

ඉන්න කාලය ඇතුළත දොළහක් වෙනුවට, ඉඳලා පස්සේ එක request එකයි. Clients ගොඩක් ඉන්නකොට, jitter එකෙන් ආපහු ඒම් විසුරුවනවා, ඒ නිසා tokens ආපහු එන මොහොතේම හැමෝම එන්නේ නැහැ.

**උදාහරණය**

_ඉඳලා පස්සේ එක request එකක්_

```
0.0 s  GET /products?page=4  → 429  Retry-After: 2
       wait 2 s + up to 0.5 s of jitter
2.3 s  GET /products?page=4  → 200
```

_Words to know:_ Retry-After, Jitter · _Message:_ 429: no token left, with when to try again

---

## Scenario: Each copy counts alone · හැම copy එකක්ම තනියම ගණන් කරනවා

Without a shared store, each gateway copy allows the bot five requests, so ten get through: the limit times the number of copies.

Shared store එකක් නැතුව, හැම gateway copy එකක්ම bot ට requests පහක් දෙනවා, ඒ නිසා දහයක් යනවා: limit එක copies ගාණෙන් වැඩි වෙනවා.

### 1. Twice the limit · Limit එක දෙගුණයක්

**Watch:** No shared store: each gateway copy counts in its own memory. The bot’s requests take turns between them, each copy allows five (“allowed × 5”), and Products gets ten (“from the bot × 10”).

**බලන්න:** Shared store එකක් නැහැ: හැම gateway copy එකක්ම තමන්ගේම memory එකේ ගණන් කරනවා. Bot ගේ requests ඒ දෙක අතරේ මාරුවෙන් මාරුවට යනවා, හැම copy එකක්ම පහක් යන්න දෙනවා (“යන්න දුන්නා × 5”), Products ට දහයක් එනවා (“bot ගෙන් × 10”).

#### Beginner

**In simple words**

The two grown-ups each keep their own list. The big kid gets five turns from one and five from the other: ten turns!

**Like in real life**

Two cashiers with separate “one per customer” lists: you buy one at each till.

**සරලව කිව්වොත්**

ලොකු දෙන්නම තමන්ගේම list එකක් තියාගන්නවා. ලොකු ළමයාට එක්කෙනෙක්ගෙන් පහයි අනිත් කෙනාගෙන් පහයි: වාර දහයක්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වෙන වෙනම “එක්කෙනෙක්ට එකයි” lists තියෙන cashiers දෙන්නෙක්: ඔයා till එකකින් එක ගානේ ගන්නවා.

#### Advanced

**How it works**

A limit per copy multiplies with the number of copies, and changes whenever the gateway scales up or down. Dividing the limit by the number of copies only works if the load balancer spreads each caller evenly.

That’s why limits that matter (billing, abuse) live in a shared store.

**Example**

_Two copies, two counts_

```
copy A: bot 5 of 5 → allow      copy B: bot 5 of 5 → allow
Products gets 10 of the bot's requests: the limit × 2 copies
```

**මෙය වැඩ කරන හැටි**

Copy එකකට limit එකක් copies ගාණෙන් ගුණ වෙනවා, gateway එක scale up හරි down හරි වෙන හැම වෙලාවකම වෙනස් වෙනවා. Limit එක copies ගාණෙන් බෙදන එක වැඩ කරන්නේ load balancer එක හැම caller කෙනෙක්වම සමානව බෙදනවා නම් විතරයි.

ඒ නිසා තමයි වැදගත් limits (billing, abuse) shared store එකක තියෙන්නේ.

**උදාහරණය**

_Copies දෙකයි, ගාණන් දෙකයි_

```
copy A: bot 5 of 5 → allow      copy B: bot 5 of 5 → allow
Products gets 10 of the bot's requests: the limit × 2 copies
```

_Words to know:_ Rate limit, Shared counter store · _Message:_ The Scraper bot asks for a page of products

---

## Parts of the scene

### Shopper (shopper)

|                   | English                                                                                                                   | සිංහල                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                    | Client                                                                                                                  |
| Simple summary    | A person looking at things in the shop, now and then.                                                                     | කඩේ බඩු බලන කෙනෙක්, ඉඳලා හිටලා.                                                                                            |
| Like in real life | Like a child who takes a turn on the slide every so often.                                                                | ඉඳලා හිටලා slide එකේ වාරයක් ගන්න ළමයෙක් වගේ.                                                                                |
| What it does      | Asks for a page of products when the person scrolls                                                                       | කෙනා scroll කරනකොට products page එකක් ඉල්ලනවා                                                                             |
| Talks to          | API gateway                                                                                                               | API gateway                                                                                                             |
| Technical summary | A browser session making occasional requests, far below any limit.                                                        | ඉඳලා හිටලා requests යවන browser session එකක්, ඕනෑම limit එකකට ගොඩක් පහළින්.                                                  |
| How it works      | Sends GET /products with its API key. It never notices the limit, which is what a good limit looks like to a normal user. | එයාගේ API key එකත් එක්ක GET /products යවනවා. එයාට limit එක දැනෙන්නේවත් නැහැ, හොඳ limit එකක් සාමාන්‍ය user කෙනෙක්ට පේන්නේ එහෙමයි. |
| Responsibilities  | Browse the catalogue                                                                                                      | Catalogue එක බලන එක                                                                                                     |
| Inputs            | Pages of products                                                                                                         | Products pages                                                                                                          |
| Outputs           | GET /products?page=…                                                                                                      | GET /products?page=…                                                                                                    |
| Examples          | One request every few seconds                                                                                             | තත්පර කීපයකට එක request එකක්                                                                                               |
| Advantages        | Unaffected by the limit                                                                                                   | Limit එකෙන් බලපෑමක් නැහැ                                                                                                  |
| Limitations       | Slowed down for everyone when there is no limit (step 1)                                                                  | Limit එකක් නැති වුණාම හැමෝටම වගේ එයාටත් හෙමින් (step 1)                                                                       |
| Technologies      | A web browser, fetch                                                                                                      |                                                                                                                         |

### Shopper app (app)

|                   | English                                                                                                                                                                       | සිංහල                                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                                                                        | Client                                                                                                                                                                         |
| Simple summary    | The shop’s app on a phone. One screen asks for several things at once.                                                                                                        | Phone එකේ තියෙන කඩේ app එක. එක screen එකක් එක පාර දේවල් කීපයක් ඉල්ලනවා.                                                                                                              |
| Like in real life | Like a child who saves tickets and then takes a few slides in a row.                                                                                                          | Tickets ඉතුරු කරලා එක දිගට slide කීප පාරක් යන ළමයෙක් වගේ.                                                                                                                            |
| What it does      | Loads a screen with four requests; Waits when it is told to                                                                                                                   | Requests හතරක් එක්ක screen එකක් load කරනවා; කිව්වොත් ඉන්නවා                                                                                                                           |
| Talks to          | API gateway                                                                                                                                                                   | API gateway                                                                                                                                                                    |
| Technical summary | Sends short bursts (four requests per screen), honours Retry-After and shows a calm notice while it waits.                                                                    | පොඩි bursts යවනවා (screen එකකට requests හතරයි), Retry-After අහනවා, ඉන්න ගමන් සන්සුන් notice එකක් පෙන්නනවා.                                                                              |
| How it works      | Each screen loads its parts in parallel. The token bucket’s capacity lets that burst through. On a 429 it reads Retry-After, waits with a little jitter, and tries once more. | හැම screen එකක්ම එයාගේ කොටස් එකට load කරනවා. Token bucket එකේ capacity එක ඒ burst එකට යන්න දෙනවා. 429 එකක් ආවොත් Retry-After කියවලා, පොඩි jitter එකකුත් එක්ක ඉඳලා, තව එක පාරක් try කරනවා. |
| Responsibilities  | Keep its own bursts small; Wait as long as Retry-After says; Tell the user calmly while it waits                                                                              | තමන්ගේම bursts පොඩියට තියාගන්න එක; Retry-After කියන තරම් ඉන්න එක; ඉන්න ගමන් user ට සන්සුන්ව කියන එක                                                                                         |
| Inputs            | Pages of products; 429 answers with Retry-After                                                                                                                               | Products pages; Retry-After එක්ක 429 උත්තර                                                                                                                                       |
| Outputs           | GET /products?page=…                                                                                                                                                          | GET /products?page=…                                                                                                                                                           |
| Examples          | Busy, trying again in 2 s                                                                                                                                                     | Busy, trying again in 2 s                                                                                                                                                      |
| Advantages        | Gets its data with the fewest requests                                                                                                                                        | අඩුම requests ගාණකින් data ගන්නවා                                                                                                                                                  |
| Limitations       | Can still hit the limit if a screen asks for too much at once                                                                                                                 | Screen එකක් එක පාර ගොඩක් ඉල්ලුවොත් තවමත් limit එකට වදින්න පුළුවන්                                                                                                                         |
| Technologies      | fetch, TanStack Query, A request queue                                                                                                                                        |                                                                                                                                                                                |

### Scraper bot (bot)

|                   | English                                                                                                                                                      | සිංහල                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                       | Client                                                                                                                                        |
| Simple summary    | A robot that grabs everything as fast as it can.                                                                                                             | පුළුවන් තරම් ඉක්මනට හැමදේම අල්ලගන්න robot කෙනෙක්.                                                                                                     |
| Like in real life | Like the big kid who wants to go down the slide again and again.                                                                                             | ආයෙ ආයෙත් slide එකේ යන්න ඕනේ ලොකු ළමයා වගේ.                                                                                                      |
| What it does      | Asks for page after page, without stopping                                                                                                                   | නවත්තන්නේ නැතුව page එකට පස්සේ page එක ඉල්ලනවා                                                                                                     |
| Talks to          | API gateway; Gateway copy                                                                                                                                    | API gateway; Gateway copy                                                                                                                     |
| Technical summary | A script copying the catalogue: the noisy neighbour the limit exists for.                                                                                    | Catalogue එක copy කරන script එකක්: limit එක තියෙන්නේ මේ noisy neighbour නිසයි.                                                                     |
| How it works      | Requests pages as fast as the network allows, about 20 a second, with its own API key. With a limit, it gets 5 requests per 10 seconds and 429 for the rest. | Network එකට පුළුවන් තරම් ඉක්මනට pages ඉල්ලනවා, තත්පරයකට 20 ක් විතර, එයාගේම API key එකෙන්. Limit එකක් තිබුණාම තත්පර 10 කට requests 5 ක් ලැබෙනවා, ඉතුරු ඒවට 429. |
| Responsibilities  | Copy every product page                                                                                                                                      | හැම product page එකක්ම copy කරන එක                                                                                                             |
| Inputs            | Pages of products; 429 answers                                                                                                                               | Products pages; 429 උත්තර                                                                                                                      |
| Outputs           | GET /products?page=…, many times a second                                                                                                                    | GET /products?page=…, තත්පරයකට ගොඩක් පාරවල්                                                                                                      |
| Examples          | 400 requests a second without a limit                                                                                                                        | Limit එකක් නැත්නම් තත්පරයකට requests 400                                                                                                          |
| Advantages        | None for the shop: it only adds load                                                                                                                         | කඩේට කිසිම වාසියක් නැහැ: load එක විතරයි වැඩි කරන්නේ                                                                                                   |
| Limitations       | Held to its share by the limit                                                                                                                               | Limit එකෙන් එයාගේ කොටසට සීමා කරනවා                                                                                                              |
| Technologies      | A script with an HTTP client                                                                                                                                 |                                                                                                                                               |

### API gateway (gateway)

|                   | English                                                                                                                                                                                                         | සිංහල                                                                                                                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge component                                                                                                                                                                                                  | Edge component                                                                                                                                                                                                      |
| Simple summary    | The grown-up at the slide who counts turns.                                                                                                                                                                     | Slide එක ළඟ ඉඳන් වාර ගණන් කරන ලොකු කෙනා.                                                                                                                                                                               |
| Like in real life | Like a helper who says “five turns each, then wait”.                                                                                                                                                            | “එක්කෙනෙක්ට වාර පහයි, ඊට පස්සේ ඉන්න” කියන උදව්කාරයෙක් වගේ.                                                                                                                                                                  |
| What it does      | Works out who is asking; Counts their requests; Says “wait” when it’s too many                                                                                                                                  | අහන්නේ කවුද කියලා හොයාගන්නවා; එයාගේ requests ගණන් කරනවා; වැඩි වුණාම “ඉන්න” කියනවා                                                                                                                                            |
| Talks to          | Shopper; Shopper app; Scraper bot; Products; Token bucket; Counter store                                                                                                                                        | Shopper; Shopper app; Scraper bot; Products; Token bucket; Counter store                                                                                                                                            |
| Technical summary | Identifies the caller, checks the limit at its Rate limit station, answers 429 with Retry-After, and routes allowed requests at its Route station.                                                              | Caller ව හඳුනාගන්නවා, Rate limit station එකේදී limit එක check කරනවා, Retry-After එක්ක 429 දෙනවා, අවසර ලැබුණු requests Route station එකේදී යවනවා.                                                                           |
| How it works      | For each request it builds a rate-limit key (here the API key), counts or takes a token for that key, and either forwards the request to Products or answers 429 itself. Rejecting here costs Products nothing. | හැම request එකකටම rate-limit key එකක් හදනවා (මෙතන API key එක), ඒ key එකට ගණන් කරනවා හරි token එකක් ගන්නවා හරි, ඊට පස්සේ request එක Products ට යවනවා, නැත්නම් තනියම 429 දෙනවා. මෙතනදී reject කරන එකට Products ට කිසිම වියදමක් නැහැ. |
| Responsibilities  | Identify the caller; Count requests per caller (fixed window or token bucket); Answer 429 with Retry-After; Forward allowed requests                                                                            | Caller ව හඳුනාගන්න එක; Caller කෙනෙක්ට requests ගණන් කරන එක (fixed window හරි token bucket හරි); Retry-After එක්ක 429 දෙන එක; අවසර ලැබුණු requests යවන එක                                                                     |
| Inputs            | Requests from every caller                                                                                                                                                                                      | හැම caller කෙනෙක්ගෙන්ම requests                                                                                                                                                                                       |
| Outputs           | Allowed requests to Products; 429 Too Many Requests                                                                                                                                                             | Products ට අවසර ලැබුණු requests; 429 Too Many Requests                                                                                                                                                                |
| Examples          | key_bot_7f3a: 5 of 5 → 429                                                                                                                                                                                      | key_bot_7f3a: 5 of 5 → 429                                                                                                                                                                                          |
| Advantages        | Protects every service behind it in one place; Rejects cheaply, early                                                                                                                                           | පිටිපස්සේ තියෙන හැම service එකක්ම එක තැනකින් ආරක්ෂා කරනවා; ලාභෙට, කලින්ම reject කරනවා                                                                                                                                         |
| Limitations       | Needs a shared store to keep one limit across copies                                                                                                                                                            | Copies ගොඩක් පුරා එක limit එකක් තියාගන්න shared store එකක් ඕනේ                                                                                                                                                            |
| Technologies      | Kong, Envoy, NGINX, AWS API Gateway, Cloudflare                                                                                                                                                                 |                                                                                                                                                                                                                     |

### Gateway copy (gateway-b)

|                   | English                                                                                                                                                | සිංහල                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge component                                                                                                                                         | Edge component                                                                                                                                              |
| Simple summary    | A second grown-up doing the same job at the other end of the slide.                                                                                    | Slide එකේ අනිත් කෙළවරේ ඉඳන් ඒ වැඩේම කරන දෙවෙනි ලොකු කෙනා.                                                                                                        |
| Like in real life | Like a second cashier checking the same “one per customer” rule.                                                                                       | ඒ “එක්කෙනෙක්ට එකයි” නීතියම check කරන දෙවෙනි cashier කෙනෙක් වගේ.                                                                                                    |
| What it does      | Counts turns too; Shares the list with the first grown-up                                                                                              | වාර ගණන් කරනවා; පළවෙනි කෙනා එක්ක list එක share කරනවා                                                                                                           |
| Talks to          | Scraper bot; Products; Counter store                                                                                                                   | Scraper bot; Products; Counter store                                                                                                                        |
| Technical summary | Another copy of the gateway behind the load balancer. It must share its counters with the first copy, or the limit doubles.                            | Load balancer එක පිටිපස්සේ තියෙන gateway එකේ තව copy එකක්. පළවෙනි copy එක එක්ක counters share කරන්නම ඕනේ, නැත්නම් limit එක දෙගුණ වෙනවා.                                |
| How it works      | Runs the same code as the API gateway. In step 7 both copies take tokens from one bucket in the Counter store; in the scenario each copy counts alone. | API gateway එකේ code එකමයි run කරන්නේ. Step 7 එකේ copies දෙකම Counter store එකේ තියෙන එකම bucket එකෙන් tokens ගන්නවා; scenario එකේ හැම copy එකක්ම තනියම ගණන් කරනවා. |
| Responsibilities  | The same as the API gateway                                                                                                                            | API gateway එකේ වැඩම                                                                                                                                        |
| Inputs            | Requests the load balancer sends it                                                                                                                    | Load balancer එක එවන requests                                                                                                                               |
| Outputs           | Allowed requests to Products; 429 Too Many Requests                                                                                                    | Products ට අවසර ලැබුණු requests; 429 Too Many Requests                                                                                                        |
| Examples          | Two copies, one shared bucket                                                                                                                          | Copies දෙකයි, share කරන එක bucket එකයි                                                                                                                        |
| Advantages        | More capacity and no single point of failure                                                                                                           | වැඩි capacity, single point of failure එකක් නැහැ                                                                                                              |
| Limitations       | Counting in its own memory multiplies the limit                                                                                                        | තමන්ගේම memory එකේ ගණන් කළොත් limit එක ගුණ වෙනවා                                                                                                                |
| Technologies      | Kong, Envoy, NGINX                                                                                                                                     |                                                                                                                                                             |

### Token bucket (bucket)

|                   | English                                                                                                                                                                            | සිංහල                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Rate-limit state                                                                                                                                                                   | Rate-limit state                                                                                                                                                      |
| Simple summary    | A jar that holds five tickets and slowly fills up again.                                                                                                                           | Tickets පහක් දාන්න පුළුවන්, හෙමින් හෙමින් ආයෙත් පිරෙන භාජනයක්.                                                                                                                    |
| Like in real life | Like a jar of slide tickets: one slide costs one ticket.                                                                                                                           | Slide tickets භාජනයක් වගේ: එක slide එකකට එක ticket එකයි.                                                                                                                |
| What it does      | Holds up to five tickets; Gets a new ticket every two seconds                                                                                                                      | Tickets පහක් වෙනකම් තියාගන්නවා; තත්පර දෙකකට සැරයක් අලුත් ticket එකක් ලැබෙනවා                                                                                                   |
| Talks to          | API gateway; Counter store                                                                                                                                                         | API gateway; Counter store                                                                                                                                            |
| Technical summary | One caller’s allowance: a token count and the time it was last updated. Capacity 5, one token back every 2 seconds.                                                                | එක caller කෙනෙක්ගේ allowance එක: token ගාණක් සහ අන්තිමට update කරපු වෙලාව. Capacity 5, තත්පර 2 කට එක token එකක් ආපහු.                                                         |
| How it works      | On each request the limiter adds the tokens earned since the last update (never more than 5), then takes one if there is one. No token means 429. Nothing ticks in the background. | හැම request එකකදීම limiter එක අන්තිම update එකට පස්සේ ලැබුණු tokens එකතු කරනවා (5 ට වඩා කවදාවත් නැහැ), තියෙනවා නම් එකක් ගන්නවා. Token නැත්නම් 429. පිටිපස්සේ කිසිම දෙයක් tick වෙන්නේ නැහැ. |
| Responsibilities  | Allow bursts up to its capacity; Cap the long-run rate                                                                                                                             | Capacity එක වෙනකම් bursts වලට ඉඩ දෙන එක; දිගුකාලීන rate එක සීමා කරන එක                                                                                                     |
| Inputs            | “Take a token” for each request                                                                                                                                                    | හැම request එකකටම “token එකක් ගන්න”                                                                                                                                     |
| Outputs           | Allow, or 429 with the time until the next token                                                                                                                                   | යන්න දෙනවා, නැත්නම් ඊළඟ token එකට තියෙන වෙලාවත් එක්ක 429                                                                                                                    |
| Examples          | app: tokens × 1; bot: empty                                                                                                                                                        | app: tokens × 1; bot: empty                                                                                                                                           |
| Advantages        | Lets normal bursts through; Two numbers per caller                                                                                                                                 | සාමාන්‍ය bursts වලට යන්න දෙනවා; Caller කෙනෙක්ට අංක දෙකයි                                                                                                                  |
| Limitations       | Capacity and rate need tuning per API                                                                                                                                              | API එකට අනුව capacity සහ rate tune කරන්න ඕනේ                                                                                                                            |
| Technologies      | In-memory in the gateway, A hash in Redis                                                                                                                                          |                                                                                                                                                                       |

### Counter store (counter-store)

|                   | English                                                                                                                                                                                 | සිංහල                                                                                                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Shared store                                                                                                                                                                            | Shared store                                                                                                                                                                                          |
| Simple summary    | The shared list on the board that both grown-ups write on.                                                                                                                              | ලොකු දෙන්නම ලියන board එකේ තියෙන share කරන list එක.                                                                                                                                                       |
| Like in real life | Like one notebook at the door that both cashiers write in.                                                                                                                              | Cashiers දෙන්නම ලියන, දොර ළඟ තියෙන එකම notebook එක වගේ.                                                                                                                                                  |
| What it does      | Keeps one count for each caller; Lets only one grown-up write at a time                                                                                                                 | හැම caller කෙනෙක්ටම එක ගාණක් තියාගන්නවා; එක පාරකට ලියන්න දෙන්නේ එක්කෙනෙක්ට විතරයි                                                                                                                                |
| Talks to          | API gateway; Gateway copy                                                                                                                                                               | API gateway; Gateway copy                                                                                                                                                                             |
| Technical summary | An in-memory store (Redis-style) holding the counters and buckets for every gateway copy, updated atomically.                                                                           | හැම gateway copy එකකටම counters සහ buckets තියාගන්න in-memory store එකක් (Redis වගේ), atomic විදිහට update කරනවා.                                                                                          |
| How it works      | Each gateway copy runs one Lua script per request that refills, checks and takes a token in one go, so two copies can’t both take the last token. Keys expire when a caller goes quiet. | හැම gateway copy එකක්ම request එකකට එක Lua script එකක් run කරනවා, ඒකෙන් refill, check සහ take එක පාරටම කරනවා, ඒ නිසා copies දෙකකට අන්තිම token එක දෙපාරක් ගන්න බැහැ. Caller කෙනෙක් නිහඬ වුණාම keys expire වෙනවා. |
| Responsibilities  | Keep one bucket per caller for all copies; Update it atomically; Forget idle callers                                                                                                    | හැම copy එකකටම caller කෙනෙක්ට එක bucket එකක් තියාගන්න එක; ඒක atomic විදිහට update කරන එක; වැඩ නැති callers ව අමතක කරන එක                                                                                     |
| Inputs            | “Take a token” from each gateway copy                                                                                                                                                   | හැම gateway copy එකකින්ම “token එකක් ගන්න”                                                                                                                                                                |
| Outputs           | 1 (allowed) or 0 (rejected)                                                                                                                                                             | 1 (යන්න දෙනවා) හරි 0 (reject)                                                                                                                                                                           |
| Examples          | rl:key_bot_7f3a → 3 tokens                                                                                                                                                              | rl:key_bot_7f3a → tokens 3                                                                                                                                                                            |
| Advantages        | One limit, however many copies                                                                                                                                                          | Copies කීයක් තිබුණත් එක limit එකයි                                                                                                                                                                          |
| Limitations       | An extra round trip per request; The gateways must decide what to do when it is down                                                                                                    | Request එකකට අමතර round trip එකක්; ඒක down වුණාම මොකද කරන්නේ කියලා gateways තීරණය කරන්න ඕනේ                                                                                                                 |
| Technologies      | Redis, Memcached, A rate-limit service                                                                                                                                                  |                                                                                                                                                                                                       |

### Products (products)

|                   | English                                                                                                      | සිංහල                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                              | Backend service                                                                                                   |
| Simple summary    | The slide everyone wants a turn on.                                                                          | හැමෝටම වාරයක් ඕනේ slide එක.                                                                                        |
| Like in real life | Like the one slide in the playground.                                                                        | Playground එකේ තියෙන එකම slide එක වගේ.                                                                             |
| What it does      | Answers with pages of products                                                                               | Products pages වලින් උත්තර දෙනවා                                                                                     |
| Talks to          | API gateway; Gateway copy                                                                                    | API gateway; Gateway copy                                                                                         |
| Technical summary | The backend service the limit protects. It handles about 200 requests a second comfortably.                  | Limit එකෙන් ආරක්ෂා කරන backend service එක. තත්පරයකට requests 200 ක් විතර පහසුවෙන් බලාගන්නවා.                              |
| How it works      | Reads products from its database and answers. Above its capacity, every answer slows down, for every caller. | එයාගේ database එකෙන් products කියවලා උත්තර දෙනවා. Capacity එකට වඩා ආවොත්, හැම උත්තරයක්ම හෙමින් වෙනවා, හැම caller කෙනෙක්ටම. |
| Responsibilities  | Serve product pages                                                                                          | Product pages දෙන එක                                                                                              |
| Inputs            | Allowed requests                                                                                             | අවසර ලැබුණු requests                                                                                                |
| Outputs           | Pages of products                                                                                            | Products pages                                                                                                    |
| Examples          | GET /products?page=3 → 200                                                                                   | GET /products?page=3 → 200                                                                                        |
| Advantages        | Never sees the requests the gateway rejects                                                                  | Gateway එක reject කරන requests කවදාවත් දකින්නේ නැහැ                                                                  |
| Limitations       | Has a fixed capacity                                                                                         | Capacity එක ස්ථාවරයි                                                                                                |
| Technologies      | Any web framework, A database                                                                                |                                                                                                                   |

## Words to know

| Term                   | English                                                                                                                          | සිංහල                                                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Capacity               | How much work a service can do at once before it slows down: threads, connections, CPU.                                          | Service එකක් හෙමින් වෙන්න කලින් එක පාර කරන්න පුළුවන් වැඩ ප්‍රමාණය: threads, connections, CPU.                                               |
| Noisy neighbour        | One caller using so much of a shared service that everyone else slows down.                                                      | එක caller කෙනෙක් share කරන service එකක් ගොඩක් පාවිච්චි කරන නිසා අනිත් හැමෝම හෙමින් වෙන එක.                                                  |
| Rate limit             | A cap on how many requests a caller may make in a period of time.                                                                | Caller කෙනෙක්ට යම් කාලයක් ඇතුළත කරන්න පුළුවන් requests ගාණට තියෙන සීමාව.                                                                   |
| Rate-limit key         | What the limiter counts by: an API key, a user ID or an IP address, or a mix of them.                                            | Limiter එක ගණන් කරන්නේ මොකෙන්ද කියන එක: API key එකක්, user ID එකක්, IP address එකක්, නැත්නම් ඒවා එකතු කරලා.                                |
| 429 Too Many Requests  | The HTTP status for “this caller sent too many requests”; try again later.                                                       | “මේ caller ගොඩක් requests යැව්වා” කියන HTTP status එක; පස්සේ ආයෙත් try කරන්න.                                                          |
| Fixed window           | Counting requests per caller in fixed periods (say 10 seconds); the count starts again at zero when a new period begins.         | ස්ථාවර කාල කොටස් වලට (උදාහරණයක් විදිහට තත්පර 10) caller කෙනෙක්ගේ requests ගණන් කරන එක; අලුත් කොටසක් පටන් ගත්තාම ගාණ ආයෙත් බිංදුවෙන් පටන් ගන්නවා.    |
| Counter                | One number per caller (and window) that goes up with every request.                                                              | හැම request එකකටම වැඩි වෙන, caller කෙනෙක්ට (සහ window එකකට) එක අංකයක්.                                                              |
| Window boundary burst  | The full limit at the end of one window and again at the start of the next: twice the limit in a moment.                         | එක window එකක අගදී මුළු limit එකම, ඊළඟ එකේ මුලදී ආයෙත් මුළු limit එකම: මොහොතකින් limit එක දෙගුණයක්.                                          |
| Sliding window log     | Keeping each request’s time and counting those in the last window’s length. Exact, but stores one entry per request.             | හැම request එකකම වෙලාව තියාගෙන අන්තිම window දිගට ඇතුළත ඒවා ගණන් කරන එක. නිවැරදියි, ඒත් request එකකට එක entry එකක් තියාගන්නවා.                |
| Sliding window counter | Estimating the last window’s count from the current and previous windows, weighting the previous one by how much still overlaps. | දැන් සහ කලින් windows වල ගාණෙන් අන්තිම window එකේ ගාණ estimate කරන එක, කලින් එකට තවමත් overlap වෙන ප්‍රමාණයට බර දීලා.                       |
| Token bucket           | A bucket of tokens per caller: each request takes one, tokens come back at a fixed rate, and the bucket holds only so many.      | Caller කෙනෙක්ට tokens bucket එකක්: හැම request එකක්ම එකක් ගන්නවා, tokens ස්ථාවර වේගයකින් ආපහු එනවා, bucket එකේ තියාගන්න පුළුවන් සීමිත ගාණක් විතරයි. |
| Burst capacity         | How many requests a token bucket lets through at once: its size.                                                                 | Token bucket එකක් එක පාර යන්න දෙන requests ගාණ: ඒකේ ප්‍රමාණය.                                                                       |
| Refill rate            | How fast tokens come back: the long-run rate a caller can keep up.                                                               | Tokens ආපහු එන වේගය: caller කෙනෙක්ට දිගටම පවත්වාගන්න පුළුවන් rate එක.                                                                    |
| Leaky bucket           | Requests queue and leave at a fixed rate, like water from a hole in a bucket; it smooths traffic instead of allowing bursts.     | Requests queue එකකට වැටිලා ස්ථාවර වේගයකින් යනවා, bucket එකක හිලකින් වතුර යනවා වගේ; bursts වලට ඉඩ දෙනවා වෙනුවට traffic සමතලා කරනවා.        |
| Retry-After            | A response header saying how long to wait (seconds, or an HTTP date).                                                            | කොච්චර වෙලා ඉන්න ඕනෙද කියන response header එක (තත්පර, නැත්නම් HTTP date එකක්).                                                          |
| RateLimit headers      | Response headers that tell a client its limit and what is left, so it can slow down before hitting the limit.                    | Client එකට එයාගේ limit එකයි ඉතුරු ප්‍රමාණයයි කියන response headers, ඒ නිසා limit එකට වදින්න කලින් වේගය අඩු කරන්න පුළුවන්.                        |
| Problem details        | A standard JSON shape for HTTP errors (application/problem+json): a title, the status and a detail a person can read.            | HTTP errors වලට standard JSON හැඩයක් (application/problem+json): title එකක්, status එක, මිනිහෙක්ට කියවන්න පුළුවන් detail එකක්.              |
| Shared counter store   | One store (often Redis) where every copy of the gateway keeps its counters, so the limit holds across all of them.               | හැම gateway copy එකක්ම counters තියාගන්න එක store එකක් (ගොඩක් වෙලාවට Redis), ඒ නිසා limit එක හැම copy එකක් පුරාම පවතිනවා.                 |
| Atomic update          | A read-and-change that happens as one step, so nothing else can happen in between.                                               | එක පියවරක් විදිහට වෙන කියවීමක් සහ වෙනස් කිරීමක්, ඒ නිසා මැද්දෙන් වෙන කිසිම දෙයක් වෙන්න බැහැ.                                                       |
| Fail open              | When the limiter’s store is down, allow every request.                                                                           | Limiter එකේ store එක down වුණාම, හැම request එකකටම යන්න දෙන එක.                                                                    |
| Fail closed            | When the limiter’s store is down, reject every request.                                                                          | Limiter එකේ store එක down වුණාම, හැම request එකක්ම reject කරන එක.                                                                  |
| Client-side throttling | The client limiting its own requests: batching, caching, debouncing and capping how many run at once.                            | Client එක තමන්ගේම requests සීමා කරන එක: batching, caching, debouncing, එක පාර run වෙන ගාණ සීමා කරන එක.                              |
| Jitter                 | A small random extra wait, so many clients don’t all come back at the same moment.                                               | පොඩි random අමතර ඉන්න වෙලාවක්, ඒ නිසා clients ගොඩක් එකම මොහොතේ ආපහු එන්නේ නැහැ.                                                         |

## Message captions

| Message              | English                                        | සිංහල                                           |
| -------------------- | ---------------------------------------------- | ---------------------------------------------- |
| get-products-shopper | The Shopper asks for a page of products        | Shopper products page එකක් ඉල්ලනවා               |
| get-products-app     | The Shopper app asks for a page of products    | Shopper app එක products page එකක් ඉල්ලනවා        |
| get-products-bot     | The Scraper bot asks for a page of products    | Scraper bot products page එකක් ඉල්ලනවා           |
| load-more            | The app loads more products                    | App එක තව products load කරනවා                  |
| products-ok          | A page of products                             | Products page එකක්                              |
| too-many-window      | 429: over the limit for this window            | 429: මේ window එකේ limit එක ඉවරයි               |
| too-many             | 429: no token left, with when to try again     | 429: token නැහැ, ආයෙත් try කරන්න පුළුවන් වෙලාවත් එක්ක |
| take-token           | The gateway asks the Counter store for a token | Gateway එක Counter store එකෙන් token එකක් ඉල්ලනවා |
| token-ok             | A token was taken: allow                       | Token එකක් ගත්තා: යන්න දෙනවා                      |
| token-none           | No token left: reject                          | Token ඉතුරු නැහැ: reject කරනවා                   |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                         | සිංහල                           |
| --------------- | ------------------------------- | ------------------------------ |
| flooded         | 400 req/s · slow                | 400 req/s · හෙමින්               |
| slow-answer     | slow · 2.4 s                    | හෙමින් · 2.4 s                   |
| steady          | steady                          | සන්සුන්                           |
| fast-answer     | 200 OK · 90 ms                  | 200 OK · 90 ms                 |
| bot-count       | bot: {count} of 5               | bot: 5 න් {count}               |
| rejected        | 429 × {count}                   | 429 × {count}                  |
| window-count    | bot: {count} of 5 this window   | මේ window එකේ bot: 5 න් {count} |
| new-window      | new window · bot: {count} of 5  | අලුත් window · bot: 5 න් {count}  |
| last-second     | last second · bot: {count} of 5 | අන්තිම තත්පරේ · bot 5 න් {count}   |
| in-a-second     | {count} in about 1 s            | තත්පරයකින් විතර {count}            |
| twice-the-limit | 10 in 1 s · 2× the limit        | 1 s න් 10 · limit එක 2×         |
| app-tokens      | app: tokens × {count}           | app: tokens × {count}          |
| app-empty       | app: empty                      | app: හිස්                        |
| bot-tokens      | bot: tokens × {count}           | bot: tokens × {count}          |
| bot-empty       | bot: empty                      | bot: හිස්                        |
| retry-in        | 429 · Retry-After: 2            | 429 · Retry-After: 2           |
| shared          | one bucket · both copies        | එක bucket · copies දෙකටම       |
| bot-requests    | from the bot × {count}          | bot ගෙන් × {count}              |
| notice          | Busy, trying again in 2 s       | Busy, තත්පර 2 කින් ආයෙත්           |
| loaded          | 200 OK · loaded                 | 200 OK · load වුණා              |
| wasted-checks   | wasted checks × {count}         | නිකම් checks × {count}           |
| loaded-after    | loaded after 429 × {count}      | 429 × {count} ට පස්සේ load වුණා  |
| allowed         | allowed × {count}               | යන්න දුන්නා × {count}             |
