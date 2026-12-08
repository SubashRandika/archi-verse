# Pagination module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/pagination/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [pagination.md](pagination.md).

---

## Main path

## Why pages · Pages ඕනේ ඇයි

### 1. Everything at once · හැමදේම එක පාර

**Watch:** The Product list asks for every product. The Products DB reads all 10,000 rows, a huge, slow answer comes back (“4.8 MB · 2.1 s”), and the list struggles to draw it (“10,000 cards · janky”).

**බලන්න:** Product list එක හැම product එකක්ම ඉල්ලනවා. Products DB එක rows 10,000 ම කියවනවා, ලොකු හෙමින් උත්තරයක් එනවා (“4.8 MB · 2.1 s”), list එක ඒක අඳින්න අමාරුවෙන් කරනවා (“cards 10,000 · හිරවෙනවා”).

#### Beginner

**In simple words**

You ask for the toy catalogue, and someone drops the whole shop’s catalogue on you, every page at once. It’s too heavy to carry, and you only wanted to look at the first page.

**Like in real life**

Asking a waiter for the menu and getting every dish the kitchen has ever made.

**සරලව කිව්වොත්**

ඔයා සෙල්ලම් බඩු catalogue එක ඉල්ලනවා, කවුරුහරි මුළු කඩේම catalogue එක, හැම page එකක්ම එක පාර ඔයා උඩට දානවා. උස්සගන්න බැරි තරම් බරයි, ඔයාට ඕනේ වුණේ පළවෙනි page එක බලන්න විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Waiter ගෙන් menu එක ඉල්ලුවාම, kitchen එකේ කවදාවත් හදපු හැම කෑමක්ම ගේනවා වගේ.

#### Advanced

**How it works**

Returning a whole collection costs at every layer: the database reads and serializes every row, the response takes long to transfer and parse, and the browser builds a DOM node per item.

It also gets worse as the data grows: an API that is fine with 200 products fails with 200,000.

**Example**

_The whole catalogue vs one page_

```
GET /products            10,000 items   4.8 MB   2.1 s   10,000 cards rendered
GET /products?limit=20       20 items   9.6 KB   40 ms       20 cards rendered
```

**මෙය වැඩ කරන හැටි**

මුළු collection එකම දෙන එකට හැම layer එකකම වියදමක් තියෙනවා: database එක හැම row එකක්ම කියවලා serialize කරනවා, response එක transfer සහ parse කරන්න වෙලා යනවා, browser එක item එකකට DOM node එකක් හදනවා.

Data වැඩි වෙනකොට ඒක තවත් නරක් වෙනවා: products 200 කට හොඳට වැඩ කරන API එකක් 200,000 කට කඩා වැටෙනවා.

**උදාහරණය**

_මුළු catalogue එකයි එක page එකයි_

```
GET /products            10,000 items   4.8 MB   2.1 s   10,000 cards rendered
GET /products?limit=20       20 items   9.6 KB   40 ms       20 cards rendered
```

_Words to know:_ Collection, Payload size · _Message:_ Every product in one response

---

### 2. One page at a time · එක පාරකට එක page එක

**Watch:** The Product list asks for 20 products. The Products DB reads 20 rows (“read 20 · sent 20”) and the list shows them (“showing × 20”). The answer says what to ask for next.

**බලන්න:** Product list එක products 20 ක් ඉල්ලනවා. Products DB එක rows 20 ක් කියවනවා (“කියෙව්වා 20 · යැව්වා 20”), list එක ඒවා පෙන්නනවා (“පෙන්නනවා × 20”). ඊළඟට ඉල්ලන්න ඕනේ මොකක්ද කියලා උත්තරේ කියනවා.

#### Beginner

**In simple words**

Now you get one page of the catalogue. When you’ve looked at it, you ask for the next one.

**Like in real life**

A book you read one page at a time, not all the pages spread out on the floor.

**සරලව කිව්වොත්**

දැන් ඔයාට ලැබෙන්නේ catalogue එකේ එක page එකයි. ඒක බලලා ඉවර වුණාම, ඊළඟ එක ඉල්ලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම page එකක්ම බිම අතුරලා නෙවෙයි, එක පාරට එක page එක කියවන පොතක් වගේ.

#### Advanced

**How it works**

A page has a size (limit) and a way to ask for the next one. The response says whether there is more (hasMore, or a next link), so the client never has to guess.

The query needs an ORDER BY that gives one unique order. PostgreSQL warns that without one, LIMIT returns “an unpredictable subset of the query’s rows”, and pages can overlap.

APIs cap the page size: GitHub’s per_page is at most 100 for most endpoints, and Stripe’s limit ranges from 1 to 100, with a default of 10.

**Example**

_The first page_

```sql
SELECT id, name, price FROM products
ORDER BY id DESC
LIMIT 20;
```

**මෙය වැඩ කරන හැටි**

Page එකකට ප්‍රමාණයක් (limit) සහ ඊළඟ එක ඉල්ලන ක්‍රමයක් තියෙනවා. තව තියෙනවද කියලා response එක කියනවා (hasMore, නැත්නම් next link එකක්), ඒ නිසා client එකට කවදාවත් අනුමාන කරන්න ඕනේ නැහැ.

Query එකට එක unique පිළිවෙළක් දෙන ORDER BY එකක් ඕනේ. ඒක නැත්නම් LIMIT “query එකේ rows වල අනපේක්ෂිත කොටසක්” දෙනවා කියලා PostgreSQL අනතුරු අඟවනවා, pages overlap වෙන්න පුළුවන්.

APIs page size එක සීමා කරනවා: GitHub ගේ per_page ගොඩක් endpoints වලට උපරිම 100 යි, Stripe ගේ limit 1 සිට 100 දක්වා, default එක 10.

**උදාහරණය**

_පළවෙනි page එක_

```sql
SELECT id, name, price FROM products
ORDER BY id DESC
LIMIT 20;
```

_Words to know:_ Page size, Stable order · _Message:_ The first page, with the next cursor

---

## Offset vs cursor · Offset ද cursor ද

### 3. Offset pages · Offset pages

**Watch:** The list asks for page 3. The API turns it into OFFSET 40 LIMIT 20 (“page 3 · OFFSET 40”); the Products DB reads 60 rows and sends 20 (“read 60 · sent 20”); the list shows “items 41–60”.

**බලන්න:** List එක page 3 ඉල්ලනවා. API එක ඒක OFFSET 40 LIMIT 20 එකකට හරවනවා (“page 3 · OFFSET 40”); Products DB එක rows 60 ක් කියවලා 20 ක් යවනවා (“කියෙව්වා 60 · යැව්වා 20”); list එක “items 41–60” පෙන්නනවා.

#### Beginner

**In simple words**

To find page 3, the helper counts from the start of the catalogue: page 1, page 2, then gives you page 3.

**Like in real life**

“Skip the first 40 people in the queue and talk to the next 20.”

**සරලව කිව්වොත්**

Page 3 හොයන්න, උදව්කාරයා catalogue එකේ මුල ඉඳන් ගණන් කරනවා: page 1, page 2, ඊට පස්සේ ඔයාට page 3 දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“Queue එකේ මුල් 40 දෙනා මඟ හැරලා ඊළඟ 20 දෙනා එක්ක කතා කරන්න.”

#### Advanced

**How it works**

Offset pagination turns a page number into a number of rows to skip: OFFSET (page − 1) × limit. It is simple, works with any sort order, and lets the user jump straight to page 37.

Its two weaknesses come next: deep pages are slow, and pages shift when rows are added or removed (the scenario).

**Example**

_Page 3_

```sql
SELECT id, name, price FROM products
ORDER BY id DESC
LIMIT 20 OFFSET 40;   -- page 3
```

**මෙය වැඩ කරන හැටි**

Offset pagination page අංකයක් මඟ හරින්න ඕනේ rows ගාණකට හරවනවා: OFFSET (page − 1) × limit. සරලයි, ඕනෑම sort පිළිවෙළක් එක්ක වැඩ කරනවා, user ට කෙළින්ම page 37 ට පනින්න දෙනවා.

ඒකේ දුර්වලකම් දෙක ඊළඟට එනවා: ගැඹුරු pages හෙමින්, rows එකතු කරනකොට හරි අයින් කරනකොට හරි pages shift වෙනවා (scenario එක).

**උදාහරණය**

_Page 3_

```sql
SELECT id, name, price FROM products
ORDER BY id DESC
LIMIT 20 OFFSET 40;   -- page 3
```

_Words to know:_ Offset pagination · _Message:_ Page 3: skip 40, take 20

---

### 4. Deep pages get slow · ගැඹුරු pages හෙමින්

**Watch:** Page 1 is quick (“read 20 · sent 20”). Then the list jumps to page 500: the Products DB reads almost the whole table to send 20 rows (“read 10,000 · sent 20 · slow”).

**බලන්න:** Page 1 ඉක්මනින් (“කියෙව්වා 20 · යැව්වා 20”). ඊට පස්සේ list එක page 500 ට පනිනවා: rows 20 ක් යවන්න Products DB එක මුළු table එකම වගේ කියවනවා (“කියෙව්වා 10,000 · යැව්වා 20 · හෙමින්”).

#### Beginner

**In simple words**

To find page 500, the helper still counts every page from the start: 1, 2, 3 … 499. That takes a long time, just to give you one page.

**Like in real life**

Finding the 500th house on a street by walking past all 499 before it.

**සරලව කිව්වොත්**

Page 500 හොයන්න, උදව්කාරයා තවමත් මුල ඉඳන් හැම page එකක්ම ගණන් කරනවා: 1, 2, 3 … 499. එක page එකක් දෙන්න විතරක් ගොඩක් වෙලා යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පාරක 500 වෙනි ගෙදර හොයන්න, ඊට කලින් තියෙන ගෙවල් 499 ම පහු කරගෙන ඇවිදිනවා වගේ.

#### Advanced

**How it works**

The database can’t jump to row 9,981: it produces every row before it and throws them away. PostgreSQL’s docs say it directly: the rows skipped by an OFFSET “still have to be computed inside the server; therefore a large OFFSET might be inefficient.”

The cost grows with the page number, so the deepest pages, often the ones crawlers and bots ask for, are the most expensive.

**Example**

_Illustrative timings on the same table_

```
page   OFFSET   rows read   time
1          0          20     3 ms
50       980       1,000    14 ms
500    9,980      10,000   120 ms   (illustrative)
```

**මෙය වැඩ කරන හැටි**

Database එකට row 9,981 ට පනින්න බැහැ: ඊට කලින් හැම row එකක්ම හදලා විසි කරනවා. PostgreSQL docs කෙළින්ම කියනවා: OFFSET එකකින් මඟ හරින rows “තවමත් server එක ඇතුළේ compute කරන්න ඕනේ; ඒ නිසා ලොකු OFFSET එකක් අකාර්යක්ෂම වෙන්න පුළුවන්.”

Page අංකය එක්ක වියදම වැඩි වෙනවා, ඒ නිසා ගැඹුරුම pages, ගොඩක් වෙලාවට crawlers සහ bots ඉල්ලන ඒවා, තමයි වැඩිම වියදම් ඒවා.

**උදාහරණය**

_එකම table එකේ උදාහරණ වෙලාවල්_

```
page   OFFSET   rows read   time
1          0          20     3 ms
50       980       1,000    14 ms
500    9,980      10,000   120 ms   (illustrative)
```

_Words to know:_ Deep pagination, Offset pagination · _Message:_ Page 500: skip 9,980, take 20

---

### 5. Cursor pages · Cursor pages

**Watch:** The list asks for the page after product 9941 with a cursor. The Products DB seeks straight there and reads only 21 rows (“read 21 · sent 20”), and the page after product 21, at the very end, costs the same.

**බලන්න:** List එක cursor එකකින් product 9941 ට පස්සේ page එක ඉල්ලනවා. Products DB එක කෙළින්ම එතනට ගිහින් rows 21 ක් විතරක් කියවනවා (“කියෙව්වා 21 · යැව්වා 20”), අන්තිමටම තියෙන product 21 ට පස්සේ page එකටත් එකම වියදමයි.

#### Beginner

**In simple words**

Now the helper puts a bookmark where you stopped. Next time, they open the catalogue right at the bookmark, no counting needed.

**Like in real life**

A bookmark in a book, instead of counting the pages from the start every time.

**සරලව කිව්වොත්**

දැන් උදව්කාරයා ඔයා නැවතුණු තැන bookmark එකක් තියනවා. ඊළඟ පාර, ගණන් කරන්නේ නැතුව කෙළින්ම bookmark එක තියෙන තැනින් catalogue එක අරිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම පාරම මුල ඉඳන් pages ගණන් කරනවා වෙනුවට පොතක තියෙන bookmark එකක්.

#### Advanced

**How it works**

Cursor (keyset) pagination remembers the last item seen and asks for the items after it. With an index on the sort key, the database seeks straight there, so every page costs the same.

The cursor is opaque: the server encodes what it needs (here {"id":9941} in base64url) and the client only passes it back. The Relay connection spec says the same: a cursor is an opaque string. That leaves the server free to change what’s inside.

Asking for 21 rows and sending 20 tells the server whether there is a next page, without counting.

The trade-off: no “jump to page 37”, only next and previous. Stripe (starting_after, ending_before, has_more) and GitHub’s before/after endpoints work this way.

**Example**

_The page after product 9941_

```sql
-- after=eyJpZCI6OTk0MX0  →  {"id":9941}
SELECT id, name, price FROM products
WHERE id < 9941
ORDER BY id DESC
LIMIT 21;   -- one extra row tells us whether there is a next page
```

**මෙය වැඩ කරන හැටි**

Cursor (keyset) pagination අන්තිමට දැකපු item එක මතක තියාගෙන ඊට පස්සේ items ඉල්ලනවා. Sort key එකේ index එකක් තියෙනවා නම්, database එක කෙළින්ම එතනට seek කරනවා, ඒ නිසා හැම page එකකටම එකම වියදම.

Cursor එක opaque: server එක ඕනේ දේ encode කරනවා (මෙතන base64url වලින් {"id":9941}), client එක ඒක ආපහු දෙනවා විතරයි. Relay connection spec එකත් එහෙමයි කියන්නේ: cursor එකක් opaque string එකක්. ඒ නිසා ඇතුළේ තියෙන දේ වෙනස් කරන්න server එකට නිදහස තියෙනවා.

Rows 21 ක් ඉල්ලලා 20 ක් යවන එකෙන්, ගණන් කරන්නේ නැතුව ඊළඟ page එකක් තියෙනවද කියලා server එකට දැනගන්න පුළුවන්.

Trade-off එක: “page 37 ට පනින්න” බැහැ, next සහ previous විතරයි. Stripe (starting_after, ending_before, has_more) සහ GitHub ගේ before/after endpoints වැඩ කරන්නේ මේ විදිහටයි.

**උදාහරණය**

_Product 9941 ට පස්සේ page එක_

```sql
-- after=eyJpZCI6OTk0MX0  →  {"id":9941}
SELECT id, name, price FROM products
WHERE id < 9941
ORDER BY id DESC
LIMIT 21;   -- one extra row tells us whether there is a next page
```

_Words to know:_ Cursor pagination, Keyset, Opaque cursor · _Message:_ The 21 rows after product 9941

---

## In the front end · Front end එකේදී

### 6. Infinite scroll · Infinite scroll

**Watch:** The end of the list comes into view (“end in view · loading”), so the list asks for the next page with the last cursor. It happens again, and three pages are on screen (“pages × 3 · showing × 60”).

**බලන්න:** List එකේ අග පේන්න එනවා (“අග පේනවා · load වෙනවා”), ඒ නිසා list එක අන්තිම cursor එකෙන් ඊළඟ page එක ඉල්ලනවා. ආයෙත් එහෙම වෙනවා, screen එකේ pages තුනක් තියෙනවා (“pages × 3 · පෙන්නනවා × 60”).

#### Beginner

**In simple words**

When you reach the bottom of the page, the next page appears by itself, so you can keep looking without pressing anything.

**Like in real life**

The conveyor belt at a sushi restaurant that keeps bringing more plates.

**සරලව කිව්වොත්**

ඔයා page එකේ පහළටම ආවාම, ඊළඟ page එක තනියම එනවා, ඒ නිසා මුකුත් ඔබන්නේ නැතුව දිගටම බලන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දිගටම තව plates ගේන sushi restaurant එකක conveyor belt එක.

#### Advanced

**How it works**

An IntersectionObserver watches a sentinel element after the last row; when it enters the viewport, the list fetches the next page. MDN lists infinite scrolling as one of its main uses, and it doesn’t run code on every scroll event the way a scroll listener does.

TanStack Query’s useInfiniteQuery keeps the pages: initialPageParam is where to start, getNextPageParam reads the next cursor from the last page (no next page when it returns undefined or null), fetchNextPage loads it, and hasNextPage and isFetchingNextPage drive the UI.

When the data goes stale, it refetches the pages one after another from the first, so stale cursors don’t cause duplicates or gaps.

**Example**

_useInfiniteQuery with a cursor_

```
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ["products"],
  queryFn: ({ pageParam }) => getProducts({ after: pageParam }),
  initialPageParam: undefined as string | undefined,
  getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.next : undefined),
});
// An IntersectionObserver on the last row calls fetchNextPage() when it scrolls into view.
```

**මෙය වැඩ කරන හැටි**

IntersectionObserver එකක් අන්තිම row එකට පස්සේ තියෙන sentinel element එකක් බලාගෙන ඉන්නවා; ඒක viewport එකට ආවාම list එක ඊළඟ page එක ගේනවා. MDN infinite scrolling එයාගේ ප්‍රධාන පාවිච්චි වලින් එකක් විදිහට දාලා තියෙනවා, scroll listener එකක් වගේ හැම scroll event එකකටම code run කරන්නේ නැහැ.

TanStack Query ගේ useInfiniteQuery pages තියාගන්නවා: initialPageParam කොතනින් පටන් ගන්නවද, getNextPageParam අන්තිම page එකෙන් ඊළඟ cursor එක කියවනවා (undefined හරි null හරි දුන්නොත් ඊළඟ page එකක් නැහැ), fetchNextPage ඒක load කරනවා, hasNextPage සහ isFetchingNextPage UI එක පාලනය කරනවා.

Data stale වුණාම, පළවෙනි එකේ ඉඳන් එකට පස්සේ එක pages ආයෙත් ගේනවා, ඒ නිසා පරණ cursors නිසා duplicates හරි හිඩැස් හරි එන්නේ නැහැ.

**උදාහරණය**

_Cursor එකක් එක්ක useInfiniteQuery_

```
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ["products"],
  queryFn: ({ pageParam }) => getProducts({ after: pageParam }),
  initialPageParam: undefined as string | undefined,
  getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.next : undefined),
});
// An IntersectionObserver on the last row calls fetchNextPage() when it scrolls into view.
```

_Words to know:_ Infinite scroll, Intersection Observer, Sentinel · _Message:_ The next page, with its cursor

---

### 7. Totals and page numbers · මුළු ගාණයි page අංකයි

**Watch:** To show “page 3 of 500”, the API first counts every product (“count · read 10,000”). Then the cheaper way: it reads the planner’s estimate (“estimate · read 1 row”) and the list shows “page 3 · about 10,000”.

**බලන්න:** “500 න් page 3” පෙන්නන්න, API එක මුලින්ම හැම product එකක්ම ගණන් කරනවා (“count · කියෙව්වා 10,000”). ඊට පස්සේ ලාභ ක්‍රමය: planner ගේ estimate එක කියවනවා (“estimate · row 1 ක් කියෙව්වා”), list එක “page 3 · 10,000 ක් විතර” පෙන්නනවා.

#### Beginner

**In simple words**

To say “page 3 of 500”, the helper has to count every product in the shop, every single time you ask. Often “there are lots more” is enough.

**Like in real life**

Counting every grain in a bag of rice just to say “it’s a big bag”.

**සරලව කිව්වොත්**

“500 න් page 3” කියන්න, ඔයා අහන හැම පාරම උදව්කාරයාට කඩේ තියෙන හැම product එකක්ම ගණන් කරන්න වෙනවා. ගොඩක් වෙලාවට “තව ගොඩක් තියෙනවා” කියන එක ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“ලොකු බෑග් එකක්” කියන්න විතරක් සහල් බෑග් එකක හැම ඇටයක්ම ගණන් කරනවා වගේ.

#### Advanced

**How it works**

count(\*) has to visit every matching row (PostgreSQL keeps no stored row count), so an exact total costs as much as reading the whole result. The choices:

- **Exact:** fine for small or heavily filtered results.
- **Estimated:** pg_class.reltuples is “only an estimate used by the planner”, updated by VACUUM and ANALYZE: show “about 10,000”.
- **Capped:** count up to 1,000 and show “1,000+”.
- **None:** “Load more” and infinite scroll don’t need a total at all.

Numbered pages need offsets (or a cursor per page), so they suit admin tables and search results that people jump around in. Feeds and catalogues are better served by cursors.

**Example**

_Exact vs estimated_

```sql
SELECT count(*) FROM products;                              -- exact: visits every row
SELECT reltuples FROM pg_class WHERE relname = 'products';  -- estimate: one row
```

**මෙය වැඩ කරන හැටි**

count(\*) ගැළපෙන හැම row එකකටම යන්න ඕනේ (PostgreSQL row ගාණක් තියාගන්නේ නැහැ), ඒ නිසා හරියටම මුළු ගාණක් මුළු result එකම කියවන තරම්ම වියදම්. විකල්ප:

- **Exact:** පොඩි හරි ගොඩක් filter කරපු results වලට කමක් නැහැ.
- **Estimated:** pg_class.reltuples කියන්නේ “planner පාවිච්චි කරන estimate එකක් විතරයි”, VACUUM සහ ANALYZE එකෙන් update වෙනවා: “10,000 ක් විතර” පෙන්නන්න.
- **Capped:** 1,000 වෙනකම් ගණන් කරලා “1,000+” පෙන්නන්න.
- **None:** “Load more” සහ infinite scroll වලට මුළු ගාණක් ඕනෙම නැහැ.

Page අංක වලට offsets ඕනේ (නැත්නම් page එකකට cursor එකක්), ඒ නිසා ඒවා ගැළපෙන්නේ මිනිස්සු එහාට මෙහාට පනින admin tables සහ search results වලට. Feeds සහ catalogues වලට cursors හොඳයි.

**උදාහරණය**

_Exact සහ estimated_

```sql
SELECT count(*) FROM products;                              -- exact: visits every row
SELECT reltuples FROM pg_class WHERE relname = 'products';  -- estimate: one row
```

_Words to know:_ Total count, Count estimate · _Message:_ Counting every product

---

### 8. Long lists and coming back · දිග lists සහ ආපහු එන එක

**Watch:** The shopper has scrolled 50 pages (“1,000 cards in the DOM”). They open a product, then press Back: the list returns at the same place, straight from the cache (“back · same place ✓”), and no request is sent.

**බලන්න:** Shopper pages 50 ක් scroll කරලා (“DOM එකේ cards 1,000”). Product එකක් අරිනවා, ඊට පස්සේ Back ඔබනවා: list එක cache එකෙන් කෙළින්ම එකම තැනට එනවා (“ආපහු · එකම තැන ✓”), request එකක් යන්නේ නැහැ.

#### Beginner

**In simple words**

You looked at lots of toys, then went to see one up close. When you come back, the list is still open at the same toy, so you don’t have to start again from the top.

**Like in real life**

A bookmark that stays in the book when you put it down.

**සරලව කිව්වොත්**

ඔයා සෙල්ලම් බඩු ගොඩක් බැලුවා, ඊට පස්සේ එකක් ළඟින් බලන්න ගියා. ආපහු ආවාම list එක තවමත් එකම සෙල්ලම් බඩුවේ ඇරලා තියෙනවා, ඒ නිසා උඩ ඉඳන් ආයෙත් පටන් ගන්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පොත තිබ්බාමත් පොතේම තියෙන bookmark එකක්.

#### Advanced

**How it works**

Long lists need care in three places:

- **Memory and rendering:** 1,000 cards are 1,000 DOM subtrees. Virtualization renders only the rows on screen (its own concept), and TanStack Query’s maxPages keeps only the last few pages in memory.
- **Coming back:** keep the pages in a cache so Back shows them at once, and restore the scroll position. With history.scrollRestoration = “auto” the browser restores it, but only if the content is already there when the page shows.
- **Sharing and reloading:** put the position in the URL (?after=… or ?page=3), so a reload or a shared link opens the same place.

**Example**

_The position in the URL_

```
/products                        → the first page
/products?after=eyJpZCI6OTk4MX0  → the page after product 9981 (shareable, reloadable)
```

**මෙය වැඩ කරන හැටි**

දිග lists වලට තැන් තුනකදී පරිස්සම් වෙන්න ඕනේ:

- **Memory සහ rendering:** cards 1,000 කියන්නේ DOM subtrees 1,000. Virtualization screen එකේ තියෙන rows විතරක් render කරනවා (ඒකම වෙනම concept එකක්), TanStack Query ගේ maxPages memory එකේ අන්තිම pages කීපය විතරක් තියාගන්නවා.
- **ආපහු එන එක:** pages cache එකක තියාගන්න, එතකොට Back එක ඒවා කෙළින්ම පෙන්නනවා, scroll position එකත් restore කරන්න. history.scrollRestoration = “auto” නම් browser එක ඒක restore කරනවා, ඒත් page එක පෙන්නනකොට content එක දැනටමත් තියෙනවා නම් විතරයි.
- **Share කරන එකයි reload කරන එකයි:** තැන URL එකේ දාන්න (?after=… හරි ?page=3 හරි), එතකොට reload එකකින් හරි share කරපු link එකකින් හරි එකම තැන ඇරෙනවා.

**උදාහරණය**

_URL එකේ තියෙන තැන_

```
/products                        → the first page
/products?after=eyJpZCI6OTk4MX0  → the page after product 9981 (shareable, reloadable)
```

_Words to know:_ Scroll restoration, URL state, Virtualization · _Message:_ The next page, with its cursor

---

## Scenarios

## Scenario: A product arrives mid-scroll · Scroll කරන ගමන් අලුත් product එකක් එනවා

The admin adds a product while the shopper scrolls. The next offset page repeats an item; the next cursor page doesn't.

Shopper scroll කරන ගමන් admin අලුත් product එකක් එකතු කරනවා. ඊළඟ offset page එකේ එක item එකක් දෙපාරක් එනවා; ඊළඟ cursor page එකේ එහෙම වෙන්නේ නැහැ.

### 1. Offset repeats an item · Offset එකෙන් item එකක් ආයෙත් එනවා

**Watch:** The list shows page 1 (10000 … 9981). The Shop admin adds product 10001. The list asks for page 2 with OFFSET 20, and everything has moved down by one: product 9981 comes back again (“item 9981 twice”).

**බලන්න:** List එක page 1 පෙන්නනවා (10000 … 9981). Shop admin product 10001 එකතු කරනවා. List එක OFFSET 20 එක්ක page 2 ඉල්ලනවා, හැමදේම එක තැනක් පහළට ගිහින්: product 9981 ආයෙත් එනවා (“item 9981 දෙපාරක්”).

#### Beginner

**In simple words**

Someone squeezes in at the front of the queue while you’re counting. Now the person you already counted gets counted again.

**Like in real life**

Losing your place in a book because someone added a page at the front.

**සරලව කිව්වොත්**

ඔයා ගණන් කරන ගමන් කවුරුහරි queue එකේ ඉස්සරහට රිංගනවා. දැන් ඔයා දැනටමත් ගණන් කරපු කෙනාව ආයෙත් ගණන් වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුහරි පොතේ ඉස්සරහට page එකක් එකතු කරපු නිසා ඔයා හිටපු තැන නැති වෙනවා.

#### Advanced

**How it works**

An offset counts positions, not items. An insert before the current position shifts every later row down by one, so the next page repeats an item. A delete shifts them up, so an item is skipped and never shown.

The faster the data changes, the more often it happens.

**Example**

_Page 2 after the insert_

```
page 1 (OFFSET 0):  10000 … 9981
insert 10001
page 2 (OFFSET 20): 9981 … 9962   ← 9981 again
```

**මෙය වැඩ කරන හැටි**

Offset එකක් ගණන් කරන්නේ තැන්, items නෙවෙයි. දැන් තියෙන තැනට කලින් insert එකක් වුණොත් පස්සේ තියෙන හැම row එකක්ම එකකින් පහළට යනවා, ඒ නිසා ඊළඟ page එකේ item එකක් ආයෙත් එනවා. Delete එකක් ඒවා උඩට යවනවා, ඒ නිසා item එකක් මඟ හැරිලා කවදාවත් පේන්නේ නැහැ.

Data ඉක්මනින් වෙනස් වෙන තරමට, මේක නිතර වෙනවා.

**උදාහරණය**

_Insert එකට පස්සේ page 2_

```
page 1 (OFFSET 0):  10000 … 9981
insert 10001
page 2 (OFFSET 20): 9981 … 9962   ← 9981 again
```

_Words to know:_ Offset pagination · _Message:_ Page 2 starts with 9981 again

---

### 2. A cursor doesn’t care · Cursor එකට ඒක ගාණක් නැහැ

**Watch:** The same insert, but page 2 asks for the products after 9981. It gets 9980 … 9961 (“no repeats ✓”). The new product shows up at the top when the list is refreshed.

**බලන්න:** එකම insert එක, ඒත් page 2 9981 ට පස්සේ products ඉල්ලනවා. 9980 … 9961 ලැබෙනවා (“දෙපාරක් එන ඒවා නැහැ ✓”). List එක refresh කළාම අලුත් product එක උඩින්ම පේනවා.

#### Beginner

**In simple words**

With a bookmark, it doesn’t matter who squeezes in at the front: you carry on from exactly where you stopped.

**Like in real life**

A bookmark stays on the same page, whatever is added at the front.

**සරලව කිව්වොත්**

Bookmark එකක් තියෙනවා නම්, ඉස්සරහට කවුරු රිංගුවත් කමක් නැහැ: ඔයා හරියටම නැවතුණු තැන ඉඳන් දිගටම යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්සරහට මොනවා එකතු කළත් bookmark එක එකම page එකේ තියෙනවා.

#### Advanced

**How it works**

A cursor names an item, not a position, so inserts and deletes before it don’t move it. New items appear when the list reloads from the top, or with a “new items” banner.

**Example**

_Page 2 with a cursor_

```sql
SELECT … WHERE id < 9981 ORDER BY id DESC LIMIT 21;  -- 9980 … 9961
```

**මෙය වැඩ කරන හැටි**

Cursor එකක් නම් කරන්නේ item එකක්, තැනක් නෙවෙයි, ඒ නිසා ඊට කලින් වෙන inserts සහ deletes ඒක එහෙ මෙහෙ කරන්නේ නැහැ. අලුත් items පේන්නේ list එක උඩ ඉඳන් reload වුණාම, නැත්නම් “new items” banner එකකින්.

**උදාහරණය**

_Cursor එකක් එක්ක page 2_

```sql
SELECT … WHERE id < 9981 ORDER BY id DESC LIMIT 21;  -- 9980 … 9961
```

_Words to know:_ Cursor pagination, Keyset · _Message:_ The 21 rows after product 9981

---

## Scenario: Sorting by price · මිලට අනුව sort කරන එක

A cursor that holds only the price skips the products that share it. Adding the id as a tie-breaker fixes it.

මිල විතරක් තියෙන cursor එකක් ඒ මිලම තියෙන products මඟ හරිනවා. Tie-breaker එකක් විදිහට id එකත් එකතු කළාම ඒක හැදෙනවා.

### 1. Ties get skipped · Ties මඟ හැරෙනවා

**Watch:** Sorted by price, page 1 ends with product 812 at 4990.00, and two more products cost exactly 4990.00. The cursor holds only the price, so page 2 starts above 4990.00 and those two never appear (“skipped × 2”).

**බලන්න:** මිලට අනුව sort කළාම, page 1 ඉවර වෙන්නේ 4990.00 ට තියෙන product 812 න්, තව products දෙකක මිලත් හරියටම 4990.00. Cursor එකේ තියෙන්නේ මිල විතරයි, ඒ නිසා page 2 පටන් ගන්නේ 4990.00 ට උඩින්, ඒ දෙක කවදාවත් පේන්නේ නැහැ (“මඟ හැරුණා × 2”).

#### Beginner

**In simple words**

Your bookmark says “the 50-rupee toys”, but there were three 50-rupee toys and you’d only seen one. Starting “after 50 rupees” misses the other two.

**Like in real life**

Two people with the same name: “after Nimal” doesn’t say which Nimal.

**සරලව කිව්වොත්**

ඔයාගේ bookmark එක කියනවා “රුපියල් 50 සෙල්ලම් බඩු”, ඒත් රුපියල් 50 සෙල්ලම් බඩු තුනක් තිබුණා, ඔයා දැක්කේ එකක් විතරයි. “රුපියල් 50 ට පස්සේ” පටන් ගත්තාම අනිත් දෙක මඟ හැරෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම නම තියෙන දෙන්නෙක්: “නිමල්ට පස්සේ” කියන එකෙන් කොයි නිමල්ද කියලා කියන්නේ නැහැ.

#### Advanced

**How it works**

A cursor needs a unique position. When the sort key isn’t unique, the items that share the last value are skipped (with >) or repeated (with >=).

**Example**

_A cursor on the price alone_

```sql
SELECT … WHERE price > 4990.00 ORDER BY price LIMIT 21;
-- skips the other products at 4990.00
```

**මෙය වැඩ කරන හැටි**

Cursor එකකට unique තැනක් ඕනේ. Sort key එක unique නැත්නම්, අන්තිම අගයම තියෙන items මඟ හැරෙනවා (> එක්ක) නැත්නම් දෙපාරක් එනවා (>= එක්ක).

**උදාහරණය**

_මිල විතරක් තියෙන cursor එකක්_

```sql
SELECT … WHERE price > 4990.00 ORDER BY price LIMIT 21;
-- skips the other products at 4990.00
```

_Words to know:_ Keyset, Tie-breaker · _Message:_ Two products at 4990.00 are skipped

---

### 2. Add a tie-breaker · Tie-breaker එකක් එකතු කරන්න

**Watch:** The cursor now holds the price and the id. Page 2 asks for everything after (4990.00, 812) and gets the two products it missed (“no gaps ✓”).

**බලන්න:** දැන් cursor එකේ මිලයි id එකයි තියෙනවා. Page 2 (4990.00, 812) ට පස්සේ හැමදේම ඉල්ලනවා, මඟ හැරුණු products දෙක ලැබෙනවා (“හිඩැස් නැහැ ✓”).

#### Beginner

**In simple words**

Now the bookmark says “the 50-rupee toys, after the red one”. Nothing gets missed.

**Like in real life**

“After Nimal Perera” instead of just “after Nimal”.

**සරලව කිව්වොත්**

දැන් bookmark එක කියනවා “රුපියල් 50 සෙල්ලම් බඩු, රතු එකට පස්සේ”. මුකුත් මඟ හැරෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“නිමල්ට පස්සේ” වෙනුවට “නිමල් පෙරේරාට පස්සේ”.

#### Advanced

**How it works**

Sort by the key and a unique column, and compare both at once with a row comparison, which PostgreSQL evaluates left to right. An index on (price, id) keeps it fast.

**Example**

_The price and the id_

```sql
SELECT … WHERE (price, id) > (4990.00, 812)
ORDER BY price, id
LIMIT 21;   -- with an index on (price, id)
```

**මෙය වැඩ කරන හැටි**

Key එකයි unique column එකකුයි දෙකෙන්ම sort කරලා, row comparison එකකින් දෙකම එක පාර සසඳන්න, PostgreSQL ඒක වමේ ඉඳන් දකුණට evaluate කරනවා. (price, id) එකේ index එකක් ඒක ඉක්මන් කරනවා.

**උදාහරණය**

_මිලයි id එකයි_

```sql
SELECT … WHERE (price, id) > (4990.00, 812)
ORDER BY price, id
LIMIT 21;   -- with an index on (price, id)
```

_Words to know:_ Tie-breaker, Stable order · _Message:_ Everything after (4990.00, 812)

---

## Parts of the scene

### Product list (product-list)

|                   | English                                                                                                                                                                                                                                | සිංහල                                                                                                                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                                                                                                                                           | UI component                                                                                                                                                                                                                     |
| Simple summary    | The list of things you scroll through in the shop.                                                                                                                                                                                     | කඩේ ඔයා scroll කරන දේවල් list එක.                                                                                                                                                                                                 |
| Like in real life | Like a catalogue you read one page at a time.                                                                                                                                                                                          | එක පාරට එක page එක කියවන catalogue එකක් වගේ.                                                                                                                                                                                       |
| What it does      | Asks for the next page when you reach the bottom; Remembers where you were                                                                                                                                                             | පහළටම ආවාම ඊළඟ page එක ඉල්ලනවා; ඔයා හිටපු තැන මතක තියාගන්නවා                                                                                                                                                                          |
| Talks to          | API                                                                                                                                                                                                                                    | API                                                                                                                                                                                                                              |
| Technical summary | Asks for pages with useInfiniteQuery and an IntersectionObserver, keeps them in the cache, and keeps the position in the URL.                                                                                                          | useInfiniteQuery සහ IntersectionObserver එකකින් pages ඉල්ලනවා, ඒවා cache එකේ තියාගන්නවා, තැන URL එකේ තියාගන්නවා.                                                                                                                        |
| How it works      | A sentinel element after the last row is watched by an IntersectionObserver. When it scrolls into view, fetchNextPage() asks for the page after the last cursor. The pages stay in TanStack Query's cache, so Back shows them at once. | අන්තිම row එකට පස්සේ තියෙන sentinel element එකක් IntersectionObserver එකකින් බලාගෙන ඉන්නවා. ඒක පේන්න ආවාම fetchNextPage() අන්තිම cursor එකට පස්සේ page එක ඉල්ලනවා. Pages TanStack Query ගේ cache එකේ තියෙනවා, ඒ නිසා Back එක ඒවා කෙළින්ම පෙන්නනවා. |
| Responsibilities  | Ask for one page at a time; Pass the cursor back unchanged; Keep the scroll position and the URL in step                                                                                                                               | එක පාරකට එක page එක ඉල්ලන එක; Cursor එක වෙනස් නොකර ආපහු දෙන එක; Scroll position එකයි URL එකයි එකට තියාගන්න එක                                                                                                                           |
| Inputs            | Pages of products with the next cursor                                                                                                                                                                                                 | ඊළඟ cursor එකත් එක්ක products pages                                                                                                                                                                                                |
| Outputs           | GET /products?limit=20&after=…                                                                                                                                                                                                         | GET /products?limit=20&after=…                                                                                                                                                                                                   |
| Examples          | showing × 60; back · same place ✓                                                                                                                                                                                                      | showing × 60; back · same place ✓                                                                                                                                                                                                |
| Advantages        | Fast first page; Little memory per page                                                                                                                                                                                                | ඉක්මන් පළවෙනි page එක; Page එකකට පොඩි memory ප්‍රමාණයක්                                                                                                                                                                                |
| Limitations       | Very long lists still need virtualization; No “jump to page 37” with cursors                                                                                                                                                           | හරිම දිග lists වලට තවමත් virtualization ඕනේ; Cursors එක්ක “page 37 ට පනින්න” බැහැ                                                                                                                                                      |
| Technologies      | TanStack Query, IntersectionObserver, A virtualization library                                                                                                                                                                         |                                                                                                                                                                                                                                  |

### API (api)

|                   | English                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                            | Backend service                                                                                                                                                                                                  |
| Simple summary    | The helper who fetches one page of the catalogue at a time.                                                                                                                                                | Catalogue එකෙන් එක පාරකට එක page එක ගේන උදව්කාරයා.                                                                                                                                                                 |
| Like in real life | Like a shop assistant who brings you one shelf of toys, not the whole store.                                                                                                                               | මුළු කඩේම නෙවෙයි, සෙල්ලම් බඩු එක රාක්කයක් ගේන කඩේ සහායකයෙක් වගේ.                                                                                                                                                          |
| What it does      | Fetches one page; Says where the next page starts                                                                                                                                                          | එක page එකක් ගේනවා; ඊළඟ page එක පටන් ගන්නේ කොතනින්ද කියනවා                                                                                                                                                             |
| Talks to          | Product list; Products DB; Shop admin                                                                                                                                                                      | Product list; Products DB; Shop admin                                                                                                                                                                            |
| Technical summary | Turns page into OFFSET or decodes the after cursor, asks for one extra row to set hasMore, and encodes the next cursor.                                                                                    | page එක OFFSET එකකට හරවනවා නැත්නම් after cursor එක decode කරනවා, hasMore set කරන්න අමතර row එකක් ඉල්ලනවා, ඊළඟ cursor එක encode කරනවා.                                                                                 |
| How it works      | For offset pages it runs LIMIT 20 OFFSET (page − 1) × 20. For cursor pages it decodes the base64url cursor, runs WHERE id < last ORDER BY id DESC LIMIT 21, sends 20 rows, and sets hasMore from the 21st. | Offset pages වලට LIMIT 20 OFFSET (page − 1) × 20 run කරනවා. Cursor pages වලට base64url cursor එක decode කරලා, WHERE id < last ORDER BY id DESC LIMIT 21 run කරලා, rows 20 ක් යවලා, 21 වෙනි එකෙන් hasMore set කරනවා. |
| Responsibilities  | Cap the page size; Always sort in a unique, stable order; Encode and decode opaque cursors                                                                                                                 | Page size එක සීමා කරන එක; හැමවිටම unique, stable පිළිවෙළකට sort කරන එක; Opaque cursors encode සහ decode කරන එක                                                                                                       |
| Inputs            | GET /products with page or after; POST /products from the admin                                                                                                                                            | page හරි after එක්ක GET /products; admin ගෙන් POST /products                                                                                                                                                        |
| Outputs           | A page of items, next and hasMore; SQL to the Products DB                                                                                                                                                  | Items page එකක්, next සහ hasMore; Products DB එකට SQL                                                                                                                                                             |
| Examples          | page 3 · OFFSET 40; after 9941                                                                                                                                                                             | page 3 · OFFSET 40; after 9941                                                                                                                                                                                   |
| Advantages        | Every page costs the same with cursors                                                                                                                                                                     | Cursors එක්ක හැම page එකකටම එකම වියදම                                                                                                                                                                              |
| Limitations       | Totals cost a full count; Offsets shift when data changes                                                                                                                                                  | මුළු ගාණට full count එකක් යනවා; Data වෙනස් වුණාම offsets shift වෙනවා                                                                                                                                                  |
| Technologies      | Any web framework, Relay-style connections in GraphQL                                                                                                                                                      |                                                                                                                                                                                                                  |

### Products DB (products-db)

|                   | English                                                                                                                                                         | සිංහල                                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                        | Database                                                                                                                              |
| Simple summary    | The shelves with every product on them.                                                                                                                         | හැම product එකක්ම තියෙන රාක්ක.                                                                                                           |
| Like in real life | Like the store room behind the shop.                                                                                                                            | කඩේ පිටිපස්සේ තියෙන store room එක වගේ.                                                                                                    |
| What it does      | Finds the products for one page; Counts them when asked                                                                                                         | එක page එකකට products හොයනවා; ඉල්ලුවොත් ඒවා ගණන් කරනවා                                                                                    |
| Talks to          | API                                                                                                                                                             | API                                                                                                                                   |
| Technical summary | PostgreSQL. An index on id (and on (price, id)) lets cursor pages seek straight to the right place; OFFSET still computes every skipped row.                    | PostgreSQL. id එකේ (සහ (price, id) එකේ) index එකක් නිසා cursor pages වලට හරි තැනට කෙළින්ම යන්න පුළුවන්; OFFSET තවමත් මඟ හරින හැම row එකක්ම හදනවා. |
| How it works      | For OFFSET n it produces the first n rows and throws them away. For a keyset condition like id < 9941 it seeks in the index and reads only the rows it returns. | OFFSET n එකකට මුල් rows n හදලා විසි කරනවා. id < 9941 වගේ keyset condition එකකට index එකේ seek කරලා, දෙන rows විතරක් කියවනවා.                 |
| Responsibilities  | Return rows in a stable order; Use the index for keyset pages                                                                                                   | Stable පිළිවෙළකට rows දෙන එක; Keyset pages වලට index එක පාවිච්චි කරන එක                                                                    |
| Inputs            | SELECT … LIMIT … OFFSET …; SELECT … WHERE id < … LIMIT 21                                                                                                       | SELECT … LIMIT … OFFSET …; SELECT … WHERE id < … LIMIT 21                                                                             |
| Outputs           | Rows; Counts and estimates                                                                                                                                      | Rows; Counts සහ estimates                                                                                                             |
| Examples          | read 60 · sent 20; read 10,000 · sent 20 · slow                                                                                                                 | read 60 · sent 20; read 10,000 · sent 20 · slow                                                                                       |
| Advantages        | Keyset pages stay fast at any depth                                                                                                                             | ඕනෑම ගැඹුරකදී keyset pages ඉක්මනින්                                                                                                        |
| Limitations       | Large OFFSETs and exact counts read every row                                                                                                                   | ලොකු OFFSETs සහ හරියටම counts හැම row එකක්ම කියවනවා                                                                                       |
| Technologies      | PostgreSQL, B-tree indexes                                                                                                                                      |                                                                                                                                       |

### Shop admin (admin)

|                   | English                                                                                                                                               | සිංහල                                                                                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                                                | Client                                                                                                                                                       |
| Simple summary    | The person who puts new toys on the shelves.                                                                                                          | රාක්ක වලට අලුත් සෙල්ලම් බඩු දාන කෙනා.                                                                                                                              |
| Like in real life | Like someone stocking the shelves while you're still shopping.                                                                                        | ඔයා තවමත් බඩු බලනකොට රාක්ක පුරවන කෙනෙක් වගේ.                                                                                                                      |
| What it does      | Adds and removes products                                                                                                                             | Products එකතු කරනවා, අයින් කරනවා                                                                                                                                |
| Talks to          | API                                                                                                                                                   | API                                                                                                                                                          |
| Technical summary | Adds and removes products through POST and DELETE /products while shoppers are paging, which is what shifts offset pages.                             | Shoppers pages බලන ගමන් POST සහ DELETE /products හරහා products එකතු කරනවා, අයින් කරනවා; offset pages shift වෙන්නේ ඒ නිසයි.                                          |
| How it works      | Sends POST /products to the API, which inserts the row. Every product after it moves one position down, so an OFFSET-based next page repeats an item. | API එකට POST /products යවනවා, ඒක row එක insert කරනවා. ඊට පස්සේ තියෙන හැම product එකක්ම එක තැනක් පහළට යනවා, ඒ නිසා OFFSET වලින් ගන්න ඊළඟ page එකේ item එකක් ආයෙත් එනවා. |
| Responsibilities  | Keep the catalogue up to date                                                                                                                         | Catalogue එක අලුත් කරලා තියාගන්න එක                                                                                                                              |
| Inputs            | The admin screens                                                                                                                                     | Admin screens                                                                                                                                                |
| Outputs           | POST /products; DELETE /products/{id}                                                                                                                 | POST /products; DELETE /products/{id}                                                                                                                        |
| Examples          | added product 10001                                                                                                                                   | added product 10001                                                                                                                                          |
| Advantages        | New products show up right away                                                                                                                       | අලුත් products කෙළින්ම පේනවා                                                                                                                                     |
| Limitations       | Shifts offset pages for everyone mid-scroll                                                                                                           | Scroll කරන ගමන් හැමෝටම offset pages shift කරනවා                                                                                                               |
| Technologies      | An admin web app                                                                                                                                      |                                                                                                                                                              |

## Words to know

| Term                  | English                                                                                                              | සිංහල                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Collection            | A list resource, such as /products, that can grow without limit.                                                     | සීමාවක් නැතුව ලොකු වෙන්න පුළුවන් /products වගේ list resource එකක්.                                                           |
| Payload size          | How many bytes a response carries; it sets the download and parsing time.                                            | Response එකක තියෙන bytes ගාණ; download සහ parse කරන වෙලාව තීරණය කරන්නේ ඒකයි.                                            |
| Page size             | How many items one page holds (limit or per_page); APIs usually cap it, often at 100.                                | එක page එකක items කීයක් තියෙනවද (limit හරි per_page හරි); APIs සාමාන්‍යයෙන් ඒක සීමා කරනවා, ගොඩක් වෙලාවට 100 ට.               |
| Stable order          | An ORDER BY that puts the rows in one unique order, so pages never overlap or shuffle.                               | Rows එකම unique පිළිවෙළකට තියන ORDER BY එකක්, ඒ නිසා pages කවදාවත් overlap වෙන්නේ නැහැ, කලවම් වෙන්නේ නැහැ.                   |
| Offset pagination     | Asking for a page by how many items to skip: LIMIT 20 OFFSET 40 is page 3.                                           | මඟ හරින්න ඕනේ items ගාණෙන් page එකක් ඉල්ලන එක: LIMIT 20 OFFSET 40 කියන්නේ page 3.                                          |
| Deep pagination       | Asking for pages far from the start; with offsets the database reads every skipped row.                              | මුල ඉඳන් ගොඩක් දුර තියෙන pages ඉල්ලන එක; offsets එක්ක database එක මඟ හරින හැම row එකක්ම කියවනවා.                              |
| Cursor pagination     | Asking for the items after a marker (the cursor) that the previous page returned.                                    | කලින් page එක දුන්න marker එකට (cursor එකට) පස්සේ තියෙන items ඉල්ලන එක.                                                    |
| Keyset                | The sort columns a cursor holds (such as id, or price and id), used in a WHERE condition that the index can seek to. | Cursor එකක තියෙන sort columns (id, නැත්නම් price සහ id වගේ), index එකට seek කරන්න පුළුවන් WHERE condition එකක පාවිච්චි කරනවා. |
| Opaque cursor         | A cursor the client passes back unchanged without reading it; only the server knows what is inside.                  | Client එක කියවන්නේ නැතුව වෙනස් නොකර ආපහු දෙන cursor එකක්; ඇතුළේ මොනවද තියෙන්නේ කියලා දන්නේ server එක විතරයි.                     |
| Infinite scroll       | Loading the next page by itself when the user reaches the end of the list.                                           | User list එකේ අගට ආවාම ඊළඟ page එක තනියම load කරන එක.                                                                |
| Intersection Observer | A browser API that reports when an element enters or leaves the viewport, without a scroll listener.                 | Element එකක් viewport එකට ඇතුළු වෙනකොට හරි එළියට යනකොට හරි කියන browser API එකක්, scroll listener එකක් නැතුව.                 |
| Sentinel              | An element after the last row; when it scrolls into view, the next page loads.                                       | අන්තිම row එකට පස්සේ තියෙන element එකක්; ඒක පේන්න ආවාම ඊළඟ page එක load වෙනවා.                                            |
| Total count           | The exact number of matching items; it costs a scan of every matching row.                                           | ගැළපෙන items වල හරියටම ගාණ; ගැළපෙන හැම row එකක්ම scan කරන්න වෙනවා.                                                     |
| Count estimate        | An approximate total, such as PostgreSQL's pg_class.reltuples, that costs almost nothing to read.                    | PostgreSQL ගේ pg_class.reltuples වගේ, කියවන්න කිසිම වියදමක් නැති තරම් ආසන්න මුළු ගාණක්.                                         |
| Scroll restoration    | Putting the user back at the same scroll position when they come back to a page.                                     | User page එකකට ආපහු ආවාම එයාව එකම scroll position එකට දාන එක.                                                        |
| URL state             | Keeping the position (a page or a cursor) in the URL, so a reload or a shared link opens the same place.             | තැන (page එකක් හරි cursor එකක් හරි) URL එකේ තියාගන්න එක, ඒ නිසා reload එකකින් හරි share කරපු link එකකින් හරි එකම තැන ඇරෙනවා.      |
| Virtualization        | Rendering only the rows on screen, however long the list is.                                                         | List එක කොච්චර දිග වුණත් screen එකේ තියෙන rows විතරක් render කරන එක.                                                       |
| Tie-breaker           | A unique column added to the sort (such as id after price), so every item has its own position.                      | හැම item එකකටම තමන්ගේම තැනක් ලැබෙන්න sort එකට එකතු කරන unique column එකක් (price ට පස්සේ id වගේ).                         |

## Message captions

| Message               | English                                                 | සිංහල                                                 |
| --------------------- | ------------------------------------------------------- | ---------------------------------------------------- |
| get-all               | The Product list asks for every product                 | Product list එක හැම product එකක්ම ඉල්ලනවා              |
| select-all            | The API reads the whole table                           | API එක මුළු table එකම කියවනවා                           |
| rows-all              | All 10,000 rows                                         | Rows 10,000 ම                                        |
| all-products          | Every product in one response                           | එක response එකක හැම product එකක්ම                     |
| get-first             | The Product list asks for the first 20                  | Product list එක මුල් 20 ඉල්ලනවා                         |
| select-first          | The API reads 20 rows                                   | API එක rows 20 ක් කියවනවා                              |
| rows-first            | The first 20 rows                                       | මුල් rows 20                                           |
| page-first            | The first page, with the next cursor                    | පළවෙනි page එක, ඊළඟ cursor එකත් එක්ක                    |
| get-page-1            | The Product list asks for page 1                        | Product list එක page 1 ඉල්ලනවා                        |
| select-offset-0       | Page 1: skip 0, take 20                                 | Page 1: 0 ක් මඟ හැරලා 20 ක් ගන්නවා                      |
| rows-offset-0         | 20 rows read, 20 sent                                   | Rows 20 ක් කියෙව්වා, 20 ක් යැව්වා                         |
| page-1                | Page 1                                                  | Page 1                                               |
| get-page-3            | The Product list asks for page 3                        | Product list එක page 3 ඉල්ලනවා                        |
| select-offset-40      | Page 3: skip 40, take 20                                | Page 3: 40 ක් මඟ හැරලා 20 ක් ගන්නවා                     |
| rows-offset-40        | 60 rows read, 20 sent                                   | Rows 60 ක් කියෙව්වා, 20 ක් යැව්වා                         |
| page-3                | Page 3                                                  | Page 3                                               |
| get-page-500          | The Product list asks for page 500                      | Product list එක page 500 ඉල්ලනවා                      |
| select-offset-9980    | Page 500: skip 9,980, take 20                           | Page 500: 9,980 ක් මඟ හැරලා 20 ක් ගන්නවා                |
| rows-offset-9980      | 10,000 rows read, 20 sent                               | Rows 10,000 ක් කියෙව්වා, 20 ක් යැව්වා                     |
| page-500              | Page 500                                                | Page 500                                             |
| get-after-9941        | The Product list asks for the page after product 9941   | Product list එක product 9941 ට පස්සේ page එක ඉල්ලනවා   |
| select-after-9941     | The 21 rows after product 9941                          | Product 9941 ට පස්සේ rows 21                          |
| rows-after-9941       | 21 rows read: there is more                             | Rows 21 ක් කියෙව්වා: තව තියෙනවා                          |
| page-after-9941       | The page after 9941, with the next cursor               | 9941 ට පස්සේ page එක, ඊළඟ cursor එකත් එක්ක              |
| get-after-21          | The Product list asks for the page after product 21     | Product list එක product 21 ට පස්සේ page එක ඉල්ලනවා     |
| select-after-21       | The 21 rows after product 21                            | Product 21 ට පස්සේ rows 21                            |
| rows-after-21         | Only 20 rows: the last page                             | Rows 20 යි: අන්තිම page එක                              |
| page-after-21         | The last page: no next cursor                           | අන්තිම page එක: ඊළඟ cursor එකක් නැහැ                    |
| get-after-9981        | The Product list asks for the next page                 | Product list එක ඊළඟ page එක ඉල්ලනවා                   |
| select-after-9981     | The 21 rows after product 9981                          | Product 9981 ට පස්සේ rows 21                          |
| rows-after-9981       | Products 9980 to 9960                                   | Products 9980 සිට 9960                                |
| page-after-9981       | The next page, with its cursor                          | ඊළඟ page එක, එයාගේ cursor එකත් එක්ක                    |
| get-after-9961        | The Product list asks for the page after that           | Product list එක ඊට පස්සේ page එක ඉල්ලනවා               |
| select-after-9961     | The 21 rows after product 9961                          | Product 9961 ට පස්සේ rows 21                          |
| rows-after-9961       | Products 9960 to 9940                                   | Products 9960 සිට 9940                                |
| page-after-9961       | The page after that, with its cursor                    | ඊට පස්සේ page එක, එයාගේ cursor එකත් එක්ක                |
| get-page-3-total      | The Product list asks for page 3 and the total          | Product list එක page 3 සහ මුළු ගාණ ඉල්ලනවා              |
| select-count          | Counting every product                                  | හැම product එකක්ම ගණන් කරනවා                           |
| count-result          | The exact count                                         | හරියටම ගාණ                                            |
| select-estimate       | Reading the planner's estimate                          | Planner ගේ estimate එක කියවනවා                        |
| estimate-result       | The estimated count                                     | Estimate කරපු ගාණ                                     |
| page-3-total          | Page 3 with the exact total                             | හරියටම මුළු ගාණත් එක්ක page 3                             |
| page-3-estimate       | Page 3 with an estimated total                          | Estimate කරපු මුළු ගාණත් එක්ක page 3                      |
| post-product          | The Shop admin adds a product                           | Shop admin product එකක් එකතු කරනවා                     |
| insert-product        | The API saves the new product                           | API එක අලුත් product එක save කරනවා                     |
| inserted-row          | Product 10001 is saved                                  | Product 10001 save වුණා                               |
| product-created       | Product 10001 created                                   | Product 10001 හැදුවා                                  |
| get-page-2            | The Product list asks for page 2                        | Product list එක page 2 ඉල්ලනවා                        |
| select-offset-20      | Page 2: skip 20, take 20                                | Page 2: 20 ක් මඟ හැරලා 20 ක් ගන්නවා                     |
| rows-offset-20        | Page 2 starts with 9981 again                           | Page 2 ආයෙත් 9981 න් පටන් ගන්නවා                         |
| page-2                | Page 2, one product repeated                            | Page 2, එක product එකක් දෙපාරක්                        |
| get-after-price       | The Product list asks for the page after 4990.00        | Product list එක 4990.00 ට පස්සේ page එක ඉල්ලනවා        |
| select-after-price    | Everything priced above 4990.00                         | 4990.00 ට වඩා මිල වැඩි හැමදේම                          |
| rows-after-price      | Two products at 4990.00 are skipped                     | 4990.00 ට තියෙන products දෙකක් මඟ හැරෙනවා              |
| page-after-price      | Page 2 starts at 5250.00                                | Page 2 පටන් ගන්නේ 5250.00 න්                            |
| get-after-price-id    | The Product list asks for the page after (4990.00, 812) | Product list එක (4990.00, 812) ට පස්සේ page එක ඉල්ලනවා |
| select-after-price-id | Everything after (4990.00, 812)                         | (4990.00, 812) ට පස්සේ හැමදේම                         |
| rows-after-price-id   | Starts with the two products it missed                  | මඟ හැරුණු products දෙකෙන් පටන් ගන්නවා                     |
| page-after-price-id   | Page 2, nothing missed                                  | Page 2, මුකුත් මඟ හැරුණේ නැහැ                            |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                      | සිංහල                         |
| -------------- | ---------------------------- | ---------------------------- |
| read-all       | read 10,000 · sent 10,000    | කියෙව්වා 10,000 · යැව්වා 10,000 |
| big-response   | 4.8 MB · 2.1 s               | 4.8 MB · 2.1 s               |
| janky          | 10,000 cards · janky         | cards 10,000 · හිරවෙනවා       |
| read-20        | read 20 · sent 20            | කියෙව්වා 20 · යැව්වා 20         |
| read-21        | read 21 · sent 20            | කියෙව්වා 21 · යැව්වා 20         |
| showing        | showing × {count}            | පෙන්නනවා × {count}            |
| page-1         | page 1 · OFFSET 0            | page 1 · OFFSET 0            |
| page-3         | page 3 · OFFSET 40           | page 3 · OFFSET 40           |
| page-500       | page 500 · OFFSET 9,980      | page 500 · OFFSET 9,980      |
| read-60        | read 60 · sent 20            | කියෙව්වා 60 · යැව්වා 20         |
| read-10000     | read 10,000 · sent 20 · slow | කියෙව්වා 10,000 · යැව්වා 20     |
| items-1-20     | items 1–20                   | items 1–20                   |
| items-41-60    | items 41–60                  | items 41–60                  |
| items-last     | items 9,981–10,000           | items 9,981–10,000           |
| after          | after {count}                | {count} ට පස්සේ               |
| items-after    | items after {count}          | {count} ට පස්සේ items         |
| last-page      | last page · hasMore false    | අන්තිම page · hasMore false    |
| end-in-view    | end in view · loading        | අග පේනවා · load වෙනවා        |
| pages-shown    | pages × 3 · showing × 60     | pages × 3 · පෙන්නනවා × 60     |
| count-all      | count · read 10,000          | count · කියෙව්වා 10,000        |
| estimate       | estimate · read 1 row        | estimate · row 1 ක් කියෙව්වා    |
| page-of        | page 3 of 500                | 500 න් page 3                 |
| page-about     | page 3 · about 10,000        | page 3 · 10,000 ක් විතර        |
| in-the-dom     | 1,000 cards in the DOM       | DOM එකේ cards 1,000          |
| product-open   | product 9512 open            | product 9512 open            |
| back           | back · same place ✓          | ආපහු · එකම තැන ✓              |
| no-request     | no request sent              | request එකක් යැව්වේ නැහැ       |
| page-one-shown | showing 10000 … 9981         | පෙන්නනවා 10000 … 9981         |
| inserted       | new row 10001                | අලුත් row 10001                |
| added          | added product 10001          | product 10001 එකතු කළා        |
| page-2         | page 2 · OFFSET 20           | page 2 · OFFSET 20           |
| read-40        | read 40 · sent 20            | කියෙව්වා 40 · යැව්වා 20         |
| twice          | item 9981 twice              | item 9981 දෙපාරක්             |
| no-repeats     | no repeats ✓                 | දෙපාරක් එන ඒවා නැහැ ✓         |
| price-page-one | page 1 · up to 4990.00       | page 1 · 4990.00 දක්වා        |
| after-price    | after 4990.00                | 4990.00 ට පස්සේ               |
| after-price-id | after (4990.00, 812)         | (4990.00, 812) ට පස්සේ        |
| skipped        | skipped × 2                  | මඟ හැරුණා × 2                 |
| no-gaps        | no gaps ✓                    | හිඩැස් නැහැ ✓                  |
