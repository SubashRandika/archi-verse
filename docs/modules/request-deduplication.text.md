# Request Deduplication module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/request-deduplication/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [request-deduplication.md](request-deduplication.md).

---

## Main path

## The same request, many times · එකම request එක, ගොඩක් පාරවල්

### 1. Three components, three requests · Components තුනක්, requests තුනක්

**Watch:** The page loads. The Header, the Cart badge and the Account menu each ask for /me. The Query cache is off, so three requests reach the API and three queries reach the Products DB.

**බලන්න:** Page එක load වෙනවා. Header, Cart badge සහ Account menu එක එකක් /me ඉල්ලනවා. Query cache එක off, ඒ නිසා requests තුනක් API එකටත්, queries තුනක් Products DB එකටත් යනවා.

#### Beginner

**In simple words**

Three children want to know what’s for dinner. Each one runs to the kitchen and asks.

The cook stops cooking three times to give the same answer three times.

**Like in real life**

Three people in one house each phone the same pizza shop to ask when the pizza will arrive.

**සරලව කිව්වොත්**

ළමයි තුන්දෙනෙක්ට රෑට කන්නේ මොනවද කියලා දැනගන්න ඕනේ. එක එක්කෙනා කුස්සියට දුවලා අහනවා.

කෝකියාට එකම උත්තරේ තුන් පාරක් දෙන්න, තුන් පාරක් උයන එක නවත්වන්න වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක ගෙදර ඉන්න තුන්දෙනෙක් pizza එක එන්නේ කීයටද කියලා අහන්න එකම pizza shop එකට වෙන වෙනම call කරනවා.

#### Advanced

**How it works**

Components are built to be independent: each declares the data it needs and fetches it itself, often in an effect. That keeps them reusable, but on one page, three components that need /me send three identical requests.

The server does the same work three times. The browser spends connections and bandwidth, and the page waits for the slowest of the three.

**Example**

_The network panel on page load_

```
Name   Method  Status  Initiator            Time
me     GET     200     Header.tsx:12        182 ms
me     GET     200     CartBadge.tsx:9      190 ms
me     GET     200     AccountMenu.tsx:15   201 ms
```

**මෙය වැඩ කරන හැටි**

Components හදන්නේ තනියම වැඩ කරන්න: හැම එකක්ම තමන්ට ඕනේ data කියලා, ඒක තමන්ම fetch කරනවා, ගොඩක් වෙලාවට effect එකක් ඇතුළේ. ඒ නිසා ඒවා ආයෙත් පාවිච්චි කරන්න ලේසියි, ඒත් එක page එකක /me ඕනේ components තුනක් එකම වගේ requests තුනක් යවනවා.

Server එක එකම වැඩේ තුන් පාරක් කරනවා. Browser එක connections සහ bandwidth වැය කරනවා, page එක තුනෙන් හෙමින්ම එන එක එනකම් ඉන්නවා.

**උදාහරණය**

_Page එක load වෙද්දී network panel එක_

```
Name   Method  Status  Initiator            Time
me     GET     200     Header.tsx:12        182 ms
me     GET     200     CartBadge.tsx:9      190 ms
me     GET     200     AccountMenu.tsx:15   201 ms
```

_Words to know:_ Duplicate request, Network panel · _Message:_ A component asks for the signed-in shopper's data

---

### 2. Why it happens · ඇයි මෙහෙම වෙන්නේ

**Watch:** The same page in development. StrictMode runs every effect twice, so six requests leave in two quick waves, and the Products DB counts six queries.

**බලන්න:** Development වල එකම page එක. StrictMode හැම effect එකක්ම දෙපාරක් run කරනවා, ඒ නිසා requests හයක් ඉක්මන් රැළි දෙකකින් යනවා, Products DB එක queries හයක් ගණන් කරනවා.

#### Beginner

**In simple words**

The children ask more often than you’d think. While the house is being checked, every child asks twice, just to make sure.

Now the cook answers six times.

**Like in real life**

Everybody in a group chat asks “what time do we meet?”, and some ask twice.

**සරලව කිව්වොත්**

ළමයි ඔයා හිතනවට වඩා වැඩිපුර අහනවා. ගෙදර check කරන අතරේ, හැම ළමයෙක්ම sure කරගන්න දෙපාරක් අහනවා.

දැන් කෝකියා හය පාරක් උත්තර දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Group chat එකක හැමෝම “කීයටද හම්බවෙන්නේ?” කියලා අහනවා, සමහරු දෙපාරක් අහනවා.

#### Advanced

**How it works**

Duplicates have several everyday sources:

- **Co-located data fetching:** every component that needs /me fetches it.
- **StrictMode in development:** React mounts, unmounts and mounts each component again, so every effect runs twice. This finds effects that don’t clean up; it does not happen in production.
- **The same component mounted twice:** for example, a menu in the header and in a drawer.
- **Refetch triggers:** focusing the window, reconnecting and remounting all refetch at the same moment.

Moving the fetch to a parent and passing data down removes duplicates, but couples components to their parents. The usual fix keeps components independent and puts a shared data layer between them and the network.

**Example**

_Fetching in an effect_

```
function Header() {
  const [me, setMe] = useState<Me>();
  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then(setMe); // runs twice under StrictMode
  }, []);
  return <header>Hi, {me?.name}</header>;
}
```

**මෙය වැඩ කරන හැටි**

Duplicates එන්න එදිනෙදා හේතු කීපයක් තියෙනවා:

- **Co-located data fetching:** /me ඕනේ හැම component එකක්ම ඒක fetch කරනවා.
- **Development වල StrictMode:** React හැම component එකක්ම mount කරලා, unmount කරලා, ආයෙත් mount කරනවා, ඒ නිසා හැම effect එකක්ම දෙපාරක් run වෙනවා. Clean up නොකරන effects හොයාගන්න ඒක උදව් වෙනවා; production වල මෙහෙම වෙන්නේ නැහැ.
- **එකම component එක දෙපාරක් mount වෙන එක:** උදාහරණයක් විදිහට, header එකෙයි drawer එකෙයි තියෙන menu එකක්.
- **Refetch triggers:** Window එක focus කරනකොට, ආයෙත් connect වෙනකොට, remount වෙනකොට හැමෝම එකම මොහොතේ refetch කරනවා.

Fetch එක parent කෙනෙක්ට අරන් data පහළට යැව්වොත් duplicates නැති වෙනවා, ඒත් components ඒවගේ parents එක්ක බැඳෙනවා. සාමාන්‍ය විසඳුම components තනියම තියලා, ඒවයි network එකයි අතරට shared data layer එකක් දාන එක.

**උදාහරණය**

_Effect එකක් ඇතුළේ fetch කරන එක_

```
function Header() {
  const [me, setMe] = useState<Me>();
  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then(setMe); // runs twice under StrictMode
  }, []);
  return <header>Hi, {me?.name}</header>;
}
```

_Words to know:_ StrictMode, Co-located data fetching · _Message:_ A component asks for the signed-in shopper's data

---

## Collapse in the browser · Browser එකේදී එකතු කරනවා

### 3. One request in flight · එක request එකයි යන්නේ

**Watch:** The Query cache is on. The first ask starts one request; the next two wait for it (“1 in flight · 3 waiting”). One answer comes back and all three components get it.

**බලන්න:** Query cache එක on. මුලින්ම අහන එක request එකක් පටන් ගන්නවා; ඊළඟ දෙක ඒකට බලාගෙන ඉන්නවා (“1 in flight · 3 බලාගෙන”). එක උත්තරයක් ආපහු එනවා, components තුනටම ඒක ලැබෙනවා.

#### Beginner

**In simple words**

Now there is a helper at the kitchen door. The first child asks, and the helper goes to the cook.

When the other two children come, the helper says “I’m already asking, wait with me”. The cook answers once, and the helper tells all three.

**Like in real life**

One person phones the pizza shop and tells the whole house.

**සරලව කිව්වොත්**

දැන් කුස්සියේ දොරේ උදව්කාරයෙක් ඉන්නවා. පළවෙනි ළමයා අහනවා, උදව්කාරයා කෝකියා ළඟට යනවා.

අනිත් ළමයි දෙන්නා එනකොට උදව්කාරයා කියනවා “මම දැනටමත් අහනවා, මාත් එක්ක ඉන්න”. කෝකියා එක පාරක් උත්තර දෙනවා, උදව්කාරයා තුන්දෙනාටම කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක කෙනෙක් pizza shop එකට call කරලා මුළු ගෙදරටම කියනවා.

#### Advanced

**How it works**

The data layer keeps a map of in-flight requests by key. The first caller creates the request and stores its promise under the key; later callers with the same key get the same promise. When the promise settles, the entry is removed, so the next call starts a new request.

TanStack Query does this for every useQuery with the same queryKey: one fetch, and every component observing the query re-renders when it settles.

**Example**

_TanStack Query_

```
const useMe = () =>
  useQuery({ queryKey: ["me"], queryFn: () => fetch("/api/me").then((r) => r.json()) });
// Header, CartBadge and AccountMenu all call useMe(): one request.
```

_The same idea by hand_

```
const inFlight = new Map<string, Promise<unknown>>();

export function dedupedFetch<T>(url: string): Promise<T> {
  const existing = inFlight.get(url);
  if (existing) return existing as Promise<T>;
  const request = fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json() as Promise<T>;
    })
    .finally(() => inFlight.delete(url));
  inFlight.set(url, request);
  return request;
}
```

**මෙය වැඩ කරන හැටි**

Data layer එක key එකෙන් in-flight requests map එකක් තියාගන්නවා. මුලින්ම call කරන කෙනා request එක හදලා ඒකේ promise එක key එක යටතේ තියනවා; එකම key එකෙන් පස්සේ එන අයට එකම promise එක ලැබෙනවා. Promise එක ඉවර වුණාම entry එක අයින් කරනවා, ඒ නිසා ඊළඟ call එක අලුත් request එකක් පටන් ගන්නවා.

TanStack Query එකම queryKey එක තියෙන හැම useQuery එකකටම මේක කරනවා: එක fetch එකයි, query එක observe කරන හැම component එකක්ම ඒක ඉවර වුණාම re-render වෙනවා.

**උදාහරණය**

_TanStack Query_

```
const useMe = () =>
  useQuery({ queryKey: ["me"], queryFn: () => fetch("/api/me").then((r) => r.json()) });
// Header, CartBadge and AccountMenu all call useMe(): one request.
```

_එකම අදහස අතින් ලියලා_

```
const inFlight = new Map<string, Promise<unknown>>();

export function dedupedFetch<T>(url: string): Promise<T> {
  const existing = inFlight.get(url);
  if (existing) return existing as Promise<T>;
  const request = fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json() as Promise<T>;
    })
    .finally(() => inFlight.delete(url));
  inFlight.set(url, request);
  return request;
}
```

_Words to know:_ Request deduplication, In-flight request, Query key, Shared promise · _Message:_ A component asks for the signed-in shopper's data

---

### 4. Deduplication vs caching · Deduplication සහ caching අතර වෙනස

**Watch:** One shared request, then the answer is kept as fresh for 30 s. At +10 s the Account menu opens again and gets the answer with no request. At +40 s it is stale, so one request goes out.

**බලන්න:** එක shared request එකක්, ඊට පස්සේ උත්තරේ තත්පර 30ක් fresh විදිහට තියාගන්නවා. +10 s එකේදී Account menu එක ආයෙත් ඇරෙනවා, request එකක් නැතුව උත්තරේ ලැබෙනවා. +40 s එකේදී ඒක stale, ඒ නිසා එක request එකක් යනවා.

#### Beginner

**In simple words**

The helper shares one question while it’s being asked.

After that, the helper can also write the answer on a board for a while: “dinner is rice, at 7”. Children who come later read the board instead of asking. When the board is old, the helper asks again.

**Like in real life**

A sign on the shop door saying “back at 2 pm”, so nobody has to call.

**සරලව කිව්වොත්**

උදව්කාරයා ප්‍රශ්නයක් අහන ගමන් ඉන්නකොට විතරයි ඒක share කරන්නේ.

ඊට පස්සේ උදව්කාරයාට උත්තරේ ටික වෙලාවකට board එකක ලියන්නත් පුළුවන්: “රෑට බත්, 7ට”. පස්සේ එන ළමයි අහනවා වෙනුවට board එක කියවනවා. Board එක පරණ වුණාම උදව්කාරයා ආයෙත් අහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“2ට ආපහු එනවා” කියලා කඩේ දොරේ තියෙන sign එකක්, ඒ නිසා කාටවත් call කරන්න ඕනේ නැහැ.

#### Advanced

**How it works**

Deduplication only shares a request while it is in flight. Caching keeps the answer afterwards. The two are separate settings:

- **TanStack Query:** in-flight sharing is always on. staleTime (default 0) says how long an answer stays fresh; while it’s fresh, callers get the cached data and no request is sent.
- **SWR:** dedupingInterval (default 2 seconds) also skips new requests for a key that fetched within the window.
- **Next.js:** during one server render, fetch calls with the same URL and options are made once (request memoization); React’s cache() does the same for other functions. It lasts for one render only.

Caches are a topic of their own, covered in the Caching category.

**Example**

_Fresh for 30 seconds_

```
useQuery({ queryKey: ["me"], queryFn: getMe, staleTime: 30_000 });
// 0 s   three components → 1 request
// 10 s  menu reopens     → cached, no request
// 40 s  menu reopens     → stale: 1 request
```

**මෙය වැඩ කරන හැටි**

Deduplication request එකක් share කරන්නේ ඒක in flight ඉන්නකොට විතරයි. Caching උත්තරේ ඊට පස්සෙත් තියාගන්නවා. මේ දෙක වෙනම settings:

- **TanStack Query:** in-flight sharing හැම වෙලාවෙම on. staleTime (default 0) උත්තරයක් කොච්චර වෙලා fresh ද කියනවා; fresh කාලේ අහන අයට cache කරපු data ලැබෙනවා, request එකක් යන්නේ නැහැ.
- **SWR:** dedupingInterval (default තත්පර 2) ඒ කාලය ඇතුළත fetch කරපු key එකකට අලුත් requests යවන්නෙත් නැහැ.
- **Next.js:** එක server render එකක් ඇතුළේ, එකම URL එකයි options ටිකයි තියෙන fetch calls යවන්නේ එක පාරයි (request memoization); React’s cache() අනිත් functions වලට ඒ දේම කරනවා. ඒක තියෙන්නේ එක render එකකට විතරයි.

Caches කියන්නේ වෙනම මාතෘකාවක්, Caching category එකේ ඒ ගැන තියෙනවා.

**උදාහරණය**

_තත්පර 30ක් fresh_

```
useQuery({ queryKey: ["me"], queryFn: getMe, staleTime: 30_000 });
// 0 s   three components → 1 request
// 10 s  menu reopens     → cached, no request
// 40 s  menu reopens     → stale: 1 request
```

_Words to know:_ Cache, Stale time, Deduping interval, Request memoization · _Message:_ Fresh in the Query cache: no request

---

### 5. What’s safe to share · Share කරන්න පුළුවන් මොනවද

**Watch:** The Cart badge adds a tea kettle twice: both POST requests go through (“POST · not shared”), and the cart has two. Then the Query cache shows the full key: ['me', 'en'].

**බලන්න:** Cart badge එක tea kettle එකක් දෙපාරක් එකතු කරනවා: POST requests දෙකම යනවා (“POST · share කරන්නේ නැහැ”), cart එකේ දෙකක් තියෙනවා. ඊට පස්සේ Query cache එක සම්පූර්ණ key එක පෙන්නනවා: ['me', 'en'].

#### Beginner

**In simple words**

The helper only shares questions, like “what’s for dinner?”. It never shares jobs, like “please put an apple in my lunchbox”. If two children ask for an apple, each gets an apple.

The helper also listens to the whole question. “What’s for dinner?” and “what’s for dinner, in Sinhala?” need different answers.

**Like in real life**

Two people ordering the same coffee get two coffees.

**සරලව කිව්වොත්**

උදව්කාරයා share කරන්නේ “රෑට මොනවද?” වගේ ප්‍රශ්න විතරයි. “මගේ lunch box එකට ඇපල් ගෙඩියක් දාන්න” වගේ වැඩ කවදාවත් share කරන්නේ නැහැ. ළමයි දෙන්නෙක් ඇපල් ඉල්ලුවොත්, දෙන්නටම ඇපල් එක ගානේ ලැබෙනවා.

උදව්කාරයා මුළු ප්‍රශ්නෙම අහගන්නවා. “රෑට මොනවද?” සහ “රෑට මොනවද, සිංහලෙන්?” කියන දෙකට වෙනස් උත්තර ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම coffee එක order කරන දෙන්නෙක්ට coffee දෙකක් ලැබෙනවා.

#### Advanced

**How it works**

Share only reads. A GET asks for the current state, so one answer serves every asker. A POST creates something: two adds to the cart mean two items, and quietly merging them would lose a user’s action. Making repeated writes safe is the job of idempotency keys (see the Idempotency module). TanStack Query never deduplicates mutations.

The key must include everything that changes the answer:

- the URL and its parameters;
- the signed-in user (clear the cache on logout);
- the language and currency;
- any header the server varies on.

A key that is too broad gives one caller another caller’s answer. A key that is too narrow only costs a few extra requests.

**Example**

_A complete key_

```
const { locale } = useLocale();
useQuery({
  queryKey: ["me", locale],
  queryFn: () =>
    fetch("/api/me", { headers: { "Accept-Language": locale } }).then((r) => r.json()),
});
```

**මෙය වැඩ කරන හැටි**

Share කරන්න reads විතරයි. GET එකක් අහන්නේ දැන් තියෙන තත්ත්වය, ඒ නිසා එක උත්තරයක් අහන හැමෝටම ඇති. POST එකක් දෙයක් හදනවා: cart එකට දෙපාරක් එකතු කළොත් items දෙකයි, ඒවා නිශ්ශබ්දව එකතු කළොත් user ගේ ක්‍රියාවක් නැති වෙනවා. නැවත නැවත එන writes ආරක්ෂිත කරන්නේ idempotency keys (Idempotency module එක බලන්න). TanStack Query කවදාවත් mutations deduplicate කරන්නේ නැහැ.

උත්තරේ වෙනස් කරන හැම දෙයක්ම key එකේ තියෙන්න ඕනේ:

- URL එකයි ඒකේ parameters ටිකයි;
- sign in වෙලා ඉන්න user (logout වෙද්දී cache එක clear කරන්න);
- භාෂාව සහ currency එක;
- server එක vary කරන ඕනෑම header එකක්.

ඕනෑවට වඩා පළල key එකක් එක caller කෙනෙක්ට තව කෙනෙක්ගේ උත්තරේ දෙනවා. ඕනෑවට වඩා පටු key එකකින් වෙන්නේ requests කීපයක් වැඩිපුර යන එක විතරයි.

**උදාහරණය**

_සම්පූර්ණ key එකක්_

```
const { locale } = useLocale();
useQuery({
  queryKey: ["me", locale],
  queryFn: () =>
    fetch("/api/me", { headers: { "Accept-Language": locale } }).then((r) => r.json()),
});
```

_Words to know:_ Safe methods, Mutation, Cache key · _Message:_ The Cart badge adds a tea kettle

---

## Collapse on the server · Server එකේදී එකතු කරනවා

### 6. Everyone at once · හැමෝම එකපාරට

**Watch:** The sale starts and product 42 has expired from the Product cache. 100 shoppers ask at once; every request misses and queries the Products DB, which slows down.

**බලන්න:** Sale එක පටන් ගන්නවා, product 42 Product cache එකෙන් expire වෙලා. Shoppers සීය දෙනෙක් එකපාර අහනවා; හැම request එකක්ම miss වෙලා Products DB එකෙන් query කරනවා, ඒක හෙමින් යනවා.

#### Beginner

**In simple words**

The board said “dinner is rice”, but the board got wiped.

Right then, a hundred hungry children come in. None of them can read the board, so all hundred run to the cook. The cook can’t cook at all.

**Like in real life**

A shop opens its doors for a sale, and everyone runs to the same shelf.

**සරලව කිව්වොත්**

Board එකේ “රෑට බත්” කියලා තිබ්බා, ඒත් board එක මැකුණා.

හරියටම ඒ වෙලාවේ බඩගිනි ළමයි සීයක් එනවා. කාටවත් board එක කියවන්න බැහැ, ඒ නිසා සීයම කෝකියා ළඟට දුවනවා. කෝකියාට උයන්නම බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩයක් sale එකකට දොර අරිනවා, හැමෝම එකම රාක්කෙට දුවනවා.

#### Advanced

**How it works**

A cache stampede (also called a dog-pile or a thundering herd) happens when a popular cache entry expires and many requests miss at the same moment. Each one does the expensive work: here, 100 identical database queries for one row.

The database slows down, so the work takes longer, so even more requests miss. The Retry module showed the same herd effect from synchronised retries. Browser deduplication doesn’t help: the 100 requests come from 100 different browsers.

**Example**

_The database log in the first second_

```
12:00:00.004  SELECT * FROM products WHERE id = 42   (shopper B)
12:00:00.005  SELECT * FROM products WHERE id = 42   (shopper C)
…  98 more  …
12:00:00.911  SELECT * FROM products WHERE id = 42   p95: 840 ms
```

**මෙය වැඩ කරන හැටි**

Cache stampede එකක් (dog-pile නැත්නම් thundering herd කියලත් කියනවා) වෙන්නේ ජනප්‍රිය cache entry එකක් expire වෙලා requests ගොඩක් එකම මොහොතේ miss වුණාම. හැම එකක්ම වියදම් වැඩි වැඩේ කරනවා: මෙතනදී, එක row එකකට එකම වගේ database queries සීයක්.

Database එක හෙමින් යනවා, ඒ නිසා වැඩේට වැඩි වෙලාවක් යනවා, ඒ නිසා තවත් requests miss වෙනවා. Retry module එකේ එකට එන retries නිසා ඒ herd effect එකම පෙන්නුවා. Browser deduplication මෙතනට උදව් වෙන්නේ නැහැ: requests සීය එන්නේ වෙනස් browsers සීයකින්.

**උදාහරණය**

_පළවෙනි තත්පරේ database log එක_

```
12:00:00.004  SELECT * FROM products WHERE id = 42   (shopper B)
12:00:00.005  SELECT * FROM products WHERE id = 42   (shopper C)
…  98 more  …
12:00:00.911  SELECT * FROM products WHERE id = 42   p95: 840 ms
```

_Words to know:_ Cache stampede, Thundering herd · _Message:_ The API reads product 42

---

### 7. Request coalescing · Request coalescing

**Watch:** The same crowd. The first request loads product 42; the others wait at the API (“1 query · 99 waiting”). One answer fills the Product cache and goes back to everyone.

**බලන්න:** එකම සෙනඟ. පළවෙනි request එක product 42 load කරනවා; අනිත් අය API එකේ බලාගෙන ඉන්නවා (“query 1 · 99 බලාගෙන”). එක උත්තරයක් Product cache එක පුරවලා හැමෝටම ආපහු යනවා.

#### Beginner

**In simple words**

This time a helper stands at the kitchen door. The first child goes in. The other 99 are told “wait here, they’re already asking”.

The cook answers once, the helper writes it on the board, and everyone gets the same answer.

**Like in real life**

A tour guide asks the museum desk once and tells the whole group.

**සරලව කිව්වොත්**

මේ පාර කුස්සියේ දොරේ උදව්කාරයෙක් ඉන්නවා. පළවෙනි ළමයා ඇතුළට යනවා. අනිත් 99 දෙනාට කියනවා “මෙතන ඉන්න, දැනටමත් අහනවා”.

කෝකියා එක පාරක් උත්තර දෙනවා, උදව්කාරයා ඒක board එකේ ලියනවා, හැමෝටම එකම උත්තරේ ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tour guide කෙනෙක් museum desk එකෙන් එක පාරක් අහලා මුළු group එකටම කියනවා.

#### Advanced

**How it works**

Request coalescing is deduplication on the server: concurrent requests for the same key wait for one in-flight load and share its result. N misses become one query, at the cost of the waiting callers’ latency.

- **In code:** Go’s golang.org/x/sync/singleflight (group.Do(key, fn)), or a map of promises like step 3’s in Node.js.
- **In a proxy:** Nginx’s proxy_cache_lock lets one request fill a cache entry while the others wait (up to proxy_cache_lock_timeout, 5 s by default); proxy_cache_use_stale updating serves the old answer while it refreshes.
- **At the CDN:** request collapsing (Fastly, Varnish, Cloudflare) sends one request per object to the origin.

Coalescing works within one process or one cache node. Across many servers, each one still sends its own query, unless a distributed lock or early refresh is added.

**Example**

_Go_

```
var group singleflight.Group

func product(id string) (Product, error) {
    v, err, _ := group.Do("product:"+id, func() (any, error) {
        p, err := db.LoadProduct(context.Background(), id)
        if err == nil {
            cache.Set("product:"+id, p, 60*time.Second)
        }
        return p, err
    })
    if err != nil {
        return Product{}, err
    }
    return v.(Product), nil
}
```

**මෙය වැඩ කරන හැටි**

Request coalescing කියන්නේ server එකේ deduplication: එකම key එකට එකම වෙලාවේ එන requests එක in-flight load එකක් එනකම් ඉඳලා ඒකේ result එක share කරගන්නවා. Misses N එකක් query එකක් වෙනවා, බලාගෙන ඉන්න අයගේ latency එක ටිකක් වැඩි වෙන එක තමයි මිල.

- **Code එකේ:** Go’s golang.org/x/sync/singleflight (group.Do(key, fn)), නැත්නම් Node.js වල 3 වෙනි step එකේ වගේ promises map එකක්.
- **Proxy එකක:** Nginx’s proxy_cache_lock එක request එකකට cache entry එකක් පුරවන්න ඉඩ දෙනවා, අනිත් අය බලාගෙන ඉන්නවා (proxy_cache_lock_timeout එක වෙනකම්, default තත්පර 5); proxy_cache_use_stale updating අලුත් කරන අතරේ පරණ උත්තරේ දෙනවා.
- **CDN එකේ:** request collapsing (Fastly, Varnish, Cloudflare) object එකකට origin එකට එක request එකයි යවන්නේ.

Coalescing වැඩ කරන්නේ එක process එකක් හරි එක cache node එකක් හරි ඇතුළේ. Servers ගොඩක් හරහා, distributed lock එකක් හරි early refresh එකක් හරි නැත්නම්, හැම එකක්ම තමන්ගේම query එක යවනවා.

**උදාහරණය**

_Go_

```
var group singleflight.Group

func product(id string) (Product, error) {
    v, err, _ := group.Do("product:"+id, func() (any, error) {
        p, err := db.LoadProduct(context.Background(), id)
        if err == nil {
            cache.Set("product:"+id, p, 60*time.Second)
        }
        return p, err
    })
    if err != nil {
        return Product{}, err
    }
    return v.(Product), nil
}
```

_Words to know:_ Request coalescing, singleflight, Cache lock, Request collapsing · _Message:_ The API reads product 42

---

### 8. Errors and cancelling · Errors සහ cancel කරන එක

**Watch:** First, the one shared query fails and all 100 shoppers get the error. Then, in the browser, the Account menu closes while /me is in flight: the request carries on for the other two.

**බලන්න:** මුලින්ම, share කරපු එකම query එක fail වෙනවා, shoppers සීයටම error එක ලැබෙනවා. ඊට පස්සේ browser එකේදී, /me in flight ඉන්නකොට Account menu එක වැහෙනවා: request එක අනිත් දෙන්නා වෙනුවෙන් දිගටම යනවා.

#### Beginner

**In simple words**

When everyone waits for one answer, everyone also gets the bad news together. If the cook says “the rice burned”, all hundred children hear it.

If one child gets bored and leaves, the helper keeps asking for the others. The helper only stops asking when nobody is waiting any more.

**Like in real life**

When a train is cancelled, everyone waiting on the platform hears the same announcement.

**සරලව කිව්වොත්**

හැමෝම එක උත්තරයකට බලාගෙන ඉන්නකොට, නරක ආරංචියත් හැමෝටම එකට එනවා. කෝකියා “බත් පිච්චුණා” කිව්වොත්, ළමයි සීයටම ඒක ඇහෙනවා.

එක ළමයෙක් කම්මැලි වෙලා ගියොත්, උදව්කාරයා අනිත් අය වෙනුවෙන් දිගටම අහනවා. උදව්කාරයා අහන එක නවත්වන්නේ කවුරුත් බලාගෙන නැති වුණාම විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Train එකක් cancel වුණාම, platform එකේ බලාගෙන ඉන්න හැමෝටම එකම announcement එක ඇහෙනවා.

#### Advanced

**How it works**

Errors are shared too. Every waiting caller receives the failure, so a coalesced load must not cache its error for long, and retries should also be coalesced (see “The shared request fails”). Without that, a retry storm follows.

Cancelling is reference counted. A shared request has many owners: when one caller goes away, the request continues for the others, and it is aborted only when no one is waiting. TanStack Query does this when the queryFn passes on its signal: the query is cancelled once its last observer unsubscribes.

On the server, don’t run the shared work with the first caller’s context: if that caller disconnects, everyone’s query is cancelled. Use a detached context (context.WithoutCancel in Go 1.21+) or a timeout of its own.

**Example**

_Cancelling only when no one is left_

```
useQuery({
  queryKey: ["me", locale],
  queryFn: ({ signal }) => fetch("/api/me", { signal }).then((r) => r.json()),
});
// AccountMenu unmounts → Header and CartBadge still observe → the fetch continues
// all three unmount     → no observers → the signal aborts the fetch
```

**මෙය වැඩ කරන හැටි**

Errors ත් share වෙනවා. බලාගෙන ඉන්න හැම caller කෙනෙක්ටම failure එක ලැබෙනවා, ඒ නිසා coalesce කරපු load එකක් ඒකේ error එක ගොඩක් වෙලා cache කරන්න හොඳ නැහැ, retries ත් coalesce කරන්න ඕනේ (“Shared request එක fail වෙනවා” බලන්න). නැත්නම් retry storm එකක් එනවා.

Cancel කරන එක reference counted. Shared request එකකට අයිතිකාරයෝ ගොඩක් ඉන්නවා: එක caller කෙනෙක් ගියාම request එක අනිත් අය වෙනුවෙන් දිගටම යනවා, ඒක abort කරන්නේ කවුරුත් බලාගෙන නැති වුණාම විතරයි. queryFn එක තමන්ගේ signal එක fetch එකට දුන්නොත් TanStack Query මේක කරනවා: අන්තිම observer එක unsubscribe වුණාම query එක cancel වෙනවා.

Server එකේදී, share කරන වැඩේ පළවෙනි caller ගේ context එකෙන් run කරන්න එපා: ඒ caller disconnect වුණොත්, හැමෝගෙම query එක cancel වෙනවා. වෙන් කරපු context එකක් (Go 1.21+ වල context.WithoutCancel) හරි තමන්ගේම timeout එකක් හරි පාවිච්චි කරන්න.

**උදාහරණය**

_කවුරුත් නැති වුණාම විතරක් cancel කරන එක_

```
useQuery({
  queryKey: ["me", locale],
  queryFn: ({ signal }) => fetch("/api/me", { signal }).then((r) => r.json()),
});
// AccountMenu unmounts → Header and CartBadge still observe → the fetch continues
// all three unmount     → no observers → the signal aborts the fetch
```

_Words to know:_ Shared failure, Reference counting, AbortSignal · _Message:_ The shared query times out

---

## Scenarios

## Scenario: The shared request fails · Shared request එක fail වෙනවා

The one shared request gets a 503, so all three components show the error. Then one retry fixes it for all of them.

Share කරපු එකම request එකට 503 එකක් එනවා, ඒ නිසා components තුනේම error එක පේනවා. ඊට පස්සේ එක retry එකකින් තුනටම හරි යනවා.

### 1. One failure, three errors · එක failure එකක්, errors තුනක්

**Watch:** The three components share one request, and the API answers 503. The Query cache passes the error to all three.

**බලන්න:** Components තුන එක request එකක් share කරනවා, API එක 503 කියලා උත්තර දෙනවා. Query cache එක error එක තුන්දෙනාටම දෙනවා.

#### Beginner

**In simple words**

The helper asked once, and the cook said “not now”. So all three children hear “not now” at the same time.

**Like in real life**

One person phones the pizza shop; it’s closed, and the whole house hears it.

**සරලව කිව්වොත්**

උදව්කාරයා එක පාරක් ඇහුවා, කෝකියා කිව්වා “දැන් නෙවෙයි”. ඒ නිසා ළමයි තුන්දෙනාටම එකම වෙලාවේ “දැන් නෙවෙයි” කියලා ඇහෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක කෙනෙක් pizza shop එකට call කරනවා; ඒක වහලා, මුළු ගෙදරටම ඒක ඇහෙනවා.

#### Advanced

**How it works**

The shared promise is rejected, so every caller’s await throws, and every component observing the query shows its error state. That is correct: they asked the same question and got the same answer.

**Example**

_One request, three errors_

```
GET /me  →  503 Service Unavailable   (1 request, 3 components in error)
```

**මෙය වැඩ කරන හැටි**

Shared promise එක reject වෙනවා, ඒ නිසා හැම caller ගේම await එක throw කරනවා, query එක observe කරන හැම component එකක්ම තමන්ගේ error state එක පෙන්නනවා. ඒක හරි: ඒ අය එකම ප්‍රශ්නේ ඇහුවා, එකම උත්තරේ ලැබුණා.

**උදාහරණය**

_එක request එකක්, errors තුනක්_

```
GET /me  →  503 Service Unavailable   (1 request, 3 components in error)
```

_Words to know:_ Shared failure · _Message:_ 503: the API is unavailable

---

### 2. One retry, not three · Retries තුනක් නෙවෙයි, එකයි

**Watch:** After a short wait, the Query cache sends one retry. It succeeds, and all three components get the answer: 2 requests in all, where unshared retries would have sent 6.

**බලන්න:** ටික වෙලාවකට පස්සේ Query cache එක එක retry එකක් යවනවා. ඒක සාර්ථකයි, components තුනටම උත්තරේ ලැබෙනවා: මුළු requests දෙකයි, share නොකළා නම් හයක් යනවා.

#### Beginner

**In simple words**

The helper waits a little and asks once more, for everyone. Without the helper, each child would ask again on their own.

**Like in real life**

One person calls back a few minutes later, not three.

**සරලව කිව්වොත්**

උදව්කාරයා ටිකක් ඉඳලා හැමෝටම වෙනුවෙන් ආයෙත් එක පාරක් අහනවා. උදව්කාරයා නැත්නම්, හැම ළමයෙක්ම තනියම ආයෙත් අහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

විනාඩි කීපයකට පස්සේ ආයෙත් call කරන්නේ එක කෙනෙක්, තුන්දෙනෙක් නෙවෙයි.

#### Advanced

**How it works**

The retry belongs to the query, not to the components, so TanStack Query retries once per key (retry, with exponential backoff, as in the Retry module). If each component retried its own fetch, three failures would become three retries, adding load exactly when the server is struggling.

**Example**

_One retry per key_

```
useQuery({ queryKey: ["me", locale], queryFn: getMe, retry: 1 });
// 1st attempt → 503;  retry after ~1 s → 200;  2 requests in all, 3 components served
```

**මෙය වැඩ කරන හැටි**

Retry එක අයිති query එකට, components වලට නෙවෙයි, ඒ නිසා TanStack Query key එකකට එක පාරයි retry කරන්නේ (retry, exponential backoff එක්ක, Retry module එකේ වගේ). හැම component එකක්ම තමන්ගේ fetch එක retry කළොත්, failures තුනක් retries තුනක් වෙනවා, server එක අමාරුවෙන් ඉන්න වෙලාවෙම load එක වැඩි කරනවා.

**උදාහරණය**

_Key එකකට එක retry එකයි_

```
useQuery({ queryKey: ["me", locale], queryFn: getMe, retry: 1 });
// 1st attempt → 503;  retry after ~1 s → 200;  2 requests in all, 3 components served
```

_Words to know:_ Shared failure, In-flight request · _Message:_ A component asks for the signed-in shopper's data

---

## Scenario: Too broad a key · ඕනෑවට වඩා පළල key එකක්

The key leaves out the language, so the Sinhala page gets the English answer. Then the fix: the language in the key.

Key එකේ භාෂාව නැහැ, ඒ නිසා සිංහල page එකට ඉංග්‍රීසි උත්තරේ එනවා. ඊට පස්සේ විසඳුම: භාෂාවත් key එකට දානවා.

### 1. The wrong language · වැරදි භාෂාව

**Watch:** The English /me is in flight under the key ['me']. The page switches to Sinhala and the Cart badge asks again. Same key, so it gets the English request’s answer: English names.

**බලන්න:** ඉංග්‍රීසි /me එක ['me'] key එක යටතේ in flight. Page එක සිංහලට මාරු වෙනවා, Cart badge එක ආයෙත් අහනවා. Key එක එකමයි, ඒ නිසා ඒකට ඉංග්‍රීසි request එකේ උත්තරේ ලැබෙනවා: ඉංග්‍රීසි නම්.

#### Beginner

**In simple words**

A child asked “what’s for dinner, in Sinhala?”, but the helper only heard “what’s for dinner?”. So the child got the answer in English.

**Like in real life**

You ask a friend to buy the blue one, they only hear “buy one”, and bring the red one.

**සරලව කිව්වොත්**

ළමයෙක් “රෑට මොනවද, සිංහලෙන්?” කියලා ඇහුවා, ඒත් උදව්කාරයාට ඇහුණේ “රෑට මොනවද?” කියලා විතරයි. ඒ නිසා ළමයාට උත්තරේ ලැබුණේ ඉංග්‍රීසියෙන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා යාළුවෙක්ට නිල් එක ගේන්න කියනවා, එයාට ඇහෙන්නේ “එකක් ගේන්න” කියලා විතරයි, එයා රතු එක ගේනවා.

#### Advanced

**How it works**

The request changed (Accept-Language: si) but its key didn’t, so the data layer treated two different requests as one. The same bug with the user left out of the key shows one shopper’s data to another after an account switch, which is far worse.

**Example**

_The language is missing from the key_

```
useQuery({ queryKey: ["me"], queryFn: () => getMe(locale) }); // locale missing from the key
```

**මෙය වැඩ කරන හැටි**

Request එක වෙනස් වුණා (Accept-Language: si), ඒත් ඒකේ key එක වෙනස් වුණේ නැහැ, ඒ නිසා data layer එක වෙනස් requests දෙකක් එකක් විදිහට සැලකුවා. Key එකෙන් user අතෑරුණොත් මේ bug එකම account එකක් මාරු කළාට පස්සේ එක shopper කෙනෙක්ගේ data තව කෙනෙක්ට පෙන්නනවා, ඒක ගොඩක් නරකයි.

**උදාහරණය**

_Key එකේ භාෂාව නැහැ_

```
useQuery({ queryKey: ["me"], queryFn: () => getMe(locale) }); // locale missing from the key
```

_Words to know:_ Cache key, Query key · _Message:_ The Cart badge asks again, in Sinhala

---

### 2. The fix: the language in the key · විසඳුම: භාෂාවත් key එකට

**Watch:** Now the keys are ['me', 'en'] and ['me', 'si']. The Sinhala request goes to the API by itself: two requests, and the Cart badge shows Sinhala names.

**බලන්න:** දැන් keys ['me', 'en'] සහ ['me', 'si']. සිංහල request එක තනියම API එකට යනවා: requests දෙකයි, Cart badge එක සිංහල නම් පෙන්නනවා.

#### Beginner

**In simple words**

Now the helper listens to the whole question, including “in Sinhala”.

**Like in real life**

Your friend writes down “the blue one”, and brings the blue one.

**සරලව කිව්වොත්**

දැන් උදව්කාරයා “සිංහලෙන්” කියන එකත් එක්කම මුළු ප්‍රශ්නෙම අහගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ යාළුවා “නිල් එක” කියලා ලියාගෙන, නිල් එක ගේනවා.

#### Advanced

**How it works**

Put every input of the queryFn into the queryKey. The ESLint rule @tanstack/query/exhaustive-deps checks this for you.

**Example**

_The language in the key_

```
useQuery({ queryKey: ["me", locale], queryFn: () => getMe(locale) });
```

**මෙය වැඩ කරන හැටි**

queryFn එකට යන හැම input එකක්ම queryKey එකට දාන්න. ESLint rule එක @tanstack/query/exhaustive-deps ඔයා වෙනුවෙන් මේක check කරනවා.

**උදාහරණය**

_Key එකේ භාෂාව_

```
useQuery({ queryKey: ["me", locale], queryFn: () => getMe(locale) });
```

_Words to know:_ Cache key · _Message:_ The Cart badge asks again, in Sinhala

---

## Parts of the scene

### Header (header)

|                   | English                                                                                                                                                                                                                                                                   | සිංහල                                                                                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | UI component                                                                                                                                                                                                                                                              | UI component                                                                                                                                                                                                                                           |
| Simple summary    | A part of the shop's page that shows the shopper's name. To do that, it needs to know who you are.                                                                                                                                                                        | කඩේ page එකේ shopper ගේ නම පෙන්නන කොටසක්. ඒකට ඔයා කවුද කියලා දැනගන්න ඕනේ.                                                                                                                                                                                   |
| Like in real life | Like a child asking “what's for dinner?”: it wants the answer, not to cook it.                                                                                                                                                                                            | “රෑට කන්නේ මොනවද?” කියලා අහන ළමයෙක් වගේ: ඒකට ඕනේ උත්තරේ, උයන්න නෙවෙයි.                                                                                                                                                                                       |
| What it does      | Shows the shopper's name; Asks the Query cache for /me; Waits for the answer, then shows it                                                                                                                                                                               | shopper ගේ නම පෙන්නනවා; /me ගැන Query cache එකෙන් අහනවා; උත්තරේ එනකම් ඉඳලා, ඒක පෙන්නනවා                                                                                                                                                                     |
| Talks to          | Query cache                                                                                                                                                                                                                                                               | Query cache                                                                                                                                                                                                                                            |
| Technical summary | An independent React component that shows the shopper's name. It declares its data needs with useMe() instead of fetching on its own.                                                                                                                                     | shopper ගේ නම පෙන්නන, තනියම වැඩ කරන React component එකක්. තමන්ම fetch කරනවා වෙනුවට useMe() එකෙන් තමන්ට ඕනේ data කියනවා.                                                                                                                                        |
| How it works      | It calls useMe(), which observes the query ['me', locale] in the Query cache. If the data is fresh it renders at once; otherwise it shows a loading state until the shared request settles. On the account page it renders at the top, so it is usually the first to ask. | ඒක useMe() call කරනවා, ඒකෙන් Query cache එකේ ['me', locale] query එක observe කරනවා. Data fresh නම් එකපාරටම render වෙනවා; නැත්නම් shared request එක ඉවර වෙනකම් loading state එකක් පෙන්නනවා. Account page එකේ ඒක උඩින්ම render වෙන නිසා, සාමාන්‍යයෙන් මුලින්ම අහන්නේ ඒක. |
| Responsibilities  | Declare the data it needs (a query key); Render loading, error and data states; Stop observing the query when it unmounts                                                                                                                                                 | තමන්ට ඕනේ data එක (query key එකක්) කියනවා; Loading, error සහ data states render කරනවා; Unmount වෙද්දී query එක observe කරන එක නවත්වනවා                                                                                                                       |
| Inputs            | The query's data, status and error                                                                                                                                                                                                                                        | Query එකේ data, status සහ error                                                                                                                                                                                                                        |
| Outputs           | Calls to useMe() (an observer of the query)                                                                                                                                                                                                                               | useMe() calls (query එකේ observer කෙනෙක්)                                                                                                                                                                                                               |
| Examples          | const { data: me } = useMe();                                                                                                                                                                                                                                             | const { data: me } = useMe();                                                                                                                                                                                                                          |
| Advantages        | Stays independent: no prop drilling from a parent; Can be moved or reused without changing how data is fetched                                                                                                                                                            | තනියම වැඩ කරනවා: parent කෙනෙක්ගෙන් props එන්න ඕනේ නැහැ; Data fetch කරන විදිහ වෙනස් නොකර ගෙනියන්නත්, ආයෙත් පාවිච්චි කරන්නත් පුළුවන්                                                                                                                                        |
| Limitations       | Without a shared data layer, every copy sends its own request; Its key must include everything that changes the answer                                                                                                                                                    | Shared data layer එකක් නැත්නම්, හැම copy එකක්ම තමන්ගේම request එකක් යවනවා; උත්තරේ වෙනස් කරන හැම දෙයක්ම එකේ key එකේ තියෙන්න ඕනේ                                                                                                                                    |
| Technologies      | React, TanStack Query's useQuery, SWR's useSWR                                                                                                                                                                                                                            |                                                                                                                                                                                                                                                        |

### Cart badge (cart-badge)

|                   | English                                                                                                                                                                                                                                                                   | සිංහල                                                                                                                                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                                                                                                                                                                              | UI component                                                                                                                                                                                                                                                                       |
| Simple summary    | A part of the shop's page that shows how many items are in the cart, with their names in a dropdown. To do that, it needs to know who you are.                                                                                                                            | කඩේ page එකේ cart එකේ items කීයක් තියෙනවද, dropdown එකක ඒවගේ නම් එක්ක, පෙන්නන කොටසක්. ඒකට ඔයා කවුද කියලා දැනගන්න ඕනේ.                                                                                                                                                                        |
| Like in real life | Like a child asking “what's for dinner?”: it wants the answer, not to cook it.                                                                                                                                                                                            | “රෑට කන්නේ මොනවද?” කියලා අහන ළමයෙක් වගේ: ඒකට ඕනේ උත්තරේ, උයන්න නෙවෙයි.                                                                                                                                                                                                                   |
| What it does      | Shows how many items are in the cart, with their names in a dropdown; Asks the Query cache for /me; Waits for the answer, then shows it                                                                                                                                   | cart එකේ items කීයක් තියෙනවද, dropdown එකක ඒවගේ නම් එක්ක, පෙන්නනවා; /me ගැන Query cache එකෙන් අහනවා; උත්තරේ එනකම් ඉඳලා, ඒක පෙන්නනවා                                                                                                                                                          |
| Talks to          | Query cache                                                                                                                                                                                                                                                               | Query cache                                                                                                                                                                                                                                                                        |
| Technical summary | An independent React component that shows how many items are in the cart, with their names in a dropdown. It declares its data needs with useMe() instead of fetching on its own.                                                                                         | cart එකේ items කීයක් තියෙනවද, dropdown එකක ඒවගේ නම් එක්ක, පෙන්නන, තනියම වැඩ කරන React component එකක්. තමන්ම fetch කරනවා වෙනුවට useMe() එකෙන් තමන්ට ඕනේ data කියනවා.                                                                                                                             |
| How it works      | It calls useMe(), which observes the query ['me', locale] in the Query cache. If the data is fresh it renders at once; otherwise it shows a loading state until the shared request settles. It also adds items with a mutation (POST /cart/items), which is never shared. | ඒක useMe() call කරනවා, ඒකෙන් Query cache එකේ ['me', locale] query එක observe කරනවා. Data fresh නම් එකපාරටම render වෙනවා; නැත්නම් shared request එක ඉවර වෙනකම් loading state එකක් පෙන්නනවා. ඒක mutation එකකින් (POST /cart/items) items එකතු කරනවත් එක්ක, ඒ request එක කවදාවත් share වෙන්නේ නැහැ. |
| Responsibilities  | Declare the data it needs (a query key); Render loading, error and data states; Stop observing the query when it unmounts                                                                                                                                                 | තමන්ට ඕනේ data එක (query key එකක්) කියනවා; Loading, error සහ data states render කරනවා; Unmount වෙද්දී query එක observe කරන එක නවත්වනවා                                                                                                                                                   |
| Inputs            | The query's data, status and error                                                                                                                                                                                                                                        | Query එකේ data, status සහ error                                                                                                                                                                                                                                                    |
| Outputs           | Calls to useMe() (an observer of the query)                                                                                                                                                                                                                               | useMe() calls (query එකේ observer කෙනෙක්)                                                                                                                                                                                                                                           |
| Examples          | const { data: me } = useMe();                                                                                                                                                                                                                                             | const { data: me } = useMe();                                                                                                                                                                                                                                                      |
| Advantages        | Stays independent: no prop drilling from a parent; Can be moved or reused without changing how data is fetched                                                                                                                                                            | තනියම වැඩ කරනවා: parent කෙනෙක්ගෙන් props එන්න ඕනේ නැහැ; Data fetch කරන විදිහ වෙනස් නොකර ගෙනියන්නත්, ආයෙත් පාවිච්චි කරන්නත් පුළුවන්                                                                                                                                                                    |
| Limitations       | Without a shared data layer, every copy sends its own request; Its key must include everything that changes the answer                                                                                                                                                    | Shared data layer එකක් නැත්නම්, හැම copy එකක්ම තමන්ගේම request එකක් යවනවා; උත්තරේ වෙනස් කරන හැම දෙයක්ම එකේ key එකේ තියෙන්න ඕනේ                                                                                                                                                                |
| Technologies      | React, TanStack Query's useQuery, SWR's useSWR                                                                                                                                                                                                                            |                                                                                                                                                                                                                                                                                    |

### Account menu (account-menu)

|                   | English                                                                                                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                                                                                                                                                                                               | UI component                                                                                                                                                                                                                                                          |
| Simple summary    | A part of the shop's page that shows the avatar and the loyalty points. To do that, it needs to know who you are.                                                                                                                                                                          | කඩේ page එකේ avatar එකයි loyalty points ටිකයි පෙන්නන කොටසක්. ඒකට ඔයා කවුද කියලා දැනගන්න ඕනේ.                                                                                                                                                                                  |
| Like in real life | Like a child asking “what's for dinner?”: it wants the answer, not to cook it.                                                                                                                                                                                                             | “රෑට කන්නේ මොනවද?” කියලා අහන ළමයෙක් වගේ: ඒකට ඕනේ උත්තරේ, උයන්න නෙවෙයි.                                                                                                                                                                                                      |
| What it does      | Shows the avatar and the loyalty points; Asks the Query cache for /me; Waits for the answer, then shows it                                                                                                                                                                                 | avatar එකයි loyalty points ටිකයි පෙන්නනවා; /me ගැන Query cache එකෙන් අහනවා; උත්තරේ එනකම් ඉඳලා, ඒක පෙන්නනවා                                                                                                                                                                    |
| Talks to          | Query cache                                                                                                                                                                                                                                                                                | Query cache                                                                                                                                                                                                                                                           |
| Technical summary | An independent React component that shows the avatar and the loyalty points. It declares its data needs with useMe() instead of fetching on its own.                                                                                                                                       | avatar එකයි loyalty points ටිකයි පෙන්නන, තනියම වැඩ කරන React component එකක්. තමන්ම fetch කරනවා වෙනුවට useMe() එකෙන් තමන්ට ඕනේ data කියනවා.                                                                                                                                       |
| How it works      | It calls useMe(), which observes the query ['me', locale] in the Query cache. If the data is fresh it renders at once; otherwise it shows a loading state until the shared request settles. It closes and opens again, which shows what happens when an observer goes away and comes back. | ඒක useMe() call කරනවා, ඒකෙන් Query cache එකේ ['me', locale] query එක observe කරනවා. Data fresh නම් එකපාරටම render වෙනවා; නැත්නම් shared request එක ඉවර වෙනකම් loading state එකක් පෙන්නනවා. ඒක වැහිලා ආයෙත් ඇරෙනවා, ඒකෙන් observer කෙනෙක් අයින් වෙලා ආපහු ආවම මොකද වෙන්නේ කියලා පේනවා. |
| Responsibilities  | Declare the data it needs (a query key); Render loading, error and data states; Stop observing the query when it unmounts                                                                                                                                                                  | තමන්ට ඕනේ data එක (query key එකක්) කියනවා; Loading, error සහ data states render කරනවා; Unmount වෙද්දී query එක observe කරන එක නවත්වනවා                                                                                                                                      |
| Inputs            | The query's data, status and error                                                                                                                                                                                                                                                         | Query එකේ data, status සහ error                                                                                                                                                                                                                                       |
| Outputs           | Calls to useMe() (an observer of the query)                                                                                                                                                                                                                                                | useMe() calls (query එකේ observer කෙනෙක්)                                                                                                                                                                                                                              |
| Examples          | const { data: me } = useMe();                                                                                                                                                                                                                                                              | const { data: me } = useMe();                                                                                                                                                                                                                                         |
| Advantages        | Stays independent: no prop drilling from a parent; Can be moved or reused without changing how data is fetched                                                                                                                                                                             | තනියම වැඩ කරනවා: parent කෙනෙක්ගෙන් props එන්න ඕනේ නැහැ; Data fetch කරන විදිහ වෙනස් නොකර ගෙනියන්නත්, ආයෙත් පාවිච්චි කරන්නත් පුළුවන්                                                                                                                                                       |
| Limitations       | Without a shared data layer, every copy sends its own request; Its key must include everything that changes the answer                                                                                                                                                                     | Shared data layer එකක් නැත්නම්, හැම copy එකක්ම තමන්ගේම request එකක් යවනවා; උත්තරේ වෙනස් කරන හැම දෙයක්ම එකේ key එකේ තියෙන්න ඕනේ                                                                                                                                                   |
| Technologies      | React, TanStack Query's useQuery, SWR's useSWR                                                                                                                                                                                                                                             |                                                                                                                                                                                                                                                                       |

### Query cache (query-cache)

|                   | English                                                                                                                                                                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | In-browser data layer                                                                                                                                                                                                                                                                                                                                      | In-browser data layer                                                                                                                                                                                                                                                                                                                                      |
| Simple summary    | The helper at the kitchen door. It asks once for everyone who wants the same thing, and remembers the answer for a while.                                                                                                                                                                                                                                  | කුස්සියේ දොරේ ඉන්න උදව්කාරයා. එකම දේ ඕනේ හැමෝටම වෙනුවෙන් එයා එක පාරයි අහන්නේ, උත්තරේ ටික වෙලාවකට මතක තියාගන්නවා.                                                                                                                                                                                                                                                        |
| Like in real life | Like one person phoning the pizza shop and telling the whole house when the pizza will arrive.                                                                                                                                                                                                                                                             | Pizza shop එකට එක කෙනෙක් call කරලා, pizza එක එන වෙලාව මුළු ගෙදරටම කියනවා වගේ.                                                                                                                                                                                                                                                                                  |
| What it does      | Sends one request when many parts of the page ask the same thing; Gives the answer to everyone who was waiting; Keeps the answer for a while, so later askers don't need a request                                                                                                                                                                         | Page එකේ කොටස් ගොඩක් එකම දේ අහනකොට එක request එකයි යවන්නේ; බලාගෙන හිටපු හැමෝටම උත්තරේ දෙනවා; උත්තරේ ටික වෙලාවක් තියාගන්නවා, ඒ නිසා පස්සේ අහන අයට request එකක් ඕනේ නැහැ                                                                                                                                                                                                    |
| Talks to          | Header; Cart badge; Account menu; API                                                                                                                                                                                                                                                                                                                      | Header; Cart badge; Account menu; API                                                                                                                                                                                                                                                                                                                      |
| Technical summary | The client's data layer: a map of in-flight requests by key (shared promises) and a cache of answers with their freshness.                                                                                                                                                                                                                                 | Client එකේ data layer එක: key එකෙන් in-flight requests (shared promises) තියාගන්න map එකක්, සහ fresh ද නැද්ද කියලා දන්න උත්තර cache එකක්.                                                                                                                                                                                                                           |
| How it works      | Each query has a key. The first caller starts the queryFn and stores its promise; later callers with the same key get that promise. When it settles, every observer re-renders. The answer stays fresh for staleTime; after that, the next caller starts a new request. Retries run once per key, and the request is cancelled when no observers are left. | හැම query එකකටම key එකක් තියෙනවා. මුලින්ම call කරන කෙනා queryFn එක පටන් අරන් ඒකේ promise එක තියාගන්නවා; එකම key එකෙන් පස්සේ එන අයට ඒ promise එකම ලැබෙනවා. ඒක ඉවර වුණාම හැම observer කෙනෙක්ම re-render වෙනවා. උත්තරේ staleTime එක යනකම් fresh; ඊට පස්සේ ඊළඟට අහන කෙනා අලුත් request එකක් පටන් ගන්නවා. Retries key එකකට එක පාරයි, observers කවුරුත් නැති වුණාම request එක cancel වෙනවා. |
| Responsibilities  | Share one in-flight request per key; Keep answers and know when they are stale; Retry per key, not per component; Cancel a request when nobody is waiting; Never share mutations                                                                                                                                                                           | Key එකකට එක in-flight request එකක් share කරනවා; උත්තර තියාගෙන, ඒවා stale වෙන්නේ කවද්ද කියලා දන්නවා; Retry කරන්නේ key එකකට, component එකකට නෙවෙයි; කවුරුත් බලාගෙන නැති වුණාම request එක cancel කරනවා; Mutations කවදාවත් share කරන්නේ නැහැ                                                                                                                                   |
| Inputs            | useQuery calls from components (a key and a queryFn)                                                                                                                                                                                                                                                                                                       | Components වලින් එන useQuery calls (key එකක් සහ queryFn එකක්)                                                                                                                                                                                                                                                                                                  |
| Outputs           | One request per key at a time; Data, error and status for every observer                                                                                                                                                                                                                                                                                   | එක වෙලාවකට key එකකට එක request එකක්; හැම observer කෙනෙක්ටම data, error සහ status                                                                                                                                                                                                                                                                             |
| Examples          | queryKey: ['me', 'en'] · 1 in flight · 3 observers                                                                                                                                                                                                                                                                                                         | queryKey: ['me', 'en'] · 1 in flight · observers 3                                                                                                                                                                                                                                                                                                         |
| Advantages        | Components stay independent without sending duplicate requests; Loading and error states are consistent across the page                                                                                                                                                                                                                                    | Duplicate requests යවන්නේ නැතුව components වලට තනියම වැඩ කරන්න පුළුවන්; Page එක පුරාම loading සහ error states එක වගේ                                                                                                                                                                                                                                               |
| Limitations       | Works inside one browser tab only; A key that is too broad shares the wrong answer; Cached answers can be out of date (see stale time)                                                                                                                                                                                                                     | වැඩ කරන්නේ එක browser tab එකක් ඇතුළේ විතරයි; ඕනෑවට වඩා පළල key එකක් වැරදි උත්තරේ share කරනවා; Cache කරපු උත්තර පරණ වෙන්න පුළුවන් (stale time බලන්න)                                                                                                                                                                                                                       |
| Technologies      | TanStack Query (QueryClient), SWR, Apollo Client, RTK Query                                                                                                                                                                                                                                                                                                |                                                                                                                                                                                                                                                                                                                                                            |

### API (api)

|                   | English                                                                                                                                                                                                                                                                                              | සිංහල                                                                                                                                                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Backend service                                                                                                                                                                                                                                                                                      | Backend service                                                                                                                                                                                                                                                                                        |
| Simple summary    | The kitchen's front counter: it takes questions and gets the answers.                                                                                                                                                                                                                                | කුස්සියේ ඉස්සරහ counter එක: ප්‍රශ්න අරගෙන උත්තර හොයලා දෙනවා.                                                                                                                                                                                                                                                  |
| Like in real life | Like a shop assistant who, when many people ask for the same thing, fetches it once from the store room.                                                                                                                                                                                             | ගොඩක් අය එකම දේ ඉල්ලනකොට, store room එකට එක පාරක් ගිහින් ගේන shop assistant කෙනෙක් වගේ.                                                                                                                                                                                                                       |
| What it does      | Answers /me and /products/42; Looks in the Product cache first; When many people ask for the same product, asks the database only once                                                                                                                                                               | /me සහ /products/42 ට උත්තර දෙනවා; මුලින්ම Product cache එකේ බලනවා; ගොඩක් අය එකම product එක ඉල්ලනකොට, database එකෙන් අහන්නේ එක පාරයි                                                                                                                                                                            |
| Talks to          | Query cache; Shopper B; Shopper C; Product cache; Products DB                                                                                                                                                                                                                                        | Query cache; Shopper B; Shopper C; Product cache; Products DB                                                                                                                                                                                                                                          |
| Technical summary | Serves /me and /products/42. In chapter 3 it coalesces concurrent cache misses for the same key, so only one load reaches the database.                                                                                                                                                              | /me සහ /products/42 දෙනවා. තුන්වෙනි පරිච්ඡේදයේදී එකම key එකට එකම වෙලාවේ එන cache misses ඒක coalesce කරනවා, ඒ නිසා database එකට යන්නේ එක load එකයි.                                                                                                                                                              |
| How it works      | For a product it reads the Product cache. On a miss, it calls a singleflight group with the key product:42: the first caller runs the load and fills the cache, and the others wait for that result. The load runs with its own context, so one caller disconnecting doesn't cancel it for everyone. | Product එකකට ඒක Product cache එක කියවනවා. Miss එකක් වුණොත්, product:42 key එකෙන් singleflight group එකක් call කරනවා: මුලින්ම එන කෙනා load එක run කරලා cache එක පුරවනවා, අනිත් අය ඒ result එක එනකම් ඉන්නවා. Load එක run වෙන්නේ තමන්ගේම context එකකින්, ඒ නිසා එක caller කෙනෙක් disconnect වුණාට හැමෝටම ඒක cancel වෙන්නේ නැහැ. |
| Responsibilities  | Serve reads from the cache when possible; Coalesce concurrent misses per key; Return the same result, or the same error, to every waiting caller                                                                                                                                                     | පුළුවන් හැම වෙලාවකම cache එකෙන් reads දෙනවා; Key එකකට එකම වෙලාවේ එන misses coalesce කරනවා; බලාගෙන ඉන්න හැම caller කෙනෙක්ටම එකම result එක, නැත්නම් එකම error එක දෙනවා                                                                                                                                           |
| Inputs            | GET /me; GET /products/42; POST /cart/items                                                                                                                                                                                                                                                          | GET /me; GET /products/42; POST /cart/items                                                                                                                                                                                                                                                            |
| Outputs           | Answers; One database query per key at a time                                                                                                                                                                                                                                                        | උත්තර; එක වෙලාවකට key එකකට එක database query එකක්                                                                                                                                                                                                                                                        |
| Examples          | group.Do("product:42", load) → 1 query, 100 answers                                                                                                                                                                                                                                                  | group.Do("product:42", load) → query 1යි, උත්තර 100යි                                                                                                                                                                                                                                                     |
| Advantages        | Protects the database from stampedes; Lower load at the busiest moment                                                                                                                                                                                                                               | Stampedes වලින් database එක බේරගන්නවා; හරිම කාර්යබහුල වෙලාවේ load එක අඩුයි                                                                                                                                                                                                                                     |
| Limitations       | Coalescing works within one process; many servers each send one query; Waiting callers share failures                                                                                                                                                                                                | Coalescing වැඩ කරන්නේ එක process එකක් ඇතුළේ; servers ගොඩක් නම් හැම එකක්ම එක query එක ගානේ යවනවා; බලාගෙන ඉන්න අයට failures ත් share වෙනවා                                                                                                                                                                       |
| Technologies      | Go singleflight, Node.js promise maps, Nginx proxy_cache_lock                                                                                                                                                                                                                                        |                                                                                                                                                                                                                                                                                                        |

### Product cache (product-cache)

|                   | English                                                                                                                                                                     | සිංහල                                                                                                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Server-side cache                                                                                                                                                           | Server-side cache                                                                                                                                                                |
| Simple summary    | The board where answers are written down for a while, so the cook isn't asked.                                                                                              | උත්තර ටික වෙලාවකට ලියලා තියන board එක, ඒ නිසා කෝකියාගෙන් අහන්න ඕනේ නැහැ.                                                                                                                 |
| Like in real life | Like a sign on the shop door: everyone reads it instead of asking, until it is wiped.                                                                                       | කඩේ දොරේ තියෙන sign එකක් වගේ: ඒක මකනකම් හැමෝම අහනවා වෙනුවට ඒක කියවනවා.                                                                                                                |
| What it does      | Keeps product 42 for 60 seconds; Lets the API answer without the database                                                                                                   | Product 42 තත්පර 60කට තියාගන්නවා; Database එක නැතුව API එකට උත්තර දෙන්න ඉඩ දෙනවා                                                                                                       |
| Talks to          | API                                                                                                                                                                         | API                                                                                                                                                                              |
| Technical summary | A shared server-side cache (for example Redis) that holds product 42 for 60 seconds. When a popular entry expires, a stampede can follow.                                   | Product 42 තත්පර 60කට තියාගන්න shared server-side cache එකක් (උදාහරණයක් විදිහට Redis). ජනප්‍රිය entry එකක් expire වුණාම stampede එකක් එන්න පුළුවන්.                                              |
| How it works      | The API reads product:42; on a hit it answers at once. Entries expire after their TTL (EX 60). After a miss, the API loads the product and writes it back with SET … EX 60. | API එක product:42 කියවනවා; hit එකක් නම් එකපාරටම උත්තර දෙනවා. Entries ඒවගේ TTL එකෙන් පස්සේ (EX 60) expire වෙනවා. Miss එකකින් පස්සේ API එක product එක load කරලා SET … EX 60 එකෙන් ආපහු ලියනවා. |
| Responsibilities  | Serve hot data quickly; Expire entries after their TTL                                                                                                                      | ජනප්‍රිය data ඉක්මනට දෙනවා; TTL එකෙන් පස්සේ entries expire කරනවා                                                                                                                      |
| Inputs            | GET and SET from the API                                                                                                                                                    | API එකෙන් GET සහ SET                                                                                                                                                              |
| Outputs           | Cached products, or a miss                                                                                                                                                  | Cache කරපු products, නැත්නම් miss එකක්                                                                                                                                               |
| Examples          | SET product:42 '{…}' EX 60                                                                                                                                                  | SET product:42 '{…}' EX 60                                                                                                                                                       |
| Advantages        | Most reads never reach the database                                                                                                                                         | ගොඩක් reads කවදාවත් database එකට යන්නේ නැහැ                                                                                                                                         |
| Limitations       | When a popular entry expires, every request misses at once; Refreshing early or coalescing is needed to prevent stampedes                                                   | ජනප්‍රිය entry එකක් expire වුණාම හැම request එකක්ම එකපාරටම miss වෙනවා; Stampedes නවත්වන්න කලින් refresh කරන්න හරි coalesce කරන්න හරි ඕනේ                                                      |
| Technologies      | Redis, Memcached, Valkey                                                                                                                                                    |                                                                                                                                                                                  |

### Products DB (products-db)

|                   | English                                                                                                                                                             | සිංහල                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                            | Database                                                                                                                                             |
| Simple summary    | The cook: it really knows the answers, but each question takes time.                                                                                                | කෝකියා: ඇත්තටම උත්තර දන්නේ එයා, ඒත් හැම ප්‍රශ්නෙකටම වෙලාව යනවා.                                                                                             |
| Like in real life | Like a cook who has to stop cooking every time someone asks a question.                                                                                             | කවුරුහරි ප්‍රශ්නයක් අහන හැම පාරම උයන එක නවත්වන්න වෙන කෝකියෙක් වගේ.                                                                                             |
| What it does      | Keeps shoppers, carts and products; Answers queries, slowly when there are many                                                                                     | Shoppers, carts සහ products තියාගන්නවා; Queries වලට උත්තර දෙනවා, ගොඩක් ආවොත් හෙමින්                                                                         |
| Talks to          | API                                                                                                                                                                 | API                                                                                                                                                  |
| Technical summary | The source of truth, and the expensive part: every query that reaches it costs time and a connection.                                                               | ඇත්ත තියෙන තැන, සහ වියදම් වැඩිම කොටස: ඒකට එන හැම query එකක්ම වෙලාවයි connection එකකුයි වැය කරනවා.                                                             |
| How it works      | It has a limited pool of connections. Identical queries arriving together compete for them, so each one gets slower, and slow answers cause even more cache misses. | ඒකට තියෙන්නේ සීමිත connections pool එකක්. එකට එන එකම වගේ queries ඒවා වෙනුවෙන් තරග කරනවා, ඒ නිසා හැම එකක්ම හෙමින් යනවා, හෙමින් එන උත්තර නිසා තවත් cache misses වෙනවා. |
| Responsibilities  | Store users, carts, products and translated names                                                                                                                   | Users, carts, products සහ පරිවර්තනය කරපු නම් තියාගන්නවා                                                                                                    |
| Inputs            | SQL queries from the API                                                                                                                                            | API එකෙන් SQL queries                                                                                                                                 |
| Outputs           | Rows                                                                                                                                                                | Rows                                                                                                                                                 |
| Examples          | SELECT id, name, price, stock FROM products WHERE id = 42;                                                                                                          | SELECT id, name, price, stock FROM products WHERE id = 42;                                                                                           |
| Advantages        | Always correct                                                                                                                                                      | හැම වෙලාවෙම හරි                                                                                                                                       |
| Limitations       | Slow under a burst of identical queries; A limited number of connections                                                                                            | එකම වගේ queries ගොඩක් එකපාර ආවොත් හෙමින් යනවා; Connections ගාණ සීමිතයි                                                                                      |
| Technologies      | PostgreSQL, MySQL                                                                                                                                                   |                                                                                                                                                      |

### Shopper B (shopper-b)

|                   | English                                                                                                                                                         | සිංහල                                                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                          | Client                                                                                                                                                                    |
| Simple summary    | Another person shopping in the sale, on their own phone.                                                                                                        | Sale එකේ තමන්ගේම phone එකෙන් බඩු ගන්න තවත් කෙනෙක්.                                                                                                                              |
| Like in real life | One of a hundred people running to the same shelf when a shop opens.                                                                                            | කඩේ දොර ඇරපු ගමන් එකම රාක්කෙට දුවන සීය දෙනාගෙන් කෙනෙක් වගේ.                                                                                                                      |
| What it does      | Opens product 42 at the same moment as everyone else                                                                                                            | හැමෝම එක්කම එකම වෙලාවේ product 42 open කරනවා                                                                                                                               |
| Talks to          | API                                                                                                                                                             | API                                                                                                                                                                       |
| Technical summary | A separate browser, so browser deduplication can't merge its requests with anyone else's. Together with the other shopper it stands for the crowd of 100.       | වෙනම browser එකක්, ඒ නිසා browser deduplication එකට එයාගේ requests වෙන කාගෙවත් ඒවා එක්ක එකතු කරන්න බැහැ. අනිත් shopper එක්ක එකතු වෙලා එයා සීය දෙනාගේ සෙනඟ නියෝජනය කරනවා.              |
| How it works      | Its own Query cache shares requests inside this phone only. The API sees one GET /products/42 from each shopper, so the only place to merge them is the server. | එයාගේම Query cache එක requests share කරන්නේ මේ phone එක ඇතුළේ විතරයි. API එකට පේන්නේ හැම shopper කෙනෙක්ගෙන්ම එක GET /products/42 එකක්, ඒ නිසා ඒවා එකතු කරන්න පුළුවන් එකම තැන server එක. |
| Responsibilities  | Asks for product 42                                                                                                                                             | Product 42 ඉල්ලනවා                                                                                                                                                         |
| Inputs            | The product's answer, or an error                                                                                                                               | Product එකේ උත්තරේ, නැත්නම් error එකක්                                                                                                                                        |
| Outputs           | GET /products/42                                                                                                                                                | GET /products/42                                                                                                                                                          |
| Examples          | GET /products/42 at 12:00:00.005                                                                                                                                | 12:00:00.005 ට GET /products/42                                                                                                                                           |
| Advantages        | Gets a fast answer when the server coalesces                                                                                                                    | Server එක coalesce කරනකොට ඉක්මනට උත්තරේ ලැබෙනවා                                                                                                                             |
| Limitations       | Waits a little longer when its request joins one already in flight                                                                                              | දැනටමත් යන request එකකට එකතු වුණොත් ටිකක් වැඩිපුර ඉන්න වෙනවා                                                                                                                       |
| Technologies      | A mobile browser                                                                                                                                                |                                                                                                                                                                           |

### Shopper C (shopper-c)

|                   | English                                                                                                                                                         | සිංහල                                                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                          | Client                                                                                                                                                                    |
| Simple summary    | Another person shopping in the sale, on their own phone.                                                                                                        | Sale එකේ තමන්ගේම phone එකෙන් බඩු ගන්න තවත් කෙනෙක්.                                                                                                                              |
| Like in real life | One of a hundred people running to the same shelf when a shop opens.                                                                                            | කඩේ දොර ඇරපු ගමන් එකම රාක්කෙට දුවන සීය දෙනාගෙන් කෙනෙක් වගේ.                                                                                                                      |
| What it does      | Opens product 42 at the same moment as everyone else                                                                                                            | හැමෝම එක්කම එකම වෙලාවේ product 42 open කරනවා                                                                                                                               |
| Talks to          | API                                                                                                                                                             | API                                                                                                                                                                       |
| Technical summary | A separate browser, so browser deduplication can't merge its requests with anyone else's. Together with the other shopper it stands for the crowd of 100.       | වෙනම browser එකක්, ඒ නිසා browser deduplication එකට එයාගේ requests වෙන කාගෙවත් ඒවා එක්ක එකතු කරන්න බැහැ. අනිත් shopper එක්ක එකතු වෙලා එයා සීය දෙනාගේ සෙනඟ නියෝජනය කරනවා.              |
| How it works      | Its own Query cache shares requests inside this phone only. The API sees one GET /products/42 from each shopper, so the only place to merge them is the server. | එයාගේම Query cache එක requests share කරන්නේ මේ phone එක ඇතුළේ විතරයි. API එකට පේන්නේ හැම shopper කෙනෙක්ගෙන්ම එක GET /products/42 එකක්, ඒ නිසා ඒවා එකතු කරන්න පුළුවන් එකම තැන server එක. |
| Responsibilities  | Asks for product 42                                                                                                                                             | Product 42 ඉල්ලනවා                                                                                                                                                         |
| Inputs            | The product's answer, or an error                                                                                                                               | Product එකේ උත්තරේ, නැත්නම් error එකක්                                                                                                                                        |
| Outputs           | GET /products/42                                                                                                                                                | GET /products/42                                                                                                                                                          |
| Examples          | GET /products/42 at 12:00:00.005                                                                                                                                | 12:00:00.005 ට GET /products/42                                                                                                                                           |
| Advantages        | Gets a fast answer when the server coalesces                                                                                                                    | Server එක coalesce කරනකොට ඉක්මනට උත්තරේ ලැබෙනවා                                                                                                                             |
| Limitations       | Waits a little longer when its request joins one already in flight                                                                                              | දැනටමත් යන request එකකට එකතු වුණොත් ටිකක් වැඩිපුර ඉන්න වෙනවා                                                                                                                       |
| Technologies      | A mobile browser                                                                                                                                                |                                                                                                                                                                           |

## Words to know

| Term                     | English                                                                                                                                                                       | සිංහල                                                                                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Duplicate request        | The same request sent more than once for the same answer, for example by three components that each fetch /me.                                                                | එකම උත්තරේට එකම request එක එක පාරකට වඩා යවන එක, උදාහරණයක් විදිහට /me තමන්ම fetch කරන components තුනකින්.                                                                                                          |
| Network panel            | The browser DevTools tab that lists every request, with its initiator (the code that sent it) and its timing.                                                                 | හැම request එකක්ම, ඒක යවපු code එක (initiator) සහ ඒකට ගිය වෙලාවත් එක්ක පෙන්නන browser DevTools tab එක.                                                                                                          |
| StrictMode               | A React development mode that mounts, unmounts and mounts each component again, so every effect runs twice. It finds effects that don't clean up; production is not affected. | හැම component එකක්ම mount කරලා, unmount කරලා, ආයෙත් mount කරන React development mode එකක්, ඒ නිසා හැම effect එකක්ම දෙපාරක් run වෙනවා. Clean up නොකරන effects හොයාගන්න ඒක උදව් වෙනවා; production එකට බලපාන්නේ නැහැ. |
| Co-located data fetching | Each component fetches the data it needs itself, instead of receiving it from a parent.                                                                                       | Parent කෙනෙක්ගෙන් ගන්නවා වෙනුවට, හැම component එකක්ම තමන්ට ඕනේ data තමන්ම fetch කරනවා.                                                                                                                           |
| Request deduplication    | Collapsing identical requests that are in flight at the same time into one, and giving its answer to every caller.                                                            | එකම වෙලාවේ යන එකම වගේ requests එකකට එකතු කරලා, ඒකේ උත්තරේ හැම caller කෙනෙක්ටම දෙන එක.                                                                                                                        |
| In-flight request        | A request that has been sent and has not yet been answered.                                                                                                                   | යවලා තියෙන, තවම උත්තරයක් ආවේ නැති request එකක්.                                                                                                                                                                |
| Query key                | The value that identifies a query, such as ['me', 'en']. Calls with the same key share one request and one cache entry.                                                       | ['me', 'en'] වගේ query එකක් හඳුනගන්න value එක. එකම key එකෙන් එන calls එක request එකකුයි එක cache entry එකකුයි share කරනවා.                                                                                        |
| Shared promise           | One promise handed to every caller with the same key; they all resolve, or all reject, together.                                                                              | එකම key එක තියෙන හැම caller කෙනෙක්ටම දෙන එක promise එකක්; ඒ හැමෝම එකට resolve වෙනවා, නැත්නම් එකට reject වෙනවා.                                                                                                 |
| Cache                    | A store that keeps answers after a request finishes, so later callers can reuse them.                                                                                         | Request එකක් ඉවර වුණාට පස්සේ උත්තර තියාගන්න තැනක්, ඒ නිසා පස්සේ එන අයට ඒවා ආයෙත් පාවිච්චි කරන්න පුළුවන්.                                                                                                                   |
| Stale time               | TanStack Query's staleTime: how long an answer counts as fresh. While it's fresh, callers get the cached data and no request is sent. The default is 0.                       | TanStack Query's staleTime: උත්තරයක් කොච්චර වෙලාවක් fresh ද කියන එක. Fresh කාලේ අහන අයට cache කරපු data ලැබෙනවා, request එකක් යන්නේ නැහැ. Default එක 0.                                                           |
| Deduping interval        | SWR's dedupingInterval: a window (2 seconds by default) in which new requests for the same key are skipped.                                                                   | SWR's dedupingInterval: එකම key එකට එන අලුත් requests නොයවා ඉන්න කාලයක් (default එක තත්පර 2).                                                                                                                  |
| Request memoization      | In Next.js, fetch calls with the same URL and options during one server render are made only once. React's cache() does the same for other functions.                         | Next.js වල, එක server render එකක් ඇතුළේ එකම URL එකයි options ටිකයි තියෙන fetch calls යවන්නේ එක පාරයි. React's cache() අනිත් functions වලට ඒ දේම කරනවා.                                                              |
| Safe methods             | HTTP methods that only read, such as GET and HEAD. Only their requests can be shared between callers.                                                                         | GET සහ HEAD වගේ කියවන්න විතරක් පාවිච්චි කරන HTTP methods. Callers අතරේ share කරන්න පුළුවන් ඒවගේ requests විතරයි.                                                                                                       |
| Mutation                 | A request that changes something on the server, such as POST /cart/items. Mutations are never deduplicated.                                                                   | POST /cart/items වගේ server එකේ දෙයක් වෙනස් කරන request එකක්. Mutations කවදාවත් deduplicate කරන්නේ නැහැ.                                                                                                       |
| Cache key                | The key a request is shared and cached under. It must include everything that changes the answer: URL, parameters, user, language.                                            | Request එකක් share කරන්නෙයි cache කරන්නෙයි යටතේ තියෙන key එක. උත්තරේ වෙනස් කරන හැම දෙයක්ම ඒකේ තියෙන්න ඕනේ: URL, parameters, user, භාෂාව.                                                                             |
| Cache stampede           | When a popular cache entry expires and many requests miss at once, each doing the same expensive load. Also called a dog-pile.                                                | ජනප්‍රිය cache entry එකක් expire වෙලා, requests ගොඩක් එකපාරටම miss වෙලා, හැම එකක්ම එකම වියදම් වැඩි load එක කරන එක. Dog-pile කියලත් කියනවා.                                                                           |
| Thundering herd          | Many clients or requests waking up at the same moment and hitting the same resource together.                                                                                 | Clients හරි requests හරි ගොඩක් එකම මොහොතේ ඇහැරිලා එකම resource එකට එකට පහර දෙන එක.                                                                                                                            |
| Request coalescing       | Deduplication on the server: concurrent requests for the same key wait for one in-flight load and share its result.                                                           | Server එකේ deduplication: එකම key එකට එකම වෙලාවේ එන requests එක in-flight load එකක් එනකම් ඉඳලා ඒකේ result එක share කරගන්නවා.                                                                                 |
| singleflight             | Go's golang.org/x/sync/singleflight package: group.Do(key, fn) runs fn once per key at a time and gives its result to every caller.                                           | Go's golang.org/x/sync/singleflight package එක: group.Do(key, fn) එක වෙලාවකට key එකකට fn එක එක පාරයි run කරලා, ඒකේ result එක හැම caller කෙනෙක්ටම දෙනවා.                                                     |
| Cache lock               | Letting only one request fill a cache entry while the others wait, such as Nginx's proxy_cache_lock.                                                                          | අනිත් අය බලාගෙන ඉද්දී, cache entry එකක් පුරවන්න එක request එකකට විතරක් ඉඩ දෙන එක, Nginx's proxy_cache_lock වගේ.                                                                                                    |
| Request collapsing       | A CDN feature that sends one request per object to the origin and gives the answer to all waiting clients.                                                                    | Object එකකට origin එකට එක request එකයි යවලා, බලාගෙන ඉන්න හැම client කෙනෙක්ටම උත්තරේ දෙන CDN feature එකක්.                                                                                                      |
| Shared failure           | When a shared request fails, every caller waiting on it receives the same error.                                                                                              | Share කරපු request එකක් fail වුණාම, ඒක එනකම් බලාගෙන හිටපු හැම caller කෙනෙක්ටම එකම error එක ලැබෙනවා.                                                                                                              |
| Reference counting       | Counting who still needs a shared request, and cancelling it only when the count reaches zero.                                                                                | Shared request එකක් තවම ඕනේ කාටද කියලා ගණන් කරලා, ඒ ගාණ බිංදුවට ආවම විතරක් ඒක cancel කරන එක.                                                                                                                     |
| AbortSignal              | The browser's way to cancel a fetch: pass a signal to fetch, and aborting it stops the request.                                                                               | Fetch එකක් cancel කරන browser එකේ විදිහ: fetch එකට signal එකක් දෙනවා, ඒක abort කළාම request එක නවතිනවා.                                                                                                        |

## Message captions

| Message             | English                                           | සිංහල                                                  |
| ------------------- | ------------------------------------------------- | ----------------------------------------------------- |
| get-me              | A component asks for the signed-in shopper's data | Component එකක් sign in වෙලා ඉන්න shopper ගේ data ඉල්ලනවා |
| select-me           | The API reads the shopper and the cart            | API එක shopper වයි cart එකයි කියවනවා                     |
| me-row              | The shopper's row                                 | Shopper ගේ row එක                                     |
| me-ok               | The shopper's data, in English                    | Shopper ගේ data, ඉංග්‍රීසියෙන්                            |
| cache-hit           | Fresh in the Query cache: no request              | Query cache එකේ fresh: request එකක් නැහැ               |
| add-to-cart         | The Cart badge adds a tea kettle                  | Cart badge එක tea kettle එකක් එකතු කරනවා                |
| insert-cart-item    | The API adds the item to the cart                 | API එක item එක cart එකට දානවා                         |
| cart-item-row       | The item is added                                 | Item එක එකතු වුණා                                       |
| item-added          | Item added                                        | Item එක එකතු කළා                                       |
| unavailable         | 503: the API is unavailable                       | 503: API එක දැන් වැඩ නැහැ                              |
| get-me-si           | The Cart badge asks again, in Sinhala             | Cart badge එක ආයෙත් අහනවා, සිංහලෙන්                      |
| select-me-si        | The API reads the cart with Sinhala names         | API එක සිංහල නම් එක්ක cart එක කියවනවා                     |
| me-row-si           | The shopper's row, with Sinhala names             | Shopper ගේ row එක, සිංහල නම් එක්ක                        |
| me-ok-si            | The shopper's data, in Sinhala                    | Shopper ගේ data, සිංහලෙන්                               |
| get-product         | A shopper opens product 42                        | Shopper කෙනෙක් product 42 open කරනවා                   |
| cache-get           | The API looks in the Product cache: a miss        | API එක Product cache එකේ බලනවා: miss එකක්              |
| select-product      | The API reads product 42                          | API එක product 42 කියවනවා                              |
| product-row         | Product 42's row                                  | Product 42 ගේ row එක                                  |
| cache-set           | The API keeps product 42 for 60 seconds           | API එක product 42 තත්පර 60කට තියාගන්නවා                  |
| product-ok          | Product 42                                        | Product 42                                            |
| db-timeout          | The shared query times out                        | Share කරපු query එක time out වෙනවා                     |
| product-unavailable | 503: everyone gets the error                      | 503: හැමෝටම error එක එනවා                             |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge               | English                        | සිංහල                           |
| ------------------- | ------------------------------ | ------------------------------ |
| dedup-off           | dedup off                      | dedup off                      |
| requests            | {count} requests               | requests {count}               |
| queries             | {count} queries                | queries {count}                |
| dev-requests        | {count} requests · development | requests {count} · development |
| effect-twice        | effect runs twice              | effect එක දෙපාරක්               |
| got-it              | got it                         | ලැබුණා                          |
| waiting             | waiting                        | බලාගෙන                         |
| in-flight           | key ['me'] · 1 in flight       | key ['me'] · 1 in flight       |
| in-flight-waiting   | 1 in flight · {count} waiting  | 1 in flight · {count} බලාගෙන   |
| one-request         | 1 request                      | request 1                      |
| one-query           | 1 query                        | query 1                        |
| one-request-answers | 1 request · {count} answers    | request 1 · උත්තර {count}       |
| unavailable         | 503                            | 503                            |
| error               | error                          | error                          |
| closed              | closed                         | වැහුවා                          |
| cache-hit           | fresh · no request             | fresh · request නැහැ           |
| fresh               | key ['me'] · fresh for 30 s    | key ['me'] · තත්පර 30ක් fresh    |
| plus-10             | +10 s · opened                 | +10 s · ආයෙත් ඇරියා              |
| plus-40             | +40 s · opened                 | +40 s · ආයෙත් ඇරියා              |
| stale               | stale · 1 request              | stale · request 1              |
| double-tap          | tapped twice                   | දෙපාරක් tap කළා                 |
| post-not-shared     | POST · not shared              | POST · share කරන්නේ නැහැ        |
| items-added         | {count} items added            | items {count}ක් එකතු වුණා         |
| items-in-cart       | {count} in cart                | cart එකේ {count}               |
| full-key            | key ['me', 'en']               | key ['me', 'en']               |
| expired             | product 42 · expired           | product 42 · expire වෙලා       |
| slow-queries        | {count} queries · slow         | queries {count} · හෙමින්         |
| loading             | loading product 42             | product 42 load කරනවා          |
| waiting-many        | 1 query · {count} waiting      | query 1 · {count} බලාගෙන       |
| filled              | product 42 · filled            | product 42 · පිරෙව්වා            |
| one-query-answers   | 1 query · {count} answers      | query 1 · උත්තර {count}         |
| query-failed        | query failed                   | query එක fail වුණා              |
| failure-errors      | 1 failure · {count} errors     | failure 1 · errors {count}     |
| retry-once          | retry 1 · after 1 s            | retry 1 · තත්පර 1කට පස්සේ        |
| requests-answers    | {count} requests · 3 answers   | requests {count} · උත්තර 3      |
| without-sharing     | without sharing: 6 requests    | share නොකළා නම්: requests 6     |
| key-me              | key ['me']                     | key ['me']                     |
| key-me-locale       | key ['me', locale]             | key ['me', locale]             |
| switched-si         | page → Sinhala                 | page → සිංහල                    |
| shared-wrong        | key ['me'] · shared            | key ['me'] · share කළා         |
| english-names       | English names                  | ඉංග්‍රීසි නම්                      |
| two-keys            | ['me','en'] · ['me','si']      | ['me','en'] · ['me','si']      |
| sinhala-names       | Sinhala names                  | සිංහල නම්                        |
