# API Versioning module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/api-versioning/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [api-versioning.md](api-versioning.md).

---

## Main path

## What breaks a client · Client එකක් කඩන දේ

### 1. Many clients, many versions · Clients ගොඩක්, versions ගොඩක්

**Watch:** All three clients ask for order 1042, and all get the same answer. The Web app is current (“deployed today”); Mobile app 1.0 is old (“1.0 · 12% of app traffic”).

**බලන්න:** Clients තුනම order 1042 ඉල්ලනවා, තුන්දෙනාටම එකම උත්තරේ ලැබෙනවා. Web app එක අලුත්ම එක (“අද deploy කළා”); Mobile app 1.0 පරණයි (“1.0 · app traffic 12%”).

#### Beginner

**In simple words**

Lots of people have the shop’s app. Some got the newest one, and some still have an old one from last year. The shop can change its website any time, but it can’t reach into everyone’s phone and change their app.

**Like in real life**

Printed menus: you can change the menu in the restaurant, but the old ones people took home stay the same.

**සරලව කිව්වොත්**

ගොඩක් අය ළඟ කඩේ app එක තියෙනවා. සමහරුන්ට අලුත්ම එක තියෙනවා, සමහරුන් ළඟ තාම පෙරේදා අවුරුද්දේ පරණ එකක් තියෙනවා. කඩේට තමන්ගේ website එක ඕනේ වෙලාවක වෙනස් කරන්න පුළුවන්, ඒත් හැමෝගෙම phone ඇතුළට අත දාලා app එක වෙනස් කරන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Print කරපු menus වගේ: restaurant එකේ menu එක වෙනස් කරන්න පුළුවන්, ඒත් අය ගෙදර අරන් ගිය පරණ ඒවා එහෙමමයි.

#### Advanced

**How it works**

- **You control some clients, not others:** a web app is redeployed with the API; a mobile app is updated only when its users install the new release, and some never do.
- **Third-party integrations:** are slower still: their code changes on their schedule.

So every response the API sends is a contract with every client still running, and “change it and redeploy” only works for the clients you deploy yourself.

**Example**

_The same order for every client_

```http
GET /orders/1042 HTTP/1.1
```

**මෙය වැඩ කරන හැටි**

- **සමහර clients ඔයාගේ අතේ, සමහර ඒවා නැහැ:** web app එකක් API එකත් එක්කම ආයෙත් deploy වෙනවා; mobile app එකක් update වෙන්නේ users අලුත් release එක install කළොත් විතරයි, සමහරු කවදාවත් කරන්නේ නැහැ.
- **Third-party integrations:** තව හෙමින්: ඒවායේ code වෙනස් වෙන්නේ එයාලගේ වෙලාවට.

ඒ නිසා API එක යවන හැම response එකක්ම තාම run වෙන හැම client එකක් එක්කම contract එකක්, “වෙනස් කරලා redeploy කරනවා” වැඩ කරන්නේ ඔයාම deploy කරන clients වලට විතරයි.

**උදාහරණය**

_හැම client එකකටම එකම order එක_

```http
GET /orders/1042 HTTP/1.1
```

_Words to know:_ Client version, Contract · _Message:_ The order: price is a number

---

### 2. Adding is safe · එකතු කරන එක safe

**Watch:** Orders adds estimatedDelivery. All three clients get it. The new ones show it; Mobile app 1.0 doesn’t know it and ignores it (“ignores new field · fine”).

**බලන්න:** Orders estimatedDelivery එකතු කරනවා. Clients තුනටම ඒක ලැබෙනවා. අලුත් ඒවා ඒක පෙන්නනවා; Mobile app 1.0 ඒක දන්නේ නැහැ, ඒ නිසා අතාරිනවා (“අලුත් field අතාරිනවා · හරි”).

#### Beginner

**In simple words**

The shop starts writing the delivery day on every order slip. The new apps show it. The old app doesn’t know what it is, so it just skips it, and everything still works.

**Like in real life**

A letter with an extra P.S.: you can read the letter fine even if you skip the P.S.

**සරලව කිව්වොත්**

කඩේ හැම order slip එකකම delivery දවස ලියන්න පටන් ගන්නවා. අලුත් apps ඒක පෙන්නනවා. පරණ app එක ඒ මොකක්ද කියලා දන්නේ නැහැ, ඒ නිසා පැනලා යනවා, ඔක්කොම තාමත් වැඩ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අමතර P.S. එකක් තියෙන ලියුමක්: P.S. එක කියවන්නේ නැතුවත් ලියුම හොඳට තේරෙනවා.

#### Advanced

**How it works**

Additive changes don’t break a client that reads tolerantly: a new response field, a new optional parameter, a new endpoint, a new optional header (GitHub’s list).

- **Tolerant reader:** (Fowler): read only the fields you need, ignore the rest, and keep the reading code in one place.
- **New enum values:** are additive too (GitHub, Stripe’s “open enums”), so a client needs a fallback for a status it doesn’t know.

**Example**

_A new field the old app ignores_

```json
{ "id": 1042, "status": "shipped", "price": 89.0, "estimatedDelivery": "2026-12-04" }
```

**මෙය වැඩ කරන හැටි**

Tolerant විදිහට කියවන client එකක් additive changes වලින් කැඩෙන්නේ නැහැ: අලුත් response field එකක්, අලුත් optional parameter එකක්, අලුත් endpoint එකක්, අලුත් optional header එකක් (GitHub ගේ list එක).

- **Tolerant reader:** (Fowler): ඔයාට ඕනේ fields විතරක් කියවන්න, අනිත් ඒවා අතාරින්න, කියවන code එක එක තැනක තියාගන්න.
- **අලුත් enum values:** මේවත් additive (GitHub, Stripe ගේ “open enums”), ඒ නිසා client එකට නොදන්න status එකකට fallback එකක් ඕනේ.

**උදාහරණය**

_පරණ app එක අතාරින අලුත් field එකක්_

```json
{ "id": 1042, "status": "shipped", "price": 89.0, "estimatedDelivery": "2026-12-04" }
```

_Words to know:_ Additive change, Tolerant reader · _Message:_ The order with a new field, estimatedDelivery

---

### 3. Changing breaks · වෙනස් කරනකොට කැඩෙනවා

**Watch:** Orders changes price to an object. The Web app and Mobile app 2.0 were updated for it and show $89.00 (“$89.00 · fine”). Mobile app 1.0 still expects a number and shows $NaN (“price: NaN”).

**බලන්න:** Orders price එක object එකකට වෙනස් කරනවා. Web app එකයි Mobile app 2.0 යි ඒකට update කරලා තිබ්බ නිසා $89.00 පෙන්නනවා (“$89.00 · හරි”). Mobile app 1.0 තාම number එකක් බලාපොරොත්තු වෙනවා, $NaN පෙන්නනවා (“price: NaN”).

#### Beginner

**In simple words**

Now the shop writes the price in a new way: “8900 cents, in dollars”. The new apps understand. The old app was expecting a plain number, gets confused, and shows nonsense.

**Like in real life**

Someone changes the shape of a plug: every old socket stops working.

**සරලව කිව්වොත්**

දැන් කඩේ මිල ලියන්නේ අලුත් විදිහකට: “ශත 8900 යි, ඩොලර් වලින්”. අලුත් apps වලට තේරෙනවා. පරණ app එක බලාපොරොත්තු වුණේ සරල number එකක්, ඒකට පැටලිලා විකාර පෙන්නනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුහරි plug එකේ හැඩය වෙනස් කරනවා: පරණ sockets ඔක්කොම වැඩ නැති වෙනවා.

#### Advanced

**How it works**

Breaking changes (GitHub’s list): removing or renaming a field or parameter, changing a field’s type, adding a required parameter, making an optional one required, removing an enum value, adding validation, changing authentication.

The old app formats an object as money and gets NaN. Nothing failed on the server, so no alert fires; only users see it.

**Example**

_One field, two shapes_

```
v1: "price": 89.00
v2: "price": { "amount": 8900, "currency": "USD" }
Mobile app 1.0: formatMoney({ amount: 8900, … }) → "$NaN"
```

**මෙය වැඩ කරන හැටි**

Breaking changes (GitHub ගේ list එක): field එකක් හෝ parameter එකක් අයින් කරන එක හෝ නම වෙනස් කරන එක, field එකක type එක වෙනස් කරන එක, required parameter එකක් එකතු කරන එක, optional එකක් required කරන එක, enum value එකක් අයින් කරන එක, validation එකතු කරන එක, authentication වෙනස් කරන එක.

පරණ app එක object එකක් සල්ලි විදිහට format කරලා NaN ගන්නවා. Server එකේ මුකුත් fail වුණේ නැති නිසා alert එකක් එන්නේ නැහැ; දකින්නේ users විතරයි.

**උදාහරණය**

_එක field එකක්, හැඩ දෙකක්_

```
v1: "price": 89.00
v2: "price": { "amount": 8900, "currency": "USD" }
Mobile app 1.0: formatMoney({ amount: 8900, … }) → "$NaN"
```

_Words to know:_ Breaking change · _Message:_ The order: price is now an object

---

## Ways to version · Version කරන විදි

### 4. A version in the URL · URL එකේ version එකක්

**Watch:** Mobile app 1.0 calls /v1/orders/1042; Mobile app 2.0 calls /v2/orders/1042. The gateway’s Route station sends v1 to Orders v1 and v2 to Orders. Both apps are fine, but there are now two deployments (“2 deployments to run”).

**බලන්න:** Mobile app 1.0 /v1/orders/1042 call කරනවා; Mobile app 2.0 /v2/orders/1042 call කරනවා. Gateway එකේ Route station එක v1 Orders v1 වලටත් v2 Orders වලටත් යවනවා. Apps දෙකම හරි, ඒත් දැන් deployments දෙකක් තියෙනවා (“run කරන්න deployments 2”).

#### Beginner

**In simple words**

The shop keeps two counters: one with the old way of writing prices, one with the new way. Old apps go to the old counter, new apps to the new one. Everyone’s happy, but the shop has to staff two counters.

**Like in real life**

A road with an old bridge and a new one next to it, both kept open.

**සරලව කිව්වොත්**

කඩේ counters දෙකක් තියාගන්නවා: එකක් මිල පරණ විදිහට ලියනවා, අනික අලුත් විදිහට. පරණ apps පරණ counter එකට, අලුත් ඒවා අලුත් එකට. හැමෝම සතුටින්, ඒත් කඩේට counters දෙකකට මිනිස්සු තියන්න වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ පාලමකුයි ඒ ළඟම අලුත් පාලමකුයි තියෙන පාරක්, දෙකම ඇරලා.

#### Advanced

**How it works**

- **How:** the major version is the first part of the path (Google AIP-185: v1, never v1.1). Easy to see, to route, to cache and to try in a browser.
- **Cost:** each major version is a deployment (or a code path) to run, patch and monitor, and the same order has a different URL in each version.
- **Who:** Google APIs and many public REST APIs.

**Example**

_Two versions, two deployments_

```
GET /v1/orders/1042   → Orders v1 → "price": 89.00
GET /v2/orders/1042   → Orders    → "price": { "amount": 8900, "currency": "USD" }
```

**මෙය වැඩ කරන හැටි**

- **කොහොමද:** major version එක path එකේ පළවෙනි කොටස (Google AIP-185: v1, කවදාවත් v1.1 නෙවෙයි). බලන්න, route කරන්න, cache කරන්න, browser එකේ try කරන්න ලේසියි.
- **වියදම:** හැම major version එකක්ම run කරන්න, patch කරන්න, monitor කරන්න ඕනේ deployment එකක් (හෝ code path එකක්), එකම order එකට හැම version එකකම වෙනස් URL එකක්.
- **කවුද:** Google APIs සහ ගොඩක් public REST APIs.

**උදාහරණය**

_Versions දෙකක්, deployments දෙකක්_

```
GET /v1/orders/1042   → Orders v1 → "price": 89.00
GET /v2/orders/1042   → Orders    → "price": { "amount": 8900, "currency": "USD" }
```

_Words to know:_ URL versioning, Major version · _Message:_ Ask for the order at /v1

---

### 5. A version in a header · Header එකක version එකක්

**Watch:** Both apps call the same URL, /orders/1042, with an Api-Version header. The gateway’s Version station reads it, and Route picks the deployment (“same URL · Vary: Api-Version”).

**බලන්න:** Apps දෙකම එකම URL එකට call කරනවා, /orders/1042, Api-Version header එකක් එක්ක. Gateway එකේ Version station එක ඒක කියවනවා, Route deployment එක තෝරනවා (“එකම URL · Vary: Api-Version”).

#### Beginner

**In simple words**

Now there’s one door, and you say which way you’d like the answer written: “the old way, please” or “the new way, please”. The shop checks your note and answers that way.

**Like in real life**

One help line where you press 1 for English or 2 for Sinhala.

**සරලව කිව්වොත්**

දැන් තියෙන්නේ එක දොරයි, ඔයා කියනවා උත්තරේ ලියන්න ඕනේ කොහොමද කියලා: “පරණ විදිහට” නැත්නම් “අලුත් විදිහට”. කඩේ ඔයාගේ note එක බලලා ඒ විදිහට උත්තර දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉංග්‍රීසි නම් 1, සිංහල නම් 2 ඔබන්න කියන එකම help line එකක්.

#### Advanced

**How it works**

- **How:** a request header carries the version, often a release date: GitHub uses X-GitHub-Api-Version: 2026-03-10, Stripe uses Stripe-Version. Azure uses a query parameter instead, ?api-version=2021-06-04, required on every call.
- **Defaults matter:** GitHub treats a request with no header as 2022-11-28; Stripe uses the version pinned to the account on its first request.
- **Caches:** the URL no longer identifies the answer, so responses need Vary: Api-Version (RFC 9110), or a shared cache can hand a v2 answer to a v1 client.

**Example**

_The version in a header_

```http
GET /orders/1042 HTTP/1.1
Api-Version: 2025-01-15

HTTP/1.1 200 OK
Vary: Api-Version
```

**මෙය වැඩ කරන හැටි**

- **කොහොමද:** request header එකක version එක යනවා, ගොඩක් වෙලාවට release දවසක්: GitHub X-GitHub-Api-Version: 2026-03-10 පාවිච්චි කරනවා, Stripe Stripe-Version. Azure ඒ වෙනුවට query parameter එකක් පාවිච්චි කරනවා, ?api-version=2021-06-04, හැම call එකකටම අනිවාර්යයි.
- **Defaults වැදගත්:** header එකක් නැති request එකක් GitHub සලකන්නේ 2022-11-28 විදිහට; Stripe පාවිච්චි කරන්නේ account එකේ පළවෙනි request එකේදී pin කරපු version එක.
- **Caches:** URL එකෙන් තවදුරටත් උත්තරේ හඳුනගන්න බැහැ, ඒ නිසා responses වලට Vary: Api-Version ඕනේ (RFC 9110), නැත්නම් shared cache එකක් v2 උත්තරයක් v1 client කෙනෙකුට දෙන්න පුළුවන්.

**උදාහරණය**

_Header එකක version එක_

```http
GET /orders/1042 HTTP/1.1
Api-Version: 2025-01-15

HTTP/1.1 200 OK
Vary: Api-Version
```

_Words to know:_ Header versioning, Date-based version, Vary · _Message:_ Same URL, Api-Version: 2025-01-15

---

### 6. One core, translated at the edge · එක core එකක්, edge එකේදී පරිවර්තනය කරනවා

**Watch:** Orders v1 is switched off. Mobile app 1.0’s request goes to Orders like everyone else’s. On the way back, the gateway’s Transform station turns the v2 answer into the v1 shape (price back to a number), and the old app is fine (“1 deployment · transforms × 1”).

**බලන්න:** Orders v1 off කරනවා. Mobile app 1.0 ගේ request එකත් අනිත් හැමෝගෙම වගේ Orders වලට යනවා. ආපහු එනකොට gateway එකේ Transform station එක v2 උත්තරේ v1 හැඩයට හරවනවා (price ආයෙත් number එකක්), පරණ app එක හරි (“deployment 1 · transforms × 1”).

#### Beginner

**In simple words**

The shop keeps only the new counter. When an old app asks, a helper at the door rewrites the new answer the old way before handing it over. One counter, and everyone still understands.

**Like in real life**

A translator: the speaker only speaks one language, and the translator makes it work for everyone else.

**සරලව කිව්වොත්**

කඩේ තියාගන්නේ අලුත් counter එක විතරයි. පරණ app එකක් ඇහුවම, දොර ළඟ ඉන්න උදව්කාරයෙක් අලුත් උත්තරේ පරණ විදිහට ආයෙත් ලියලා දෙනවා. එක counter එකයි, හැමෝටම තාමත් තේරෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරිවර්තකයෙක් වගේ: කතා කරන කෙනා දන්නේ එක භාෂාවයි, පරිවර්තකයා අනිත් හැමෝටම තේරෙන්න සලස්සනවා.

#### Advanced

**How it works**

- **How (Stripe):** the API builds every response at the current version, then walks back through “version change modules”, each undoing one breaking change, until it reaches the caller’s version. Old versions live in small transforms instead of old code paths.
- **Cost:** each transform must stay correct as the core changes, and some changes (side effects, removed features) can’t be expressed as a transform.

Stripe does this in its API layer; the gateway here stands for the edge of the API.

**Example**

_Walking an answer back to v1_

```
core answer (v2):        "price": { "amount": 8900, "currency": "USD" }
transform → 2025-01-15:  price = amount / 100   (USD only in v1)
sent to Mobile app 1.0:  "price": 89.00
```

**මෙය වැඩ කරන හැටි**

- **කොහොමද (Stripe):** API එක හැම response එකක්ම මුලින් හදන්නේ current version එකට, ඊට පස්සේ “version change modules” හරහා ආපස්සට යනවා, හැම එකක්ම එක breaking change එකක් undo කරනවා, caller ගේ version එකට එනකම්. පරණ versions තියෙන්නේ පරණ code paths වල නෙවෙයි, පොඩි transforms වල.
- **වියදම:** core එක වෙනස් වෙනකොට හැම transform එකක්ම හරියට තියාගන්න ඕනේ, සමහර changes (side effects, අයින් කරපු features) transform එකකින් කියන්න බැහැ.

Stripe මේක කරන්නේ API layer එකේ; මෙතන gateway එකෙන් පෙන්නන්නේ API එකේ edge එක.

**උදාහරණය**

_උත්තරයක් ආපහු v1 වලට_

```
core answer (v2):        "price": { "amount": 8900, "currency": "USD" }
transform → 2025-01-15:  price = amount / 100   (USD only in v1)
sent to Mobile app 1.0:  "price": 89.00
```

_Words to know:_ Version transform · _Message:_ The current answer, transformed to the v1 shape

---

## Retiring a version · Version එකක් retire කරන හැටි

### 7. Deprecate, then sunset · Deprecate කරලා, ඊට පස්සේ sunset

**Watch:** Every v1 answer now carries Deprecation and Sunset headers. The gateway counts who still calls v1 (“v1 traffic 12% · sunset Jun 30”).

**බලන්න:** දැන් හැම v1 උත්තරයක්ම Deprecation සහ Sunset headers එක්ක එනවා. Gateway එක තාම v1 call කරන්නේ කවුද කියලා ගණන් කරනවා (“v1 traffic 12% · sunset Jun 30”).

#### Beginner

**In simple words**

The shop puts a note in every old-style answer: “we’ll stop writing it this way on 30 June next year”. And it counts how many people still ask the old way, so it knows when it’s safe to stop.

**Like in real life**

A sign in a shop window: “closing on 30 June, come to our new shop”.

**සරලව කිව්වොත්**

කඩේ හැම පරණ විදිහේ උත්තරයකම note එකක් දානවා: “ලබන අවුරුද්දේ ජූනි 30 ඉඳන් අපි මේ විදිහට ලියන්නේ නැහැ”. තාම පරණ විදිහට අහන්නේ කී දෙනාද කියලත් ගණන් කරනවා, නවත්තන්න safe වෙන්නේ කවද්ද කියලා දැනගන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේ window එකේ board එකක්: “ජූනි 30 වහනවා, අපේ අලුත් කඩේට එන්න”.

#### Advanced

**How it works**

- **Deprecation:** (RFC 9745): this version is, or will be, deprecated; nothing changes in how it behaves. Its value is a structured date (@ and a Unix time).
- **Sunset:** (RFC 8594): the time it’s expected to stop answering; it mustn’t be earlier than the deprecation date. A Link with rel=“deprecation” or rel=“sunset” can point to the migration guide.
- **Measure, then decide:** log the version of every request, and contact the clients still on it. GitHub supports an old version for 24 months after a new one ships.

**Example**

_A deprecated answer_

```http
HTTP/1.1 200 OK
Deprecation: @1780272000
Sunset: Wed, 30 Jun 2027 23:59:59 GMT
Link: <https://api.shop.example/docs/v2-migration>; rel="deprecation"
```

**මෙය වැඩ කරන හැටි**

- **Deprecation:** (RFC 9745): මේ version එක deprecate කරලා, නැත්නම් කරනවා; ඒක වැඩ කරන විදිහ මුකුත් වෙනස් වෙන්නේ නැහැ. ඒකේ value එක structured date එකක් (@ සහ Unix time එකක්).
- **Sunset:** (RFC 8594): ඒක උත්තර දෙන එක නවත්තයි කියලා බලාපොරොත්තු වෙන වෙලාව; ඒක deprecation date එකට කලින් වෙන්න බැහැ. rel=“deprecation” හෝ rel=“sunset” තියෙන Link එකකින් migration guide එකට point කරන්න පුළුවන්.
- **මැනලා, ඊට පස්සේ තීරණය කරන්න:** හැම request එකකම version එක log කරන්න, තාම ඒකේ ඉන්න clients ලට කියන්න. GitHub අලුත් version එකක් ආවට පස්සේ පරණ එකට මාස 24 ක් support කරනවා.

**උදාහරණය**

_Deprecate කරපු උත්තරයක්_

```http
HTTP/1.1 200 OK
Deprecation: @1780272000
Sunset: Wed, 30 Jun 2027 23:59:59 GMT
Link: <https://api.shop.example/docs/v2-migration>; rel="deprecation"
```

_Words to know:_ Deprecation, Sunset · _Message:_ A v1 answer with Deprecation and Sunset

---

### 8. The front end’s side · Front end එකේ පැත්ත

**Watch:** The Web app gets an order with a status it doesn’t know yet (out_for_delivery) and shows a neutral label instead of crashing (“unknown status → fallback”). Mobile app 2.0 sends its version and gets the minimum supported version back (“2.0 ≥ minimum 1.5 · OK”).

**බලන්න:** Web app එකට තාම නොදන්න status එකක් තියෙන order එකක් එනවා (out_for_delivery), crash වෙනවා වෙනුවට සාමාන්‍ය label එකක් පෙන්නනවා (“නොදන්න status → fallback”). Mobile app 2.0 තමන්ගේ version එක යවලා minimum supported version එක ආපහු ගන්නවා (“2.0 ≥ minimum 1.5 · හරි”).

#### Beginner

**In simple words**

A good app is ready for surprises: if the shop says something new, the app says “on its way” instead of falling over. And every time it opens, the app asks the shop: “am I still new enough?”.

**Like in real life**

Checking the date on the milk before you drink it.

**සරලව කිව්වොත්**

හොඳ app එකක් පුදුම දේවල් වලට ලෑස්තියි: කඩේ අලුත් දෙයක් කිව්වොත් app එක වැටෙනවා වෙනුවට “එනගමන්” කියනවා. ඇරෙන හැම වෙලාවකම app එක කඩෙන් අහනවා: “මම තාම ඇති තරම් අලුත්ද?”.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කිරි බොන්න කලින් ඒකේ දිනය බලනවා වගේ.

#### Advanced

**How it works**

- **Read tolerantly:** parse only what you use, validate at the boundary, and keep a default branch for every enum.
- **Send your version:** (App-Version: 2.0) so the API can measure and target old clients.
- **Check a minimum version:** at start-up and show “Please update” instead of breaking. It only helps if the old app shipped with the check.
- **Typed clients and contract tests:** generate types from an API spec (OpenAPI), and test the fields you read against it in CI.
- **GraphQL:** usually skips versions: add fields, mark old ones @deprecated(reason: …), and remove them when no client still asks for them.

**Example**

_A fallback and a version check_

```
switch (order.status) {
  case "shipped": …; case "delivered": …;
  default: label = "On its way";   // a status this build doesn’t know
}
GET /app-config → { "minimumVersion": "1.5" }
```

**මෙය වැඩ කරන හැටි**

- **Tolerant විදිහට කියවන්න:** පාවිච්චි කරන දේ විතරක් parse කරන්න, boundary එකේදී validate කරන්න, හැම enum එකකටම default branch එකක් තියාගන්න.
- **ඔයාගේ version එක යවන්න:** (App-Version: 2.0) එතකොට API එකට පරණ clients මනින්නයි ඉලක්ක කරන්නයි පුළුවන්.
- **Minimum version එකක් check කරන්න:** start-up එකේදී, කැඩෙනවා වෙනුවට “Please update” පෙන්නන්න. ඒක උදව් වෙන්නේ පරණ app එක ඒ check එකත් එක්ක ship කරලා තිබ්බොත් විතරයි.
- **Typed clients සහ contract tests:** API spec එකකින් (OpenAPI) types හදන්න, ඔයා කියවන fields ඒකට එරෙහිව CI එකේ test කරන්න.
- **GraphQL:** ගොඩක් වෙලාවට versions නැතුවම යනවා: fields එකතු කරනවා, පරණ ඒවා @deprecated(reason: …) කරනවා, කිසිම client කෙනෙක් ඉල්ලන්නේ නැති වුණාම අයින් කරනවා.

**උදාහරණය**

_Fallback එකක් සහ version check එකක්_

```
switch (order.status) {
  case "shipped": …; case "delivered": …;
  default: label = "On its way";   // a status this build doesn’t know
}
GET /app-config → { "minimumVersion": "1.5" }
```

_Words to know:_ Minimum supported version, Open enum, Contract test · _Message:_ Minimum supported version: 1.5

---

## Scenarios

## Scenario: The fix that only reached v2 · v2 ට විතරක් ගිය fix එක

A bug is fixed in the current deployment but not in the old one, so users of the old app keep getting it.

Bug එකක් current deployment එකේ fix කළා, ඒත් පරණ එකේ නැහැ, ඒ නිසා පරණ app එකේ users ට තාමත් ඒක වදිනවා.

### 1. Two copies, one fixed · Copies දෙකක්, fix කළේ එකක්

**Watch:** A rounding bug in order totals is fixed in Orders (“fix shipped”). Mobile app 2.0 gets the right total (“total $96.12”); Mobile app 1.0’s request goes to Orders v1, which still has the bug (“total $96.11 · bug still here”).

**බලන්න:** Order totals වල rounding bug එකක් Orders වල fix කරනවා (“fix ship කළා”). Mobile app 2.0 ට හරි total එක ලැබෙනවා (“total $96.12”); Mobile app 1.0 ගේ request එක Orders v1 වලට යනවා, ඒකේ bug එක තාම තියෙනවා (“total $96.11 · bug එක තාම තියෙනවා”).

#### Beginner

**In simple words**

The shop fixed a mistake at the new counter but forgot the old one. People at the old counter still get the wrong change.

**Like in real life**

Fixing a leak in the kitchen but not in the bathroom: the house still drips.

**සරලව කිව්වොත්**

කඩේ අලුත් counter එකේ වැරැද්දක් හැදුවා, ඒත් පරණ එක අමතක වුණා. පරණ counter එකේ අයට තාමත් ඉතුරු සල්ලි වැරදියට ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුස්සියේ කාන්දුව හැදුවා, නාන කාමරේ එක නැහැ: ගේ තාමත් තෙත් වෙනවා.

#### Advanced

**How it works**

Every version that runs its own code needs every fix: security patches, bug fixes, dependency updates. That cost grows with each version kept alive, which is why teams sunset old versions or move to transforms (step 6).

**Example**

_The same order, two totals_

```
Orders (v2):    total 96.12   ← fix shipped
Orders v1:      total 96.11   ← same bug, not patched
```

**මෙය වැඩ කරන හැටි**

තමන්ගේම code run කරන හැම version එකකටම හැම fix එකක්ම ඕනේ: security patches, bug fixes, dependency updates. ජීවත් කරලා තියන හැම version එකකින්ම ඒ වියදම වැඩි වෙනවා, ඒ නිසා teams පරණ versions sunset කරනවා, නැත්නම් transforms වලට මාරු වෙනවා (පියවර 6).

**උදාහරණය**

_එකම order එක, totals දෙකක්_

```
Orders (v2):    total 96.12   ← fix shipped
Orders v1:      total 96.11   ← same bug, not patched
```

_Words to know:_ Major version · _Message:_ Total $96.11: the old bug

---

## Scenario: Sunset day · Sunset දවස

Version 1 is retired. An app that doesn’t check shows an empty screen; an app that checks its minimum version asks the user to update.

Version 1 retire කරනවා. Check නොකරන app එකක් හිස් screen එකක් පෙන්නනවා; minimum version එක check කරන app එකක් user ගෙන් update කරන්න කියලා ඉල්ලනවා.

### 1. An app that doesn’t check · Check නොකරන app එකක්

**Watch:** After 30 June, the gateway answers v1 requests with 410 Gone (“after Jun 30 · v1 → 410”). Mobile app 1.0 has no idea what that means and shows an empty screen (“410 Gone · empty screen”).

**බලන්න:** ජූනි 30 න් පස්සේ gateway එක v1 requests වලට 410 Gone දෙනවා (“Jun 30 න් පස්සේ · v1 → 410”). Mobile app 1.0 ට ඒකේ තේරුම කොහෙත්ම නොදන්න නිසා හිස් screen එකක් පෙන්නනවා (“410 Gone · හිස් screen”).

#### Beginner

**In simple words**

The old counter is closed. The old app knocks, nobody answers, and it just stands there confused.

**Like in real life**

Going to a shop that has moved, with no sign on the door.

**සරලව කිව්වොත්**

පරණ counter එක වහලා. පරණ app එක තට්ටු කරනවා, කවුරුත් උත්තර දෙන්නේ නැහැ, ඒක පැටලිලා එතනම ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දොරේ board එකක්වත් නැතුව තැන මාරු කරපු කඩේකට යනවා වගේ.

#### Advanced

**How it works**

After the sunset date the server may answer 410 Gone (GitHub does) or another error (Azure answers 400 for an unsupported version). An app that treats every error as “try again later” shows a broken page forever.

**Example**

_A retired version_

```http
GET /v1/orders/1042 HTTP/1.1

HTTP/1.1 410 Gone
```

**මෙය වැඩ කරන හැටි**

Sunset දවසින් පස්සේ server එකට 410 Gone (GitHub එහෙම කරනවා) හෝ වෙන error එකක් (Azure support නොකරන version එකකට 400 දෙනවා) දෙන්න පුළුවන්. හැම error එකක්ම “පස්සේ ආයෙ try කරන්න” කියලා සලකන app එකක් හැමදාටම කැඩිච්ච page එකක් පෙන්නනවා.

**උදාහරණය**

_Retire කරපු version එකක්_

```http
GET /v1/orders/1042 HTTP/1.1

HTTP/1.1 410 Gone
```

_Words to know:_ Sunset · _Message:_ 410 Gone: version 1 was retired

---

### 2. An app that checks its minimum version · Minimum version එක check කරන app එකක්

**Watch:** The same day, but this Mobile app 1.0 checks /app-config at start-up, sees a minimum of 1.5, and shows “Please update” with a store link (“below minimum · please update”).

**බලන්න:** එදාමයි, ඒත් මේ Mobile app 1.0 start-up එකේදී /app-config check කරනවා, minimum එක 1.5 කියලා දැකලා store link එකක් එක්ක “Please update” පෙන්නනවා (“minimum එකට අඩුයි · update කරන්න”).

#### Beginner

**In simple words**

This old app reads the sign on the door: “please get the new app”, and tells you so nicely.

**Like in real life**

A shop that has moved, with a sign on the door showing the new address.

**සරලව කිව්වොත්**

මේ පරණ app එක දොරේ තියෙන board එක කියවනවා: “කරුණාකරලා අලුත් app එක ගන්න”, ඒක ඔයාට ලස්සනට කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තැන මාරු කරපු කඩේක, දොරේ අලුත් ලිපිනය එක්ක board එකක් තියෙනවා.

#### Advanced

**How it works**

The check has to ship in version 1.0 to help on sunset day: build it into the first release. Pair it with the Deprecation and Sunset headers so the cut-off date is known months ahead.

**Example**

_The minimum-version check_

```
GET /app-config → { "minimumVersion": "1.5" }
if (appVersion < minimumVersion) show("Please update", storeLink)
```

**මෙය වැඩ කරන හැටි**

Sunset දවසේදී උදව් වෙන්න නම් check එක version 1.0 එකේම ship වෙන්න ඕනේ: පළවෙනි release එකටම ඒක දාන්න. Cut-off දවස මාස ගාණකට කලින් දැනගන්න පුළුවන් වෙන්න Deprecation සහ Sunset headers එක්ක ඒක පාවිච්චි කරන්න.

**උදාහරණය**

_Minimum-version check එක_

```
GET /app-config → { "minimumVersion": "1.5" }
if (appVersion < minimumVersion) show("Please update", storeLink)
```

_Words to know:_ Minimum supported version · _Message:_ Minimum supported version: 1.5

---

## Parts of the scene

### Web app (web)

|                   | English                                                                                                                          | සිංහල                                                                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                           | Client                                                                                                                         |
| Simple summary    | The shop’s website in a browser.                                                                                                 | Browser එකක තියෙන කඩේ website එක.                                                                                               |
| Like in real life | Like the menu on the restaurant wall: changed the moment the cook changes it.                                                    | Restaurant බිත්තියේ menu එක වගේ: කෝකියා වෙනස් කරපු ගමන් වෙනස් වෙනවා.                                                                   |
| What it does      | Shows the shopper their orders                                                                                                   | Shopper ට එයාගේ orders පෙන්නනවා                                                                                                 |
| Talks to          | API gateway                                                                                                                      | API gateway                                                                                                                    |
| Technical summary | Deployed together with the API, so it moves to a new version at once. It still needs to read tolerantly.                         | API එකත් එක්කම deploy වෙනවා, ඒ නිසා එකපාරටම අලුත් version එකට යනවා. තාමත් tolerant විදිහට කියවන්න ඕනේ.                                   |
| How it works      | Every page load fetches the latest build, so there are no old copies in use for long. A tab left open for days is the exception. | හැම page load එකකම අලුත්ම build එක ගන්නවා, ඒ නිසා පරණ copies ගොඩක් වෙලා පාවිච්චි වෙන්නේ නැහැ. දවස් ගාණක් ඇරලා තියෙන tab එකක් විතරයි ව්‍යතිරේකය. |
| Responsibilities  | Call the API and show the answers; Handle unknown enum values with a fallback                                                    | API එකට call කරලා උත්තර පෙන්නන එක; නොදන්න enum values fallback එකකින් handle කරන එක                                                 |
| Inputs            | API answers                                                                                                                      | API උත්තර                                                                                                                       |
| Outputs           | Requests                                                                                                                         | Requests                                                                                                                       |
| Examples          | unknown status → fallback                                                                                                        | නොදන්න status → fallback                                                                                                        |
| Advantages        | Always on the newest version                                                                                                     | හැමවෙලේම අලුත්ම version එකේ                                                                                                      |
| Limitations       | Open tabs can run yesterday’s code for a while                                                                                   | ඇරලා තියෙන tabs ටික වෙලාවක් ඊයේ code එක run කරන්න පුළුවන්                                                                             |
| Technologies      | React, Next.js, fetch                                                                                                            |                                                                                                                                |

### Mobile app 2.0 (app-new)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                                                    | Client                                                                                                                               |
| Simple summary    | The newest version of the shop’s app, on people’s phones.                                                                                                 | මිනිස්සුන්ගේ phones වල තියෙන කඩේ app එකේ අලුත්ම version එක.                                                                                  |
| Like in real life | Like this year’s printed catalogue.                                                                                                                       | මේ අවුරුද්දේ print කරපු catalogue එක වගේ.                                                                                                |
| What it does      | Shows the shopper their orders; Asks the shop for them                                                                                                    | Shopper ට එයාගේ orders පෙන්නනවා; ඒවා කඩෙන් ඉල්ලනවා                                                                                      |
| Talks to          | API gateway                                                                                                                                               | API gateway                                                                                                                          |
| Technical summary | The current release: it reads the new price shape, sends its version, and checks the minimum supported version.                                           | Current release එක: අලුත් price හැඩය කියවනවා, තමන්ගේ version එක යවනවා, minimum supported version එක check කරනවා.                         |
| How it works      | It’s updated only when the user installs a new release, so its code stays exactly as it shipped until then. Every API answer must still make sense to it. | ඒක update වෙන්නේ user අලුත් release එකක් install කළොත් විතරයි, ඒ නිසා එතකම් ඒකේ code එක ship කරපු විදිහටමයි. හැම API උත්තරයක්ම තාමත් ඒකට තේරෙන්න ඕනේ. |
| Responsibilities  | Call the API and show the answers; Read tolerantly; Send its version and respect the minimum supported version                                            | API එකට call කරලා උත්තර පෙන්නන එක; Tolerant විදිහට කියවන එක; තමන්ගේ version එක යවලා minimum supported version එකට ගරු කරන එක                |
| Inputs            | API answers                                                                                                                                               | API උත්තර                                                                                                                             |
| Outputs           | Requests with its app version                                                                                                                             | App version එකත් එක්ක requests                                                                                                         |
| Examples          | 2.0 ≥ minimum 1.5 · OK                                                                                                                                    | 2.0 ≥ minimum 1.5 · හරි                                                                                                               |
| Advantages        | Works offline-first and fast once installed                                                                                                               | Install කළාට පස්සේ ඉක්මනින් වැඩ කරනවා                                                                                                    |
| Limitations       | Will be the old app one day                                                                                                                               | දවසක ඒකත් පරණ app එක වෙනවා                                                                                                            |
| Technologies      | iOS, Android, React Native                                                                                                                                |                                                                                                                                      |

### Mobile app 1.0 (app-old)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                                                    | Client                                                                                                                               |
| Simple summary    | An old version of the shop’s app, still on phones that haven’t updated.                                                                                   | Update නොකරපු phones වල තාම තියෙන කඩේ app එකේ පරණ version එකක්.                                                                         |
| Like in real life | Like last year’s catalogue, still on someone’s kitchen table.                                                                                             | කාගෙහරි කුස්සියේ මේසේ තාම තියෙන ගිය අවුරුද්දේ catalogue එක වගේ.                                                                               |
| What it does      | Shows the shopper their orders; Asks the shop for them                                                                                                    | Shopper ට එයාගේ orders පෙන්නනවා; ඒවා කඩෙන් ඉල්ලනවා                                                                                      |
| Talks to          | API gateway                                                                                                                                               | API gateway                                                                                                                          |
| Technical summary | A release that can’t be changed from the server: it only understands the API as it was when it shipped.                                                   | Server එකෙන් වෙනස් කරන්න බැරි release එකක්: ඒකට තේරෙන්නේ ship කරපු වෙලාවේ API එක තිබ්බ විදිහ විතරයි.                                              |
| How it works      | It’s updated only when the user installs a new release, so its code stays exactly as it shipped until then. Every API answer must still make sense to it. | ඒක update වෙන්නේ user අලුත් release එකක් install කළොත් විතරයි, ඒ නිසා එතකම් ඒකේ code එක ship කරපු විදිහටමයි. හැම API උත්තරයක්ම තාමත් ඒකට තේරෙන්න ඕනේ. |
| Responsibilities  | Call the API and show the answers; Read tolerantly; Send its version and respect the minimum supported version                                            | API එකට call කරලා උත්තර පෙන්නන එක; Tolerant විදිහට කියවන එක; තමන්ගේ version එක යවලා minimum supported version එකට ගරු කරන එක                |
| Inputs            | API answers                                                                                                                                               | API උත්තර                                                                                                                             |
| Outputs           | Requests with its app version                                                                                                                             | App version එකත් එක්ක requests                                                                                                         |
| Examples          | 1.0 · 12% of app traffic                                                                                                                                  | 1.0 · app traffic 12%                                                                                                                |
| Advantages        | Works offline-first and fast once installed                                                                                                               | Install කළාට පස්සේ ඉක්මනින් වැඩ කරනවා                                                                                                    |
| Limitations       | Breaks on any breaking change; Can only be fixed by the user updating                                                                                     | ඕනෑම breaking change එකකින් කැඩෙනවා; හදන්න පුළුවන් user update කළොත් විතරයි                                                                   |
| Technologies      | iOS, Android, React Native                                                                                                                                |                                                                                                                                      |

### API gateway (gateway)

|                   | English                                                                                                                                                                                     | සිංහල                                                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge component                                                                                                                                                                              | Edge component                                                                                                                                                                               |
| Simple summary    | The shop’s front door: it checks which way you want the answer and sends you to the right place.                                                                                            | කඩේ ඉස්සරහ දොර: ඔයාට උත්තරේ ඕනේ කොහොමද කියලා බලලා හරි තැනට යවනවා.                                                                                                                                |
| Like in real life | Like a receptionist who knows which counter speaks your language.                                                                                                                           | ඔයාගේ භාෂාව කතා කරන counter එක මොකක්ද කියලා දන්න receptionist කෙනෙක් වගේ.                                                                                                                        |
| What it does      | Checks which version you asked for; Sends you to the right counter                                                                                                                          | ඔයා ඇහුවේ මොන version එකද කියලා බලනවා; හරි counter එකට යවනවා                                                                                                                                    |
| Talks to          | Web app; Mobile app 2.0; Mobile app 1.0; Orders; Orders v1                                                                                                                                  | Web app; Mobile app 2.0; Mobile app 1.0; Orders; Orders v1                                                                                                                                   |
| Technical summary | Reads the version (path, header or query), transforms answers between versions, routes to the right deployment, adds Deprecation and Sunset headers, and logs the version of every request. | Version එක කියවනවා (path, header හෝ query), versions අතර උත්තර transform කරනවා, හරි deployment එකට route කරනවා, Deprecation සහ Sunset headers එකතු කරනවා, හැම request එකකම version එක log කරනවා. |
| How it works      | Version reads the requested version (or applies the default), Route picks the deployment, and Transform reshapes the answer for older versions on the way back.                             | Version ඉල්ලපු version එක කියවනවා (නැත්නම් default එක දානවා), Route deployment එක තෝරනවා, Transform ආපහු එනකොට පරණ versions වලට උත්තරේ හැඩය වෙනස් කරනවා.                                             |
| Responsibilities  | Read the version and apply a default; Route or transform per version; Announce deprecation and measure usage                                                                                | Version එක කියවලා default එකක් දාන එක; Version එක අනුව route හෝ transform කරන එක; Deprecation දැනුම් දීලා පාවිච්චිය මනින එක                                                                            |
| Inputs            | Requests with a version in the path, a header or the query                                                                                                                                  | Path, header හෝ query එකේ version එකක් තියෙන requests                                                                                                                                          |
| Outputs           | Answers in the shape each client asked for                                                                                                                                                  | හැම client එකක්ම ඉල්ලපු හැඩයට උත්තර                                                                                                                                                              |
| Examples          | 2 deployments to run; 1 deployment · transforms × 1                                                                                                                                         | run කරන්න deployments 2; deployment 1 · transforms × 1                                                                                                                                        |
| Advantages        | One place for version rules; Usage numbers per version                                                                                                                                      | Version rules වලට එක තැනක්; Version එකකට පාවිච්චි ගණන්                                                                                                                                            |
| Limitations       | Transforms must keep up with the core; Another hop on every request                                                                                                                         | Transforms core එකත් එක්ක යාවත්කාලීන වෙන්න ඕනේ; හැම request එකකටම තව hop එකක්                                                                                                                      |
| Technologies      | Kong, Apigee, Azure API Management, AWS API Gateway, NGINX                                                                                                                                  |                                                                                                                                                                                              |

### Orders (orders)

|                   | English                                                                                                                           | සිංහල                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                   | Backend service                                                                                                |
| Simple summary    | The shop’s order helper, writing prices the new way.                                                                              | මිල අලුත් විදිහට ලියන කඩේ order උදව්කාරයා.                                                                            |
| Like in real life | Like the shop’s main counter.                                                                                                     | කඩේ ප්‍රධාන counter එක වගේ.                                                                                     |
| What it does      | Looks up orders; Writes the answer                                                                                                | Orders හොයනවා; උත්තරේ ලියනවා                                                                                     |
| Talks to          | API gateway                                                                                                                       | API gateway                                                                                                    |
| Technical summary | The current implementation of the orders API.                                                                                     | Orders API එකේ current implementation එක.                                                                      |
| How it works      | It answers in the current shape; older shapes are produced by separate deployments (URL versioning) or by transforms at the edge. | ඒක උත්තර දෙන්නේ current හැඩයට; පරණ හැඩ හැදෙන්නේ වෙනම deployments වලින් (URL versioning) හෝ edge එකේ transforms වලින්. |
| Responsibilities  | Store and return orders                                                                                                           | Orders store කරලා ආපහු දෙන එක                                                                                   |
| Inputs            | Requests routed by the gateway                                                                                                    | Gateway එක route කරපු requests                                                                                  |
| Outputs           | Orders in the current shape                                                                                                       | Current හැඩයේ orders                                                                                           |
| Examples          | total $96.12                                                                                                                      | total $96.12                                                                                                   |
| Advantages        | One place to change                                                                                                               | වෙනස් කරන්න තියෙන්නේ එක තැනයි                                                                                       |
| Limitations       | Every breaking change needs a plan for old clients                                                                                | හැම breaking change එකකටම පරණ clients ගැන plan එකක් ඕනේ                                                         |
| Technologies      | Any backend service, A database behind it                                                                                         |                                                                                                                |

### Orders v1 (orders-v1)

|                   | English                                                                                                                                    | සිංහල                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                            | Backend service                                                                                                            |
| Simple summary    | The old order helper, still writing prices the old way.                                                                                    | තාමත් මිල පරණ විදිහට ලියන පරණ order උදව්කාරයා.                                                                                   |
| Like in real life | Like the old counter, kept open for people with old tickets.                                                                               | පරණ tickets තියෙන අයට ඇරලා තියන පරණ counter එක වගේ.                                                                          |
| What it does      | Looks up orders; Writes the answer                                                                                                         | Orders හොයනවා; උත්තරේ ලියනවා                                                                                                 |
| Talks to          | API gateway                                                                                                                                | API gateway                                                                                                                |
| Technical summary | An old deployment kept running for v1 until it’s retired.                                                                                  | Retire කරනකම් v1 වෙනුවෙන් run කරලා තියන පරණ deployment එකක්.                                                                    |
| How it works      | The gateway routes v1 requests to it. It has to receive every security patch and bug fix the current version gets, for as long as it runs. | Gateway එක v1 requests ඒකට route කරනවා. ඒක run වෙනකම් current version එකට එන හැම security patch එකක්ම bug fix එකක්ම ඒකටත් ඕනේ. |
| Responsibilities  | Store and return orders                                                                                                                    | Orders store කරලා ආපහු දෙන එක                                                                                               |
| Inputs            | Requests routed by the gateway                                                                                                             | Gateway එක route කරපු requests                                                                                              |
| Outputs           | Orders in the v1 shape                                                                                                                     | v1 හැඩයේ orders                                                                                                            |
| Examples          | total $96.11 · bug still here                                                                                                              | total $96.11 · bug එක තාම තියෙනවා                                                                                           |
| Advantages        | Old clients keep working unchanged                                                                                                         | පරණ clients වෙනසක් නැතුව වැඩ කරනවා                                                                                           |
| Limitations       | A second deployment to run, patch and monitor                                                                                              | Run කරන්න, patch කරන්න, monitor කරන්න තව deployment එකක්                                                                       |
| Technologies      | Any backend service, A database behind it                                                                                                  |                                                                                                                            |

## Words to know

| Term                      | English                                                                                  | සිංහල                                                                                                   |
| ------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Client version            | The build of an app a user is running; old ones stay in use for months.                  | User run කරන app එකේ build එක; පරණ ඒවා මාස ගාණක් පාවිච්චි වෙනවා.                                           |
| Contract                  | What an API promises about its requests and answers, field by field.                     | API එකක් ඒකේ requests සහ උත්තර ගැන field එකින් field එක දෙන පොරොන්දුව.                                       |
| Additive change           | A change that adds something (a field, an endpoint) and breaks no client.                | දෙයක් එකතු කරන (field එකක්, endpoint එකක්), කිසිම client කෙනෙක් නොකඩන change එකක්.                             |
| Tolerant reader           | A client that reads only what it needs and ignores what it doesn’t know.                 | ඕනේ දේ විතරක් කියවලා නොදන්න දේ අතාරින client එකක්.                                                           |
| Breaking change           | A change an existing client can’t handle, such as removing a field or changing its type. | දැනට තියෙන client එකකට handle කරන්න බැරි change එකක්, field එකක් අයින් කරන එක හෝ ඒකේ type එක වෙනස් කරන එක වගේ. |
| URL versioning            | Putting the version in the path, such as /v1/orders and /v2/orders.                      | Version එක path එකට දාන එක, /v1/orders සහ /v2/orders වගේ.                                              |
| Major version             | A version number that changes only with breaking changes: v1, v2.                        | Breaking changes එක්ක විතරක් වෙනස් වෙන version number එකක්: v1, v2.                                         |
| Header versioning         | Sending the version in a request header (or query) on an unchanged URL.                  | වෙනස් නොවෙන URL එකක, version එක request header එකක (හෝ query එකේ) යවන එක.                               |
| Date-based version        | A version named by its release date, such as 2026-03-10.                                 | Release දවසෙන් නම් කරපු version එකක්, 2026-03-10 වගේ.                                                      |
| Vary                      | A response header listing the request headers that chose this answer.                    | මේ උත්තරේ තෝරපු request headers list කරන response header එකක්.                                            |
| Version transform         | Code that turns the current answer into an older version’s shape.                        | Current උත්තරේ පරණ version එකක හැඩයට හරවන code.                                                         |
| Deprecation               | Announcing that something will go away; it still works for now.                          | දෙයක් අයින් වෙනවා කියලා දැනුම් දෙන එක; දැනට තාම වැඩ.                                                         |
| Sunset                    | The date a deprecated version is expected to stop answering.                             | Deprecate කරපු version එකක් උත්තර දෙන එක නවත්තයි කියලා බලාපොරොත්තු වෙන දවස.                                    |
| Minimum supported version | The oldest app version still allowed; older ones are asked to update.                    | තාම ඉඩ දෙන පරණම app version එක; ඊට පරණ ඒවාට update කරන්න කියනවා.                                         |
| Open enum                 | A set of values that can grow, so clients need a fallback for new ones.                  | වැඩි වෙන්න පුළුවන් values set එකක්, ඒ නිසා clients ලට අලුත් ඒවාට fallback එකක් ඕනේ.                              |
| Contract test             | A test that checks a client’s expectations against the API’s contract.                   | Client එකක බලාපොරොත්තු API එකේ contract එකට එරෙහිව check කරන test එකක්.                                    |

## Message captions

| Message             | English                                         | සිංහල                                          |
| ------------------- | ----------------------------------------------- | --------------------------------------------- |
| get-order           | Ask for order 1042                              | Order 1042 ඉල්ලනවා                             |
| load-order          | The gateway asks Orders                         | Gateway එක Orders ගෙන් අහනවා                   |
| order-row           | The order, in the current shape                 | Order එක, current හැඩයට                       |
| order-v1            | The order: price is a number                    | Order එක: price එක number එකක්                 |
| order-added         | The order with a new field, estimatedDelivery   | අලුත් field එකක් එක්ක order එක, estimatedDelivery |
| order-v2            | The order: price is now an object               | Order එක: දැන් price එක object එකක්             |
| v1-get              | Ask for the order at /v1                        | /v1 එකෙන් order එක ඉල්ලනවා                      |
| v2-get              | Ask for the order at /v2                        | /v2 එකෙන් order එක ඉල්ලනවා                      |
| v1-row              | The order from the old code                     | පරණ code එකෙන් order එක                        |
| header-get-old      | Same URL, Api-Version: 2025-01-15               | එකම URL, Api-Version: 2025-01-15              |
| header-get-new      | Same URL, Api-Version: 2026-06-01               | එකම URL, Api-Version: 2026-06-01              |
| order-v1-vary       | The v1 answer, with Vary: Api-Version           | v1 උත්තරේ, Vary: Api-Version එක්ක               |
| order-v2-vary       | The v2 answer, with Vary: Api-Version           | v2 උත්තරේ, Vary: Api-Version එක්ක               |
| order-transformed   | The current answer, transformed to the v1 shape | Current උත්තරේ, v1 හැඩයට transform කරලා        |
| deprecated-response | A v1 answer with Deprecation and Sunset         | Deprecation සහ Sunset තියෙන v1 උත්තරයක්          |
| order-new-status    | An order with a status the app doesn’t know yet | App එක තාම නොදන්න status එකක් තියෙන order එකක්    |
| config-get          | The app asks: am I new enough?                  | App එක අහනවා: මම ඇති තරම් අලුත්ද?                 |
| config-get-old      | The old app asks: am I new enough?              | පරණ app එක අහනවා: මම ඇති තරම් අලුත්ද?             |
| app-config          | Minimum supported version: 1.5                  | Minimum supported version: 1.5                |
| v2-total            | Ask for the order total at /v2                  | /v2 එකෙන් order total එක ඉල්ලනවා                |
| v1-total            | Ask for the order total at /v1                  | /v1 එකෙන් order total එක ඉල්ලනවා                |
| total-row           | The right total (bug fixed)                     | හරි total එක (bug එක fix කළා)                  |
| total-row-bug       | The wrong total (old bug)                       | වැරදි total එක (පරණ bug එක)                    |
| total-right         | Total $96.12                                    | Total $96.12                                  |
| total-wrong         | Total $96.11: the old bug                       | Total $96.11: පරණ bug එක                      |
| gone-410            | 410 Gone: version 1 was retired                 | 410 Gone: version 1 retire කළා                |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                        | සිංහල                           |
| --------------- | ------------------------------ | ------------------------------ |
| deployed-today  | deployed today                 | අද deploy කළා                  |
| old-share       | 1.0 · 12% of app traffic       | 1.0 · app traffic 12%          |
| ignores-field   | ignores new field · fine       | අලුත් field අතාරිනවා · හරි         |
| price-ok        | $89.00 · fine                  | $89.00 · හරි                    |
| price-nan       | price: NaN                     | price: NaN                     |
| two-deployments | 2 deployments to run           | run කරන්න deployments 2         |
| same-url        | same URL · Vary: Api-Version   | එකම URL · Vary: Api-Version    |
| one-deployment  | 1 deployment · transforms × 1  | deployment 1 · transforms × 1  |
| price-fixed     | price: 89.00 · fine            | price: 89.00 · හරි              |
| v1-traffic      | v1 traffic 12% · sunset Jun 30 | v1 traffic 12% · sunset Jun 30 |
| fallback        | unknown status → fallback      | නොදන්න status → fallback        |
| min-ok          | 2.0 ≥ minimum 1.5 · OK         | 2.0 ≥ minimum 1.5 · හරි         |
| fix-shipped     | fix shipped                    | fix ship කළා                   |
| total-right     | total $96.12                   | total $96.12                   |
| total-wrong     | total $96.11 · bug still here  | total $96.11 · bug තාම තියෙනවා  |
| v2-only         | fix shipped · v2 only          | fix ship කළා · v2 ට විතරයි       |
| after-sunset    | after Jun 30 · v1 → 410        | Jun 30 න් පස්සේ · v1 → 410       |
| empty-screen    | 410 Gone · empty screen        | 410 Gone · හිස් screen           |
| please-update   | below minimum · please update  | minimum එකට අඩුයි · update කරන්න  |
