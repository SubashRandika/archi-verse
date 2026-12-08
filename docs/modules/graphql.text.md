# GraphQL module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/graphql/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [graphql.md](graphql.md).

---

## Main path

## One query, one answer · එක query එකක්, එක උත්තරයක්

### 1. Three requests for one page · එක page එකකට requests තුනක්

**Watch:** The page calls the Shop API’s REST endpoints one after another: the product, then its reviews, then the reviewers. Each call waits for the one before, because it needs an id from the answer (“3 round trips · 150 ms”). The product answer is big (“41 fields · 4 used”).

**බලන්න:** Page එක Shop API එකේ REST endpoints එකින් එක call කරනවා: මුලින් product එක, ඊට පස්සේ ඒකේ reviews, ඊට පස්සේ reviews ලියපු අය. හැම call එකක්ම කලින් එක ඉවර වෙනකම් ඉන්නවා, මොකද ඒකේ උත්තරෙන් id එකක් ඕනේ (“round trips 3 · 150 ms”). Product උත්තරේ ලොකුයි (“fields 41 · පාවිච්චි 4”).

#### Beginner

**In simple words**

To make your page, you have to ask three times: “tell me about the shoes”, then “show me what people said”, then “who are these people?”. And each answer comes with lots of things you didn’t ask for.

**Like in real life**

Asking for a recipe and getting the whole cookbook, three times.

**සරලව කිව්වොත්**

ඔයාගේ page එක හදන්න ඔයාට තුන් පාරක් අහන්න වෙනවා: “සපත්තු ගැන කියන්න”, ඊට පස්සේ “අය මොනවද කිව්වේ කියලා පෙන්නන්න”, ඊට පස්සේ “මේ අය කවුද?”. හැම උත්තරයක් එක්කම ඔයා නොඇහුව ගොඩක් දේවලුත් එනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Recipe එකක් ඉල්ලුවම මුළු cookbook එකම ලැබෙනවා, තුන් පාරක්ම.

#### Advanced

**How it works**

With resource endpoints, the page’s shape and the API’s shape don’t match:

- **Over-fetching:** an endpoint returns every field it has, whether the page needs it or not.
- **Under-fetching:** one endpoint doesn’t have everything, so the client makes more calls, often in sequence because each needs ids from the last.

Workarounds exist (sparse fieldsets, ?include=, a BFF that aggregates), and REST is often the right choice. GraphQL moves the shaping to the client.

**Example**

_Three calls for one page_

```
GET /api/products/1                  → 41 fields (the page uses 4)
GET /api/products/1/reviews?limit=10 → 10 reviews with authorId
GET /api/users?ids=u4,u7,…           → 10 names
```

**මෙය වැඩ කරන හැටි**

Resource endpoints එක්ක, page එකේ හැඩයයි API එකේ හැඩයයි ගැලපෙන්නේ නැහැ:

- **Over-fetching:** endpoint එකක් page එකට ඕනේ වුණත් නැතත් තියෙන හැම field එකක්ම එවනවා.
- **Under-fetching:** එක endpoint එකක ඔක්කොම නැහැ, ඒ නිසා client එකට තව calls කරන්න වෙනවා, ගොඩක් වෙලාවට එකින් එක, මොකද හැම එකටම කලින් එකේ ids ඕනේ.

Workarounds තියෙනවා (sparse fieldsets, ?include=, aggregate කරන BFF එකක්), ගොඩක් වෙලාවට REST තමයි හරි තේරීම. GraphQL කරන්නේ හැඩය දෙන වැඩේ client එකට දෙන එක.

**උදාහරණය**

_එක page එකකට calls තුනක්_

```
GET /api/products/1                  → 41 fields (the page uses 4)
GET /api/products/1/reviews?limit=10 → 10 reviews with authorId
GET /api/users?ids=u4,u7,…           → 10 names
```

_Words to know:_ Over-fetching, Under-fetching · _Message:_ 41 fields; the page uses 4

---

### 2. One query shaped like the page · Page එකේ හැඩයටම එක query එකක්

**Watch:** The page sends one POST /graphql with the query. The Shop API’s stations light in turn: Parse, Validate, Execute. One answer comes back, shaped exactly like the query (“1 round trip · 50 ms”). The services are dimmed: what happens inside comes in chapter 2.

**බලන්න:** Page එක query එකත් එක්ක එක POST /graphql එකක් යවනවා. Shop API එකේ stations එකින් එක පත්තු වෙනවා: Parse, Validate, Execute. Query එකේ හැඩයටම හරියටම එක උත්තරයක් එනවා (“round trip 1 · 50 ms”). Services අඳුරු කරලා: ඇතුළේ වෙන දේ පරිච්ඡේදය 2 දී.

#### Beginner

**In simple words**

Now you write one list: “the shoes’ name, price and stars, and the last 10 reviews with who wrote them”. You get back one answer that looks just like your list, with nothing extra.

**Like in real life**

Filling in an order form: you tick exactly what you want, and you get exactly that.

**සරලව කිව්වොත්**

දැන් ඔයා එක list එකක් ලියනවා: “සපත්තුවල නම, මිල, තරු ගණන, සහ අන්තිම reviews 10 ලියපු අයත් එක්ක”. ඔයාට එන්නේ ඔයාගේ list එක වගේම පේන එක උත්තරයක්, අමතර දෙයක් නැතුව.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Order form එකක් පුරවනවා වගේ: ඔයාට ඕනේ දේට විතරක් tick කරනවා, ලැබෙන්නෙත් හරියටම ඒක.

#### Advanced

**How it works**

- **One endpoint:** every query goes to /graphql. The operation says what to fetch; variables carry the values.
- **The response mirrors the query:** same field names, same nesting, under data.
- **Colocated fragments:** each component declares the fields it needs in a fragment, and the page’s query combines them, so it’s still one request (Relay, Apollo Client).

**Example**

_The page’s query_

```graphql
query ProductPage($id: ID!) {
  product(id: $id) {
    id
    name
    price
    averageRating
    reviews(first: 10) {
      id
      rating
      text
      author {
        id
        name
      }
    }
  }
}
```

_Sent as one request_

```http
POST /graphql HTTP/1.1
Content-Type: application/json

{"query":"query ProductPage($id: ID!) { product(id: $id) { … } }","variables":{"id":"1"}}
```

**මෙය වැඩ කරන හැටි**

- **එක endpoint එකක්:** හැම query එකක්ම යන්නේ /graphql එකට. Operation එක කියනවා මොනවද ගන්න ඕනේ කියලා; variables වල values යනවා.
- **Response එක query එක වගේමයි:** data යටතේ, එකම field නම්, එකම nesting.
- **Colocated fragments:** හැම component එකක්ම තමන්ට ඕනේ fields fragment එකක declare කරනවා, page එකේ query එක ඒවා එකතු කරනවා, ඒ නිසා තාමත් එක request එකයි (Relay, Apollo Client).

**උදාහරණය**

_Page එකේ query එක_

```graphql
query ProductPage($id: ID!) {
  product(id: $id) {
    id
    name
    price
    averageRating
    reviews(first: 10) {
      id
      rating
      text
      author {
        id
        name
      }
    }
  }
}
```

_එක request එකක් විදිහට යවනවා_

```http
POST /graphql HTTP/1.1
Content-Type: application/json

{"query":"query ProductPage($id: ID!) { product(id: $id) { … } }","variables":{"id":"1"}}
```

_Words to know:_ Query, Field, Variables, Fragment · _Message:_ One GraphQL query for the whole page

---

### 3. A schema checks every query · හැම query එකක්ම schema එකකින් check කරනවා

**Watch:** The page sends a query with a typo (prise). It’s parsed, then stopped at Validate: no service is called (“rejected · 0 service calls”). The answer has an errors list and no data.

**බලන්න:** Page එක typo එකක් තියෙන query එකක් යවනවා (prise). ඒක parse වෙනවා, ඊට පස්සේ Validate එකේදී නවත්තනවා: කිසිම service එකකට call කරන්නේ නැහැ (“reject වුණා · service calls 0”). උත්තරේ errors list එකක් තියෙනවා, data නැහැ.

#### Beginner

**In simple words**

The shop has a big list of everything you’re allowed to ask for. If you ask for something that isn’t on the list, like “prise” instead of “price”, the shop says “that’s not on my list” straight away, before anyone goes to fetch anything.

**Like in real life**

A menu: you can only order what’s on it.

**සරලව කිව්වොත්**

කඩේ ළඟ ඔයාට අහන්න පුළුවන් හැම දේකම ලොකු list එකක් තියෙනවා. ඔයා list එකේ නැති දෙයක් ඇහුවොත්, “price” වෙනුවට “prise” වගේ, කවුරුත් මොනවත් ගේන්න යන්න කලින්ම කඩේ කියනවා “ඒක මගේ list එකේ නැහැ” කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Menu එකක් වගේ: order කරන්න පුළුවන් ඒකේ තියෙන දේ විතරයි.

#### Advanced

**How it works**

- **The schema:** is a typed contract: object types, fields, arguments, and which fields can be null.
- **Validation runs before execution:** (GraphQL spec): unknown fields, wrong argument types, missing variables. A query that fails is never executed.
- **Tooling from the schema:** introspection powers editors and codegen, which turns every query into TypeScript types, so a typo fails the build instead of the page.
- **Status codes:** Apollo Server answers 400 for a query that fails validation; the GraphQL-over-HTTP draft suggests 422. Read errors in the body.

**Example**

_Part of the schema_

```graphql
type Product {
  id: ID!
  name: String!
  price: Int!
  averageRating: Float
  reviews(first: Int = 10): [Review!]
}
```

_The answer to a typo_

```json
{
  "errors": [
    { "message": "Cannot query field \"prise\" on type \"Product\". Did you mean \"price\"?" }
  ]
}
```

**මෙය වැඩ කරන හැටි**

- **Schema එක:** typed contract එකක්: object types, fields, arguments, සහ null වෙන්න පුළුවන් fields මොනවද කියලා.
- **Execution එකට කලින් validation:** (GraphQL spec): නොදන්න fields, වැරදි argument types, නැති variables. Fail වෙන query එකක් කවදාවත් execute වෙන්නේ නැහැ.
- **Schema එකෙන් tooling:** introspection නිසා editors සහ codegen වැඩ කරනවා; codegen හැම query එකක්ම TypeScript types වලට හරවනවා, ඒ නිසා typo එකක් page එක නෙවෙයි build එක fail කරනවා.
- **Status codes:** Validation fail වෙන query එකකට Apollo Server 400 දෙනවා; GraphQL-over-HTTP draft එක යෝජනා කරන්නේ 422. Body එකේ errors කියවන්න.

**උදාහරණය**

_Schema එකේ කොටසක්_

```graphql
type Product {
  id: ID!
  name: String!
  price: Int!
  averageRating: Float
  reviews(first: Int = 10): [Review!]
}
```

_Typo එකකට උත්තරේ_

```json
{
  "errors": [
    { "message": "Cannot query field \"prise\" on type \"Product\". Did you mean \"price\"?" }
  ]
}
```

_Words to know:_ Schema, Type, Validation, Introspection · _Message:_ Rejected at Validate: errors, no data

---

## Inside the server · Server එක ඇතුළේ

### 4. Resolvers fetch each field · Resolvers හැම field එකක්ම ගේනවා

**Watch:** The full query again, now with the services lit. Execute calls Products and Reviews at the same time (“2 services · in parallel”), then puts the answers together.

**බලන්න:** ආයෙත් සම්පූර්ණ query එක, මේ පාර services පත්තු කරලා. Execute එක Products සහ Reviews දෙකටම එකම වෙලාවේ call කරනවා (“services 2 · එකවර”), ඊට පස්සේ උත්තර එකතු කරනවා.

#### Beginner

**In simple words**

Inside the shop, each question on your list goes to the right helper: one knows about shoes, one knows about reviews. They work at the same time, and someone puts all their answers on one page for you.

**Like in real life**

A restaurant kitchen: the grill and the salad station cook at once, and the waiter brings one tray.

**සරලව කිව්වොත්**

කඩේ ඇතුළේ, ඔයාගේ list එකේ හැම ප්‍රශ්නයක්ම හරි උදව්කාරයා ළඟට යනවා: එක්කෙනෙක් සපත්තු ගැන දන්නවා, තව කෙනෙක් reviews ගැන දන්නවා. එයාලා එකම වෙලාවේ වැඩ කරනවා, ඊට පස්සේ කවුරුහරි එයාලගේ උත්තර ඔක්කොම ඔයාට එක page එකකට දානවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Restaurant එකක kitchen එක: grill එකයි salad station එකයි එකවර උයනවා, waiter එක tray එකකින් ගේනවා.

#### Advanced

**How it works**

- **Resolvers:** every field has a function that returns its value, given its parent object. Fields that just read a property don’t need one.
- **Execution:** walks the query: it resolves product, then the fields of the product, then each review’s fields. Fields of a query may run in parallel; the top-level fields of a mutation run one after another (GraphQL spec).
- **GraphQL is a layer:** not a database: resolvers call services, databases or REST APIs.

**Example**

_Which resolver calls what_

```
Query.product(id)  → Products.get(id)
Product.reviews    → Reviews.forProduct(product.id, 10)
Review.author      → Users.get(review.authorId)
```

**මෙය වැඩ කරන හැටි**

- **Resolvers:** හැම field එකකටම function එකක් තියෙනවා, parent object එක දුන්නම ඒකේ value එක දෙනවා. Property එකක් කියවන fields වලට ඒක ඕනේ නැහැ.
- **Execution:** query එක දිගේ යනවා: මුලින් product resolve කරනවා, ඊට පස්සේ product එකේ fields, ඊට පස්සේ හැම review එකකම fields. Query එකක fields එකවර run වෙන්න පුළුවන්; mutation එකක top-level fields run වෙන්නේ එකින් එක (GraphQL spec).
- **GraphQL කියන්නේ layer එකක්:** database එකක් නෙවෙයි: resolvers call කරන්නේ services, databases හෝ REST APIs.

**උදාහරණය**

_මොන resolver එකද මොකට call කරන්නේ_

```
Query.product(id)  → Products.get(id)
Product.reviews    → Reviews.forProduct(product.id, 10)
Review.author      → Users.get(review.authorId)
```

_Words to know:_ Resolver, Execution · _Message:_ The Shop API asks Reviews

---

### 5. The N+1 problem · N+1 ප්‍රශ්නය

**Watch:** The reviews come back. Now each of the 10 reviews resolves its author: 10 separate calls race to Users (“Users calls × 10”).

**බලන්න:** Reviews ආපහු එනවා. දැන් reviews 10 න් හැම එකක්ම ඒකේ author resolve කරනවා: වෙන වෙනම calls 10 ක් Users වෙත දුවනවා (“Users calls × 10”).

#### Beginner

**In simple words**

The reviews helper brings back 10 reviews. Then someone runs to the people helper 10 times: “who wrote this one?”, “and this one?”, “and this one?”. That’s a lot of running for 10 names.

**Like in real life**

Going to the shop 10 times for 10 eggs.

**සරලව කිව්වොත්**

Reviews උදව්කාරයා reviews 10 ක් ගේනවා. ඊට පස්සේ කවුරුහරි මිනිස්සු ගැන දන්න උදව්කාරයා ළඟට 10 පාරක් දුවනවා: “මේක ලිව්වේ කවුද?”, “මේක?”, “මේක?”. නම් 10 කට ගොඩක් දුවන්න වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බිත්තර 10 කට කඩේට 10 පාරක් යනවා වගේ.

#### Advanced

**How it works**

One call fetched the list (the 1); then one call per item (the N). The author resolver runs once per review and knows nothing about the others. With 10 reviews it’s 11 calls; with nested lists it grows fast.

It’s the default result of field-by-field resolution, and it doesn’t show up until you look at the calls behind one query.

**Example**

_1 + 10 calls_

```
Reviews.forProduct(1, 10)   ← 1 call
Users.get("u4")             ← 1 call per review
Users.get("u7")
…                           = 1 + 10 = 11 calls
```

**මෙය වැඩ කරන හැටි**

එක call එකකින් list එක ගත්තා (ඒ 1); ඊට පස්සේ item එකකට එක call එක ගානේ (ඒ N). Author resolver එක review එකකට එක පාරක් run වෙනවා, අනිත් ඒවා ගැන මුකුත් දන්නේ නැහැ. Reviews 10 කට calls 11 යි; nested lists තියෙනවා නම් ඉක්මනට වැඩි වෙනවා.

Field එකින් field එක resolve කරනකොට default එකෙන්ම වෙන දේ ඒක, query එකක් පිටිපස්සේ තියෙන calls බලනකම් ඒක පේන්නේ නැහැ.

**උදාහරණය**

_Calls 1 + 10_

```
Reviews.forProduct(1, 10)   ← 1 call
Users.get("u4")             ← 1 call per review
Users.get("u7")
…                           = 1 + 10 = 11 calls
```

_Words to know:_ N+1 problem · _Message:_ One call for one reviewer

---

### 6. Batching with DataLoader · DataLoader එක්ක batching

**Watch:** The same query with a DataLoader in front of Users: the 10 lookups are collected and sent as one call with 10 ids (“1 call · ids × 10”).

**බලන්න:** Users ඉස්සරහින් DataLoader එකක් තියාගෙන එකම query එක: lookups 10 එකතු කරලා ids 10 එක්ක එක call එකක් විදිහට යවනවා (“call 1 · ids × 10”).

#### Beginner

**In simple words**

This time, someone writes down all 10 names to look up, waits a moment, and makes one trip with the whole list.

**Like in real life**

Writing a shopping list and going once.

**සරලව කිව්වොත්**

මේ පාර කවුරුහරි හොයන්න ඕනේ නම් 10 ම ලියාගන්නවා, පොඩ්ඩක් ඉන්නවා, මුළු list එකත් අරගෙන එක පාරක් යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Shopping list එකක් ලියලා එක පාරක් යනවා වගේ.

#### Advanced

**How it works**

- **DataLoader:** collects every .load(id) made in the same tick of the event loop, then calls your batch function once with all the keys. It must return values in the same order as the keys.
- **A cache per request:** the same id loaded twice in one request is fetched once. Create loaders per request, so one user’s data never leaks to another; it doesn’t replace a shared cache like Redis.

**Example**

_One loader, one call_

```
const userLoader = new DataLoader((ids) => users.getMany(ids)); // per request
Review.author = (review) => userLoader.load(review.authorId);
// 10 loads in one tick → users.getMany(["u4","u7",…]) once
```

**මෙය වැඩ කරන හැටි**

- **DataLoader:** event loop එකේ එකම tick එකේ කරන හැම .load(id) එකක්ම එකතු කරනවා, ඊට පස්සේ keys ඔක්කොම එක්ක ඔයාගේ batch function එකට එක පාරක් call කරනවා. ඒකෙන් values දෙන්න ඕනේ keys තිබ්බ පිළිවෙළටමයි.
- **Request එකකට එක cache එකක්:** එක request එකකදී එකම id එක දෙපාරක් load කළොත් fetch වෙන්නේ එක පාරයි. Loaders හදන්න request එකකට එකක් ගානේ, එතකොට එක user කෙනෙක්ගේ data තව කෙනෙකුට යන්නේ නැහැ; ඒක Redis වගේ shared cache එකක් වෙනුවට නෙවෙයි.

**උදාහරණය**

_එක loader එකක්, එක call එකක්_

```
const userLoader = new DataLoader((ids) => users.getMany(ids)); // per request
Review.author = (review) => userLoader.load(review.authorId);
// 10 loads in one tick → users.getMany(["u4","u7",…]) once
```

_Words to know:_ DataLoader, Batching · _Message:_ One call for all 10 reviewers

---

## On the front end · Front end එකේ

### 7. Mutations and the normalized cache · Mutations සහ normalized cache එක

**Watch:** The shopper adds a review. The page sends an addReview mutation; the Shop API calls Reviews to save it, and the answer comes back with the product’s new rating. The Client cache updates Product:1 (“Product:1 · updated”), and every part of the page showing the rating changes at once. Then the shopper opens the product again: the page reads it from the Client cache (“from cache · 0 requests”).

**බලන්න:** Shopper review එකක් දානවා. Page එක addReview mutation එකක් යවනවා; Shop API එක ඒක save කරන්න Reviews වලට call කරනවා, උත්තරේ product එකේ අලුත් rating එකත් එක්ක එනවා. Client cache එක Product:1 update කරනවා (“Product:1 · update වුණා”), rating එක පෙන්නන page එකේ හැම තැනම එකපාරටම වෙනස් වෙනවා. ඊට පස්සේ shopper ආයෙත් product එක අරිනවා: page එක ඒක Client cache එකෙන් කියවනවා (“cache එකෙන් · requests 0”).

#### Beginner

**In simple words**

You write a review and send it. The shop answers with the new star score, and your notebook crosses out the old score and writes the new one. Every page in your notebook about these shoes now shows the new score. Next time you look, you read your notebook instead of asking again.

**Like in real life**

One address book: change a friend’s number once, and it’s right everywhere you look it up.

**සරලව කිව්වොත්**

ඔයා review එකක් ලියලා යවනවා. කඩේ අලුත් තරු ගණනත් එක්ක උත්තර දෙනවා, ඔයාගේ notebook එකේ පරණ ගණන කපලා අලුත් එක ලියනවා. දැන් මේ සපත්තු ගැන notebook එකේ හැම page එකකම අලුත් ගණන තියෙනවා. ඊළඟ පාර බලනකොට ආයෙත් අහන්නේ නැතුව notebook එක කියවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක address book එකක්: යාළුවෙක්ගේ number එක එක පාරක් වෙනස් කළාම, ඔයා බලන හැම තැනම ඒක හරි.

#### Advanced

**How it works**

- **Mutations:** are the writes. They return data, so ask for the fields that changed.
- **Normalization:** the cache stores each object once, under a cache id (Apollo: \_\_typename:id, e.g. Product:1), and queries point to it. When a response contains Product:1 again, its fields are merged, and every query that uses it updates.
- **What isn’t automatic:** a new object isn’t added to a cached list by itself. Update the list (update with cache.modify) or refetch the query.
- **Libraries:** Apollo Client and Relay normalize; urql caches whole documents by default and normalizes with its Graphcache exchange.

**Example**

_Ask for what changed_

```graphql
mutation AddReview($productId: ID!, $rating: Int!, $text: String!) {
  addReview(productId: $productId, rating: $rating, text: $text) {
    review {
      id
      rating
      text
    }
    product {
      id
      averageRating
      reviewCount
    }
  }
}
```

**මෙය වැඩ කරන හැටි**

- **Mutations:** කියන්නේ writes. ඒවා data දෙනවා, ඒ නිසා වෙනස් වුණු fields ඉල්ලන්න.
- **Normalization:** cache එක හැම object එකක්ම එක පාරයි තියාගන්නේ, cache id එකක් යටතේ (Apollo: \_\_typename:id, උදා. Product:1), queries ඒකට point කරනවා. Response එකක ආයෙත් Product:1 ආවොත් ඒකේ fields merge වෙනවා, ඒක පාවිච්චි කරන හැම query එකක්ම update වෙනවා.
- **තනියම නොවෙන දේ:** අලුත් object එකක් cache කරපු list එකකට තනියම එකතු වෙන්නේ නැහැ. List එක update කරන්න (cache.modify එක්ක update) නැත්නම් query එක refetch කරන්න.
- **Libraries:** Apollo Client සහ Relay normalize කරනවා; urql default එකෙන් මුළු documents cache කරනවා, Graphcache exchange එකෙන් normalize කරනවා.

**උදාහරණය**

_වෙනස් වුණු දේ ඉල්ලන්න_

```graphql
mutation AddReview($productId: ID!, $rating: Int!, $text: String!) {
  addReview(productId: $productId, rating: $rating, text: $text) {
    review {
      id
      rating
      text
    }
    product {
      id
      averageRating
      reviewCount
    }
  }
}
```

_Words to know:_ Mutation, Normalized cache, Cache id · _Message:_ The new review and Product:1’s new rating

---

### 8. Caching over HTTP: persisted queries · HTTP උඩ caching: persisted queries

**Watch:** The CDN appears. A POST goes straight past it: CDNs don’t cache POSTs (“POST · not cached”). The page switches to a persisted query: a GET with the query’s hash. The first one misses and goes on to the Shop API; the answer comes back with Cache-Control and the CDN keeps it (“CDN miss · stored”). The next visitor’s request is answered by the CDN (“CDN hit · 0 server calls”).

**බලන්න:** CDN එක පේන්න එනවා. POST එකක් ඒක පහු කරලා කෙලින්ම යනවා: CDNs POSTs cache කරන්නේ නැහැ (“POST · cache වෙන්නේ නැහැ”). Page එක persisted query එකකට මාරු වෙනවා: query එකේ hash එක එක්ක GET එකක්. පළවෙනි එක miss වෙලා Shop API එකට යනවා; උත්තරේ Cache-Control එක්ක එනවා, CDN එක ඒක තියාගන්නවා (“CDN miss · තියාගත්තා”). ඊළඟට එන කෙනාගේ request එකට උත්තර දෙන්නේ CDN එක (“CDN hit · server calls 0”).

#### Beginner

**In simple words**

Your list is long, so the shop gives it a short code, like “list 9c1e”. Now you can say just the code. And because it’s always the same code for the same list, the corner shop near you can keep a copy of the answer and give it to the next person who asks.

**Like in real life**

Ordering “meal number 3” instead of reading out the whole recipe.

**සරලව කිව්වොත්**

ඔයාගේ list එක දිගයි, ඒ නිසා කඩේ ඒකට කෙටි code එකක් දෙනවා, “list 9c1e” වගේ. දැන් ඔයාට code එක විතරක් කියන්න පුළුවන්. එකම list එකට හැමදාම එකම code එක නිසා, ඔයා ළඟ තියෙන පොඩි කඩේට උත්තරේ copy එකක් තියාගෙන ඊළඟට අහන කෙනාට දෙන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුළු recipe එකම කියවනවා වෙනුවට “meal number 3” කියලා order කරනවා වගේ.

#### Advanced

**How it works**

- **Why POST misses:** CDNs and browsers cache GET. A query in a GET URL can be too long for URL limits.
- **Persisted queries:** the client sends the query’s SHA-256 hash instead of the text. Apollo’s Automatic Persisted Queries register a hash on first use; with useGETForHashedQueries they go as GET, and mutations stay POST.
- **Cache headers:** the server sets Cache-Control from the fields’ cache hints; anything private or per-user mustn’t be cached publicly.
- **Trusted documents:** for your own clients, register every query at build time and run only those: an allowlist that also blocks unknown, expensive queries (graphql.org). Not possible for a public API.

Not shown here: subscriptions (usually over WebSockets), @defer and @stream, and federation.

**Example**

_A persisted query as a GET (URL-encoded on the wire)_

```http
GET /graphql?operationName=ProductPage&variables={"id":"1"}&extensions={"persistedQuery":{"version":1,"sha256Hash":"9c1e…"}} HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: public, max-age=60
```

**මෙය වැඩ කරන හැටි**

- **POST miss වෙන්නේ ඇයි:** CDNs සහ browsers cache කරන්නේ GET. GET URL එකක query එකක් දැම්මොත් URL limits වලට වඩා දිග වෙන්න පුළුවන්.
- **Persisted queries:** client එක text එක වෙනුවට query එකේ SHA-256 hash එක යවනවා. Apollo ගේ Automatic Persisted Queries පළවෙනි පාර පාවිච්චි කරනකොට hash එක register කරනවා; useGETForHashedQueries එක්ක ඒවා GET විදිහට යනවා, mutations තාමත් POST.
- **Cache headers:** server එක fields වල cache hints වලින් Cache-Control හදනවා; private හෝ user කෙනෙකුට විතරක් අදාළ දේවල් public විදිහට cache කරන්න හොඳ නැහැ.
- **Trusted documents:** ඔයාගේම clients වලට, build එකේදී හැම query එකක්ම register කරලා ඒවා විතරක් run කරන්න: නොදන්න, වියදම් වැඩි queries නවත්තන allowlist එකක් (graphql.org). Public API එකකට ඒක කරන්න බැහැ.

මෙතන පෙන්නන්නේ නැහැ: subscriptions (ගොඩක් වෙලාවට WebSockets උඩ), @defer සහ @stream, සහ federation.

**උදාහරණය**

_Persisted query එකක් GET එකක් විදිහට (wire එකේ URL-encode කරලා)_

```http
GET /graphql?operationName=ProductPage&variables={"id":"1"}&extensions={"persistedQuery":{"version":1,"sha256Hash":"9c1e…"}} HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: public, max-age=60
```

_Words to know:_ Persisted query, Trusted documents, CDN · _Message:_ A persisted query: GET with the hash

---

## Scenarios

## Scenario: One service fails · එක service එකක් fail වෙනවා

Reviews is down. The answer still has the product, with reviews set to null and an error explaining why, so the page renders without reviews.

Reviews down. උත්තරේ තාමත් product එක තියෙනවා, reviews null කරලා ඇයි කියන error එකකුත් එක්ක, ඒ නිසා page එක reviews නැතුව render වෙනවා.

### 1. The page still renders · Page එක තාමත් render වෙනවා

**Watch:** The same query, but Reviews is down. Products answers; the reviews field becomes null and an error is added. The answer has both data and errors (“partial data · errors × 1”), and the page shows the product with “Reviews unavailable”.

**බලන්න:** එකම query එක, ඒත් Reviews down. Products උත්තර දෙනවා; reviews field එක null වෙලා error එකක් එකතු වෙනවා. උත්තරේ data සහ errors දෙකම තියෙනවා (“partial data · errors × 1”), page එක product එක පෙන්නනවා “Reviews දැන් නැහැ” කියලා.

#### Beginner

**In simple words**

The reviews helper is off sick. You still get the shoes’ name, price and stars, with a note: “sorry, no reviews right now”.

**Like in real life**

A menu with one dish crossed out: you can still order everything else.

**සරලව කිව්වොත්**

Reviews උදව්කාරයාට අසනීපයි. ඔයාට තාමත් සපත්තුවල නම, මිල, තරු ලැබෙනවා, note එකක් එක්ක: “සමාවෙන්න, දැනට reviews නැහැ”.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක කෑමක් කපලා තියෙන menu එකක්: අනිත් ඔක්කොම තාමත් order කරන්න පුළුවන්.

#### Advanced

**How it works**

A field error makes that field null and adds an entry to errors, with its path ([“product”, “reviews”]). If the field is non-null, the null moves up to the nearest nullable parent, so make fields that can fail nullable.

The status is 2xx: 200 on most servers today; the GraphQL-over-HTTP draft suggests 294 for partial success. Always check errors, even when the status is OK.

**Example**

_Data and errors together_

```json
{
  "data": { "product": { "name": "Trail shoes", "price": 8900, "reviews": null } },
  "errors": [{ "message": "Reviews unavailable", "path": ["product", "reviews"] }]
}
```

**මෙය වැඩ කරන හැටි**

Field error එකක් ඒ field එක null කරලා errors වලට entry එකක් එකතු කරනවා, ඒකේ path එකත් එක්ක ([“product”, “reviews”]). Field එක non-null නම් null එක ළඟම තියෙන nullable parent එකට උඩට යනවා, ඒ නිසා fail වෙන්න පුළුවන් fields nullable කරන්න.

Status එක 2xx: අද ගොඩක් servers වල 200; GraphQL-over-HTTP draft එක partial success වලට 294 යෝජනා කරනවා. Status එක OK වුණත් හැමවෙලේම errors check කරන්න.

**උදාහරණය**

_Data සහ errors එකට_

```json
{
  "data": { "product": { "name": "Trail shoes", "price": 8900, "reviews": null } },
  "errors": [{ "message": "Reviews unavailable", "path": ["product", "reviews"] }]
}
```

_Words to know:_ Partial data · _Message:_ Partial data: reviews null, plus an error

---

## Scenario: A query that’s too deep · ගැඹුර වැඩි query එකක්

A query nests reviews and authors seven levels deep. Without a limit it loads over a thousand reviews; with a depth limit it’s rejected before any work starts.

Query එකක් reviews සහ authors levels හතක් ගැඹුරට nest කරනවා. Limit එකක් නැත්නම් reviews දාහකට වඩා load කරනවා; depth limit එකක් තියෙනවා නම් වැඩ පටන් ගන්න කලින්ම reject වෙනවා.

### 1. Without a limit · Limit එකක් නැතුව

**Watch:** A query that goes product → reviews → author → reviews → author → reviews, 7 levels deep. Reviews and Users are hit again and again, even with batching (“reviews loaded × 1,110”).

**බලන්න:** Product → reviews → author → reviews → author → reviews කියලා යන, levels 7 ක් ගැඹුරු query එකක්. Batching තිබ්බත් Reviews සහ Users ආයෙ ආයෙත් hit වෙනවා (“load කරපු reviews × 1,110”).

#### Beginner

**In simple words**

Someone asks: “show me the reviews, and everyone who wrote them, and all their reviews, and everyone who wrote those…”. The helpers run and run, and nobody else gets served.

**Like in real life**

One customer ordering everything on the menu, ten times over.

**සරලව කිව්වොත්**

කවුරුහරි අහනවා: “reviews පෙන්නන්න, ඒවා ලියපු හැමෝම, එයාලගේ reviews ඔක්කොම, ඒවා ලියපු හැමෝම…”. උදව්කාරයෝ දුවනවා දුවනවා, වෙන කාටවත් සේවය ලැබෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක customer කෙනෙක් menu එකේ තියෙන ඔක්කොම දහ පාරක් order කරනවා වගේ.

#### Advanced

**How it works**

Each level multiplies the work: 10 + 100 + 1,000 reviews. Batching makes each level one call, but the data still grows with every level. One query can cost as much as thousands of REST calls.

**Example**

_Seven levels deep_

```graphql
product(id: 1) {                 # 1
  reviews(first: 10) {           # 2 → 10 reviews
    author {                     # 3
      reviews(first: 10) {       # 4 → 100 reviews
        author {                 # 5
          reviews(first: 10) {   # 6 → 1,000 reviews
            text                 # 7
```

**මෙය වැඩ කරන හැටි**

හැම level එකක්ම වැඩේ ගුණ කරනවා: reviews 10 + 100 + 1,000. Batching නිසා හැම level එකක්ම එක call එකක් වෙනවා, ඒත් හැම level එකකදීම data වැඩි වෙනවා. එක query එකකට REST calls දහස් ගාණක වියදම යන්න පුළුවන්.

**උදාහරණය**

_Levels හතක් ගැඹුරට_

```graphql
product(id: 1) {                 # 1
  reviews(first: 10) {           # 2 → 10 reviews
    author {                     # 3
      reviews(first: 10) {       # 4 → 100 reviews
        author {                 # 5
          reviews(first: 10) {   # 6 → 1,000 reviews
            text                 # 7
```

_Words to know:_ Depth limit, Query cost · _Message:_ A query seven levels deep

---

### 2. With a depth limit · Depth limit එකක් එක්ක

**Watch:** The same query, with a depth limit of 5. It’s stopped at Validate (“depth 7 > 5 · rejected”), and no service is called.

**බලන්න:** එකම query එක, depth limit 5 එක්ක. ඒක Validate එකේදී නවත්තනවා (“depth 7 > 5 · reject වුණා”), කිසිම service එකකට call කරන්නේ නැහැ.

#### Beginner

**In simple words**

The shop has a rule: “no more than 5 steps deep”. Your question breaks the rule, so the shop says no before anyone starts running.

**Like in real life**

A sign at the counter: “at most 5 items per order”.

**සරලව කිව්වොත්**

කඩේට නීතියක් තියෙනවා: “පියවර 5 කට වඩා ගැඹුරට යන්න බැහැ”. ඔයාගේ ප්‍රශ්නය ඒ නීතිය කඩනවා, ඒ නිසා කවුරුත් දුවන්න පටන් ගන්න කලින්ම කඩේ බැහැ කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Counter එකේ board එකක්: “order එකකට උපරිම items 5 යි”.

#### Advanced

**How it works**

Limits run as extra validation rules, before execution: depth, breadth and aliases, and cost (each field has a cost, and a query over budget is rejected).

Example: GitHub requires first or last (1–100) on every connection, rejects calls over 500,000 nodes, and charges points against a 5,000-points-per-hour limit.

**Example**

_Limits in practice_

```
depth limit 5        → this query (7 levels) is rejected
GitHub: first/last 1–100 on every connection
GitHub: at most 500,000 nodes per call, 5,000 points per hour
```

**මෙය වැඩ කරන හැටි**

Limits run වෙන්නේ execution එකට කලින් අමතර validation rules විදිහට: depth, breadth සහ aliases, සහ cost (හැම field එකකටම cost එකක් තියෙනවා, budget එක පනින query එකක් reject වෙනවා).

උදාහරණයක්: GitHub හැම connection එකකම first හෝ last (1–100) ඉල්ලනවා, nodes 500,000 ට වැඩි calls reject කරනවා, පැයට points 5,000 limit එකකින් points අඩු කරනවා.

**උදාහරණය**

_ප්‍රායෝගිකව limits_

```
depth limit 5        → this query (7 levels) is rejected
GitHub: first/last 1–100 on every connection
GitHub: at most 500,000 nodes per call, 5,000 points per hour
```

_Words to know:_ Depth limit, Query cost · _Message:_ Rejected: too deep

---

## Parts of the scene

### Product page (page)

|                   | English                                                                                                                                                                                                              | සිංහල                                                                                                                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                                                                                                               | Client                                                                                                                                                                                                       |
| Simple summary    | The shop’s page in the shopper’s browser.                                                                                                                                                                            | Shopper ගේ browser එකේ තියෙන කඩේ page එක.                                                                                                                                                                     |
| Like in real life | Like a shopping list that says exactly what you need.                                                                                                                                                                | ඔයාට ඕනේ දේ හරියටම කියන shopping list එකක් වගේ.                                                                                                                                                                 |
| What it does      | Asks the shop for what the page shows; Shows it on the screen                                                                                                                                                        | Page එකේ පෙන්නන දේ කඩෙන් අහනවා; ඒක screen එකේ පෙන්නනවා                                                                                                                                                          |
| Talks to          | Shop API; Client cache; CDN                                                                                                                                                                                          | Shop API; Client cache; CDN                                                                                                                                                                                  |
| Technical summary | The front end: components declare their data needs in fragments, and the GraphQL client sends one query and renders from the cache.                                                                                  | Front end එක: components තමන්ට ඕනේ data fragments වල declare කරනවා, GraphQL client එක එක query එකක් යවලා cache එකෙන් render කරනවා.                                                                              |
| How it works      | The GraphQL client combines the components’ fragments into one query, sends it as a POST (or a persisted-query GET), writes the answer into its normalized cache, and re-renders every component whose data changed. | GraphQL client එක components වල fragments එක query එකකට එකතු කරනවා, ඒක POST එකක් (හෝ persisted-query GET එකක්) විදිහට යවනවා, උත්තරේ normalized cache එකට ලියනවා, data වෙනස් වුණු හැම component එකක්ම ආයෙත් render කරනවා. |
| Responsibilities  | Ask for exactly the fields each component needs; Render loading, data and errors (including partial data); Send mutations and keep the cache up to date                                                              | හැම component එකකටම ඕනේ fields විතරක් ඉල්ලන එක; Loading, data සහ errors (partial data එක්ක) render කරන එක; Mutations යවලා cache එක update කරලා තියාගන්න එක                                                         |
| Inputs            | Query results; Cached objects                                                                                                                                                                                        | Query results; Cache කරපු objects                                                                                                                                                                             |
| Outputs           | Queries and mutations                                                                                                                                                                                                | Queries සහ mutations                                                                                                                                                                                         |
| Examples          | 1 round trip · 50 ms; from cache · 0 requests                                                                                                                                                                        | round trip 1 · 50 ms; cache එකෙන් · requests 0                                                                                                                                                                |
| Advantages        | One request per page; Types generated from the schema                                                                                                                                                                | Page එකකට එක request එකයි; Schema එකෙන් types හැදෙනවා                                                                                                                                                          |
| Limitations       | Must handle errors inside a 2xx response; A cache to keep correct                                                                                                                                                    | 2xx response එකක් ඇතුළේ errors handle කරන්න වෙනවා; හරියට තියාගන්න cache එකක් තියෙනවා                                                                                                                                 |
| Technologies      | React, Apollo Client, Relay, urql, GraphQL Code Generator                                                                                                                                                            |                                                                                                                                                                                                              |

### Client cache (cache)

|                   | English                                                                                                                                                                                                                                      | සිංහල                                                                                                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | In the browser                                                                                                                                                                                                                               | Browser එකේ                                                                                                                                                                                                                                               |
| Simple summary    | The page’s notebook, where it keeps answers it already has.                                                                                                                                                                                  | Page එකේ notebook එක, දැනටමත් තියෙන උත්තර තියාගන්න තැන.                                                                                                                                                                                                        |
| Like in real life | Like an address book: one entry per friend, always up to date.                                                                                                                                                                               | Address book එකක් වගේ: යාළුවෙකුට එක entry එකයි, හැමවෙලේම update.                                                                                                                                                                                              |
| What it does      | Remembers answers; Gives them back without asking the shop again                                                                                                                                                                             | උත්තර මතක තියාගන්නවා; කඩෙන් ආයෙත් නොඅහා ඒවා දෙනවා                                                                                                                                                                                                              |
| Talks to          | Product page                                                                                                                                                                                                                                 | Product page                                                                                                                                                                                                                                              |
| Technical summary | A normalized store of objects by cache id; queries read from it, and responses and mutations update it.                                                                                                                                      | Cache id එකෙන් objects තියාගන්න normalized store එකක්; queries ඒකෙන් කියවනවා, responses සහ mutations ඒක update කරනවා.                                                                                                                                           |
| How it works      | Each object in a response is stored once under its cache id (Apollo: \_\_typename:id, e.g. Product:1), and nested objects become references. A later response with the same id merges into that entry, so every query that reads it updates. | Response එකක හැම object එකක්ම එක පාරයි store කරන්නේ, ඒකේ cache id එක යටතේ (Apollo: \_\_typename:id, උදා. Product:1), nested objects references වෙනවා. පස්සේ එකම id එක එක්ක එන response එකක් ඒ entry එකට merge වෙනවා, ඒ නිසා ඒක කියවන හැම query එකක්ම update වෙනවා. |
| Responsibilities  | Store each object once; Answer queries it already has the data for; Notify components when an object changes                                                                                                                                 | හැම object එකක්ම එක පාරක් store කරන එක; Data දැනටමත් තියෙන queries වලට උත්තර දෙන එක; Object එකක් වෙනස් වුණාම components වලට කියන එක                                                                                                                                |
| Inputs            | Query and mutation results                                                                                                                                                                                                                   | Query සහ mutation results                                                                                                                                                                                                                                 |
| Outputs           | Data for components; Change notifications                                                                                                                                                                                                    | Components වලට data; වෙනස් වීම් ගැන notifications                                                                                                                                                                                                            |
| Examples          | Product:1 · updated; Review:r31                                                                                                                                                                                                              | Product:1 · update වුණා; Review:r31                                                                                                                                                                                                                        |
| Advantages        | No duplicate copies; Updates show everywhere at once                                                                                                                                                                                         | Duplicate copies නැහැ; Updates එකපාරටම හැම තැනම පේනවා                                                                                                                                                                                                     |
| Limitations       | Needs an id (or a custom key) on every object; New items aren’t added to cached lists by themselves                                                                                                                                          | හැම object එකකටම id එකක් (හෝ custom key එකක්) ඕනේ; අලුත් items cache කරපු lists වලට තනියම එකතු වෙන්නේ නැහැ                                                                                                                                                        |
| Technologies      | Apollo InMemoryCache, The Relay store, urql Graphcache                                                                                                                                                                                       |                                                                                                                                                                                                                                                           |

### CDN (cdn)

|                   | English                                                                                                                                      | සිංහල                                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Edge cache                                                                                                                                   | Edge cache                                                                                                                                                               |
| Simple summary    | A nearby shop that keeps copies of common answers.                                                                                           | ගොඩක් අහන උත්තරවල copies තියාගන්න ළඟ තියෙන කඩයක්.                                                                                                                              |
| Like in real life | Like a corner shop that keeps the most-asked-for things on the shelf.                                                                        | වැඩියෙන්ම ඉල්ලන දේවල් රාක්කේ තියාගන්න හන්දියේ කඩයක් වගේ.                                                                                                                           |
| What it does      | Keeps copies of answers; Hands them out without bothering the main shop                                                                      | උත්තරවල copies තියාගන්නවා; ප්‍රධාන කඩේට කරදර නොකර ඒවා දෙනවා                                                                                                                  |
| Talks to          | Product page; Shop API                                                                                                                       | Product page; Shop API                                                                                                                                                   |
| Technical summary | Caches GET responses by URL, as long as Cache-Control allows it.                                                                             | Cache-Control ඉඩ දෙනවා නම්, GET responses URL එකෙන් cache කරනවා.                                                                                                           |
| How it works      | A persisted-query GET has a stable URL (operation name, variables and hash), so the CDN can key its copy on it. POSTs pass through uncached. | Persisted-query GET එකකට ස්ථාවර URL එකක් තියෙනවා (operation name, variables සහ hash), ඒ නිසා CDN එකට ඒක key එක විදිහට අරගෙන copy එක තියාගන්න පුළුවන්. POSTs cache නොවී පහු කරලා යනවා. |
| Responsibilities  | Cache public GET responses; Forward everything else                                                                                          | Public GET responses cache කරන එක; අනිත් ඔක්කොම forward කරන එක                                                                                                              |
| Inputs            | Requests from browsers; Responses with Cache-Control                                                                                         | Browsers වලින් එන requests; Cache-Control තියෙන responses                                                                                                                   |
| Outputs           | Cached answers; Forwarded requests                                                                                                           | Cache කරපු උත්තර; Forward කරපු requests                                                                                                                                     |
| Examples          | CDN hit · 0 server calls                                                                                                                     | CDN hit · server calls 0                                                                                                                                                 |
| Advantages        | Fast answers near the user; Less load on the Shop API                                                                                        | User ළඟින්ම ඉක්මන් උත්තර; Shop API එකට load අඩුයි                                                                                                                               |
| Limitations       | Only GET, and only public data; Copies can be up to max-age seconds old                                                                      | GET විතරයි, public data විතරයි; Copies max-age තත්පර ගාණක් පරණ වෙන්න පුළුවන්                                                                                                       |
| Technologies      | Cloudflare, Fastly, Amazon CloudFront, Akamai                                                                                                |                                                                                                                                                                          |

### Shop API (api)

|                   | English                                                                                                                                                                                                                      | සිංහල                                                                                                                                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | GraphQL server                                                                                                                                                                                                               | GraphQL server                                                                                                                                                                                                                 |
| Simple summary    | The shop’s front desk: it reads your list, checks it, and sends helpers to fetch each part.                                                                                                                                  | කඩේ front desk එක: ඔයාගේ list එක කියවනවා, check කරනවා, හැම කොටසක්ම ගේන්න උදව්කාරයෝ යවනවා.                                                                                                                                          |
| Like in real life | Like a waiter who takes your whole order and brings it back on one tray.                                                                                                                                                     | ඔයාගේ මුළු order එකම අරගෙන එක tray එකකින් ගේන waiter කෙනෙක් වගේ.                                                                                                                                                                    |
| What it does      | Reads the list; Checks it against the menu; Sends helpers to fetch each part                                                                                                                                                 | List එක කියවනවා; Menu එකත් එක්ක check කරනවා; හැම කොටසක්ම ගේන්න උදව්කාරයෝ යවනවා                                                                                                                                                       |
| Talks to          | Product page; CDN; Products; Reviews; Users                                                                                                                                                                                  | Product page; CDN; Products; Reviews; Users                                                                                                                                                                                    |
| Technical summary | The GraphQL server: it parses, validates against the schema (and limits), and executes with resolvers. It still serves the REST endpoints too.                                                                               | GraphQL server එක: parse කරනවා, schema එකට (සහ limits වලට) validate කරනවා, resolvers එක්ක execute කරනවා. REST endpoints තාමත් serve කරනවා.                                                                                       |
| How it works      | Parse turns the query text into a document; Validate checks it against the schema and extra rules such as depth and cost limits; Execute runs a resolver per field, batching calls with DataLoader, and builds the response. | Parse එක query text එක document එකක් කරනවා; Validate එක ඒක schema එකටත් depth සහ cost limits වගේ අමතර rules වලටත් check කරනවා; Execute එක field එකකට resolver එකක් run කරනවා, DataLoader එක්ක calls batch කරනවා, response එක හදනවා. |
| Responsibilities  | Own the schema; Reject invalid or too-expensive queries; Resolve fields from the services                                                                                                                                    | Schema එක own කරන එක; වැරදි හෝ වියදම් වැඩි queries reject කරන එක; Services වලින් fields resolve කරන එක                                                                                                                               |
| Inputs            | Queries and mutations; Persisted-query hashes                                                                                                                                                                                | Queries සහ mutations; Persisted-query hashes                                                                                                                                                                                   |
| Outputs           | data and errors; Calls to services                                                                                                                                                                                           | data සහ errors; Services වලට calls                                                                                                                                                                                             |
| Examples          | 2 services · in parallel; rejected · 0 service calls                                                                                                                                                                         | services 2 · එකවර; reject වුණා · service calls 0                                                                                                                                                                                |
| Advantages        | One endpoint shaped by its clients; A typed contract                                                                                                                                                                         | Clients හැඩය දෙන එක endpoint එකක්; Typed contract එකක්                                                                                                                                                                           |
| Limitations       | N+1 calls unless batched; Needs limits on expensive queries; HTTP caching takes extra work                                                                                                                                   | Batch නොකළොත් N+1 calls; වියදම් වැඩි queries වලට limits ඕනේ; HTTP caching වලට අමතර වැඩ ඕනේ                                                                                                                                         |
| Technologies      | GraphQL.js, Apollo Server, GraphQL Yoga, Mercurius, DataLoader                                                                                                                                                               |                                                                                                                                                                                                                                |

### Products (products)

|                   | English                                                                                                                     | සිංහල                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                             | Backend service                                                                                                           |
| Simple summary    | The helper who knows about shoes.                                                                                           | සපත්තු ගැන දන්න උදව්කාරයා.                                                                                                    |
| Like in real life | Like one cook in a big kitchen, who makes just one kind of dish.                                                            | ලොකු kitchen එකක එක වර්ගයක කෑම විතරක් හදන කෝකියෙක් වගේ.                                                                         |
| What it does      | Answers questions about shoes                                                                                               | සපත්තු ගැන ප්‍රශ්න වලට උත්තර දෙනවා                                                                                             |
| Talks to          | Shop API                                                                                                                    | Shop API                                                                                                                  |
| Technical summary | A data source behind the resolvers: it holds product data. It doesn’t know GraphQL exists.                                  | Resolvers පිටිපස්සේ තියෙන data source එකක්: ඒකේ product data තියෙනවා. GraphQL තියෙනවා කියලවත් ඒක දන්නේ නැහැ.                        |
| How it works      | The Shop API’s resolvers call it over its own API (REST, gRPC or a database query) and turn the answer into GraphQL fields. | Shop API එකේ resolvers ඒකේම API එක හරහා (REST, gRPC හෝ database query එකක්) ඒකට call කරලා උත්තරේ GraphQL fields වලට හරවනවා. |
| Responsibilities  | Store and serve product data                                                                                                | product data store කරලා දෙන එක                                                                                            |
| Inputs            | Calls from the Shop API’s resolvers                                                                                         | Shop API එකේ resolvers වලින් එන calls                                                                                       |
| Outputs           | Product data                                                                                                                | product data                                                                                                              |
| Examples          | Products.get(1)                                                                                                             | Products.get(1)                                                                                                           |
| Advantages        | Owned and scaled on its own; Can change behind the schema                                                                   | තනියම own කරලා scale කරන්න පුළුවන්; Schema එක පිටිපස්සේ වෙනස් වෙන්න පුළුවන්                                                            |
| Limitations       | Gets one call per resolver call unless the Shop API batches                                                                 | Shop API එක batch කරන්නේ නැත්නම් resolver call එකකට එක call එක ගානේ එනවා                                                     |
| Technologies      | Any backend service, A database behind it                                                                                   |                                                                                                                           |

### Reviews (reviews)

|                   | English                                                                                                                     | සිංහල                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                             | Backend service                                                                                                           |
| Simple summary    | The helper who knows about reviews.                                                                                         | reviews ගැන දන්න උදව්කාරයා.                                                                                                 |
| Like in real life | Like one cook in a big kitchen, who makes just one kind of dish.                                                            | ලොකු kitchen එකක එක වර්ගයක කෑම විතරක් හදන කෝකියෙක් වගේ.                                                                         |
| What it does      | Answers questions about reviews                                                                                             | reviews ගැන ප්‍රශ්න වලට උත්තර දෙනවා                                                                                          |
| Talks to          | Shop API                                                                                                                    | Shop API                                                                                                                  |
| Technical summary | A data source behind the resolvers: it holds reviews and ratings. It doesn’t know GraphQL exists.                           | Resolvers පිටිපස්සේ තියෙන data source එකක්: ඒකේ reviews සහ ratings තියෙනවා. GraphQL තියෙනවා කියලවත් ඒක දන්නේ නැහැ.                  |
| How it works      | The Shop API’s resolvers call it over its own API (REST, gRPC or a database query) and turn the answer into GraphQL fields. | Shop API එකේ resolvers ඒකේම API එක හරහා (REST, gRPC හෝ database query එකක්) ඒකට call කරලා උත්තරේ GraphQL fields වලට හරවනවා. |
| Responsibilities  | Store and serve reviews and ratings                                                                                         | reviews සහ ratings store කරලා දෙන එක                                                                                      |
| Inputs            | Calls from the Shop API’s resolvers                                                                                         | Shop API එකේ resolvers වලින් එන calls                                                                                       |
| Outputs           | Reviews and ratings                                                                                                         | reviews සහ ratings                                                                                                        |
| Examples          | Reviews.forProduct(1, 10)                                                                                                   | Reviews.forProduct(1, 10)                                                                                                 |
| Advantages        | Owned and scaled on its own; Can change behind the schema                                                                   | තනියම own කරලා scale කරන්න පුළුවන්; Schema එක පිටිපස්සේ වෙනස් වෙන්න පුළුවන්                                                            |
| Limitations       | Gets one call per resolver call unless the Shop API batches                                                                 | Shop API එක batch කරන්නේ නැත්නම් resolver call එකකට එක call එක ගානේ එනවා                                                     |
| Technologies      | Any backend service, A database behind it                                                                                   |                                                                                                                           |

### Users (users)

|                   | English                                                                                                                     | සිංහල                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                             | Backend service                                                                                                           |
| Simple summary    | The helper who knows about people.                                                                                          | මිනිස්සු ගැන දන්න උදව්කාරයා.                                                                                                    |
| Like in real life | Like one cook in a big kitchen, who makes just one kind of dish.                                                            | ලොකු kitchen එකක එක වර්ගයක කෑම විතරක් හදන කෝකියෙක් වගේ.                                                                         |
| What it does      | Answers questions about people                                                                                              | මිනිස්සු ගැන ප්‍රශ්න වලට උත්තර දෙනවා                                                                                             |
| Talks to          | Shop API                                                                                                                    | Shop API                                                                                                                  |
| Technical summary | A data source behind the resolvers: it holds people’s names. It doesn’t know GraphQL exists.                                | Resolvers පිටිපස්සේ තියෙන data source එකක්: ඒකේ මිනිස්සුන්ගේ නම් තියෙනවා. GraphQL තියෙනවා කියලවත් ඒක දන්නේ නැහැ.                          |
| How it works      | The Shop API’s resolvers call it over its own API (REST, gRPC or a database query) and turn the answer into GraphQL fields. | Shop API එකේ resolvers ඒකේම API එක හරහා (REST, gRPC හෝ database query එකක්) ඒකට call කරලා උත්තරේ GraphQL fields වලට හරවනවා. |
| Responsibilities  | Store and serve people’s names                                                                                              | මිනිස්සුන්ගේ නම් store කරලා දෙන එක                                                                                              |
| Inputs            | Calls from the Shop API’s resolvers                                                                                         | Shop API එකේ resolvers වලින් එන calls                                                                                       |
| Outputs           | People’s names                                                                                                              | මිනිස්සුන්ගේ නම්                                                                                                                |
| Examples          | Users.getMany([…10 ids])                                                                                                    | Users.getMany([…ids 10])                                                                                                  |
| Advantages        | Owned and scaled on its own; Can change behind the schema                                                                   | තනියම own කරලා scale කරන්න පුළුවන්; Schema එක පිටිපස්සේ වෙනස් වෙන්න පුළුවන්                                                            |
| Limitations       | Gets one call per resolver call unless the Shop API batches                                                                 | Shop API එක batch කරන්නේ නැත්නම් resolver call එකකට එක call එක ගානේ එනවා                                                     |
| Technologies      | Any backend service, A database behind it                                                                                   |                                                                                                                           |

## Words to know

| Term              | English                                                                                     | සිංහල                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Over-fetching     | Getting more fields than the page needs, because the endpoint sends them all.               | Endpoint එක ඔක්කොම එවන නිසා page එකට ඕනේ වුණාට වඩා fields ලැබෙන එක.                         |
| Under-fetching    | Not getting everything from one endpoint, so the client has to call more.                   | එක endpoint එකකින් ඔක්කොම නොලැබෙන නිසා client එකට තව calls කරන්න වෙන එක.                      |
| Query             | A read operation that lists exactly the fields the client wants.                            | Client එකට ඕනේ fields හරියටම list කරන read operation එකක්.                                 |
| Field             | One named piece of data on a type, such as Product.price.                                   | Type එකක තියෙන නමක් තියෙන data කෑල්ලක්, Product.price වගේ.                                    |
| Variables         | Values sent next to a query ($id), so the query text never changes.                         | Query එකත් එක්ක යවන values ($id), ඒ නිසා query text එක කවදාවත් වෙනස් වෙන්නේ නැහැ.              |
| Fragment          | A reusable set of fields, usually declared next to the component that needs them.           | ආයෙත් පාවිච්චි කරන්න පුළුවන් fields set එකක්, ගොඩක් වෙලාවට ඒවා ඕනේ component එක ළඟම declare කරනවා. |
| Schema            | The typed contract of a GraphQL API: every type, field and argument.                        | GraphQL API එකක typed contract එක: හැම type, field සහ argument එකක්ම.                     |
| Type              | A named shape in the schema, such as Product or Review, with its fields.                    | Schema එකේ නමක් තියෙන හැඩයක්, Product හෝ Review වගේ, ඒකේ fields එක්ක.                        |
| Validation        | Checking a query against the schema (and limits) before running it.                         | Query එකක් run කරන්න කලින් schema එකට (සහ limits වලට) check කරන එක.                          |
| Introspection     | Querying the schema itself; editors and code generators use it.                             | Schema එකම query කරන එක; editors සහ code generators ඒක පාවිච්චි කරනවා.                      |
| Resolver          | The function that returns one field’s value, given its parent object.                       | Parent object එක දුන්නම එක field එකක value එක දෙන function එක.                             |
| Execution         | Running a valid query: calling resolvers field by field and building data.                  | හරි query එකක් run කරන එක: field එකින් field එක resolvers call කරලා data හදනවා.              |
| N+1 problem       | One call for a list, then one more call per item in it.                                     | List එකකට එක call එකක්, ඊට පස්සේ ඒකේ item එකකට තව call එක ගානේ.                            |
| DataLoader        | A utility that batches loads made in the same tick into one call, with a cache per request. | එකම tick එකේ කරන loads එක call එකකට batch කරන utility එකක්, request එකකට cache එකක් එක්ක.   |
| Batching          | Collecting many small requests and sending them as one.                                     | පොඩි requests ගොඩක් එකතු කරලා එකක් විදිහට යවන එක.                                              |
| Mutation          | A write operation; its top-level fields run one after another.                              | Write operation එකක්; ඒකේ top-level fields run වෙන්නේ එකින් එක.                              |
| Normalized cache  | A client cache that stores each object once, by id, and links to it.                        | හැම object එකක්ම id එකෙන් එක පාරයි store කරලා ඒකට link කරන client cache එකක්.                |
| Cache id          | The key of an object in a normalized cache, e.g. Product:1.                                 | Normalized cache එකක object එකක key එක, උදා. Product:1.                                  |
| Persisted query   | A query the server knows by its hash, so the client sends only the hash.                    | Server එක hash එකෙන් දන්න query එකක්, ඒ නිසා client එක hash එක විතරක් යවනවා.                   |
| Trusted documents | An allowlist of queries registered at build time; the server runs only those.               | Build එකේදී register කරපු queries වල allowlist එකක්; server එක run කරන්නේ ඒවා විතරයි.          |
| CDN               | A network of caches near users that keeps copies of GET responses.                          | GET responses වල copies තියාගන්න, users ළඟ තියෙන caches network එකක්.                        |
| Partial data      | A response with data and errors: failed fields are null.                                    | Data සහ errors දෙකම තියෙන response එකක්: fail වුණු fields null.                              |
| Depth limit       | A validation rule that rejects queries nested deeper than a set number.                     | දීපු ගාණකට වඩා ගැඹුරට nest කරපු queries reject කරන validation rule එකක්.                      |
| Query cost        | An estimate of a query’s work; queries over a budget are rejected.                          | Query එකක වැඩ ගැන ඇස්තමේන්තුවක්; budget එක පනින queries reject වෙනවා.                         |

## Message captions

| Message       | English                                     | සිංහල                                        |
| ------------- | ------------------------------------------- | ------------------------------------------- |
| rest-product  | REST: GET the product                       | REST: product එක GET කරනවා                  |
| product-41    | 41 fields; the page uses 4                  | Fields 41 යි; page එක පාවිච්චි කරන්නේ 4 යි        |
| rest-reviews  | REST: GET its reviews                       | REST: ඒකේ reviews GET කරනවා                 |
| reviews-10    | 10 reviews, with author ids                 | Reviews 10 ක්, author ids එක්ක                |
| rest-users    | REST: GET the reviewers                     | REST: reviews ලියපු අය GET කරනවා              |
| users-10      | 10 people, with fields the page doesn’t use | අය 10 දෙනෙක්, page එක පාවිච්චි නොකරන fields එක්ක |
| load-product  | The Shop API asks Products                  | Shop API එක Products ගෙන් අහනවා              |
| product-row   | The product                                 | Product එක                                  |
| load-reviews  | The Shop API asks Reviews                   | Shop API එක Reviews ගෙන් අහනවා               |
| review-rows   | 10 reviews                                  | Reviews 10 ක්                                |
| load-user     | One call for one reviewer                   | එක review කෙනෙකුට එක call එකක්                |
| user-row      | One reviewer’s name                         | එක කෙනෙක්ගේ නම                               |
| load-users    | One call for all 10 reviewers               | 10 දෙනාටම එක call එකක්                       |
| user-rows     | 10 names                                    | නම් 10 ක්                                     |
| gql-query     | One GraphQL query for the whole page        | මුළු page එකටම එක GraphQL query එකක්           |
| gql-data      | One answer shaped like the query            | Query එකේ හැඩයටම එක උත්තරයක්                  |
| gql-typo      | A query with a typo (prise)                 | Typo එකක් තියෙන query එකක් (prise)             |
| gql-invalid   | Rejected at Validate: errors, no data       | Validate එකේදී reject වුණා: errors, data නැහැ |
| gql-mutation  | The addReview mutation                      | addReview mutation එක                       |
| save-review   | Reviews saves the new review                | Reviews අලුත් review එක save කරනවා            |
| review-saved  | Saved, with the new rating                  | Save වුණා, අලුත් rating එකත් එක්ක                |
| mutation-data | The new review and Product:1’s new rating   | අලුත් review එක සහ Product:1 ගේ අලුත් rating එක |
| cache-write   | The cache merges Product:1                  | Cache එක Product:1 merge කරනවා              |
| cache-read    | The page reads the product from the cache   | Page එක product එක cache එකෙන් කියවනවා        |
| cache-hit     | Found in the cache: no request              | Cache එකේ තිබුණා: request එකක් නැහැ            |
| gql-post      | The query as a POST                         | Query එක POST එකක් විදිහට                      |
| apq-get       | A persisted query: GET with the hash        | Persisted query එකක්: hash එක එක්ක GET        |
| apq-data      | The answer, with Cache-Control              | උත්තරේ, Cache-Control එක්ක                    |
| cdn-hit       | The CDN answers from its copy               | CDN එක තමන්ගේ copy එකෙන් උත්තර දෙනවා           |
| reviews-down  | Reviews is down                             | Reviews down                                |
| partial-data  | Partial data: reviews null, plus an error   | Partial data: reviews null, error එකකුත් එක්ක  |
| deep-query    | A query seven levels deep                   | Levels හතක් ගැඹුරු query එකක්                   |
| deep-data     | 1,110 reviews, slowly                       | Reviews 1,110 ක්, හෙමින්                       |
| depth-error   | Rejected: too deep                          | Reject වුණා: ගැඹුර වැඩියි                       |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge      | English                    | සිංහල                         |
| ---------- | -------------------------- | ---------------------------- |
| over-fetch | 41 fields · 4 used         | fields 41 · පාවිච්චි 4          |
| rest-trips | 3 round trips · 150 ms     | round trips 3 · 150 ms       |
| one-trip   | 1 round trip · 50 ms       | round trip 1 · 50 ms         |
| rejected   | rejected · 0 service calls | reject වුණා · service calls 0 |
| parallel   | 2 services · in parallel   | services 2 · එකවර            |
| n-plus-one | Users calls × {count}      | Users calls × {count}        |
| batched    | 1 call · ids × 10          | call 1 · ids × 10            |
| updated    | Product:1 · updated        | Product:1 · update වුණා       |
| from-cache | from cache · 0 requests    | cache එකෙන් · requests 0      |
| post-miss  | POST · not cached          | POST · cache වෙන්නේ නැහැ      |
| cdn-miss   | CDN miss · stored          | CDN miss · තියාගත්තා           |
| cdn-hit    | CDN hit · 0 server calls   | CDN hit · server calls 0     |
| down       | down                       | down                         |
| partial    | partial data · errors × 1  | partial data · errors × 1    |
| deep-1     | reviews loaded × 10        | load කරපු reviews × 10        |
| deep-2     | reviews loaded × 110       | load කරපු reviews × 110       |
| deep-3     | reviews loaded × 1,110     | load කරපු reviews × 1,110     |
| too-deep   | depth 7 > 5 · rejected     | depth 7 > 5 · reject වුණා     |
