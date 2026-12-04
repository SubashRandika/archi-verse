# OpenAPI Specification module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/openapi-specification/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [openapi-specification.md](openapi-specification.md).

---

## Main path

## One description · එක description එකක්

### 1. One file describes the API · API එක විස්තර කරන එක file එකක්

**Watch:** openapi.yaml lights up (“1 path · GET · 200, 404”). The Shop web app asks for order 1042 through the API gateway, and the Orders API answers exactly as the file says (“200 · as the file says”).

**බලන්න:** openapi.yaml එක පත්තු වෙනවා (“path 1 · GET · 200, 404”). Shop web app එක API gateway එක හරහා order 1042 ඉල්ලනවා, Orders API එක file එකේ තියෙන විදිහටම උත්තර දෙනවා (“200 · file එකේ විදිහටම”).

#### Beginner

**In simple words**

The shop writes down, in one place, everything you can ask for and what you’ll get back: “ask for an order by its number, and you’ll get the order, or ‘not found’”. People can read it, and so can computers.

**Like in real life**

A restaurant menu that lists every dish, what’s in it, and what it costs, so nobody has to go into the kitchen to find out.

**සරලව කිව්වොත්**

ඔයාට ඉල්ලන්න පුළුවන් හැම දෙයක්ම, ආපහු ලැබෙන දේත් එක්ක, කඩේ එක තැනක ලියලා තියනවා: “order එකක් ඒකේ number එකෙන් ඉල්ලන්න, ඔයාට order එක ලැබෙනවා, නැත්නම් ‘හම්බුනේ නැහැ’ කියලා”. ඒක මිනිස්සුන්ටත් කියවන්න පුළුවන්, computers වලටත් පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම කෑමක්ම, ඒකේ මොනවද තියෙන්නේ, කීයද කියලා තියෙන restaurant menu එකක් වගේ. ඒ නිසා දැනගන්න කාටවත් කුස්සියට යන්න ඕනේ නැහැ.

#### Advanced

**How it works**

- **What it is:** (OpenAPI 3.1.1): “a standard, programming language-agnostic interface description for HTTP APIs”, readable by people and machines without the source code.
- **The main parts::** info (title, version), servers, paths with one operation per method (operationId, parameters, requestBody, responses), components (reusable schemas, responses, parameters, security schemes) and security. YAML or JSON.
- **Versions::** 2.0 was called Swagger; 3.0 renamed it OpenAPI; 3.1 aligned schemas with JSON Schema 2020-12; 3.2 (2025) adds streaming (“sequential”) media types, including Server-Sent Events, and a querystring parameter. Tools lag behind: check which versions yours support.

**Example**

_One operation in openapi.yaml_

```yaml
paths:
  /orders/{orderId}:
    get:
      operationId: getOrder
      responses:
        "200": { $ref: "#/components/responses/Order" }
        "404": { $ref: "#/components/responses/NotFound" }
```

**මෙය වැඩ කරන හැටි**

- **මේ මොකක්ද:** (OpenAPI 3.1.1): “a standard, programming language-agnostic interface description for HTTP APIs”. Source code එක නැතුවම මිනිස්සුන්ටයි machines වලටයි කියවන්න පුළුවන්.
- **ප්‍රධාන කොටස්::** info (title, version), servers, එක method එකකට එක operation එක බැගින් paths (operationId, parameters, requestBody, responses), components (ආයෙ ආයෙ පාවිච්චි කරන schemas, responses, parameters, security schemes) සහ security. YAML හරි JSON හරි.
- **Versions::** 2.0 එකට කිව්වේ Swagger කියලා; 3.0 එකෙන් නම OpenAPI කළා; 3.1 එකෙන් schemas JSON Schema 2020-12 එක්ක එකට ගැළපුවා; 3.2 (2025) එකෙන් streaming (“sequential”) media types, Server-Sent Events එක්කම, සහ querystring parameter එකක් එකතු කළා. Tools පස්සෙන් එන්නේ: ඔයාගේ tools කොයි versions වලට support කරනවද බලන්න.

**උදාහරණය**

_openapi.yaml එකේ operation එකක්_

```yaml
paths:
  /orders/{orderId}:
    get:
      operationId: getOrder
      responses:
        "200": { $ref: "#/components/responses/Order" }
        "404": { $ref: "#/components/responses/NotFound" }
```

_Words to know:_ OpenAPI document, Operation, operationId · _Message:_ Read order 1042

---

### 2. Schemas and $ref · Schemas සහ $ref

**Watch:** The Order schema is described once in openapi.yaml. Three calls use it: the GET answer, the PATCH body’s answer and each item of the list, and the count goes up with each one (“Order · used × 3”).

**බලන්න:** Order schema එක openapi.yaml එකේ විස්තර කරලා තියෙන්නේ එක පාරයි. Calls තුනක් ඒක පාවිච්චි කරනවා: GET උත්තරය, PATCH එකේ උත්තරය, list එකේ හැම item එකක්ම. හැම එකකටම ගාණ එකකින් වැඩි වෙනවා (“Order · පාවිච්චි × 3”).

#### Beginner

**In simple words**

The shop describes what an order looks like only once: a number, a status, a total, maybe a note. Everywhere else it just says “an order, like described over there”.

**Like in real life**

A dictionary: a word is explained once, and other pages just point to it.

**සරලව කිව්වොත්**

Order එකක් කොහොමද පේන්නේ කියලා කඩේ විස්තර කරන්නේ එක පාරයි: number එකක්, status එකක්, total එකක්, සමහර විට note එකකුත්. අනිත් හැම තැනම කියන්නේ “අර විස්තර කරලා තියෙන විදිහේ order එකක්” කියලා විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Dictionary එකක් වගේ: වචනයක් පැහැදිලි කරන්නේ එක පාරයි, අනිත් පිටු ඒකට point කරනවා විතරයි.

#### Advanced

**How it works**

- **components/schemas:** holds reusable shapes; $ref: "#/components/schemas/Order" points to one. Change it in one place, and every operation that uses it changes.
- **Schemas are JSON Schema 2020-12:** (from 3.1): type, required, enum, format, minimum, oneOf with a discriminator, and more.
- **Two 3.0 → 3.1 changes that matter::** nullable: true becomes a type array (type: [string, "null"]), and a schema’s example becomes examples (a list).

**Example**

_The Order schema, written once_

```yaml
Order:
  type: object
  required: [id, status, total]
  properties:
    id: { type: integer }
    status: { type: string, enum: [paid, shipped, delivered] }
    note: { type: [string, "null"] }
```

**මෙය වැඩ කරන හැටි**

- **components/schemas:** එකේ ආයෙ ආයෙ පාවිච්චි කරන හැඩ තියෙනවා; $ref: "#/components/schemas/Order" එකෙන් එකකට point කරනවා. එක තැනක වෙනස් කළාම, ඒක පාවිච්චි කරන හැම operation එකක්ම වෙනස් වෙනවා.
- **Schemas කියන්නේ JSON Schema 2020-12:** (3.1 ඉඳන්): type, required, enum, format, minimum, discriminator එකක් එක්ක oneOf, තව ගොඩක්.
- **වැදගත් 3.0 → 3.1 වෙනස්කම් දෙකක්::** nullable: true වෙනුවට type array එකක් (type: [string, "null"]), schema එකක example වෙනුවට examples (list එකක්).

**උදාහරණය**

_Order schema එක, එක පාරයි ලියලා_

```yaml
Order:
  type: object
  required: [id, status, total]
  properties:
    id: { type: integer }
    status: { type: string, enum: [paid, shipped, delivered] }
    note: { type: [string, "null"] }
```

_Words to know:_ Schema, $ref, JSON Schema · _Message:_ A list where each item is an Order

---

### 3. Docs from the description · Description එකෙන් හදපු docs

**Watch:** A pulse runs from openapi.yaml to API docs (“rendered · 12 operations”). A “Try it” request goes from the docs page through the API gateway to the Orders API and back.

**බලන්න:** openapi.yaml එකේ ඉඳන් API docs එකට pulse එකක් යනවා (“render කළා · operations 12”). Docs page එකේ ඉඳන් “Try it” request එකක් API gateway එක හරහා Orders API එකට ගිහින් ආපහු එනවා.

#### Beginner

**In simple words**

From the shop’s list, a computer makes a neat booklet for everyone: every question you can ask, with examples, and a button to try it out.

**Like in real life**

A recipe card printed straight from the cookbook, so it always matches the book.

**සරලව කිව්වොත්**

කඩේ list එකෙන් computer එකක් හැමෝටම ලස්සන පොතක් හදනවා: ඔයාට අහන්න පුළුවන් හැම ප්‍රශ්නයක්ම, examples එක්ක, try කරලා බලන්න button එකකුත් එක්ක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cookbook එකෙන්ම කෙලින්ම print කරපු recipe card එකක් වගේ, ඒ නිසා ඒක හැමවෙලේම පොතට ගැළපෙනවා.

#### Advanced

**How it works**

- **Renderers:** read the document and draw reference docs: Swagger UI, ReDoc and others. Many frameworks serve them for you (FastAPI serves both, at /docs and /redoc).
- **“Try it”:** sends real requests from the browser, so the docs page needs CORS and auth set up like any other client.
- **What it can’t fix::** the docs can’t drift from the file, but the file can drift from the code (chapter 3).

**Example**

_From the file to a docs site_

```
openapi.yaml ──► Swagger UI / ReDoc ──► https://api.shop.example/docs
```

**මෙය වැඩ කරන හැටි**

- **Renderers:** document එක කියවලා reference docs අඳිනවා: Swagger UI, ReDoc, තව ඒවා. ගොඩක් frameworks ඔයා වෙනුවෙන් ඒවා serve කරනවා (FastAPI දෙකම serve කරනවා, /docs සහ /redoc වල).
- **“Try it”:** browser එකේ ඉඳන් ඇත්ත requests යවනවා, ඒ නිසා docs page එකටත් අනිත් ඕනම client කෙනෙක්ට වගේ CORS සහ auth හදන්න ඕනේ.
- **ඒකට හදන්න බැරි දේ::** docs file එකෙන් ඈත් වෙන්න බැහැ, ඒත් file එක code එකෙන් ඈත් වෙන්න පුළුවන් (පරිච්ඡේදය 3).

**උදාහරණය**

_File එකේ ඉඳන් docs site එකකට_

```
openapi.yaml ──► Swagger UI / ReDoc ──► https://api.shop.example/docs
```

_Words to know:_ Reference docs · _Message:_ “Try it” from the docs page

---

## One file, many tools · එක file එකක්, tools ගොඩක්

### 4. A typed client · Typed client එකක්

**Watch:** A pulse runs from openapi.yaml to the Shop web app (“types generated · 18”), and the app asks for order 1042 with a typed call. Then the file renames total to amount (“total → amount”), the types are generated again, and the app’s build fails where it reads total (“build fails · total renamed”), before any user sees it.

**බලන්න:** openapi.yaml එකේ ඉඳන් Shop web app එකට pulse එකක් යනවා (“types generate කළා · 18”), app එක typed call එකකින් order 1042 ඉල්ලනවා. ඊට පස්සේ file එකේ total එක amount කියලා නම වෙනස් කරනවා (“total → amount”), types ආයෙත් generate වෙනවා, app එක total කියවන තැනින් build එක fail වෙනවා (“build fail · total නම වෙනස්”), කිසිම user කෙනෙක් දකින්න කලින්.

#### Beginner

**In simple words**

The app learns the shop’s list by heart before it’s even built. If the shop changes a word in the list, the app notices straight away, while it’s being built, not when a customer is using it.

**Like in real life**

A spell-checker that underlines a word as you type, instead of a teacher finding it a week later.

**සරලව කිව්වොත්**

App එක හදන්න කලින්ම කඩේ list එක කටපාඩම් කරගන්නවා. කඩේ list එකේ වචනයක් වෙනස් කළොත්, app එක ඒක වහාම දකිනවා, හදන ගමන්මයි, customer කෙනෙක් පාවිච්චි කරනකොට නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Type කරන ගමන්ම වැරදි වචනයක් යටින් ඉරක් අඳින spell-checker එකක් වගේ, සතියකට පස්සේ teacher හොයාගන්නවා වෙනුවට.

#### Advanced

**How it works**

- **Generate, don’t hand-write::** openapi-typescript turns a 3.0 or 3.1 document into TypeScript types with no runtime code; openapi-fetch (about 6 kB) is a fetch client typed by them. Full SDK generators (OpenAPI Generator, Orval, and others) also write the calls.
- **A change in the file becomes a compile error:** in every place that reads the old field, in the pull request that changes it.
- **Types only check at build time::** the server can still send something else. Read tolerantly (API Versioning) and test the real API (step 8).

**Example**

_Generated types catch a rename_

```
npx openapi-typescript openapi.yaml -o src/api/schema.d.ts

const { data } = await client.GET("/orders/{orderId}", { params: { path: { orderId: 1042 } } });
data.total   // ✗ after the rename: Property 'total' does not exist
```

**මෙය වැඩ කරන හැටි**

- **අතින් ලියන්නේ නැතුව generate කරන්න::** openapi-typescript එකෙන් 3.0 හරි 3.1 හරි document එකක් runtime code නැති TypeScript types බවට හරවනවා; openapi-fetch (6 kB විතර) කියන්නේ ඒ types වලින් type කරපු fetch client එකක්. සම්පූර්ණ SDK generators (OpenAPI Generator, Orval, තව ඒවා) calls පවා ලියනවා.
- **File එකේ වෙනසක් compile error එකක් වෙනවා:** පරණ field එක කියවන හැම තැනකම, ඒක වෙනස් කරන pull request එකේමයි.
- **Types check කරන්නේ build time එකේ විතරයි::** server එකට තාමත් වෙන දෙයක් එවන්න පුළුවන්. ඉවසීමෙන් කියවන්න (API Versioning), ඇත්ත API එක test කරන්න (step 8).

**උදාහරණය**

_Generate කරපු types නම වෙනස අල්ලගන්නවා_

```
npx openapi-typescript openapi.yaml -o src/api/schema.d.ts

const { data } = await client.GET("/orders/{orderId}", { params: { path: { orderId: 1042 } } });
data.total   // ✗ after the rename: Property 'total' does not exist
```

_Words to know:_ Code generation, Typed client · _Message:_ Order 1042, shaped like the Order schema

---

### 5. A mock before the backend exists · Backend එක හදන්න කලින් mock එකක්

**Watch:** The Orders API isn’t built yet (“not built yet”). A pulse runs from openapi.yaml to the Mock server. The Shop web app asks the Mock server for order 1042 and gets the example from the file (“built against the mock”).

**බලන්න:** Orders API එක තාම හදලා නැහැ (“තාම හදලා නැහැ”). openapi.yaml එකේ ඉඳන් Mock server එකට pulse එකක් යනවා. Shop web app එක Mock server එකෙන් order 1042 ඉල්ලලා file එකේ example එක ගන්නවා (“mock එකට හැදුවා”).

#### Beginner

**In simple words**

The kitchen isn’t ready yet, but the menu is. A helper reads the menu and hands out pretend plates that look exactly like the real ones, so the waiters can practise.

**Like in real life**

A cardboard model of a house: you can try the rooms before the builders start.

**සරලව කිව්වොත්**

කුස්සිය තාම ලෑස්ති නැහැ, ඒත් menu එක ලෑස්තියි. Helper කෙනෙක් menu එක කියවලා ඇත්ත ඒවා වගේමයි පේන බොරු පිඟන් දෙනවා, waiters ලට පුහුණු වෙන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාඩ්බෝඩ් වලින් හදපු ගෙදරක model එකක් වගේ: බාස්ලා වැඩ පටන් ගන්න කලින් කාමර try කරලා බලන්න පුළුවන්.

#### Advanced

**How it works**

- **A mock server:** answers from the document: its examples, or data generated from the schemas. Prism does both (prism mock openapi.yaml), and can also run as a validation proxy in front of the real API.
- **Front end and back end work in parallel:** against the agreed file, and the front end’s tests can use the same examples (for instance in a Mock Service Worker handler).
- **Limits::** a mock knows the shape, not the behaviour: no business rules, no state, and only the cases the examples show (scenario “Mocks only show the happy path”).

**Example**

_A mock from the file_

```
prism mock openapi.yaml
GET http://127.0.0.1:4010/orders/1042 → 200 (the example from components/examples)
```

**මෙය වැඩ කරන හැටි**

- **Mock server එකක්:** document එකෙන් උත්තර දෙනවා: ඒකේ examples, නැත්නම් schemas වලින් generate කරපු data. Prism දෙකම කරනවා (prism mock openapi.yaml), ඇත්ත API එක ඉස්සරහා validation proxy එකක් විදිහටත් run කරන්න පුළුවන්.
- **Front end එකයි back end එකයි එකටම වැඩ කරනවා:** එකඟ වුණු file එකට අනුව, front end එකේ tests වලටත් එම examples පාවිච්චි කරන්න පුළුවන් (උදාහරණයක් විදිහට Mock Service Worker handler එකක).
- **සීමා::** mock එක දන්නේ හැඩය, හැසිරීම නෙවෙයි: business rules නැහැ, state නැහැ, examples පෙන්නන cases විතරයි (scenario “Mocks පෙන්නන්නේ හොඳ පැත්ත විතරයි”).

**උදාහරණය**

_File එකෙන් mock එකක්_

```
prism mock openapi.yaml
GET http://127.0.0.1:4010/orders/1042 → 200 (the example from components/examples)
```

_Words to know:_ Mock server, Example · _Message:_ The example order from openapi.yaml

---

### 6. Validation at the edge · දොරකඩදීම validation

**Watch:** A pulse runs from openapi.yaml to the API gateway. The Shop web app sends PATCH /orders/1042 with status “lost”. The gateway’s Validate station rejects it (“422 · status not in enum”) and the Orders API never sees it. A valid request then passes Validate and Route to the Orders API (“200 · the valid one passed”).

**බලන්න:** openapi.yaml එකේ ඉඳන් API gateway එකට pulse එකක් යනවා. Shop web app එක status “lost” එක්ක PATCH /orders/1042 යවනවා. Gateway එකේ Validate station එක ඒක reject කරනවා (“422 · status enum එකේ නැහැ”), Orders API එක ඒක දකින්නෙවත් නැහැ. ඊට පස්සේ හරි request එකක් Validate සහ Route පහු කරලා Orders API එකට යනවා (“200 · හරි එක ගියා”).

#### Beginner

**In simple words**

At the door, a helper checks every request against the shop’s list. “Lost” isn’t a status the shop knows, so the helper sends the request back at once, and the kitchen is never bothered.

**Like in real life**

A ticket inspector who checks your ticket before you board, not halfway through the journey.

**සරලව කිව්වොත්**

දොරකඩ ඉන්න helper කෙනෙක් හැම request එකක්ම කඩේ list එකත් එක්ක check කරනවා. “Lost” කියන්නේ කඩේ දන්න status එකක් නෙවෙයි, ඒ නිසා helper ඒ request එක වහාම ආපහු යවනවා, කුස්සියට කරදරයක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගමන අතරමැද නෙවෙයි, නගින්න කලින්ම ticket එක check කරන ticket inspector කෙනෙක් වගේ.

#### Advanced

**How it works**

- **Many gateways and frameworks import an OpenAPI document:** and validate requests against it (path, query, headers, body), answering 400 or 422 before your code runs.
- **One source of rules::** the same enum, required and maxLength drive the docs, the types and this check, so they can’t disagree.
- **Responses too, in tests::** validating responses in production costs time on every call; most teams check them in contract tests instead (step 8).

**Example**

_A request the description doesn’t allow_

```http
PATCH /orders/1042 HTTP/1.1
Content-Type: application/merge-patch+json

{ "status": "lost" }

HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{ "title": "Request doesn’t match the API description",
  "errors": [{ "pointer": "#/status", "detail": "must be one of paid, shipped, delivered" }] }
```

**මෙය වැඩ කරන හැටි**

- **ගොඩක් gateways සහ frameworks OpenAPI document එකක් import කරලා:** requests ඒකට එරෙහිව validate කරනවා (path, query, headers, body), ඔයාගේ code එක run වෙන්න කලින් 400 හරි 422 හරි උත්තර දෙනවා.
- **නීති වලට එකම source එකක්::** docs, types, මේ check එක කියන තුනටම එකම enum, required, maxLength, ඒ නිසා ඒවා එකිනෙකට වෙනස් වෙන්න බැහැ.
- **Responses කරන්නේ tests වල::** production එකේ responses validate කරන එක හැම call එකකටම කාලය ගන්නවා; ගොඩක් teams ඒවා contract tests වල check කරනවා (step 8).

**උදාහරණය**

_Description එක ඉඩ නොදෙන request එකක්_

```http
PATCH /orders/1042 HTTP/1.1
Content-Type: application/merge-patch+json

{ "status": "lost" }

HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{ "title": "Request doesn’t match the API description",
  "errors": [{ "pointer": "#/status", "detail": "must be one of paid, shipped, delivered" }] }
```

_Words to know:_ Request validation · _Message:_ 422: status must be paid, shipped or delivered

---

## Keeping it true · ඒක ඇත්තක් විදිහට තියාගන්න

### 7. Design-first or code-first · Design-first ද code-first ද

**Watch:** First design-first: openapi.yaml is reviewed before any code (“reviewed in a pull request”), and CI checks lint it (“lint · 0 errors”). Then code-first: a message runs the other way, from the Orders API to openapi.yaml (“generated from code”).

**බලන්න:** මුලින් design-first: code එකක් ලියන්න කලින් openapi.yaml එක review කරනවා (“pull request එකක review කළා”), CI checks ඒක lint කරනවා (“lint · errors 0”). ඊට පස්සේ code-first: message එකක් අනිත් පැත්තට යනවා, Orders API එකේ ඉඳන් openapi.yaml එකට (“code එකෙන් generate කළා”).

#### Beginner

**In simple words**

Two ways to make the list. Either the shop writes the list first, everyone agrees on it, and then the kitchen cooks to match. Or the kitchen cooks first, and a helper writes down what it made.

**Like in real life**

Drawing a house plan before building it, or measuring a house that’s already built.

**සරලව කිව්වොත්**

List එක හදන්න විදි දෙකක් තියෙනවා. එක්කෝ කඩේ මුලින්ම list එක ලියනවා, හැමෝම ඒකට එකඟ වෙනවා, ඊට පස්සේ කුස්සිය ඒකට ගැළපෙන්න උයනවා. නැත්නම් කුස්සිය මුලින් උයනවා, helper කෙනෙක් හදපු දේ ලියාගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙයක් හදන්න කලින් plan එක අඳිනවා, නැත්නම් දැනටමත් හදපු ගෙයක් මනිනවා වගේ.

#### Advanced

**How it works**

- **Design-first::** write and review the document first (in a pull request), lint it for your style rules (Spectral rulesets), then generate mocks and types so teams start in parallel. Risk: the code drifts from the file unless something checks it (step 8).
- **Code-first::** the framework generates the document from routes and types (FastAPI, NestJS, springdoc and others). It always matches the routes, but the API’s design is only reviewed after it’s built, and details (examples, error responses) are easy to leave out.
- **Many teams mix them::** design new endpoints first, then generate and diff.

**Example**

_Which way the arrows go_

```
design-first:  openapi.yaml ──review──► mock, types ──► code
code-first:    code ──generate──► openapi.yaml ──► docs, types
```

**මෙය වැඩ කරන හැටි**

- **Design-first::** මුලින්ම document එක ලියලා review කරනවා (pull request එකක), ඔයාගේ style rules වලට lint කරනවා (Spectral rulesets), ඊට පස්සේ mocks සහ types generate කරනවා, teams එකටම පටන් ගන්න. අවදානම: මොකක් හරි check කරන්නේ නැත්නම් code එක file එකෙන් ඈත් වෙනවා (step 8).
- **Code-first::** framework එක routes සහ types වලින් document එක generate කරනවා (FastAPI, NestJS, springdoc, තව ඒවා). ඒක හැමවෙලේම routes වලට ගැළපෙනවා, ඒත් API එකේ design එක review කරන්නේ හැදුවට පස්සේ, details (examples, error responses) අතඇරෙන්න ලේසියි.
- **ගොඩක් teams දෙකම මිශ්‍ර කරනවා::** අලුත් endpoints මුලින් design කරනවා, ඊට පස්සේ generate කරලා diff කරනවා.

**උදාහරණය**

_ඊතල යන්නේ කොයි පැත්තටද_

```
design-first:  openapi.yaml ──review──► mock, types ──► code
code-first:    code ──generate──► openapi.yaml ──► docs, types
```

_Words to know:_ Design-first, Code-first, API linting · _Message:_ The description, generated from the code

---

### 8. Contract checks in CI · CI එකේ contract checks

**Watch:** CI checks reads openapi.yaml and sends generated requests to the Orders API, odd values included; every answer matches (“120 requests · 0 mismatches”). Then a pull request deletes the note field from the file (“pull request · note removed”), and the diff check fails the build (“breaking: note removed”).

**බලන්න:** CI checks එක openapi.yaml කියවලා, අමුතු values එක්කම, generate කරපු requests Orders API එකට යවනවා; හැම උත්තරයක්ම ගැළපෙනවා (“requests 120 · වෙනස්කම් 0”). ඊට පස්සේ pull request එකක් file එකෙන් note field එක මකනවා (“pull request · note අයින් කළා”), diff check එක build එක fail කරනවා (“breaking: note අයින් කළා”).

#### Beginner

**In simple words**

Before anything new goes out, a robot tries lots of questions on the real shop and checks every answer against the list. And if someone tries to take something off the list that people still use, the robot says “stop”.

**Like in real life**

A safety inspector who checks the building matches the plan before anyone moves in.

**සරලව කිව්වොත්**

අලුත් දෙයක් එළියට යන්න කලින්, robot කෙනෙක් ඇත්ත කඩෙන් ගොඩක් ප්‍රශ්න අහලා හැම උත්තරයක්ම list එකත් එක්ක check කරනවා. කවුරුහරි මිනිස්සු තාම පාවිච්චි කරන දෙයක් list එකෙන් අයින් කරන්න හැදුවොත්, robot “නවත්තන්න” කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුහරි පදිංචියට එන්න කලින් ගොඩනැගිල්ල plan එකට ගැළපෙනවද කියලා check කරන safety inspector කෙනෙක් වගේ.

#### Advanced

**How it works**

- **Contract tests:** check the real API against the document. Schemathesis generates requests from the schemas (including odd values) and checks each answer; Prism’s validation proxy checks real traffic.
- **Breaking-change diff::** oasdiff compares the document in a pull request with main (oasdiff breaking) and can fail the build; oasdiff changelog lists every change for the release notes. What counts as breaking is the list from API Versioning.
- **Together:** they keep the file, the code and the clients in step.

**Example**

_A breaking change, caught in the pull request_

```
oasdiff breaking main.yaml pr.yaml
error  [response-property-removed] GET /orders/{orderId}
       removed the 'note' response property for the status '200'
```

**මෙය වැඩ කරන හැටි**

- **Contract tests:** ඇත්ත API එක document එකත් එක්ක check කරනවා. Schemathesis schemas වලින් requests generate කරලා (අමුතු values එක්කම) හැම උත්තරයක්ම check කරනවා; Prism ගේ validation proxy එක ඇත්ත traffic check කරනවා.
- **Breaking-change diff::** oasdiff pull request එකේ document එක main එකත් එක්ක සසඳලා (oasdiff breaking) build එක fail කරන්න පුළුවන්; oasdiff changelog release notes වලට හැම වෙනසක්ම list කරනවා. Breaking කියන්නේ මොනවද කියන එක API Versioning එකේ list එක.
- **එකට:** ඒවා file එක, code එක, clients තුනම එකට ගැළපෙන්න තියාගන්නවා.

**උදාහරණය**

_Breaking change එකක්, pull request එකේදීම අල්ලගත්තා_

```
oasdiff breaking main.yaml pr.yaml
error  [response-property-removed] GET /orders/{orderId}
       removed the 'note' response property for the status '200'
```

_Words to know:_ Contract test, Breaking-change check · _Message:_ 404, as the description says

---

## Scenarios

## Scenario: Mocks only show the happy path · Mocks පෙන්නන්නේ හොඳ පැත්ත විතරයි

The app was built against a mock whose example always has a note. The first real order has none, and the app crashes.

App එක හැදුවේ example එකට හැමවෙලේම note එකක් තියෙන mock එකකට. පළවෙනි ඇත්ත order එකේ note එකක් නැහැ, app එක crash වෙනවා.

### 1. The first real order · පළවෙනි ඇත්ත order එක

**Watch:** The Shop web app was built against the Mock server, whose example order always has a note (“example: note filled in”). Now the app talks to the real Orders API, and order 1043 has note: null. The app calls note.trim() and crashes (“crash: note is null”).

**බලන්න:** Shop web app එක හැදුවේ Mock server එකට, ඒකේ example order එකට හැමවෙලේම note එකක් තියෙනවා (“example: note එක පුරවලා”). දැන් app එක ඇත්ත Orders API එකත් එක්ක කතා කරනවා, order 1043 එකේ note: null. App එක note.trim() call කරලා crash වෙනවා (“crash: note එක null”).

#### Beginner

**In simple words**

The pretend plates always had a garnish on top. The first real plate has none, and the waiter, who’d never seen one without, drops it.

**Like in real life**

Practising a song only with the easy verse, then freezing on stage when the hard one comes.

**සරලව කිව්වොත්**

බොරු පිඟන් වල හැමවෙලේම උඩින් garnish එකක් තිබුණා. පළවෙනි ඇත්ත පිඟානේ ඒක නැහැ, garnish නැති එකක් කවදාවත් දැකලා නැති waiter ඒක බිම දාගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සින්දුවක ලේසි කොටස විතරක් පුහුණු වෙලා, stage එකේදී අමාරු කොටස එනකොට හිරවෙනවා වගේ.

#### Advanced

**How it works**

- **An example is one point:** among all the values the schema allows. The schema said type: [string, "null"]; generated types make that string | null, and the compiler would have flagged note.trim() if the app had used them.
- **The fix::** add examples for empty and null cases, or let the mock generate data from the schema (Prism’s dynamic mode).

**Example**

_The example vs the schema_

```
openapi.yaml:   note: { type: [string, "null"] }
mock example:   "note": "Leave at the door"
order 1043:     "note": null

order.note.trim()   // TypeError: Cannot read properties of null
```

**මෙය වැඩ කරන හැටි**

- **Example එකක් කියන්නේ එක point එකක් විතරයි:** schema එක ඉඩ දෙන හැම value එකක් අතරින්ම. Schema එක කිව්වේ type: [string, "null"]; generate කරපු types ඒක string | null කරනවා, app එක ඒවා පාවිච්චි කළා නම් compiler එක note.trim() ගැන කියනවා.
- **විසඳුම::** හිස් සහ null cases වලටත් examples දාන්න, නැත්නම් mock එකට schema එකෙන් data generate කරන්න දෙන්න (Prism ගේ dynamic mode).

**උදාහරණය**

_Example එකයි schema එකයි_

```
openapi.yaml:   note: { type: [string, "null"] }
mock example:   "note": "Leave at the door"
order 1043:     "note": null

order.note.trim()   // TypeError: Cannot read properties of null
```

_Words to know:_ Example, Typed client · _Message:_ Order 1043: its note is null

---

## Scenario: The docs drift from the API · Docs API එකෙන් ඈත් වෙනවා

The code renames a field but the file doesn’t: the docs and the app’s types are wrong, and nothing fails until a contract test checks.

Code එකේ field එකක නම වෙනස් වෙනවා, file එකේ නෙවෙයි: docs සහ app එකේ types වැරදියි, contract test එකක් check කරනකම් මුකුත් fail වෙන්නේ නැහැ.

### 1. The code changed, the file didn’t · Code එක වෙනස් වුණා, file එක නෙවෙයි

**Watch:** A developer renames total to grandTotal in the Orders API’s code, but not in the hand-written openapi.yaml (“returns grandTotal”). The API docs still say total (“docs: total”), and the Shop web app, whose types come from the file, shows $NaN (“total: undefined”).

**බලන්න:** Developer කෙනෙක් Orders API එකේ code එකේ total එක grandTotal කියලා නම වෙනස් කරනවා, ඒත් අතින් ලියපු openapi.yaml එකේ නෙවෙයි (“grandTotal එවනවා”). API docs තාමත් කියන්නේ total (“docs: total”), file එකෙන් types එන Shop web app එක $NaN පෙන්නනවා (“total: undefined”).

#### Beginner

**In simple words**

The kitchen changed a dish’s name, but nobody updated the menu. People order from the menu and get confused.

**Like in real life**

A shop moves to a new street but keeps the old address on its website: customers go to the wrong place.

**සරලව කිව්වොත්**

කුස්සිය කෑමක නම වෙනස් කළා, ඒත් කවුරුත් menu එක update කළේ නැහැ. මිනිස්සු menu එකෙන් order කරලා අවුල් වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩයක් අලුත් පාරකට ගියාට website එකේ තාම පරණ address එක: customers වැරදි තැනකට යනවා.

#### Advanced

**How it works**

- **Design-first without checks:** lets the code drift. Nothing fails: the build is green, the docs look fine, and only users notice.
- **Generated types don’t help here::** they come from the file, and the file is now wrong, so the compiler trusts the wrong shape.

**Example**

_Three parts, two different truths_

```
Orders API returns:   { "id": 1042, "grandTotal": { … } }
openapi.yaml says:    total (required)
Shop web app:         formatMoney(order.total) → $NaN
```

**මෙය වැඩ කරන හැටි**

- **Checks නැති design-first:** එකෙන් code එක ඈත් වෙන්න ඉඩ දෙනවා. මුකුත් fail වෙන්නේ නැහැ: build එක කොළ පාටයි, docs හොඳට පේනවා, users ලා විතරයි දකින්නේ.
- **Generate කරපු types මෙතනදී උදව් කරන්නේ නැහැ::** ඒවා එන්නේ file එකෙන්, දැන් file එක වැරදියි, ඒ නිසා compiler එක වැරදි හැඩය විශ්වාස කරනවා.

**උදාහරණය**

_කොටස් තුනක්, ඇත්ත දෙකක්_

```
Orders API returns:   { "id": 1042, "grandTotal": { … } }
openapi.yaml says:    total (required)
Shop web app:         formatMoney(order.total) → $NaN
```

_Words to know:_ Design-first · _Message:_ Order 1042 with grandTotal instead of total

---

### 2. A contract test would have caught it · Contract test එකක් ඒක අල්ලගන්නවා

**Watch:** The same change, with CI checks running: a generated request gets an answer without the required total, and the build stops (“response ≠ file · build blocked”).

**බලන්න:** එම වෙනසම, CI checks run වෙනකොට: generate කරපු request එකකට required total එක නැති උත්තරයක් එනවා, build එක නවතිනවා (“response ≠ file · build නැවැත්තුවා”).

#### Beginner

**In simple words**

This time the robot tries the new dish, sees it doesn’t match the menu, and stops it before it reaches any table.

**Like in real life**

A proofreader who checks the menu against the kitchen before the restaurant opens.

**සරලව කිව්වොත්**

මේ පාර robot අලුත් කෑම රස බලලා, ඒක menu එකට ගැළපෙන්නේ නැහැ කියලා දැකලා, ඕනම මේසයකට යන්න කලින් නවත්තනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Restaurant එක open කරන්න කලින් menu එක කුස්සියත් එක්ක check කරන proofreader කෙනෙක් වගේ.

#### Advanced

**How it works**

- **Checking responses against the document in CI:** (step 8) turns drift into a failing build.
- **Code-first avoids this kind of drift,:** but not the breaking change itself: the diff check still has to block it.

**Example**

_The contract test fails the build_

```
CI: contract tests against the Orders API
✗ GET /orders/{orderId} → 200
  response doesn’t match the schema: 'total' is a required property
build blocked
```

**මෙය වැඩ කරන හැටි**

- **CI එකේ responses document එකත් එක්ක check කරන එක:** (step 8) ඈත් වීම fail වෙන build එකක් බවට හරවනවා.
- **Code-first මේ වගේ ඈත් වීම වළක්වනවා,:** ඒත් breaking change එක නෙවෙයි: ඒක නවත්තන්න තාමත් diff check එක ඕනේ.

**උදාහරණය**

_Contract test එක build එක fail කරනවා_

```
CI: contract tests against the Orders API
✗ GET /orders/{orderId} → 200
  response doesn’t match the schema: 'total' is a required property
build blocked
```

_Words to know:_ Contract test · _Message:_ Order 1042 with grandTotal instead of total

---

## Parts of the scene

### openapi.yaml (spec)

|                   | English                                                                                                                                                                                                        | සිංහල                                                                                                                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | API description                                                                                                                                                                                                | API description                                                                                                                                                                                                             |
| Simple summary    | The shop’s list of everything you can ask for and what you get back, written so people and computers can both read it.                                                                                         | ඔයාට ඉල්ලන්න පුළුවන් හැම දෙයක්ම, ආපහු ලැබෙන දේත් එක්ක, තියෙන කඩේ list එක. මිනිස්සුන්ටයි computers වලටයි දෙගොල්ලන්ටම කියවන්න පුළුවන් විදිහට ලියලා.                                                                                                      |
| Like in real life | Like a restaurant menu: every dish, what’s in it, and what it costs.                                                                                                                                           | Restaurant menu එකක් වගේ: හැම කෑමක්ම, ඒකේ තියෙන දේ, ගාණ.                                                                                                                                                                       |
| What it does      | Says what you can ask for; Says what the answers look like                                                                                                                                                     | ඉල්ලන්න පුළුවන් දේ කියනවා; උත්තර පේන්නේ කොහොමද කියනවා                                                                                                                                                                                |
| Talks to          | API docs; Shop web app; Mock server; API gateway; Orders API; CI checks                                                                                                                                        | API docs; Shop web app; Mock server; API gateway; Orders API; CI checks                                                                                                                                                     |
| Technical summary | The API description (OpenAPI 3.1): paths, operations, parameters, schemas, responses and security. The single source for docs, types, mocks, validation and checks.                                            | API description එක (OpenAPI 3.1): paths, operations, parameters, schemas, responses, security. Docs, types, mocks, validation, checks වලට එකම source එක.                                                                    |
| How it works      | A YAML or JSON document: info and servers, paths with one operation per method, and components with reusable schemas (JSON Schema 2020-12) referenced by $ref. Tools read it; they don’t need the source code. | YAML හරි JSON හරි document එකක්: info සහ servers, එක method එකකට එක operation එක බැගින් paths, $ref වලින් point කරන ආයෙ ආයෙ පාවිච්චි කරන schemas (JSON Schema 2020-12) තියෙන components. Tools ඒක කියවනවා; ඒවට source code එක ඕනේ නැහැ. |
| Responsibilities  | Describe every operation, parameter and response; Define each data shape once, in components; Be the contract clients and server agree on                                                                      | හැම operation, parameter, response එකක්ම විස්තර කරන එක; හැම data හැඩයක්ම components වල එක පාරක් define කරන එක; Clients ලයි server එකයි එකඟ වෙන contract එක වෙන එක                                                                  |
| Inputs            | Written by hand (design-first) or generated from code (code-first)                                                                                                                                             | අතින් ලියපු (design-first) හරි code එකෙන් generate කරපු (code-first) හරි                                                                                                                                                            |
| Outputs           | Docs, typed clients, mocks, validators, contract tests, diffs                                                                                                                                                  | Docs, typed clients, mocks, validators, contract tests, diffs                                                                                                                                                               |
| Examples          | 1 path · GET · 200, 404; Order · used × 3                                                                                                                                                                      | path 1 · GET · 200, 404; Order · පාවිච්චි × 3                                                                                                                                                                                  |
| Advantages        | One description drives many tools; Readable without the source code                                                                                                                                            | එක description එකකින් tools ගොඩක් වැඩ කරනවා; Source code එක නැතුව කියවන්න පුළුවන්                                                                                                                                                    |
| Limitations       | Only as true as the checks that keep it true; Describes shapes, not business rules                                                                                                                             | ඒක ඇත්ත වෙන්නේ ඒක check කරන checks තරමටයි; විස්තර කරන්නේ හැඩ, business rules නෙවෙයි                                                                                                                                                |
| Technologies      | OpenAPI 3.0, 3.1, 3.2, YAML or JSON, Spectral (linting)                                                                                                                                                        |                                                                                                                                                                                                                             |

### Shop web app (web)

|                   | English                                                                                                                                                                | සිංහල                                                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                 | Client                                                                                                                                                                          |
| Simple summary    | The shop’s website, where shoppers see their orders.                                                                                                                   | Shoppers ලා තමන්ගේ orders බලන කඩේ website එක.                                                                                                                                    |
| Like in real life | Like a waiter who knows the menu by heart.                                                                                                                             | Menu එක කටපාඩම් තියෙන waiter කෙනෙක් වගේ.                                                                                                                                           |
| What it does      | Asks for orders; Shows them to shoppers                                                                                                                                | Orders ඉල්ලනවා; ඒවා shoppers ලට පෙන්නනවා                                                                                                                                          |
| Talks to          | API gateway; Mock server; openapi.yaml                                                                                                                                 | API gateway; Mock server; openapi.yaml                                                                                                                                          |
| Technical summary | Calls the API with types generated from the description, so a renamed field fails its build.                                                                           | Description එකෙන් generate කරපු types එක්ක API එකට call කරනවා, ඒ නිසා field එකක නම වෙනස් වුණොත් ඒකේ build එක fail වෙනවා.                                                               |
| How it works      | A build step generates TypeScript types from openapi.yaml; a small typed fetch client uses them, so paths, parameters and response fields are checked by the compiler. | Build step එකක් openapi.yaml එකෙන් TypeScript types generate කරනවා; පොඩි typed fetch client එකක් ඒවා පාවිච්චි කරනවා, ඒ නිසා paths, parameters, response fields compiler එක check කරනවා. |
| Responsibilities  | Call the API with generated types; Handle every response the description lists                                                                                         | Generate කරපු types එක්ක API එකට call කරන එක; Description එකේ තියෙන හැම response එකක්ම handle කරන එක                                                                                |
| Inputs            | Generated types; API responses                                                                                                                                         | Generate කරපු types; API responses                                                                                                                                               |
| Outputs           | Typed requests; Screens for shoppers                                                                                                                                   | Typed requests; Shoppers ලට screens                                                                                                                                             |
| Examples          | types generated · 18; build fails · total renamed                                                                                                                      | types generate කළා · 18; build fail · total නම වෙනස්                                                                                                                             |
| Advantages        | Mistakes show up at build time; No hand-written request types                                                                                                          | වැරදි build time එකේදීම පේනවා; අතින් ලියපු request types නැහැ                                                                                                                         |
| Limitations       | Types only check at build time; the server can still send something else                                                                                               | Types check කරන්නේ build time එකේ විතරයි; server එකට තාමත් වෙන දෙයක් එවන්න පුළුවන්                                                                                                       |
| Technologies      | openapi-typescript, openapi-fetch, OpenAPI Generator, Orval                                                                                                            |                                                                                                                                                                                 |

### API docs (docs)

|                   | English                                                                                                                     | සිංහල                                                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Kind              | Documentation                                                                                                               | Documentation                                                                                                           |
| Simple summary    | A neat booklet made from the list, with a button to try each question.                                                      | List එකෙන් හදපු ලස්සන පොතක්, හැම ප්‍රශ්නයක්ම try කරන්න button එකක් එක්ක.                                                          |
| Like in real life | Like a recipe card printed straight from the cookbook.                                                                      | Cookbook එකෙන් කෙලින්ම print කරපු recipe card එකක් වගේ.                                                                      |
| What it does      | Shows every question you can ask; Lets you try one                                                                          | අහන්න පුළුවන් හැම ප්‍රශ්නයක්ම පෙන්නනවා; එකක් try කරන්න දෙනවා                                                                      |
| Talks to          | openapi.yaml; API gateway                                                                                                   | openapi.yaml; API gateway                                                                                               |
| Technical summary | Reference docs rendered from the document, with “Try it”.                                                                   | Document එකෙන් render කරපු reference docs, “Try it” එක්ක.                                                                  |
| How it works      | A renderer reads openapi.yaml and draws every operation, schema and example; “Try it” sends real requests from the browser. | Renderer එකක් openapi.yaml කියවලා හැම operation, schema, example එකක්ම අඳිනවා; “Try it” browser එකේ ඉඳන් ඇත්ත requests යවනවා. |
| Responsibilities  | Render reference docs; Send “Try it” requests                                                                               | Reference docs render කරන එක; “Try it” requests යවන එක                                                                  |
| Inputs            | openapi.yaml                                                                                                                | openapi.yaml                                                                                                            |
| Outputs           | A docs site; Test requests                                                                                                  | Docs site එකක්; Test requests                                                                                            |
| Examples          | rendered · 12 operations                                                                                                    | render කළා · operations 12                                                                                              |
| Advantages        | Can’t drift from the file; No docs to write by hand                                                                         | File එකෙන් ඈත් වෙන්න බැහැ; අතින් ලියන්න docs නැහැ                                                                              |
| Limitations       | Only as true as the file; “Try it” needs CORS and auth set up                                                               | ඇත්ත වෙන්නේ file එක තරමටයි; “Try it” එකට CORS සහ auth හදන්න ඕනේ                                                             |
| Technologies      | Swagger UI, ReDoc                                                                                                           |                                                                                                                         |

### Mock server (mock)

|                   | English                                                                                                                                | සිංහල                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Mock                                                                                                                                   | Mock                                                                                                                                   |
| Simple summary    | A helper that hands out pretend answers that look exactly like real ones.                                                              | ඇත්ත ඒවා වගේමයි පේන බොරු උත්තර දෙන helper කෙනෙක්.                                                                                           |
| Like in real life | Like pretend plates for waiters to practise with before the kitchen opens.                                                             | කුස්සිය open වෙන්න කලින් waiters ලට පුහුණු වෙන්න දෙන බොරු පිඟන් වගේ.                                                                                |
| What it does      | Answers from the list’s examples; Lets the app be built early                                                                          | List එකේ examples වලින් උත්තර දෙනවා; App එක කලින්ම හදන්න දෙනවා                                                                               |
| Talks to          | Shop web app; openapi.yaml                                                                                                             | Shop web app; openapi.yaml                                                                                                             |
| Technical summary | Answers from the document’s examples or schemas, so the front end can start before the backend exists.                                 | Document එකේ examples වලින් හරි schemas වලින් හරි උත්තර දෙනවා, ඒ නිසා backend එක තියෙන්න කලින්ම front end එක පටන් ගන්න පුළුවන්.                         |
| How it works      | It reads openapi.yaml, matches each request to an operation and returns its example, or data generated from the schema (dynamic mode). | ඒක openapi.yaml කියවලා, හැම request එකක්ම operation එකකට ගළපලා ඒකේ example එක දෙනවා, නැත්නම් schema එකෙන් generate කරපු data (dynamic mode). |
| Responsibilities  | Answer like the description says; Let teams work in parallel                                                                           | Description එක කියන විදිහට උත්තර දෙන එක; Teams වලට එකටම වැඩ කරන්න දෙන එක                                                                    |
| Inputs            | openapi.yaml; Requests from the app                                                                                                    | openapi.yaml; App එකෙන් requests                                                                                                        |
| Outputs           | Example answers                                                                                                                        | Example උත්තර                                                                                                                           |
| Examples          | built against the mock; example: note filled in                                                                                        | mock එකට හැදුවා; example: note එක පුරවලා                                                                                                 |
| Advantages        | Front end starts early; Same examples in tests                                                                                         | Front end එක කලින් පටන් ගන්නවා; Tests වලත් එම examples                                                                                      |
| Limitations       | Knows the shape, not the behaviour: no business rules, no state; Only the cases the examples show                                      | දන්නේ හැඩය, හැසිරීම නෙවෙයි: business rules නැහැ, state නැහැ; Examples පෙන්නන cases විතරයි                                                     |
| Technologies      | Prism, Mock Service Worker in front-end tests                                                                                          |                                                                                                                                        |

### API gateway (gateway)

|                   | English                                                                                                                                                                               | සිංහල                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge component                                                                                                                                                                        | Edge component                                                                                                                                                          |
| Simple summary    | The door that checks every request against the list before letting it in.                                                                                                             | ඇතුළට ගන්න කලින් හැම request එකක්ම list එකත් එක්ක check කරන දොර.                                                                                                               |
| Like in real life | Like a ticket inspector who checks your ticket before you board.                                                                                                                      | නගින්න කලින් ticket එක check කරන ticket inspector කෙනෙක් වගේ.                                                                                                                |
| What it does      | Checks requests; Sends good ones to the kitchen                                                                                                                                       | Requests check කරනවා; හොඳ ඒවා කුස්සියට යවනවා                                                                                                                               |
| Talks to          | Shop web app; API docs; Orders API; openapi.yaml                                                                                                                                      | Shop web app; API docs; Orders API; openapi.yaml                                                                                                                        |
| Technical summary | Validates requests against the document’s schemas before routing them.                                                                                                                | Route කරන්න කලින් requests document එකේ schemas එක්ක validate කරනවා.                                                                                                        |
| How it works      | It imports openapi.yaml and checks each request’s path, query, headers and body against the matching operation; a request that doesn’t match gets 400 or 422, the rest are routed on. | ඒක openapi.yaml import කරලා හැම request එකකම path, query, headers, body ගැළපෙන operation එකත් එක්ක check කරනවා; නොගැළපෙන request එකකට 400 හරි 422 හරි, ඉතුරු ඒවා route කරනවා. |
| Responsibilities  | Validate requests against the schemas; Route valid ones                                                                                                                               | Requests schemas එක්ක validate කරන එක; හරි ඒවා route කරන එක                                                                                                               |
| Inputs            | Requests from clients; openapi.yaml                                                                                                                                                   | Clients ලගෙන් requests; openapi.yaml                                                                                                                                     |
| Outputs           | Routed requests; 400 or 422 errors                                                                                                                                                    | Route කරපු requests; 400 හරි 422 හරි errors                                                                                                                                |
| Examples          | 422 · status not in enum                                                                                                                                                              | 422 · status enum එකේ නැහැ                                                                                                                                              |
| Advantages        | Bad requests stop at the edge; One source of rules                                                                                                                                    | නරක requests දොරකඩදීම නවතිනවා; නීති වලට එකම source එකක්                                                                                                                      |
| Limitations       | Checks shapes, not business rules; Response checks cost time on every call                                                                                                            | Check කරන්නේ හැඩ, business rules නෙවෙයි; Response checks හැම call එකකටම කාලය ගන්නවා                                                                                        |
| Technologies      | Kong, AWS API Gateway, Azure API Management, express-openapi-validator                                                                                                                |                                                                                                                                                                         |

### Orders API (orders)

|                   | English                                                                                                                                                                        | සිංහල                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                | Backend service                                                                                                                                                             |
| Simple summary    | The kitchen: the real thing that looks after orders.                                                                                                                           | කුස්සිය: orders බලාගන්න ඇත්ත දේ.                                                                                                                                                 |
| Like in real life | Like the kitchen that cooks what the menu promises.                                                                                                                            | Menu එකේ පොරොන්දු වෙන දේ උයන කුස්සිය වගේ.                                                                                                                                        |
| What it does      | Reads and changes orders; Answers as the list says                                                                                                                             | Orders කියවලා වෙනස් කරනවා; List එක කියන විදිහට උත්තර දෙනවා                                                                                                                        |
| Talks to          | API gateway; CI checks; openapi.yaml                                                                                                                                           | API gateway; CI checks; openapi.yaml                                                                                                                                        |
| Technical summary | The implementation; in code-first, the document is generated from it.                                                                                                          | Implementation එක; code-first වලදී document එක generate වෙන්නේ මේකෙන්.                                                                                                         |
| How it works      | It serves the operations the description lists. Design-first, it’s written to match the file and checked by contract tests; code-first, its routes and types produce the file. | Description එකේ තියෙන operations serve කරනවා. Design-first නම්, file එකට ගැළපෙන්න ලියලා contract tests වලින් check කරනවා; code-first නම්, ඒකේ routes සහ types වලින් file එක හැදෙනවා. |
| Responsibilities  | Implement every operation; Answer as the description says                                                                                                                      | හැම operation එකක්ම implement කරන එක; Description එක කියන විදිහට උත්තර දෙන එක                                                                                                    |
| Inputs            | Validated requests                                                                                                                                                             | Validate කරපු requests                                                                                                                                                       |
| Outputs           | Responses; A generated description (code-first)                                                                                                                                | Responses; Generate කරපු description එකක් (code-first)                                                                                                                        |
| Examples          | 200 · as the file says; generated from code                                                                                                                                    | 200 · file එකේ විදිහටම; code එකෙන් generate කළා                                                                                                                                |
| Advantages        | Only gets requests that match the description                                                                                                                                  | ලැබෙන්නේ description එකට ගැළපෙන requests විතරයි                                                                                                                                |
| Limitations       | Can drift from a hand-written file unless something checks it                                                                                                                  | මොකක් හරි check කරන්නේ නැත්නම් අතින් ලියපු file එකෙන් ඈත් වෙන්න පුළුවන්                                                                                                                    |
| Technologies      | FastAPI, NestJS, Spring Boot (springdoc)                                                                                                                                       |                                                                                                                                                                             |

### CI checks (ci)

|                   | English                                                                                                                                                                                       | සිංහල                                                                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Build pipeline                                                                                                                                                                                | Build pipeline                                                                                                                                                                                  |
| Simple summary    | The robot that checks everything before anything goes out.                                                                                                                                    | මොනවා හරි එළියට යන්න කලින් හැම දෙයක්ම check කරන robot.                                                                                                                                                |
| Like in real life | Like a safety inspector who checks the building matches the plan.                                                                                                                             | ගොඩනැගිල්ල plan එකට ගැළපෙනවද බලන safety inspector කෙනෙක් වගේ.                                                                                                                                      |
| What it does      | Tries lots of questions; Says “stop” when something breaks                                                                                                                                    | ගොඩක් ප්‍රශ්න try කරනවා; මොනවා හරි කැඩුණොත් “නවත්තන්න” කියනවා                                                                                                                                            |
| Talks to          | Orders API; openapi.yaml                                                                                                                                                                      | Orders API; openapi.yaml                                                                                                                                                                        |
| Technical summary | Lints the document, runs contract tests against the API, and blocks breaking changes in pull requests.                                                                                        | Document එක lint කරනවා, API එකට contract tests run කරනවා, pull requests වල breaking changes නවත්තනවා.                                                                                            |
| How it works      | On every pull request: lint openapi.yaml with your rules, send requests generated from the schemas to the API and check each answer, and diff the file against main to find breaking changes. | හැම pull request එකකම: ඔයාගේ rules වලට openapi.yaml lint කරනවා, schemas වලින් generate කරපු requests API එකට යවලා හැම උත්තරයක්ම check කරනවා, breaking changes හොයන්න file එක main එකත් එක්ක diff කරනවා. |
| Responsibilities  | Lint the description; Check the API matches it; Block breaking changes                                                                                                                        | Description එක lint කරන එක; API එක ඒකට ගැළපෙනවද check කරන එක; Breaking changes නවත්තන එක                                                                                                         |
| Inputs            | openapi.yaml (main and the pull request); The running API                                                                                                                                     | openapi.yaml (main එකේ සහ pull request එකේ); Run වෙන API එක                                                                                                                                     |
| Outputs           | A passing or failing build; A changelog                                                                                                                                                       | Pass වෙන හරි fail වෙන හරි build එකක්; Changelog එකක්                                                                                                                                                |
| Examples          | 120 requests · 0 mismatches; breaking: note removed                                                                                                                                           | requests 120 · වෙනස්කම් 0; breaking: note අයින් කළා                                                                                                                                                 |
| Advantages        | Turns drift into a failing build; Catches breaking changes before release                                                                                                                     | ඈත් වීම fail වෙන build එකක් කරනවා; Release එකට කලින් breaking changes අල්ලනවා                                                                                                                         |
| Limitations       | Only checks what the description says; Needs a running API to test                                                                                                                            | Check කරන්නේ description එක කියන දේ විතරයි; Test කරන්න run වෙන API එකක් ඕනේ                                                                                                                           |
| Technologies      | Spectral, Schemathesis, oasdiff, Prism (validation proxy)                                                                                                                                     |                                                                                                                                                                                                 |

## Words to know

| Term                  | English                                                                          | සිංහල                                                                          |
| --------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| OpenAPI document      | A YAML or JSON file that describes an HTTP API for people and machines.          | HTTP API එකක් මිනිස්සුන්ටයි machines වලටයි විස්තර කරන YAML හරි JSON හරි file එකක්.         |
| Operation             | One method on one path, such as GET /orders/{orderId}.                           | එක path එකක එක method එකක්, GET /orders/{orderId} වගේ.                         |
| operationId           | A unique name for an operation, such as getOrder; code generators use it.        | Operation එකකට තියෙන unique නමක්, getOrder වගේ; code generators ඒක පාවිච්චි කරනවා. |
| Schema                | The description of a data shape: its fields, their types and which are required. | Data හැඩයක විස්තරය: ඒකේ fields, ඒවගේ types, required මොනවද කියලා.                |
| $ref                  | A pointer to something defined elsewhere, such as #/components/schemas/Order.    | වෙන තැනක define කරපු දෙයකට point එකක්, #/components/schemas/Order වගේ.          |
| JSON Schema           | The standard OpenAPI 3.1 uses for schemas (draft 2020-12).                       | OpenAPI 3.1 schemas වලට පාවිච්චි කරන standard එක (draft 2020-12).                |
| Reference docs        | Docs listing every operation, parameter and response, rendered from the file.    | File එකෙන් render කරපු, හැම operation, parameter, response එකක්ම තියෙන docs.      |
| Code generation       | Writing types or client code automatically from the description.                 | Description එකෙන් types හරි client code හරි automatic ලියන එක.                    |
| Typed client          | API calls checked by the compiler against types from the description.            | Description එකේ types එක්ක compiler එක check කරන API calls.                    |
| Mock server           | A stand-in API that answers from the description’s examples or schemas.          | Description එකේ examples හරි schemas හරි වලින් උත්තර දෙන ආදේශක API එකක්.            |
| Example               | A sample value in the description, used by docs and mocks.                       | Description එකේ තියෙන sample value එකක්, docs සහ mocks පාවිච්චි කරනවා.             |
| Request validation    | Checking a request against the description before the service runs.              | Service එක run වෙන්න කලින් request එකක් description එකත් එක්ක check කරන එක.         |
| Design-first          | Writing and reviewing the description before the code.                           | Code එකට කලින් description එක ලියලා review කරන එක.                               |
| Code-first            | Writing the code first and generating the description from it.                   | මුලින් code එක ලියලා ඒකෙන් description එක generate කරන එක.                         |
| API linting           | Checking a description against style rules, such as naming and error shapes.     | Naming, error හැඩ වගේ style rules වලට description එකක් check කරන එක.           |
| Contract test         | A test that checks the real API answers as its description says.                 | ඇත්ත API එක ඒකේ description එක කියන විදිහට උත්තර දෙනවද check කරන test එකක්.         |
| Breaking-change check | Comparing two versions of a description to find changes that break clients.      | Clients කඩන වෙනස්කම් හොයන්න description එකක versions දෙකක් සසඳන එක.               |

## Message captions

| Message            | English                                        | සිංහල                                                  |
| ------------------ | ---------------------------------------------- | ----------------------------------------------------- |
| get-order          | Read order 1042                                | Order 1042 කියවන්න                                      |
| order-1042         | Order 1042, shaped like the Order schema       | Order 1042, Order schema එකේ හැඩයට                    |
| patch-note         | Change order 1042’s note                       | Order 1042 එකේ note එක වෙනස් කරන්න                      |
| order-patched      | The changed order: an Order again              | වෙනස් කරපු order එක: ආයෙත් Order එකක්                     |
| list-orders        | List paid orders                               | ගෙවපු orders list කරන්න                                 |
| order-list         | A list where each item is an Order             | හැම item එකක්ම Order එකක් වෙන list එකක්                  |
| try-it             | “Try it” from the docs page                    | Docs page එකේ ඉඳන් “Try it”                            |
| mock-get           | Ask the Mock server for order 1042             | Mock server එකෙන් order 1042 ඉල්ලන්න                     |
| mock-order         | The example order from openapi.yaml            | openapi.yaml එකේ example order එක                     |
| patch-lost         | Set order 1042’s status to “lost”              | Order 1042 එකේ status එක “lost” කරන්න                  |
| invalid-422        | 422: status must be paid, shipped or delivered | 422: status එක paid, shipped හරි delivered හරි වෙන්න ඕනේ |
| patch-shipped      | Set order 1042’s status to “shipped”           | Order 1042 එකේ status එක “shipped” කරන්න               |
| order-shipped      | Saved: order 1042 is shipped                   | Save වුණා: order 1042 shipped                          |
| generated-spec     | The description, generated from the code       | Code එකෙන් generate කරපු description එක                 |
| contract-get       | Generated test: read order 1042                | Generate කරපු test එක: order 1042 කියවන්න                |
| contract-odd       | Generated test: an odd id, −1                  | Generate කරපු test එක: අමුතු id එකක්, −1                  |
| contract-bad       | Generated test: an empty status                | Generate කරපු test එක: හිස් status එකක්                   |
| not-found-404      | 404, as the description says                   | 404, description එකේ කියන විදිහටම                        |
| invalid-status-422 | 422, as the description says                   | 422, description එකේ කියන විදිහටම                        |
| get-1043           | Read order 1043 from the real API              | ඇත්ත API එකෙන් order 1043 කියවන්න                         |
| order-1043         | Order 1043: its note is null                   | Order 1043: ඒකේ note එක null                          |
| order-grand        | Order 1042 with grandTotal instead of total    | total වෙනුවට grandTotal එක්ක order 1042                 |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                         | සිංහල                           |
| ------------- | ------------------------------- | ------------------------------ |
| described     | 1 path · GET · 200, 404         | path 1 · GET · 200, 404        |
| as-described  | 200 · as the file says          | 200 · file එකේ විදිහටම           |
| used          | Order · used × {count}          | Order · පාවිච්චි × {count}        |
| rendered      | rendered · 12 operations        | render කළා · operations 12     |
| types         | types generated · {count}       | types generate කළා · {count}   |
| renamed       | total → amount                  | total → amount                 |
| build-fails   | build fails · total renamed     | build fail · total නම වෙනස්     |
| not-built     | not built yet                   | තාම හදලා නැහැ                  |
| against-mock  | built against the mock          | mock එකට හැදුවා                 |
| rejected      | 422 · status not in enum        | 422 · status enum එකේ නැහැ     |
| valid-passed  | 200 · the valid one passed      | 200 · හරි එක ගියා                |
| reviewed      | reviewed in a pull request      | pull request එකක review කළා    |
| lint-ok       | lint · 0 errors                 | lint · errors 0                |
| generated     | generated from code             | code එකෙන් generate කළා         |
| contract-ok   | {count} requests · 0 mismatches | requests {count} · වෙනස්කම් 0    |
| pr-note       | pull request · note removed     | pull request · note අයින් කළා    |
| breaking      | breaking: note removed          | breaking: note අයින් කළා         |
| example-note  | example: note filled in         | example: note එක පුරවලා         |
| crash         | crash: note is null             | crash: note එක null            |
| returns-grand | returns grandTotal              | grandTotal එවනවා               |
| docs-total    | docs: total                     | docs: total                    |
| nan           | total: undefined                | total: undefined               |
| blocked       | response ≠ file · build blocked | response ≠ file · build නැවතුණා |
