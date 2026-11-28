import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Request Deduplication module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/request-deduplication.md (approved 2026-11-28).
 */

const getMe = (language: "en" | "si"): string[] => [
  "GET /me HTTP/1.1",
  "Host: api.shop.example",
  "Accept: application/json",
  `Accept-Language: ${language}`,
];

const me = (language: "en" | "si", headers: string[] = []): string[] => [
  "HTTP/1.1 200 OK",
  "Content-Type: application/json",
  `Content-Language: ${language}`,
  "Vary: Accept-Language",
  ...headers,
  "",
  `{"name":"Nimal","cart":[{"id":42,"name":"${language === "en" ? "Tea kettle" : "තේ කේතලය"}"}],"points":1250}`,
];

const selectMe = (language: "en" | "si"): string[] => [
  "SELECT u.name, u.points, p.id, t.name",
  "FROM users u",
  "JOIN cart_items c ON c.user_id = u.id",
  "JOIN products p ON p.id = c.product_id",
  `JOIN product_names t ON t.product_id = p.id AND t.language = '${language}'`,
  "WHERE u.id = 7;",
];

const UNAVAILABLE = [
  "HTTP/1.1 503 Service Unavailable",
  "Content-Type: application/json",
  "Retry-After: 1",
  "",
  '{"error":"service_unavailable"}',
];

export const messages: Readonly<Record<string, MessageCode>> = {
  // Chapters 1–2: the account page asks for /me.
  "get-me": { language: "http", lines: getMe("en") },
  "select-me": { language: "sql", lines: selectMe("en") },
  "me-row": { language: "text", lines: ["1 row: Nimal, 1250 points, cart [42 Tea kettle]"] },
  "me-ok": { language: "http", lines: me("en") },
  "cache-hit": {
    language: "text",
    lines: [
      "key ['me']  fetched 10 s ago, staleTime 30 s → fresh",
      "answered from the cache: no request",
    ],
  },
  "add-to-cart": {
    language: "http",
    lines: [
      "POST /cart/items HTTP/1.1",
      "Host: api.shop.example",
      "Content-Type: application/json",
      "",
      '{"productId":42,"quantity":1}',
    ],
  },
  "insert-cart-item": {
    language: "sql",
    lines: ["INSERT INTO cart_items (user_id, product_id, quantity)", "VALUES (7, 42, 1);"],
  },
  "cart-item-row": { language: "text", lines: ["1 row inserted: another tea kettle in the cart"] },
  "item-added": {
    language: "http",
    lines: [
      "HTTP/1.1 201 Created",
      "Content-Type: application/json",
      "",
      '{"cartItems":2,"productId":42}',
    ],
  },
  unavailable: { language: "http", lines: UNAVAILABLE },

  // Scenario: too broad a key.
  "get-me-si": { language: "http", lines: getMe("si") },
  "select-me-si": { language: "sql", lines: selectMe("si") },
  "me-row-si": { language: "text", lines: ["1 row: Nimal, 1250 points, cart [42 තේ කේතලය]"] },
  "me-ok-si": { language: "http", lines: me("si") },

  // Chapter 3: the crowd asks for product 42.
  "get-product": {
    language: "http",
    lines: ["GET /products/42 HTTP/1.1", "Host: api.shop.example", "Accept: application/json"],
  },
  "cache-get": {
    language: "text",
    lines: ["GET product:42", "(nil): the 60 s entry expired → miss"],
  },
  "select-product": {
    language: "sql",
    lines: ["SELECT id, name, price, stock", "FROM products", "WHERE id = 42;"],
  },
  "product-row": {
    language: "text",
    lines: ["1 row: 42, Tea kettle, 4,990.00 LKR, 318 in stock"],
  },
  "cache-set": {
    language: "text",
    lines: ['SET product:42 \'{"id":42,"name":"Tea kettle",…}\' EX 60', "OK"],
  },
  "product-ok": {
    language: "http",
    lines: [
      "HTTP/1.1 200 OK",
      "Content-Type: application/json",
      "Cache-Control: public, max-age=60",
      "",
      '{"id":42,"name":"Tea kettle","price":"4990.00","stock":318}',
    ],
  },
  "db-timeout": {
    language: "text",
    lines: ["ERROR: canceling statement due to statement timeout", "(the one shared query failed)"],
  },
  "product-unavailable": { language: "http", lines: UNAVAILABLE },
};

/** Code used in the worked examples (not inspectable messages). */
export const exampleCode = {
  networkPanel: [
    "Name   Method  Status  Initiator            Time",
    "me     GET     200     Header.tsx:12        182 ms",
    "me     GET     200     CartBadge.tsx:9      190 ms",
    "me     GET     200     AccountMenu.tsx:15   201 ms",
  ],
  effectFetch: [
    "function Header() {",
    "  const [me, setMe] = useState<Me>();",
    "  useEffect(() => {",
    '    fetch("/api/me").then((r) => r.json()).then(setMe); // runs twice under StrictMode',
    "  }, []);",
    "  return <header>Hi, {me?.name}</header>;",
    "}",
  ],
  useMe: [
    "const useMe = () =>",
    '  useQuery({ queryKey: ["me"], queryFn: () => fetch("/api/me").then((r) => r.json()) });',
    "// Header, CartBadge and AccountMenu all call useMe(): one request.",
  ],
  dedupedFetch: [
    "const inFlight = new Map<string, Promise<unknown>>();",
    "",
    "export function dedupedFetch<T>(url: string): Promise<T> {",
    "  const existing = inFlight.get(url);",
    "  if (existing) return existing as Promise<T>;",
    "  const request = fetch(url)",
    "    .then((response) => {",
    "      if (!response.ok) throw new Error(`HTTP ${response.status}`);",
    "      return response.json() as Promise<T>;",
    "    })",
    "    .finally(() => inFlight.delete(url));",
    "  inFlight.set(url, request);",
    "  return request;",
    "}",
  ],
  staleTime: [
    'useQuery({ queryKey: ["me"], queryFn: getMe, staleTime: 30_000 });',
    "// 0 s   three components → 1 request",
    "// 10 s  menu reopens     → cached, no request",
    "// 40 s  menu reopens     → stale: 1 request",
  ],
  fullKey: [
    "const { locale } = useLocale();",
    "useQuery({",
    '  queryKey: ["me", locale],',
    "  queryFn: () =>",
    '    fetch("/api/me", { headers: { "Accept-Language": locale } }).then((r) => r.json()),',
    "});",
  ],
  dbLog: [
    "12:00:00.004  SELECT * FROM products WHERE id = 42   (shopper B)",
    "12:00:00.005  SELECT * FROM products WHERE id = 42   (shopper C)",
    "…  98 more  …",
    "12:00:00.911  SELECT * FROM products WHERE id = 42   p95: 840 ms",
  ],
  singleflight: [
    "var group singleflight.Group",
    "",
    "func product(id string) (Product, error) {",
    '    v, err, _ := group.Do("product:"+id, func() (any, error) {',
    "        p, err := db.LoadProduct(context.Background(), id)",
    "        if err == nil {",
    '            cache.Set("product:"+id, p, 60*time.Second)',
    "        }",
    "        return p, err",
    "    })",
    "    if err != nil {",
    "        return Product{}, err",
    "    }",
    "    return v.(Product), nil",
    "}",
  ],
  cancelling: [
    "useQuery({",
    '  queryKey: ["me", locale],',
    '  queryFn: ({ signal }) => fetch("/api/me", { signal }).then((r) => r.json()),',
    "});",
    "// AccountMenu unmounts → Header and CartBadge still observe → the fetch continues",
    "// all three unmount     → no observers → the signal aborts the fetch",
  ],
  sharedError: ["GET /me  →  503 Service Unavailable   (1 request, 3 components in error)"],
  retryOnce: [
    'useQuery({ queryKey: ["me", locale], queryFn: getMe, retry: 1 });',
    "// 1st attempt → 503;  retry after ~1 s → 200;  2 requests in all, 3 components served",
  ],
  broadKey: [
    'useQuery({ queryKey: ["me"], queryFn: () => getMe(locale) }); // locale missing from the key',
  ],
  fixedKey: ['useQuery({ queryKey: ["me", locale], queryFn: () => getMe(locale) });'],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "three-requests": { terms: ["duplicate-request", "network-panel"], message: "get-me" },
  "why-it-happens": { terms: ["strict-mode", "colocated-fetching"], message: "get-me" },
  "one-in-flight": {
    terms: ["request-deduplication", "in-flight-request", "query-key", "shared-promise"],
    message: "get-me",
  },
  "dedup-vs-cache": {
    terms: ["cache", "stale-time", "deduping-interval", "request-memoization"],
    message: "cache-hit",
  },
  "safe-to-share": { terms: ["safe-methods", "mutation", "cache-key"], message: "add-to-cart" },
  stampede: { terms: ["cache-stampede", "thundering-herd"], message: "select-product" },
  coalescing: {
    terms: ["request-coalescing", "singleflight", "cache-lock", "request-collapsing"],
    message: "select-product",
  },
  "errors-cancelling": {
    terms: ["shared-failure", "reference-counting", "abort-signal"],
    message: "db-timeout",
  },
  // Scenario: the shared request fails
  "one-failure": { terms: ["shared-failure"], message: "unavailable" },
  "one-retry": { terms: ["shared-failure", "in-flight-request"], message: "get-me" },
  // Scenario: too broad a key
  "wrong-language": { terms: ["cache-key", "query-key"], message: "get-me-si" },
  "language-in-key": { terms: ["cache-key"], message: "get-me-si" },
};
