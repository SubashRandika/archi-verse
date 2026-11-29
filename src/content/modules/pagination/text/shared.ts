import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Pagination module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/pagination.md (approved 2026-11-29).
 */

const HOST = "Host: api.shop.example";
/** Cursors: a small JSON object in base64url (see Review 7 in the script). */
export const CURSOR = {
  9981: "eyJpZCI6OTk4MX0",
  9961: "eyJpZCI6OTk2MX0",
  9941: "eyJpZCI6OTk0MX0",
  9921: "eyJpZCI6OTkyMX0",
  21: "eyJpZCI6MjF9",
  price: "eyJwcmljZSI6IjQ5OTAuMDAifQ",
  priceId: "eyJwcmljZSI6IjQ5OTAuMDAiLCJpZCI6ODEyfQ",
  next: "eyJwcmljZSI6IjUyNTAuMDAiLCJpZCI6MTQ5MH0",
} as const;

const get = (query: string): MessageCode => ({
  language: "http",
  lines: [`GET /products${query} HTTP/1.1`, HOST],
});
const ok = (...body: string[]): MessageCode => ({
  language: "http",
  lines: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", ...body],
});
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const SELECT = "SELECT id, name, price FROM products";
const items = (from: number, to: number) =>
  `"items":[{"id":${from},"name":"…","price":"…"}, … {"id":${to},…}]`;
const cursorPage = (from: number, to: number, next: string | null) =>
  ok(
    `{${items(from, to)},`,
    next ? ` "next":"${next}","hasMore":true}` : ' "next":null,"hasMore":false}',
  );
const afterId = (id: number) =>
  sql(
    SELECT,
    `WHERE id < ${id}`,
    "ORDER BY id DESC",
    "LIMIT 21;  -- one extra row: is there more?",
  );
const offset = (skip: number) => sql(SELECT, "ORDER BY id DESC", `LIMIT 20 OFFSET ${skip};`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: everything at once
  "get-all": get(""),
  "select-all": sql(SELECT, "ORDER BY id DESC;"),
  "rows-all": text("10,000 rows: 10000 … 1"),
  "all-products": {
    language: "http",
    lines: [
      "HTTP/1.1 200 OK",
      "Content-Type: application/json",
      "Content-Length: 4812733",
      "",
      `{${items(10000, 1)}}`,
    ],
  },
  // Step 2: one page
  "get-first": get("?limit=20"),
  "select-first": sql(SELECT, "ORDER BY id DESC", "LIMIT 20;"),
  "rows-first": text("20 rows: 10000 … 9981"),
  "page-first": cursorPage(10000, 9981, CURSOR[9981]),
  // Steps 3–4: offset pages
  "get-page-1": get("?page=1&limit=20"),
  "select-offset-0": offset(0),
  "rows-offset-0": text("20 rows read, 20 returned: 10000 … 9981"),
  "page-1": ok(`{"page":1,${items(10000, 9981)},"hasMore":true}`),
  "get-page-3": get("?page=3&limit=20"),
  "select-offset-40": offset(40),
  "rows-offset-40": text("60 rows read, 20 returned: 9960 … 9941"),
  "page-3": ok(`{"page":3,${items(9960, 9941)},"hasMore":true}`),
  "get-page-500": get("?page=500&limit=20"),
  "select-offset-9980": offset(9980),
  "rows-offset-9980": text("10,000 rows read, 20 returned: 20 … 1"),
  "page-500": ok(`{"page":500,${items(20, 1)},"hasMore":false}`),
  // Step 5: cursor pages
  "get-after-9941": get(`?limit=20&after=${CURSOR[9941]}`),
  "select-after-9941": afterId(9941),
  "rows-after-9941": text("21 rows read: 9940 … 9920 (the 21st means there is more)"),
  "page-after-9941": cursorPage(9940, 9921, CURSOR[9921]),
  "get-after-21": get(`?limit=20&after=${CURSOR[21]}`),
  "select-after-21": afterId(21),
  "rows-after-21": text("20 rows read: 20 … 1 (no 21st row: this is the last page)"),
  "page-after-21": cursorPage(20, 1, null),
  // Step 6 and the first scenario: the next pages after the first one
  "get-after-9981": get(`?limit=20&after=${CURSOR[9981]}`),
  "select-after-9981": afterId(9981),
  "rows-after-9981": text("21 rows read: 9980 … 9960"),
  "page-after-9981": cursorPage(9980, 9961, CURSOR[9961]),
  "get-after-9961": get(`?limit=20&after=${CURSOR[9961]}`),
  "select-after-9961": afterId(9961),
  "rows-after-9961": text("21 rows read: 9960 … 9940"),
  "page-after-9961": cursorPage(9960, 9941, CURSOR[9941]),
  // Step 7: totals
  "get-page-3-total": get("?page=3&limit=20&total=true"),
  "select-count": sql("SELECT count(*) FROM products;  -- visits every row"),
  "count-result": text("count = 10000"),
  "select-estimate": sql(
    "SELECT reltuples::bigint FROM pg_class",
    "WHERE relname = 'products';  -- the planner's estimate",
  ),
  "estimate-result": text("reltuples = 10000 (an estimate, updated by VACUUM and ANALYZE)"),
  "page-3-total": ok(`{"page":3,"total":10000,${items(9960, 9941)}}`),
  "page-3-estimate": ok(`{"page":3,"totalEstimate":10000,${items(9960, 9941)}}`),
  // Scenario: a product arrives mid-scroll
  "post-product": {
    language: "http",
    lines: [
      "POST /products HTTP/1.1",
      HOST,
      "Content-Type: application/json",
      "",
      '{"name":"Glass teapot","price":"3450.00"}',
    ],
  },
  "insert-product": sql(
    "INSERT INTO products (name, price)",
    "VALUES ('Glass teapot', 3450.00)",
    "RETURNING id;",
  ),
  "inserted-row": text("id = 10001"),
  "product-created": {
    language: "http",
    lines: ["HTTP/1.1 201 Created", "Location: /products/10001"],
  },
  "get-page-2": get("?page=2&limit=20"),
  "select-offset-20": offset(20),
  "rows-offset-20": text("40 rows read, 20 returned: 9981 … 9962 (9981 again)"),
  "page-2": ok(`{"page":2,${items(9981, 9962)},"hasMore":true}`),
  // Scenario: sorting by price
  "get-after-price": get(`?sort=price&limit=20&after=${CURSOR.price}`),
  "select-after-price": sql(SELECT, "WHERE price > 4990.00", "ORDER BY price", "LIMIT 21;"),
  "rows-after-price": text("starts at 5250.00: products 815 and 990 (also 4990.00) are skipped"),
  "page-after-price": ok(`{"items":[{"id":1490,"price":"5250.00"}, …],"hasMore":true}`),
  "get-after-price-id": get(`?sort=price&limit=20&after=${CURSOR.priceId}`),
  "select-after-price-id": sql(
    SELECT,
    "WHERE (price, id) > (4990.00, 812)",
    "ORDER BY price, id",
    "LIMIT 21;",
  ),
  "rows-after-price-id": text("starts with 815 and 990 (4990.00), then 1490 (5250.00) …"),
  "page-after-price-id": ok(
    `{"items":[{"id":815,"price":"4990.00"},{"id":990,"price":"4990.00"}, …],`,
    ` "next":"${CURSOR.next}","hasMore":true}`,
  ),
};

/** Code used in the worked examples (not inspectable messages). */
export const exampleCode = {
  sizes: [
    "GET /products            10,000 items   4.8 MB   2.1 s   10,000 cards rendered",
    "GET /products?limit=20       20 items   9.6 KB   40 ms       20 cards rendered",
  ],
  firstPage: [SELECT, "ORDER BY id DESC", "LIMIT 20;"],
  offsetPage: [SELECT, "ORDER BY id DESC", "LIMIT 20 OFFSET 40;   -- page 3"],
  deepTimings: [
    "page   OFFSET   rows read   time",
    "1          0          20     3 ms",
    "50       980       1,000    14 ms",
    "500    9,980      10,000   120 ms   (illustrative)",
  ],
  cursorPage: [
    `-- after=${CURSOR[9941]}  →  {"id":9941}`,
    SELECT,
    "WHERE id < 9941",
    "ORDER BY id DESC",
    "LIMIT 21;   -- one extra row tells us whether there is a next page",
  ],
  infinite: [
    "const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({",
    '  queryKey: ["products"],',
    "  queryFn: ({ pageParam }) => getProducts({ after: pageParam }),",
    "  initialPageParam: undefined as string | undefined,",
    "  getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.next : undefined),",
    "});",
    "// An IntersectionObserver on the last row calls fetchNextPage() when it scrolls into view.",
  ],
  counts: [
    "SELECT count(*) FROM products;                              -- exact: visits every row",
    "SELECT reltuples FROM pg_class WHERE relname = 'products';  -- estimate: one row",
  ],
  urls: [
    "/products                        → the first page",
    `/products?after=${CURSOR[9981]}  → the page after product 9981 (shareable, reloadable)`,
  ],
  shifted: [
    "page 1 (OFFSET 0):  10000 … 9981",
    "insert 10001",
    "page 2 (OFFSET 20): 9981 … 9962   ← 9981 again",
  ],
  steady: ["SELECT … WHERE id < 9981 ORDER BY id DESC LIMIT 21;  -- 9980 … 9961"],
  ties: [
    "SELECT … WHERE price > 4990.00 ORDER BY price LIMIT 21;",
    "-- skips the other products at 4990.00",
  ],
  tieBreaker: [
    "SELECT … WHERE (price, id) > (4990.00, 812)",
    "ORDER BY price, id",
    "LIMIT 21;   -- with an index on (price, id)",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "everything-at-once": { terms: ["collection", "payload-size"], message: "all-products" },
  "one-page": { terms: ["page-size", "stable-order"], message: "page-first" },
  "offset-pages": { terms: ["offset-pagination"], message: "select-offset-40" },
  "deep-pages": { terms: ["deep-pagination", "offset-pagination"], message: "select-offset-9980" },
  "cursor-pages": {
    terms: ["cursor-pagination", "keyset", "opaque-cursor"],
    message: "select-after-9941",
  },
  "infinite-scroll": {
    terms: ["infinite-scroll", "intersection-observer", "sentinel"],
    message: "page-after-9981",
  },
  totals: { terms: ["total-count", "count-estimate"], message: "select-count" },
  "coming-back": {
    terms: ["scroll-restoration", "url-state", "virtualization"],
    message: "page-after-9981",
  },
  // Scenario: a product arrives mid-scroll
  "offset-repeats": { terms: ["offset-pagination"], message: "rows-offset-20" },
  "cursor-steady": { terms: ["cursor-pagination", "keyset"], message: "select-after-9981" },
  // Scenario: sorting by price
  "ties-skipped": { terms: ["keyset", "tie-breaker"], message: "rows-after-price" },
  "tie-breaker": { terms: ["tie-breaker", "stable-order"], message: "select-after-price-id" },
};
