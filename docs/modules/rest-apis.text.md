# REST APIs module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/rest-apis/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [rest-apis.md](rest-apis.md).

---

## Main path

## Resources, not actions · Actions නෙවෙයි, resources

### 1. Things with addresses · Address එකක් තියෙන දේවල්

**Watch:** First the action style: the Shop web app calls three made-up endpoints, each with its own rules (“3 endpoints · 3 sets of rules”). Then the same three calls as resources: GET /orders/1042, GET /orders/1042/items and PATCH /orders/1042 (“1 order · 1 address”).

**බලන්න:** මුලින්ම action style එක: Shop web app එක හදාගත්ත endpoints තුනකට call කරනවා, එකින් එකට වෙනම නීති (“endpoints 3 · නීති 3ක්”). ඊට පස්සේ ඒ call තුනම resources විදිහට: GET /orders/1042, GET /orders/1042/items, PATCH /orders/1042 (“order 1 · address 1”).

#### Beginner

**In simple words**

Instead of a list of jobs (“fetch my order”, “fetch my order’s items”, “change my order’s note”), the shop gives every thing an address, like a house number. Order 1042 lives at /orders/1042. You go to that address and say what you want to do there.

**Like in real life**

A library where every book has a shelf number. You don’t need a different librarian for “find”, “borrow” and “return”.

**සරලව කිව්වොත්**

“මගේ order එක ගේන්න”, “මගේ order එකේ items ගේන්න”, “මගේ order එකේ note එක වෙනස් කරන්න” වගේ වැඩ list එකක් වෙනුවට, කඩේ හැම දේකටම ගෙදර number එකක් වගේ address එකක් දෙනවා. Order 1042 ඉන්නේ /orders/1042 එකේ. ඔයා ඒ address එකට ගිහින් එතන කරන්න ඕන දේ කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම පොතකටම රාක්ක number එකක් තියෙන library එකක් වගේ. “හොයන්න”, “ගන්න”, “ආපහු දෙන්න” කියන එකින් එකට වෙනම librarian කෙනෙක් ඕනේ නැහැ.

#### Advanced

**How it works**

- **A resource:** is anything worth naming: an order, its items, a customer, a search. Its URL identifies it (Fielding: “identification of resources”).
- **Nouns in the URL, the verb in the method.:** Plural collections (/orders), an id for one item (/orders/1042), and nesting for ownership (/orders/1042/items), kept to one level. Ids are opaque to the client.
- **Maturity:** this is level 1 of the Richardson Maturity Model (resources); the action style, one URL that takes every kind of call, is level 0.

**Example**

_The same three calls, two styles_

```
Action style (a URL per job)          Resource style
POST /api/getOrder      {id: 1042}    GET   /orders/1042
POST /api/getOrderItems {id: 1042}    GET   /orders/1042/items
POST /api/updateOrderNote {…}         PATCH /orders/1042
```

**මෙය වැඩ කරන හැටි**

- **Resource එකක්:** කියන්නේ නමක් දෙන්න වටින ඕනම දෙයක්: order එකක්, ඒකේ items, customer කෙනෙක්, search එකක්. ඒක හඳුනගන්නේ ඒකේ URL එකෙන් (Fielding: “identification of resources”).
- **URL එකේ නාම පද, verb එක method එකේ.:** Collections බහුවචනෙන් (/orders), එක item එකකට id එකක් (/orders/1042), අයිතිය පෙන්නන්න nesting (/orders/1042/items), ඒත් එක level එකකට විතරයි. Client ට ids තේරෙන්න ඕනේ නැහැ (opaque).
- **Maturity:** මේක Richardson Maturity Model එකේ level 1 (resources); හැම call එකක්ම එක URL එකකට යවන action style එක level 0.

**උදාහරණය**

_එකම call තුන, styles දෙකකින්_

```
Action style (a URL per job)          Resource style
POST /api/getOrder      {id: 1042}    GET   /orders/1042
POST /api/getOrderItems {id: 1042}    GET   /orders/1042/items
POST /api/updateOrderNote {…}         PATCH /orders/1042
```

_Words to know:_ Resource, URL, Collection · _Message:_ Read order 1042

---

### 2. The same few words everywhere · හැම තැනම එකම වචන ටික

**Watch:** The Staff app creates an order: POST /orders answers 201 Created with Location: /orders/1043 (“201 · Location /orders/1043”). It reads it back (200), then removes an item with DELETE (204).

**බලන්න:** Staff app එක order එකක් හදනවා: POST /orders එකට 201 Created එක්ක Location: /orders/1043 ලැබෙනවා (“201 · Location /orders/1043”). ඒක ආපහු කියවනවා (200), ඊට පස්සේ DELETE එකකින් item එකක් අයින් කරනවා (204).

#### Beginner

**In simple words**

Every address understands the same few words: “show me”, “add”, “replace”, “change a bit” and “remove”. Learn them once, and you can use any address in the shop.

**Like in real life**

Every door handle works the same way. You don’t need instructions for each door.

**සරලව කිව්වොත්**

හැම address එකකටම තේරෙනවා එකම වචන ටික: “පෙන්නන්න”, “එකතු කරන්න”, “මාරු කරන්න”, “ටිකක් වෙනස් කරන්න”, “අයින් කරන්න”. එක පාරක් ඉගෙනගත්තම කඩේ ඕනම address එකක් පාවිච්චි කරන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම දොර handle එකක්ම වැඩ කරන්නේ එකම විදිහට. හැම දොරකටම වෙනම උපදෙස් ඕනේ නැහැ.

#### Advanced

**How it works**

- **Uniform interface:** (Fielding): the same methods mean the same thing on every resource, so generic software understands every call: caches, proxies, logs, retry logic, the browser. The trade-off: a standard form is less efficient than one made for each job.
- **Collections and items::** POST to a collection creates a member and answers 201 Created with a Location header (RFC 9110). PUT creates or replaces at a URL the client knows (201 if created, 200 or 204 if replaced). DELETE answers 204, or 200 with a body.
- **Linked modules::** which methods are safe or idempotent is in HTTP Protocol (step 2); retrying a POST safely is the Idempotency module.

**Example**

_Five methods, two kinds of URL_

```
          /orders (collection)     /orders/1043 (one order)
GET       list orders              read the order
POST      create an order          —
PUT       —                        replace the order
PATCH     —                        change some fields
DELETE    —                        delete the order

POST /orders → 201 Created, Location: /orders/1043
```

**මෙය වැඩ කරන හැටි**

- **Uniform interface:** (Fielding): හැම resource එකකම එකම methods වල තේරුම එකයි, ඒ නිසා generic software වලට හැම call එකක්ම තේරෙනවා: caches, proxies, logs, retry logic, browser එක. Trade-off එක: standard හැඩයක් හැම job එකකටම හදපු එකකට වඩා අඩු efficient.
- **Collections සහ items::** Collection එකකට POST කළොත් අලුත් member කෙනෙක් හැදිලා 201 Created එක්ක Location header එකක් එනවා (RFC 9110). PUT එකෙන් client දන්න URL එකක හදනවා හරි මාරු කරනවා හරි (හැදුවොත් 201, මාරු කළොත් 200 හරි 204 හරි). DELETE එකට 204, නැත්නම් body එකක් එක්ක 200.
- **සම්බන්ධ modules::** කොයි methods safe ද idempotent ද කියන එක HTTP Protocol එකේ (step 2); POST එකක් safe විදිහට retry කරන එක Idempotency module එකේ.

**උදාහරණය**

_Methods පහක්, URL වර්ග දෙකක්_

```
          /orders (collection)     /orders/1043 (one order)
GET       list orders              read the order
POST      create an order          —
PUT       —                        replace the order
PATCH     —                        change some fields
DELETE    —                        delete the order

POST /orders → 201 Created, Location: /orders/1043
```

_Words to know:_ Uniform interface, Location header · _Message:_ 201 Created, Location: /orders/1043

---

### 3. What you get is a representation · ලැබෙන්නේ representation එකක්

**Watch:** The Shop web app asks for shipped orders, newest first, only id and total. The Orders API reads full rows (“rows · 14 columns”) and sends back a slim list (“3 orders · 2 fields each”).

**බලන්න:** Shop web app එක ship කරපු orders ඉල්ලනවා, අලුත්ම ඒවා මුලින්, id සහ total විතරක්. Orders API එක සම්පූර්ණ rows කියවනවා (“rows · columns 14”) සහ පොඩි list එකක් ආපහු යවනවා (“orders 3 · fields 2 බැගින්”).

#### Beginner

**In simple words**

The shop doesn’t hand you its whole notebook. It writes you a neat note with just what you asked for: only the orders that were sent, newest first, and just the number and the total.

**Like in real life**

Asking the waiter for “just the vegetarian dishes, cheapest first” instead of the whole menu.

**සරලව කිව්වොත්**

කඩේ ඔයාට එයාලගේ මුළු පොතම දෙන්නේ නැහැ. ඔයා ඉල්ලපු දේ විතරක් ලස්සනට note එකක ලියලා දෙනවා: යවපු orders විතරයි, අලුත්ම ඒවා මුලින්, number එකයි total එකයි විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Waiter ගෙන් මුළු menu එකම නෙවෙයි, “එළවළු කෑම විතරක්, අඩුම ගාණේ ඒවා මුලින්” කියලා ඉල්ලනවා වගේ.

#### Advanced

**How it works**

- **A representation:** is the resource’s state at that moment, in a format (Fielding: “manipulation of resources through representations”). Accept says what the client wants, Content-Type what it got.
- **It isn’t the database row::** don’t leak column names, internal flags or join tables. Then the database can change while the API shape stays the same.
- **Query parameters filter, sort and pick fields.:** Conventions differ (JSON:API uses sort=-created and fields[articles]=title,body); pick one and use it everywhere. Long lists need pages: see Pagination.
- **Consistent shapes::** one naming style, ISO 8601 dates, money as an integer amount plus a currency.

**Example**

_Filtered, sorted, two fields_

```http
GET /orders?status=shipped&sort=-createdAt&fields=id,total HTTP/1.1
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

[{ "id": 1042, "total": { "amount": 8900, "currency": "USD" } }, …]
```

**මෙය වැඩ කරන හැටි**

- **Representation එකක්:** කියන්නේ ඒ මොහොතේ resource එකේ state එක, format එකක (Fielding: “manipulation of resources through representations”). Accept කියන්නේ client ට ඕන දේ, Content-Type කියන්නේ ලැබුණු දේ.
- **ඒක database row එක නෙවෙයි::** column නම්, internal flags, join tables එළියට දාන්න එපා. එතකොට database එක වෙනස් වුණත් API හැඩය එහෙමම තියාගන්න පුළුවන්.
- **Query parameters වලින් filter, sort, fields තෝරන එක.:** Conventions වෙනස් (JSON:API එක sort=-created සහ fields[articles]=title,body පාවිච්චි කරනවා); එකක් තෝරලා හැම තැනම ඒක පාවිච්චි කරන්න. දිග lists වලට pages ඕනේ: Pagination බලන්න.
- **එකම විදිහේ හැඩ::** එක naming style එකක්, ISO 8601 dates, සල්ලි integer amount එකක් සහ currency එකක් විදිහට.

**උදාහරණය**

_Filter කරලා, sort කරලා, fields දෙකයි_

```http
GET /orders?status=shipped&sort=-createdAt&fields=id,total HTTP/1.1
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

[{ "id": 1042, "total": { "amount": 8900, "currency": "USD" } }, …]
```

_Words to know:_ Representation, Content negotiation, Sparse fieldset · _Message:_ Three orders, two fields each

---

## Stateless and safe to change · Stateless, වෙනස් කරන්නත් safe

### 4. Every request stands alone · හැම request එකක්ම තනියම

**Watch:** The Shop web app sends three requests, each with its own token. The Load balancer sends them to the Orders API, the copy, then the Orders API again, and every answer is right (“any copy can answer”).

**බලන්න:** Shop web app එක requests තුනක් යවනවා, හැම එකකම තමන්ගේ token එක. Load balancer එක ඒවා Orders API එකට, copy එකට, ආයෙත් Orders API එකට යවනවා, හැම උත්තරයක්ම හරි (“ඕනම copy එකකට පුළුවන්”).

#### Beginner

**In simple words**

Every time you ask, you bring your ticket. So it doesn’t matter which helper you get: any of them can read your ticket and help you.

**Like in real life**

A cinema ticket. Any usher can check it; you don’t need the one who sold it to you.

**සරලව කිව්වොත්**

ඔයා අහන හැම පාරම ඔයාගේ ticket එක අරන් එනවා. ඒ නිසා ඔයාට ලැබෙන්නේ කොයි helper ද කියන එක වැදගත් නැහැ: ඕන කෙනෙක්ට ඔයාගේ ticket එක කියවලා උදව් කරන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cinema ticket එකක් වගේ. ඕනම usher කෙනෙක්ට ඒක check කරන්න පුළුවන්; ඔයාට ඒක විකුණපු කෙනාම ඕනේ නැහැ.

#### Advanced

**How it works**

- **Stateless:** (Fielding 5.1.3): each request carries everything needed to understand it; the conversation’s state (who you are, where you are in a flow) lives on the client.
- **Resource state is fine::** orders live in the database. Stateless is about not keeping a client’s session in one server’s memory.
- **What it buys::** any copy can answer any request, so you scale by adding copies, deploy and restart without logging anyone out, and need no sticky sessions. Proxies and caches can understand each request on its own.
- **What it costs:** (Fielding): the same data (tokens, headers) travels with every request.

**Example**

_Either copy can answer_

```http
GET /orders/1042 HTTP/1.1
Authorization: Bearer eyJhbGciOi…

→ Load balancer → Orders API copy → 200 OK   (either copy can answer)
```

**මෙය වැඩ කරන හැටි**

- **Stateless:** (Fielding 5.1.3): හැම request එකකම ඒක තේරුම් ගන්න ඕන හැම දෙයක්ම තියෙනවා; සංවාදයේ state එක (ඔයා කවුද, flow එකේ කොතනද) තියෙන්නේ client ළඟ.
- **Resource state එක ප්‍රශ්නයක් නෙවෙයි::** orders තියෙන්නේ database එකේ. Stateless කියන්නේ client ගේ session එක එක server එකක memory එකේ තියාගන්නේ නැති එකට.
- **ලැබෙන වාසිය::** ඕනම copy එකකට ඕනම request එකකට උත්තර දෙන්න පුළුවන්, ඒ නිසා copies එකතු කරලා scale කරන්න, කාවවත් logout නොකර deploy සහ restart කරන්න පුළුවන්, sticky sessions ඕනේ නැහැ. Proxies සහ caches වලට හැම request එකක්ම තනියම තේරෙනවා.
- **ගෙවන මිල:** (Fielding): එකම data (tokens, headers) හැම request එකකම යනවා.

**උදාහරණය**

_ඕනම copy එකකට උත්තර දෙන්න පුළුවන්_

```http
GET /orders/1042 HTTP/1.1
Authorization: Bearer eyJhbGciOi…

→ Load balancer → Orders API copy → 200 OK   (either copy can answer)
```

_Words to know:_ Stateless, Session state, Horizontal scaling · _Message:_ Read order 1042, with a token

---

### 5. Changing data safely: PUT, PATCH and If-Match · Data safe විදිහට වෙනස් කරන හැටි: PUT, PATCH සහ If-Match

**Watch:** Both clients read order 1042 at version v3. The Staff app fixes the address with If-Match: v3 (“v3 → v4”). The Shop web app sends its note with If-Match: v3 and gets 412 (“412 · reload and retry”). It reads the order again, sends the note with If-Match: v4, and it’s saved (“note saved · v5”).

**බලන්න:** Clients දෙන්නම order 1042 version v3 එකේදී කියවනවා. Staff app එක If-Match: v3 එක්ක address එක හදනවා (“v3 → v4”). Shop web app එක If-Match: v3 එක්ක note එක යවලා 412 ගන්නවා (“412 · reload කරලා ආයෙත්”). ඒක order එක ආයෙත් කියවලා, If-Match: v4 එක්ක note එක යවනවා, save වෙනවා (“note save වුණා · v5”).

#### Beginner

**In simple words**

Two people fill in the same form. The shop writes a version number on it. When you hand it back, the shop checks: “you looked at version 3, but it’s already version 4: someone changed it after you looked”. So it asks you to look again, instead of throwing away the other person’s change.

**Like in real life**

A shared document that says “this file changed since you opened it, reload?”.

**සරලව කිව්වොත්**

දෙන්නෙක් එකම form එක පුරවනවා. කඩේ ඒකේ version number එකක් ලියනවා. ඔයා ඒක ආපහු දෙනකොට කඩේ check කරනවා: “ඔයා බැලුවේ version 3, ඒත් දැන් ඒක version 4: ඔයා බැලුවට පස්සේ කවුරුහරි වෙනස් කළා”. ඒ නිසා අනිත් කෙනාගේ වෙනස විසි කරනවා වෙනුවට, ආයෙත් බලන්න කියලා ඔයාගෙන් ඉල්ලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“ඔයා open කළාට පස්සේ මේ file එක වෙනස් වුණා, reload කරන්නද?” කියන shared document එකක් වගේ.

#### Advanced

**How it works**

- **PUT sends the whole new state:** (RFC 9110): fields you leave out are gone, so the client must send back everything it read. Repeating it has the same effect.
- **PATCH sends a change:** (RFC 5789), applied all or nothing. With JSON Merge Patch (RFC 7396, application/merge-patch+json) you send only the fields to change, and null removes one. JSON Patch (RFC 6902) is a list of operations, useful for arrays. PATCH isn’t idempotent in general.
- **If-Match stops the lost update:** (RFC 9110): the server compares the client’s ETag with the current one and, if they differ, doesn’t apply the change and answers 412. It needs a strong ETag (no W/). A server can insist with 428 Precondition Required (RFC 6585).

**Example**

_A change based on an old version_

```http
PATCH /orders/1042 HTTP/1.1
If-Match: "v3"
Content-Type: application/merge-patch+json

{"note":"Leave at the door"}

HTTP/1.1 412 Precondition Failed
```

**මෙය වැඩ කරන හැටි**

- **PUT යවන්නේ මුළු අලුත් state එකම:** (RFC 9110): ඔයා අත අරින fields නැති වෙනවා, ඒ නිසා client කියවපු හැම දෙයක්ම ආපහු යවන්න ඕනේ. ආයෙත් යැව්වත් ප්‍රතිඵලය එකයි.
- **PATCH යවන්නේ වෙනසක්:** (RFC 5789), ඔක්කොම නැත්නම් කිසිම දෙයක් නැහැ කියන විදිහට apply වෙනවා. JSON Merge Patch (RFC 7396, application/merge-patch+json) එකෙන් වෙනස් කරන්න ඕන fields විතරක් යවනවා, null එකකින් field එකක් අයින් වෙනවා. JSON Patch (RFC 6902) කියන්නේ operations list එකක්, arrays වලට හොඳයි. PATCH සාමාන්‍යයෙන් idempotent නැහැ.
- **If-Match lost update එක නවත්තනවා:** (RFC 9110): server එක client ගේ ETag එක දැන් තියෙන එකත් එක්ක සසඳනවා, වෙනස් නම් change එක apply නොකර 412 දෙනවා. ඒකට strong ETag එකක් ඕනේ (W/ නැති). Server එකකට 428 Precondition Required (RFC 6585) එකෙන් ඒක අනිවාර්ය කරන්නත් පුළුවන්.

**උදාහරණය**

_පරණ version එකක් මත හදපු වෙනසක්_

```http
PATCH /orders/1042 HTTP/1.1
If-Match: "v3"
Content-Type: application/merge-patch+json

{"note":"Leave at the door"}

HTTP/1.1 412 Precondition Failed
```

_Words to know:_ JSON Merge Patch, If-Match, Lost update · _Message:_ 412: the order changed since you read it

---

### 6. Errors a client can act on · Client ට වැඩ කරන්න පුළුවන් errors

**Watch:** The Shop web app sends an order with a quantity of 0 and a four-digit postcode. The API answers 422 with Problem Details (“422 · 2 field errors”), and the app shows each message under its field (“shown next to 2 fields”).

**බලන්න:** Shop web app එක quantity 0 සහ ඉලක්කම් හතරේ postcode එකක් එක්ක order එකක් යවනවා. API එක Problem Details එක්ක 422 දෙනවා (“422 · field errors 2”), app එක හැම message එකක්ම ඒකේ field එකට යටින් පෙන්නනවා (“fields 2 ළඟ පෙන්නුවා”).

#### Beginner

**In simple words**

When you fill in the form wrong, a good shop doesn’t just say “No”. It says “you need at least 1 mug, and the postcode needs 5 digits”, and points at the exact boxes.

**Like in real life**

A teacher who circles the exact mistakes in your homework instead of writing “wrong” at the top.

**සරලව කිව්වොත්**

ඔයා form එක වැරදියට පුරවලා දුන්නම, හොඳ කඩේකින් “බැහැ” කියලා විතරක් කියන්නේ නැහැ. “අඩුම තරමේ mug එකක් ඕනේ, postcode එකට ඉලක්කම් 5ක් ඕනේ” කියලා හරියටම box දෙක පෙන්නනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Homework එකේ උඩින් “වැරදියි” කියලා ලියනවා වෙනුවට හරියටම වැරදි ටික රවුම් කරන teacher කෙනෙක් වගේ.

#### Advanced

**How it works**

- **The status code is for generic software:** (caches, retries, logs, monitoring): 400 malformed, 401/403 who you are and what you may do, 404, 409 conflicts with the current state, 412 failed precondition, 422 well-formed but invalid content (RFC 9110). APIs disagree on validation: GitHub answers 422 “Validation Failed”; Stripe answers 400 with param naming the field. Pick one rule and document it.
- **The body is for the client::** Problem Details (RFC 9457, replacing RFC 7807), application/problem+json, with type (a URI, the problem’s id), title, status (must match the real code), detail, instance, plus your own members. The errors list below is such a member, taken from the RFC’s own example.
- **Never 200 with an error inside::** every generic tool would count it as a success.
- **In the client::** switch on type, and show detail to people.

**Example**

_Two field errors, with JSON Pointers_

```http
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.shop.example/problems/validation",
  "title": "Your order isn’t valid.",
  "status": 422,
  "errors": [
    { "pointer": "#/items/0/qty", "detail": "must be at least 1" },
    { "pointer": "#/address/postcode", "detail": "must have 5 digits" }
  ]
}
```

**මෙය වැඩ කරන හැටි**

- **Status code එක generic software වලට:** (caches, retries, logs, monitoring): 400 හැඩය වැරදියි, 401/403 ඔයා කවුද සහ මොනවා කරන්න පුළුවන්ද, 404, 409 දැන් තියෙන state එකත් එක්ක ගැටෙනවා, 412 precondition එක fail, 422 හැඩය හරි ඒත් අගයන් වැරදියි (RFC 9110). Validation ගැන APIs එකඟ නැහැ: GitHub 422 “Validation Failed” දෙනවා; Stripe 400 එකක් field එක කියන param එකත් එක්ක දෙනවා. එක නීතියක් තෝරලා document කරන්න.
- **Body එක client ට::** Problem Details (RFC 9457, RFC 7807 වෙනුවට), application/problem+json, type (URI එකක්, problem එකේ id එක), title, status (ඇත්ත code එකට ගැලපෙන්න ඕනේ), detail, instance, ඒ වගේම ඔයාගේම members. පහළ errors list එක එහෙම member කෙනෙක්, RFC එකේම උදාහරණයෙන් ගත්තේ.
- **Error එකක් ඇතුළේ තියෙන 200 කවදාවත් එපා::** හැම generic tool එකක්ම ඒක success එකක් විදිහට ගණන් ගන්නවා.
- **Client එකේ::** type එක අනුව තීරණය කරන්න, detail එක මිනිස්සුන්ට පෙන්නන්න.

**උදාහරණය**

_JSON Pointers එක්ක field errors දෙකක්_

```http
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.shop.example/problems/validation",
  "title": "Your order isn’t valid.",
  "status": 422,
  "errors": [
    { "pointer": "#/items/0/qty", "detail": "must be at least 1" },
    { "pointer": "#/address/postcode", "detail": "must have 5 digits" }
  ]
}
```

_Words to know:_ Problem Details, Validation error, JSON Pointer · _Message:_ 422 with two field errors

---

## Beyond create, read, update, delete · Create, read, update, delete වලින් එහාට

### 7. Actions and long jobs · Actions සහ දිග jobs

**Watch:** The Staff app cancels order 1043 (“cancelled · refund started”). Then the Shop web app asks for a CSV of every order and gets 202 Accepted with a job at /exports/7 (“202 · job 7 running”). The Export worker builds it while the app asks how it’s going, until the file is ready (“done · file ready”).

**බලන්න:** Staff app එක order 1043 cancel කරනවා (“cancel කළා · refund පටන් ගත්තා”). ඊට පස්සේ Shop web app එක හැම order එකකම CSV එකක් ඉල්ලලා /exports/7 එකේ job එකක් එක්ක 202 Accepted ගන්නවා (“202 · job 7 යනවා”). App එක කොහොමද යන්නේ කියලා අහද්දී Export worker එක ඒක හදනවා, file එක ready වෙනකම් (“ඉවරයි · file එක ready”).

#### Beginner

**In simple words**

Some jobs aren’t just “look” or “change”. Cancelling an order also gives the money back and sends an email, so it gets its own button. And some jobs take a long time, like copying out every order ever. The shop says: “OK, I’ve started. Here’s ticket number 7; come back and ask how it’s going.”

**Like in real life**

Dropping off a coat for cleaning: you get a ticket and come back later.

**සරලව කිව්වොත්**

සමහර වැඩ “බලන්න” හරි “වෙනස් කරන්න” හරි විතරක් නෙවෙයි. Order එකක් cancel කරනකොට සල්ලි ආපහු දෙනවා, email එකක් යවනවා, ඒ නිසා ඒකට වෙනම button එකක්. සමහර වැඩ ගොඩක් වෙලා යනවා, හැම order එකක්ම පිටපත් කරනවා වගේ. කඩේ කියනවා: “හරි, පටන් ගත්තා. මෙන්න ticket number 7; ආපහු ඇවිත් කොහොමද යන්නේ කියලා අහන්න.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Coat එකක් clean කරන්න දෙනවා වගේ: ticket එකක් අරන් පස්සේ ඇවිත් ගන්නවා.

#### Advanced

**How it works**

- **Actions::** if it’s only a field change, PATCH it. If it has rules and side effects (refund, email, stock), many APIs give it its own URL and use POST: Stripe has POST /v1/payment_intents/{id}/cancel. Others name it as a noun (POST /orders/1043/cancellation). Cancelling a shipped order answers 409 Conflict.
- **Long jobs::** 202 Accepted means accepted, not done; RFC 9110 calls it “intentionally noncommittal”. The answer should describe the status and point to a status monitor: a job resource the client asks about (Location, or Azure’s Operation-Location), with Retry-After to pace the polling. When it’s done, the job links to the result.
- **Instead of polling,:** a server can push progress: see Server-Sent Events.

**Example**

_A job, then its result_

```http
POST /exports HTTP/1.1
Content-Type: application/json

{ "format": "csv", "from": "2026-01-01" }

HTTP/1.1 202 Accepted
Location: /exports/7
Retry-After: 2

{ "id": 7, "status": "running" }

GET /exports/7 → 200 { "id": 7, "status": "succeeded", "file": "/exports/7/file" }
```

**මෙය වැඩ කරන හැටි**

- **Actions::** field එකක් වෙනස් කරනවා විතරක් නම් PATCH කරන්න. නීති සහ side effects (refund, email, stock) තියෙනවා නම් ගොඩක් APIs ඒකට වෙනම URL එකක් දීලා POST පාවිච්චි කරනවා: Stripe එකේ POST /v1/payment_intents/{id}/cancel තියෙනවා. සමහරු ඒකට නාම පදයක් දෙනවා (POST /orders/1043/cancellation). Ship කරපු order එකක් cancel කළොත් 409 Conflict.
- **දිග jobs::** 202 Accepted කියන්නේ භාර ගත්තා, ඉවර නැහැ; RFC 9110 ඒකට කියන්නේ “intentionally noncommittal”. උත්තරයේ status එක කියලා status monitor එකකට pointer එකක් දෙන්න ඕනේ: client අහන job resource එකක් (Location, නැත්නම් Azure ගේ Operation-Location), polling වේගය පාලනය කරන්න Retry-After එක්ක. ඉවර වුණාම job එකේ result එකට link එකක් තියෙනවා.
- **Polling වෙනුවට,:** server එකට progress push කරන්න පුළුවන්: Server-Sent Events බලන්න.

**උදාහරණය**

_Job එකක්, ඊට පස්සේ ඒකේ result එක_

```http
POST /exports HTTP/1.1
Content-Type: application/json

{ "format": "csv", "from": "2026-01-01" }

HTTP/1.1 202 Accepted
Location: /exports/7
Retry-After: 2

{ "id": 7, "status": "running" }

GET /exports/7 → 200 { "id": 7, "status": "succeeded", "file": "/exports/7/file" }
```

_Words to know:_ Action resource, 202 Accepted, Status monitor · _Message:_ 202 Accepted: job 7 at /exports/7

---

### 8. Links, and the front end’s side · Links, සහ front end එකේ පැත්ත

**Watch:** The Shop web app reads order 1042, now shipped. The answer links to its items but has no cancel link, so the app hides its Cancel button (“no cancel link · button hidden”). After the shopper changes the note, the app refreshes the order and the list (“refetch ['orders']”).

**බලන්න:** Shop web app එක දැන් ship කරපු order 1042 කියවනවා. උත්තරේ items වලට link එකක් තියෙනවා ඒත් cancel link එකක් නැහැ, ඒ නිසා app එක Cancel button එක හංගනවා (“cancel link නැහැ · button නැහැ”). Shopper note එක වෙනස් කළාට පස්සේ app එක order එකයි list එකයි refresh කරනවා (“refetch ['orders']”).

#### Beginner

**In simple words**

The shop’s note also says where you can go next: “this order’s items are over there”, and, while you still can, “cancel here”. When the cancel line is missing, the app hides the Cancel button. And after you change something, the app throws away its old copy and asks again.

**Like in real life**

Signs in a building pointing to the next room, instead of a map you had to learn by heart.

**සරලව කිව්වොත්**

කඩේ note එකේ ඊළඟට යන්න පුළුවන් තැනුත් ලියනවා: “මේ order එකේ items අතන”, තාම පුළුවන් නම් “cancel කරන්න මෙතන”. Cancel line එක නැත්නම් app එක Cancel button එක හංගනවා. ඔයා මොනවා හරි වෙනස් කළාම app එක පරණ පිටපත විසි කරලා ආයෙත් අහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කට පාඩම් කරන්න ඕන map එකක් වෙනුවට, building එකක ඊළඟ කාමරේට පෙන්නන signs වගේ.

#### Advanced

**How it works**

- **Hypermedia:** (HATEOAS, Fielding’s fourth uniform-interface constraint, level 3 of the Richardson model): answers carry links to related resources and to the actions allowed now. Fielding treats it as required for REST; most public “REST” APIs stop at level 2. GitHub includes *_url fields and asks clients to use them instead of building URLs.
- **Use it where it pays::** a link that is there only when an action is allowed keeps the rule (“can this order be cancelled?”) on the server.
- **One place for requests::** a small client that adds the base URL and token, parses JSON and Problem Details into one error type, and turns 409 and 412 into “reload” messages.
- **Cache by resource::** use the URL’s parts as query keys (['orders', 1042]); after a change, invalidate by prefix. TanStack Query’s invalidateQueries with the key ['orders'] marks the list and the detail stale and refetches the ones on screen.
- **Typed clients::** generate types from the API’s description (OpenAPI, a later concept).

**Example**

_A link that decides a button, then a refetch_

```
GET /orders/1042 → { "id": 1042, "status": "shipped",
                     "links": { "items": "/orders/1042/items" } }   // no "cancel"

await api.patch(`/orders/${id}`, { note }, { ifMatch: order.etag });
queryClient.invalidateQueries({ queryKey: ["orders"] });
```

**මෙය වැඩ කරන හැටි**

- **Hypermedia:** (HATEOAS, Fielding ගේ හතරවෙනි uniform-interface constraint එක, Richardson model එකේ level 3): උත්තරවල සම්බන්ධ resources වලට සහ දැන් කරන්න පුළුවන් actions වලට links තියෙනවා. Fielding ඒක REST එකට අනිවාර්ය කියලා සලකනවා; ගොඩක් public “REST” APIs level 2 න් නවතිනවා. GitHub *_url fields දාලා, URLs හදනවා වෙනුවට ඒවා පාවිච්චි කරන්න කියලා clients ගෙන් ඉල්ලනවා.
- **වටින තැන පාවිච්චි කරන්න::** Action එකක් කරන්න පුළුවන් වෙලාවට විතරක් තියෙන link එකකින් නීතිය (“මේ order එක cancel කරන්න පුළුවන්ද?”) server එකේම තියාගන්න පුළුවන්.
- **Requests වලට එක තැනක්::** Base URL එකයි token එකයි දාන, JSON සහ Problem Details එක error type එකකට parse කරන, 409 සහ 412 “reload” messages කරන පොඩි client එකක්.
- **Resource අනුව cache කරන්න::** URL එකේ කොටස් query keys විදිහට පාවිච්චි කරන්න (['orders', 1042]); වෙනසකට පස්සේ prefix එකෙන් invalidate කරන්න. TanStack Query ගේ invalidateQueries එක ['orders'] key එකත් එක්ක list එකයි detail එකයි stale කරලා screen එකේ තියෙන ඒවා ආයෙත් fetch කරනවා.
- **Typed clients::** API එකේ විස්තරයෙන් (OpenAPI, පස්සේ එන concept එකක්) types generate කරන්න.

**උදාහරණය**

_Button එකක් තීරණය කරන link එකක්, ඊට පස්සේ refetch_

```
GET /orders/1042 → { "id": 1042, "status": "shipped",
                     "links": { "items": "/orders/1042/items" } }   // no "cancel"

await api.patch(`/orders/${id}`, { note }, { ifMatch: order.etag });
queryClient.invalidateQueries({ queryKey: ["orders"] });
```

_Words to know:_ Hypermedia (HATEOAS), Richardson Maturity Model, Query invalidation · _Message:_ Order 1042 with links, but no cancel link

---

## Scenarios

## Scenario: The server remembers you · Server එකට ඔයාව මතකයි

The API keeps the session in one copy’s memory: the other copy doesn’t know the shopper, and sticky sessions only last until a restart.

API එක session එක එක copy එකක memory එකේ තියාගන්නවා: අනිත් copy එක shopper ව දන්නේ නැහැ, sticky sessions වැඩ කරන්නේ restart එකක් වෙනකම් විතරයි.

### 1. The other copy doesn’t know you · අනිත් copy එක ඔයාව දන්නේ නැහැ

**Watch:** This time the Orders API keeps the shopper’s session in its own memory (“session in memory”). The next request goes to the copy, which has never seen it, and gets 401 (“who are you? · logged out”).

**බලන්න:** මේ පාර Orders API එක shopper ගේ session එක තමන්ගේ memory එකේ තියාගන්නවා (“session එක memory එකේ”). ඊළඟ request එක යන්නේ ඒක කවදාවත් දැකලා නැති copy එකට, 401 ලැබෙනවා (“ඔයා කවුද? · logout වුණා”).

#### Beginner

**In simple words**

The first helper remembered you in their head. The second helper never met you, so they send you back to the start.

**Like in real life**

Telling one waiter your order, then asking a different waiter where your food is.

**සරලව කිව්වොත්**

පළවෙනි helper ඔයාව ඔලුවේ මතක තියාගත්තා. දෙවෙනි helper ඔයාව කවදාවත් දැකලා නැහැ, ඒ නිසා මුල ඉඳන් පටන් ගන්න කියලා යවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක waiter කෙනෙක්ට order එක කියලා, වෙන waiter කෙනෙක්ගෙන් කෑම කෝ කියලා අහනවා වගේ.

#### Advanced

**How it works**

Session state in one process’s memory ties a client to that process. Every other copy, and the same copy after a restart, sees a stranger.

**Example**

_One copy remembers, the other doesn’t_

```
POST /login → Orders API:       sessions[abc123] = Sam   (in memory)
GET /orders?mine=true → copy:   sessions[abc123] = ?     → 401
```

**මෙය වැඩ කරන හැටි**

එක process එකක memory එකේ තියෙන session state එක client ව ඒ process එකට බැඳලා තියනවා. අනිත් හැම copy එකකටම, restart එකකට පස්සේ ඒ copy එකටමත්, පේන්නේ නාඳුනන කෙනෙක්.

**උදාහරණය**

_එක copy එකකට මතකයි, අනිත් එකට නැහැ_

```
POST /login → Orders API:       sessions[abc123] = Sam   (in memory)
GET /orders?mine=true → copy:   sessions[abc123] = ?     → 401
```

_Words to know:_ Session state · _Message:_ 401: you’re not signed in

---

### 2. Sticky sessions, then a restart · Sticky sessions, ඊට පස්සේ restart එකක්

**Watch:** The Load balancer now pins the shopper to the Orders API (“sticky · always copy 1”). It works until a deploy restarts that copy (“restarting · deploy”); the session is gone and the shopper is logged out again (“restart · session lost”).

**බලන්න:** Load balancer එක දැන් shopper ව Orders API එකට බැඳලා තියනවා (“sticky · හැමවෙලේම copy 1”). Deploy එකකින් ඒ copy එක restart වෙනකම් ඒක වැඩ (“restart වෙනවා · deploy”); session එක නැති වෙලා shopper ආයෙත් logout වෙනවා (“restart · session එක නැති වුණා”).

#### Beginner

**In simple words**

You always go to the same helper now. Then that helper goes home for the day, and nobody else knows you.

**Like in real life**

Only the one bank clerk who knows you can help you, and today they’re off sick.

**සරලව කිව්වොත්**

දැන් ඔයා හැමවෙලේම යන්නේ එකම helper ළඟට. ඊට පස්සේ ඒ helper ගෙදර යනවා, වෙන කවුරුවත් ඔයාව දන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාව දන්න එකම bank clerk ට විතරයි උදව් කරන්න පුළුවන්, අද එයා ලෙඩ නිසා නිවාඩු.

#### Advanced

**How it works**

Sticky sessions hide the problem: load spreads unevenly, and a restart, a crash or scaling down still drops sessions. Keep the session in the client (a token) or in a shared store, and any copy can answer (step 4).

**Example**

_Pinned, then restarted_

```
Load balancer: session=abc123 → always Orders API
deploy → Orders API restarts → sessions = {}
GET /orders?mine=true → 401
```

**මෙය වැඩ කරන හැටි**

Sticky sessions ප්‍රශ්නය හංගනවා විතරයි: load එක අසමානව බෙදෙනවා, restart එකක්, crash එකක්, scale down එකක් වුණොත් තාමත් sessions නැති වෙනවා. Session එක client ළඟ (token එකක්) හරි shared store එකක හරි තියාගන්න, එතකොට ඕනම copy එකකට උත්තර දෙන්න පුළුවන් (step 4).

**උදාහරණය**

_බැඳලා, ඊට පස්සේ restart කළා_

```
Load balancer: session=abc123 → always Orders API
deploy → Orders API restarts → sessions = {}
GET /orders?mine=true → 401
```

_Words to know:_ Session state, Stateless · _Message:_ 401: you’re not signed in

---

## Scenario: Without If-Match · If-Match නැතුව

Two clients edit the same order without If-Match. Both see success, and one change is silently overwritten.

Clients දෙකක් If-Match නැතුව එකම order එක edit කරනවා. දෙන්නටම success පේනවා, එක වෙනසක් නිශ්ශබ්දව උඩින් ලියවෙනවා.

### 1. The last write wins · අන්තිමට ලියපු එක දිනනවා

**Watch:** Both clients read order 1042. The Staff app fixes the address (“address fixed · 14 Lake Rd”). A minute later the Shop web app sends back the whole order with a new note, using PUT and no If-Match, so it carries the old address (“200 · saved”). The fix is gone (“address fix lost”, “old address back”).

**බලන්න:** Clients දෙන්නම order 1042 කියවනවා. Staff app එක address එක හදනවා (“address එක හැදුවා · 14 Lake Rd”). විනාඩියකට පස්සේ Shop web app එක අලුත් note එකක් එක්ක මුළු order එකම PUT එකකින්, If-Match නැතුව ආපහු යවනවා, ඒ නිසා ඒකේ පරණ address එක තියෙනවා (“200 · save වුණා”). හදපු එක නැති වෙනවා (“address fix එක නැති වුණා”, “පරණ address එක ආයෙත්”).

#### Beginner

**In simple words**

Two people copy the same form, each changes one box, and each hands in their whole copy. The last one handed in wins, and the first person’s change quietly disappears.

**Like in real life**

Two people editing printouts of the same list: whoever types theirs in last undoes the other’s work.

**සරලව කිව්වොත්**

දෙන්නෙක් එකම form එක copy කරගෙන, එක එක්කෙනා එක box එකක් වෙනස් කරලා, තමන්ගේ මුළු copy එකම භාර දෙනවා. අන්තිමට දුන්න එක දිනනවා, පළවෙනි කෙනාගේ වෙනස නිශ්ශබ්දව නැති වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම list එකේ printouts දෙකක් edit කරන දෙන්නෙක්: අන්තිමට type කරන කෙනා අනිත් කෙනාගේ වැඩේ undo කරනවා.

#### Advanced

**How it works**

This is the lost update (RFC 9110, RFC 6585). No error, no alert: it shows up days later when the parcel goes to the old address. Send If-Match with the ETag you read (step 5), and have the server require it with 428 Precondition Required. A PATCH of only the note would have avoided this collision, but not two edits of the same field.

**Example**

_Both saw success_

```
Staff app:    PATCH { "address": { "street": "14 Lake Rd" } }   → 200
Shop web app: PUT { …, "street": "12 Lake Rd", "note": "…" }  → 200
Orders DB:    street = 12 Lake Rd   ← the fix is gone
```

**මෙය වැඩ කරන හැටි**

මේක lost update එක (RFC 9110, RFC 6585). Error එකක් නැහැ, alert එකක් නැහැ: දවස් කීපෙකට පස්සේ parcel එක පරණ address එකට යනකොට තමයි පේන්නේ. ඔයා කියවපු ETag එක එක්ක If-Match යවන්න (step 5), server එකෙන් 428 Precondition Required එකෙන් ඒක අනිවාර්ය කරන්න. Note එක විතරක් PATCH කළා නම් මේ ගැටීම නවතිනවා, ඒත් එකම field එකේ edits දෙකක් නවතින්නේ නැහැ.

**උදාහරණය**

_දෙන්නටම success පෙන්නුවා_

```
Staff app:    PATCH { "address": { "street": "14 Lake Rd" } }   → 200
Shop web app: PUT { …, "street": "12 Lake Rd", "note": "…" }  → 200
Orders DB:    street = 12 Lake Rd   ← the fix is gone
```

_Words to know:_ Lost update, If-Match · _Message:_ Replace the whole order, old address included

---

## Parts of the scene

### Shop web app (web)

|                   | English                                                                                                                                                                                                  | සිංහල                                                                                                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                                                   | Client                                                                                                                                                                                                |
| Simple summary    | The shop’s website, where shoppers see and change their orders.                                                                                                                                          | Shoppers ලා orders බලන, වෙනස් කරන කඩේ website එක.                                                                                                                                                      |
| Like in real life | Like a customer at the shop’s counter, asking for things by name.                                                                                                                                        | කඩේ counter එකේ දේවල් නමින් ඉල්ලන customer කෙනෙක් වගේ.                                                                                                                                                     |
| What it does      | Asks for orders; Shows mistakes next to the right box                                                                                                                                                    | Orders ඉල්ලනවා; වැරදි හරි box එක ළඟ පෙන්නනවා                                                                                                                                                              |
| Talks to          | Load balancer                                                                                                                                                                                            | Load balancer                                                                                                                                                                                         |
| Technical summary | Reads and changes orders through the API: sends its token on every request, keeps ETags for edits, shows Problem Details next to fields, and invalidates its cache by resource.                          | API එක හරහා orders කියවනවා, වෙනස් කරනවා: හැම request එකකම token එක යවනවා, edits වලට ETags තියාගන්නවා, Problem Details fields ළඟ පෙන්නනවා, resource අනුව cache එක invalidate කරනවා.                          |
| How it works      | One small API client adds the base URL and token, parses JSON and Problem Details, and sends If-Match with the ETag it read. Query keys follow the URL, so a change invalidates exactly what it touched. | එක පොඩි API client එකක් base URL එකයි token එකයි දානවා, JSON සහ Problem Details parse කරනවා, කියවපු ETag එක එක්ක If-Match යවනවා. Query keys URL එක අනුව තියෙන නිසා වෙනසකින් invalidate වෙන්නේ ඒක ස්පර්ශ කරපු දේ විතරයි. |
| Responsibilities  | Call resources with the right method; Send If-Match on edits; Show field errors and reload on 412; Follow links the API sends                                                                            | හරි method එකෙන් resources call කරන එක; Edits වල If-Match යවන එක; Field errors පෙන්නලා 412 එකකදී reload කරන එක; API එක යවන links පස්සේ යන එක                                                               |
| Inputs            | Representations, ETags, links, Problem Details                                                                                                                                                           | Representations, ETags, links, Problem Details                                                                                                                                                        |
| Outputs           | Requests with a token and If-Match                                                                                                                                                                       | Token එකක් සහ If-Match එකක් තියෙන requests                                                                                                                                                               |
| Examples          | no cancel link · button hidden; refetch ['orders']                                                                                                                                                       | cancel link නැහැ · button නැහැ; refetch ['orders']                                                                                                                                                    |
| Advantages        | Any API copy can serve it                                                                                                                                                                                | ඕනම API copy එකකට ඒකට සේවය කරන්න පුළුවන්                                                                                                                                                                  |
| Limitations       | Must handle 412 and 422 well, or users lose their work                                                                                                                                                   | 412 සහ 422 හරියට handle නොකළොත් users ලාගේ වැඩ නැති වෙනවා                                                                                                                                                |
| Technologies      | React, Next.js, fetch, TanStack Query                                                                                                                                                                    |                                                                                                                                                                                                       |

### Staff app (staff)

|                   | English                                                                                                                                             | සිංහල                                                                                                                          |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                              | Client                                                                                                                        |
| Simple summary    | The app on the warehouse tablets, where staff create orders and fix addresses.                                                                      | Staff අය orders හදන, addresses හදන warehouse tablets වල app එක.                                                               |
| Like in real life | Like a shop assistant updating the same order book customers read.                                                                                  | Customers කියවන එකම order පොත update කරන කඩේ සේවකයෙක් වගේ.                                                                      |
| What it does      | Creates orders; Fixes addresses; Cancels orders                                                                                                     | Orders හදනවා; Addresses හදනවා; Orders cancel කරනවා                                                                            |
| Talks to          | Load balancer                                                                                                                                       | Load balancer                                                                                                                 |
| Technical summary | A second client editing the same orders as the shoppers, which is why every edit needs If-Match.                                                    | Shoppers ලා edit කරන එකම orders edit කරන දෙවෙනි client එකක්, ඒ නිසා තමයි හැම edit එකකටම If-Match ඕනේ.                             |
| How it works      | It reads an order with its ETag, sends changes with PATCH and If-Match, and creates orders with POST, following the Location header to the new one. | ETag එකත් එක්ක order එකක් කියවලා, PATCH සහ If-Match එක්ක වෙනස්කම් යවනවා, POST එකෙන් orders හදලා Location header එක පස්සේ අලුත් එකට යනවා. |
| Responsibilities  | Create, change and cancel orders; Send If-Match on edits                                                                                            | Orders හදන, වෙනස් කරන, cancel කරන එක; Edits වල If-Match යවන එක                                                                 |
| Inputs            | Representations and ETags                                                                                                                           | Representations සහ ETags                                                                                                      |
| Outputs           | POST, PATCH and DELETE requests                                                                                                                     | POST, PATCH සහ DELETE requests                                                                                                |
| Examples          | 201 · Location /orders/1043; v3 → v4                                                                                                                | 201 · Location /orders/1043; v3 → v4                                                                                          |
| Advantages        | Uses the same API as the website                                                                                                                    | Website එක පාවිච්චි කරන එකම API එක පාවිච්චි කරනවා                                                                                   |
| Limitations       | Its edits can collide with the shoppers’ edits                                                                                                      | ඒකේ edits shoppers ලාගේ edits එක්ක ගැටෙන්න පුළුවන්                                                                                 |
| Technologies      | iOS, Android, React Native                                                                                                                          |                                                                                                                               |

### Load balancer (lb)

|                   | English                                                                                                                                                                                      | සිංහල                                                                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge component                                                                                                                                                                               | Edge component                                                                                                                                                                         |
| Simple summary    | The person at the door who sends you to whichever helper is free.                                                                                                                            | ඔයාව නිදහස් ඕනම helper කෙනෙක් ළඟට යවන දොර ළඟ ඉන්න කෙනා.                                                                                                                                    |
| Like in real life | Like the queue at the bank: “next customer to counter 2, please”.                                                                                                                            | Bank එකේ queue එක වගේ: “ඊළඟ කෙනා counter 2 ට”.                                                                                                                                         |
| What it does      | Sends each request to an API copy; Skips a copy that’s down                                                                                                                                  | හැම request එකක්ම API copy එකකට යවනවා; වැඩ නැති copy එකක් මඟහරිනවා                                                                                                                         |
| Talks to          | Shop web app; Staff app; Orders API; Orders API copy                                                                                                                                         | Shop web app; Staff app; Orders API; Orders API copy                                                                                                                                   |
| Technical summary | Spreads requests across the API copies, checks their health, and, only if it must, pins clients to one copy (sticky sessions).                                                               | Requests API copies අතරේ බෙදනවා, ඒවායේ health check කරනවා, අනිවාර්ය නම් විතරක් clients එක copy එකකට බඳිනවා (sticky sessions).                                                                |
| How it works      | Pick a copy chooses an instance for each request (round robin, least connections). Because the API is stateless, any choice is right; sticky sessions are a workaround for APIs that aren’t. | Pick a copy එක හැම request එකකටම instance එකක් තෝරනවා (round robin, least connections). API එක stateless නිසා ඕනම තේරීමක් හරි; sticky sessions කියන්නේ stateless නැති APIs වලට workaround එකක්. |
| Responsibilities  | Pick a copy per request; Health checks; TLS termination                                                                                                                                      | Request එකකට copy එකක් තෝරන එක; Health checks; TLS termination                                                                                                                          |
| Inputs            | Requests from every client                                                                                                                                                                   | හැම client කෙනෙක්ගෙන්ම requests                                                                                                                                                          |
| Outputs           | The same requests, sent to one API copy                                                                                                                                                      | එකම requests, එක API copy එකකට                                                                                                                                                         |
| Examples          | any copy can answer; sticky · always copy 1                                                                                                                                                  | ඕනම copy එකකට පුළුවන්; sticky · හැමවෙලේම copy 1                                                                                                                                           |
| Advantages        | Add copies to scale; Restart one copy while others answer                                                                                                                                    | Scale කරන්න copies එකතු කරන්න; අනිත් ඒවා උත්තර දෙද්දී එක copy එකක් restart කරන්න                                                                                                                 |
| Limitations       | Sticky sessions spread load unevenly                                                                                                                                                         | Sticky sessions load එක අසමානව බෙදනවා                                                                                                                                                  |
| Technologies      | NGINX, HAProxy, Envoy, AWS Application Load Balancer                                                                                                                                         |                                                                                                                                                                                        |

### Orders API (api)

|                   | English                                                                                                                                                                                         | සිංහල                                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                 | Backend service                                                                                                                                                                                               |
| Simple summary    | The shop’s order helper: it looks after every order and answers questions about them.                                                                                                           | කඩේ order helper: හැම order එකක්ම බලාගෙන ඒවා ගැන ප්‍රශ්නවලට උත්තර දෙනවා.                                                                                                                                          |
| Like in real life | Like a librarian who finds any book by its shelf number.                                                                                                                                        | රාක්ක number එකෙන් ඕනම පොතක් හොයන librarian කෙනෙක් වගේ.                                                                                                                                                           |
| What it does      | Looks up and changes orders; Explains clearly what went wrong                                                                                                                                   | Orders හොයලා වෙනස් කරනවා; මොකක්ද වැරදුණේ කියලා පැහැදිලිව කියනවා                                                                                                                                                      |
| Talks to          | Load balancer; Orders DB; Export worker                                                                                                                                                         | Load balancer; Orders DB; Export worker                                                                                                                                                                       |
| Technical summary | The REST API: resources and URLs, representations, ETags and If-Match, Problem Details, actions and job resources.                                                                              | REST API එක: resources සහ URLs, representations, ETags සහ If-Match, Problem Details, actions සහ job resources.                                                                                                |
| How it works      | It maps each method and URL to an operation on a resource, turns database rows into representations, checks preconditions and validation before writing, and keeps no client session in memory. | හැම method එකක්ම සහ URL එකක්ම resource එකක් මත operation එකකට map කරනවා, database rows representations බවට හරවනවා, ලියන්න කලින් preconditions සහ validation check කරනවා, client session එකක් memory එකේ තියාගන්නේ නැහැ. |
| Responsibilities  | Map methods and URLs to resources; Return representations, not rows; Check If-Match and validate input; Answer errors as Problem Details                                                        | Methods සහ URLs resources වලට map කරන එක; Rows නෙවෙයි, representations දෙන එක; If-Match check කරලා input validate කරන එක; Errors Problem Details විදිහට දෙන එක                                                   |
| Inputs            | HTTP requests with a token                                                                                                                                                                      | Token එකක් තියෙන HTTP requests                                                                                                                                                                                  |
| Outputs           | JSON representations, status codes, Problem Details                                                                                                                                             | JSON representations, status codes, Problem Details                                                                                                                                                           |
| Examples          | 201 · Location /orders/1043; 412 · reload and retry                                                                                                                                             | 201 · Location /orders/1043; 412 · reload කරලා ආයෙත්                                                                                                                                                           |
| Advantages        | Generic tools understand every call; Scales by adding copies                                                                                                                                    | හැම call එකක්ම generic tools වලට තේරෙනවා; Copies එකතු කරලා scale කරන්න පුළුවන්                                                                                                                                      |
| Limitations       | A standard interface is less efficient than one made for each screen; Session state kept in memory breaks it                                                                                    | Standard interface එකක් හැම screen එකකටම හදපු එකකට වඩා අඩු efficient; Memory එකේ session state තියාගත්තොත් ඒක කැඩෙනවා                                                                                               |
| Technologies      | Express, Fastify, ASP.NET Core, Spring Boot, FastAPI                                                                                                                                            |                                                                                                                                                                                                               |

### Orders API copy (api-2)

|                   | English                                                                                                                                                                                         | සිංහල                                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                 | Backend service                                                                                                                                                                                               |
| Simple summary    | A second order helper who knows exactly what the first one knows.                                                                                                                               | පළවෙනි එක දන්න හැම දෙයක්ම හරියටම දන්න දෙවෙනි order helper කෙනෙක්.                                                                                                                                                    |
| Like in real life | Like a second cashier at the same shop: same prices, same rules.                                                                                                                                | එකම කඩේ දෙවෙනි cashier කෙනෙක් වගේ: එකම ගාණ, එකම නීති.                                                                                                                                                             |
| What it does      | Looks up and changes orders; Explains clearly what went wrong                                                                                                                                   | Orders හොයලා වෙනස් කරනවා; මොකක්ද වැරදුණේ කියලා පැහැදිලිව කියනවා                                                                                                                                                      |
| Talks to          | Load balancer; Orders DB                                                                                                                                                                        | Load balancer; Orders DB                                                                                                                                                                                      |
| Technical summary | A second instance of the same REST API. Because the API is stateless, it can answer any request the first one can.                                                                              | එකම REST API එකේ දෙවෙනි instance එකක්. API එක stateless නිසා, පළවෙනි එකට උත්තර දෙන්න පුළුවන් ඕනම request එකකට මේකටත් පුළුවන්.                                                                                              |
| How it works      | It maps each method and URL to an operation on a resource, turns database rows into representations, checks preconditions and validation before writing, and keeps no client session in memory. | හැම method එකක්ම සහ URL එකක්ම resource එකක් මත operation එකකට map කරනවා, database rows representations බවට හරවනවා, ලියන්න කලින් preconditions සහ validation check කරනවා, client session එකක් memory එකේ තියාගන්නේ නැහැ. |
| Responsibilities  | Map methods and URLs to resources; Return representations, not rows; Check If-Match and validate input; Answer errors as Problem Details                                                        | Methods සහ URLs resources වලට map කරන එක; Rows නෙවෙයි, representations දෙන එක; If-Match check කරලා input validate කරන එක; Errors Problem Details විදිහට දෙන එක                                                   |
| Inputs            | HTTP requests with a token                                                                                                                                                                      | Token එකක් තියෙන HTTP requests                                                                                                                                                                                  |
| Outputs           | JSON representations, status codes, Problem Details                                                                                                                                             | JSON representations, status codes, Problem Details                                                                                                                                                           |
| Examples          | any copy can answer                                                                                                                                                                             | ඕනම copy එකකට පුළුවන්                                                                                                                                                                                            |
| Advantages        | Generic tools understand every call; Scales by adding copies                                                                                                                                    | හැම call එකක්ම generic tools වලට තේරෙනවා; Copies එකතු කරලා scale කරන්න පුළුවන්                                                                                                                                      |
| Limitations       | A standard interface is less efficient than one made for each screen; Session state kept in memory breaks it                                                                                    | Standard interface එකක් හැම screen එකකටම හදපු එකකට වඩා අඩු efficient; Memory එකේ session state තියාගත්තොත් ඒක කැඩෙනවා                                                                                               |
| Technologies      | Express, Fastify, ASP.NET Core, Spring Boot, FastAPI                                                                                                                                            |                                                                                                                                                                                                               |

### Orders DB (db)

|                   | English                                                                                                                         | සිංහල                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                        | Database                                                                                                                               |
| Simple summary    | The shop’s big book of orders.                                                                                                  | කඩේ orders ලොකු පොත.                                                                                                                    |
| Like in real life | Like the shop’s order ledger in the back office: customers never see it as-is.                                                  | පිටිපස්සේ office එකේ තියෙන order ledger එක වගේ: customers ලා ඒක එහෙමම දකින්නේ නැහැ.                                                          |
| What it does      | Keeps every order safe                                                                                                          | හැම order එකක්ම safe ව තියාගන්නවා                                                                                                         |
| Talks to          | Orders API; Orders API copy; Export worker                                                                                      | Orders API; Orders API copy; Export worker                                                                                             |
| Technical summary | Holds resource state: orders, items, addresses, and a version per row for the ETag. Never shown to clients as-is.               | Resource state තියාගන්නවා: orders, items, addresses, ETag එකට row එකකට version එකක්. Clients ලාට එහෙමම පෙන්නන්නේ නැහැ.                      |
| How it works      | Each update increases the row’s version, and a conditional update (WHERE version = 3) refuses a change based on an old version. | හැම update එකකින්ම row එකේ version එක වැඩි වෙනවා, conditional update එකක් (WHERE version = 3) පරණ version එකක් මත හදපු වෙනසක් ප්‍රතික්ෂේප කරනවා. |
| Responsibilities  | Store orders; Keep a version per row                                                                                            | Orders තියාගන්න එක; Row එකකට version එකක් තියාගන්න එක                                                                                       |
| Inputs            | Queries from the API and the Export worker                                                                                      | API එකෙන් සහ Export worker ගෙන් queries                                                                                                  |
| Outputs           | Rows                                                                                                                            | Rows                                                                                                                                   |
| Examples          | rows · 14 columns; old address back                                                                                             | rows · columns 14; පරණ address එක ආයෙත්                                                                                                 |
| Advantages        | The single source of truth for every copy                                                                                       | හැම copy එකකටම තියෙන එකම source of truth එක                                                                                             |
| Limitations       | Its columns aren’t the API’s shape                                                                                              | ඒකේ columns API එකේ හැඩය නෙවෙයි                                                                                                         |
| Technologies      | PostgreSQL, MySQL, SQL Server                                                                                                   |                                                                                                                                        |

### Export worker (worker)

|                   | English                                                                                                                                           | සිංහල                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Background worker                                                                                                                                 | Background worker                                                                                                                     |
| Simple summary    | A helper in the back room who does the long jobs.                                                                                                 | දිග වැඩ කරන පිටිපස්සේ කාමරේ helper කෙනෙක්.                                                                                                 |
| Like in real life | Like the dry cleaner’s back room: you leave your coat and collect it later.                                                                       | Dry cleaner ගේ පිටිපස්සේ කාමරේ වගේ: coat එක දාලා යනවා, පස්සේ ගන්නවා.                                                                       |
| What it does      | Builds big files; Says when they’re ready                                                                                                         | ලොකු files හදනවා; Ready වුණාම කියනවා                                                                                                     |
| Talks to          | Orders API; Orders DB                                                                                                                             | Orders API; Orders DB                                                                                                                 |
| Technical summary | Runs queued jobs (exports), updates the job resource’s status, and stores the result file.                                                        | Queue කරපු jobs (exports) run කරනවා, job resource එකේ status එක update කරනවා, result file එක save කරනවා.                               |
| How it works      | The API queues a job and answers 202 at once; the worker picks it up, reads the orders, writes the file, and marks the job succeeded (or failed). | API එක job එකක් queue කරලා වහාම 202 දෙනවා; worker ඒක අරන්, orders කියවලා, file එක ලියලා, job එක succeeded (නැත්නම් failed) කියලා mark කරනවා. |
| Responsibilities  | Run long jobs off the request path; Report status and the result                                                                                  | දිග jobs request path එකෙන් පිට run කරන එක; Status එකයි result එකයි කියන එක                                                                 |
| Inputs            | Jobs from a queue                                                                                                                                 | Queue එකකින් jobs                                                                                                                       |
| Outputs           | Files, and job status                                                                                                                             | Files, සහ job status                                                                                                                  |
| Examples          | 202 · job 7 running; done · file ready                                                                                                            | 202 · job 7 යනවා; ඉවරයි · file එක ready                                                                                                |
| Advantages        | Requests stay fast; Jobs can retry on their own                                                                                                   | Requests වේගවත්ව තියෙනවා; Jobs වලට තනියම retry කරන්න පුළුවන්                                                                                 |
| Limitations       | Clients must poll or be told when it’s done                                                                                                       | ඉවර වුණාම clients poll කරන්න හරි දැනුම් දෙන්න හරි ඕනේ                                                                                        |
| Technologies      | BullMQ, Sidekiq, Celery, A cloud queue                                                                                                            |                                                                                                                                       |

## Words to know

| Term                      | English                                                                                      | සිංහල                                                                                    |
| ------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Resource                  | Anything an API names and gives a URL: an order, its items, a search.                        | API එක නමක් සහ URL එකක් දෙන ඕනම දෙයක්: order එකක්, ඒකේ items, search එකක්.                   |
| URL                       | The address that identifies a resource, such as /orders/1042.                                | Resource එකක් හඳුනගන්න address එක, උදාහරණයක් විදිහට /orders/1042.                             |
| Collection                | A resource that holds others of one kind, such as /orders.                                   | එක වර්ගයක resources තියෙන resource එකක්, උදාහරණයක් විදිහට /orders.                            |
| Uniform interface         | The same few methods meaning the same thing on every resource.                               | හැම resource එකකම එකම methods ටිකට එකම තේරුම තියෙන එක.                                     |
| Location header           | Tells the client the URL of a resource just created (or of a job to check).                  | දැන් හදපු resource එකක (නැත්නම් check කරන්න ඕන job එකක) URL එක client ට කියනවා.               |
| Representation            | A resource’s state at one moment, in a format such as JSON.                                  | එක මොහොතක resource එකක state එක, JSON වගේ format එකක.                                   |
| Content negotiation       | Choosing the format of an answer from what the client accepts.                               | Client භාර ගන්න දේ අනුව උත්තරේ format එක තෝරන එක.                                          |
| Sparse fieldset           | Asking for only some fields of a resource, such as fields=id,total.                          | Resource එකක fields කීපයක් විතරක් ඉල්ලන එක, උදාහරණයක් විදිහට fields=id,total.                   |
| Stateless                 | Each request carries everything needed; the server keeps no client session.                  | හැම request එකකම ඕන හැම දෙයක්ම තියෙනවා; server එක client session එකක් තියාගන්නේ නැහැ.        |
| Session state             | Where a client is in a conversation (who they are, which step); REST keeps it on the client. | Client සංවාදයේ කොතනද ඉන්නේ (කවුද, කොයි step එකද); REST ඒක client ළඟ තියනවා.                 |
| Horizontal scaling        | Handling more load by adding more copies of a service.                                       | Service එකක copies වැඩියෙන් එකතු කරලා වැඩි load එකක් handle කරන එක.                          |
| JSON Merge Patch          | A PATCH body that lists only the fields to change; null removes one (RFC 7396).              | වෙනස් කරන්න ඕන fields විතරක් තියෙන PATCH body එකක්; null එකෙන් field එකක් අයින් වෙනවා (RFC 7396). |
| If-Match                  | A request header: apply this change only if the resource still has this ETag.                | Request header එකක්: resource එකේ තාම මේ ETag එක තියෙනවා නම් විතරක් මේ වෙනස apply කරන්න.      |
| Lost update               | One client’s change silently overwritten by another client’s older copy.                     | එක client කෙනෙක්ගේ වෙනසක් තව client කෙනෙක්ගේ පරණ copy එකකින් නිශ්ශබ්දව උඩින් ලියවෙන එක.            |
| Problem Details           | A standard JSON shape for API errors: type, title, status, detail (RFC 9457).                | API errors වලට standard JSON හැඩයක්: type, title, status, detail (RFC 9457).             |
| Validation error          | A well-formed request whose values break the API’s rules.                                    | හැඩය හරි ඒත් අගයන් API එකේ නීති කඩන request එකක්.                                             |
| JSON Pointer              | A path to one value inside a JSON document, such as #/items/0/qty.                           | JSON document එකක් ඇතුළේ එක අගයකට path එකක්, උදාහරණයක් විදිහට #/items/0/qty.                  |
| Action resource           | A URL for an operation that isn’t a simple change, such as /orders/1043/cancel.              | සරල වෙනසක් නොවන operation එකකට URL එකක්, උදාහරණයක් විදිහට /orders/1043/cancel.               |
| 202 Accepted              | The request was accepted for processing but isn’t done yet.                                  | Request එක process කරන්න භාර ගත්තා, ඒත් තාම ඉවර නැහැ.                                      |
| Status monitor            | A job resource the client checks to learn how a long request is going.                       | දිග request එකක් කොහොමද යන්නේ කියලා දැනගන්න client check කරන job resource එකක්.               |
| Hypermedia (HATEOAS)      | Answers that carry links to related resources and to the actions allowed now.                | සම්බන්ධ resources වලට සහ දැන් කරන්න පුළුවන් actions වලට links තියෙන උත්තර.                       |
| Richardson Maturity Model | Levels 0–3 of REST use: one endpoint, resources, methods, hypermedia.                        | REST පාවිච්චියේ levels 0–3: එක endpoint එකක්, resources, methods, hypermedia.               |
| Query invalidation        | Marking cached data stale after a change, so it’s fetched again.                             | වෙනසකට පස්සේ cache කරපු data stale කියලා mark කරන එක, එතකොට ඒක ආයෙත් fetch වෙනවා.           |

## Message captions

| Message            | English                                                   | සිංහල                                               |
| ------------------ | --------------------------------------------------------- | -------------------------------------------------- |
| rpc-get-order      | Action style: POST /api/getOrder                          | Action style: POST /api/getOrder                   |
| rpc-get-items      | Action style: POST /api/getOrderItems                     | Action style: POST /api/getOrderItems              |
| rpc-update-note    | Action style: POST /api/updateOrderNote                   | Action style: POST /api/updateOrderNote            |
| rpc-ok             | An answer from an action endpoint                         | Action endpoint එකකින් උත්තරයක්                        |
| get-order          | Read order 1042                                           | Order 1042 කියවනවා                                  |
| get-items          | Read order 1042’s items                                   | Order 1042 ගේ items කියවනවා                         |
| patch-note         | Change order 1042’s note                                  | Order 1042 ගේ note එක වෙනස් කරනවා                   |
| load-order         | The API loads order 1042                                  | API එක order 1042 load කරනවා                       |
| order-row          | Order 1042’s row                                          | Order 1042 ගේ row එක                               |
| order-v3           | Order 1042, version v3                                    | Order 1042, version v3                             |
| items              | Order 1042’s items                                        | Order 1042 ගේ items                                |
| note-saved         | The order with its new note                               | අලුත් note එකත් එක්ක order එක                          |
| post-order         | Create an order                                           | Order එකක් හදනවා                                    |
| insert-order       | The API stores the new order                              | API එක අලුත් order එක save කරනවා                     |
| inserted           | Stored as order 1043                                      | Order 1043 විදිහට save වුණා                           |
| created-201        | 201 Created, Location: /orders/1043                       | 201 Created, Location: /orders/1043                |
| get-1043           | Read order 1043                                           | Order 1043 කියවනවා                                  |
| order-1043         | Order 1043                                                | Order 1043                                         |
| delete-item        | Remove item 2 from order 1043                             | Order 1043 න් item 2 අයින් කරනවා                      |
| delete-row         | The API deletes the item                                  | API එක item එක delete කරනවා                        |
| deleted            | Item deleted                                              | Item එක delete වුණා                                 |
| no-content         | 204 No Content                                            | 204 No Content                                     |
| list-shipped       | Shipped orders, newest first, id and total only           | Ship කරපු orders, අලුත්ම ඒවා මුලින්, id සහ total විතරයි    |
| select-shipped     | The API selects shipped orders                            | API එක ship කරපු orders select කරනවා                |
| shipped-rows       | Full rows: 14 columns each                                | සම්පූර්ණ rows: හැම එකකම columns 14                    |
| slim-list          | Three orders, two fields each                             | Orders තුනක්, fields දෙක බැගින්                        |
| get-with-token     | Read order 1042, with a token                             | Token එකක් එක්ක order 1042 කියවනවා                    |
| patch-address-v3   | Fix the address, If-Match: v3                             | Address එක හදනවා, If-Match: v3                     |
| update-v3          | Update only if the row is still version 3                 | Row එක තාම version 3 නම් විතරක් update කරනවා          |
| updated            | Row updated                                               | Row එක update වුණා                                  |
| patched-v4         | Saved: the order is now v4                                | Save වුණා: order එක දැන් v4                          |
| patch-note-v3      | Add a note, If-Match: v3                                  | Note එකක් දානවා, If-Match: v3                       |
| precondition-412   | 412: the order changed since you read it                  | 412: ඔයා කියවලා පස්සේ order එක වෙනස් වුණා              |
| order-v4           | Order 1042, version v4 (new address)                      | Order 1042, version v4 (අලුත් address එක)            |
| patch-note-v4      | Add the note again, If-Match: v4                          | Note එක ආයෙත් දානවා, If-Match: v4                   |
| update-v4          | Update only if the row is still version 4                 | Row එක තාම version 4 නම් විතරක් update කරනවා          |
| patched-v5         | Saved: the order is now v5                                | Save වුණා: order එක දැන් v5                          |
| post-invalid       | Create an order with a quantity of 0 and a short postcode | Quantity 0 සහ කෙටි postcode එකක් එක්ක order එකක් හදනවා |
| problem-422        | 422 with two field errors                                 | Field errors දෙකක් එක්ක 422                          |
| post-cancel        | Cancel order 1043                                         | Order 1043 cancel කරනවා                            |
| cancel-row         | The API marks the order cancelled                         | API එක order එක cancelled කියලා mark කරනවා          |
| cancelled          | Cancelled, refund started                                 | Cancel වුණා, refund එක පටන් ගත්තා                     |
| post-export        | Export every order since January as CSV                   | January ඉඳන් හැම order එකක්ම CSV විදිහට export කරනවා   |
| accepted-202       | 202 Accepted: job 7 at /exports/7                         | 202 Accepted: /exports/7 එකේ job 7                 |
| start-job          | The API queues job 7                                      | API එක job 7 queue කරනවා                           |
| read-all           | The worker reads the orders                               | Worker orders කියවනවා                               |
| all-rows           | 12,480 rows for the file                                  | File එකට rows 12,480ක්                              |
| get-job            | How is job 7 going?                                       | Job 7 කොහොමද යන්නේ?                                 |
| job-running        | Still running, ask again in 2 s                           | තාම යනවා, තත්පර 2 කින් ආයෙත් අහන්න                      |
| job-done           | The worker finished job 7                                 | Worker job 7 ඉවර කළා                               |
| job-succeeded      | Succeeded: the file is ready                              | Succeeded: file එක ready                           |
| row-shipped        | Order 1042’s row: shipped                                 | Order 1042 ගේ row එක: shipped                      |
| order-links        | Order 1042 with links, but no cancel link                 | Links එක්ක order 1042, ඒත් cancel link එකක් නැහැ      |
| patch-note-shipped | Change the note, If-Match: v6                             | Note එක වෙනස් කරනවා, If-Match: v6                   |
| update-shipped     | Update only if the row is still version 6                 | Row එක තාම version 6 නම් විතරක් update කරනවා          |
| patched-shipped    | Saved: the order is now v7                                | Save වුණා: order එක දැන් v7                          |
| login              | Sign in                                                   | Sign in වෙනවා                                      |
| logged-in          | Signed in: a session cookie                               | Sign in වුණා: session cookie එකක්                    |
| get-my-orders      | My orders, with the session cookie                        | Session cookie එක එක්ක මගේ orders                   |
| my-orders          | The shopper’s orders                                      | Shopper ගේ orders                                  |
| unauthorized-401   | 401: you’re not signed in                                 | 401: ඔයා sign in වෙලා නැහැ                         |
| patch-address      | Fix the address (no If-Match)                             | Address එක හදනවා (If-Match නැතුව)                   |
| update-address     | The API writes the new address                            | API එක අලුත් address එක ලියනවා                        |
| put-old            | Replace the whole order, old address included             | මුළු order එකම මාරු කරනවා, පරණ address එකත් එක්ක        |
| overwrite-row      | The API writes the whole old order back                   | API එක මුළු පරණ order එකම ආපහු ලියනවා                  |
| put-ok             | 200: saved, with the old address                          | 200: පරණ address එකත් එක්ක save වුණා                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                        | සිංහල                            |
| --------------- | ------------------------------ | ------------------------------- |
| three-endpoints | 3 endpoints · 3 sets of rules  | endpoints 3 · නීති 3ක්             |
| one-address     | 1 order · 1 address            | order 1 · address 1             |
| created         | 201 · Location /orders/1043    | 201 · Location /orders/1043     |
| same-methods    | same methods · every resource  | එකම methods · හැම resource එකකම |
| full-rows       | rows · 14 columns              | rows · columns 14               |
| slim            | 3 orders · 2 fields each       | orders 3 · fields 2 බැගින්        |
| any-copy        | any copy can answer            | ඕනම copy එකකට පුළුවන්              |
| v3-v4           | v3 → v4                        | v3 → v4                         |
| reload          | 412 · reload and retry         | 412 · reload කරලා ආයෙත්          |
| saved           | note saved · v5                | note save වුණා · v5              |
| field-errors    | 422 · 2 field errors           | 422 · field errors 2            |
| shown           | shown next to 2 fields         | fields 2 ළඟ පෙන්නුවා              |
| cancelled       | cancelled · refund started     | cancel කළා · refund පටන් ගත්තා    |
| job-running     | 202 · job 7 running            | 202 · job 7 යනවා                |
| file-ready      | done · file ready              | ඉවරයි · file එක ready            |
| no-cancel       | no cancel link · button hidden | cancel link නැහැ · button නැහැ  |
| refetch         | refetch ['orders']             | refetch ['orders']              |
| in-memory       | session in memory              | session එක memory එකේ           |
| logged-out      | who are you? · logged out      | ඔයා කවුද? · logout වුණා           |
| sticky          | sticky · always copy 1         | sticky · හැමවෙලේම copy 1        |
| restarting      | restarting · deploy            | restart වෙනවා · deploy          |
| session-lost    | restart · session lost         | restart · session එක නැති වුණා    |
| address-fixed   | address fixed · 14 Lake Rd     | address එක හැදුවා · 14 Lake Rd   |
| put-ok          | 200 · saved                    | 200 · save වුණා                  |
| old-address     | old address back               | පරණ address එක ආයෙත්             |
| fix-lost        | address fix lost               | address fix එක නැති වුණා          |
