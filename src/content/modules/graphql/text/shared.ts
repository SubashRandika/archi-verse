import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the GraphQL module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/graphql.md (approved 2026-12-01).
 */

const HOST = "Host: shop.example";
const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const get = (path: string) => http(`GET ${path} HTTP/1.1`, HOST, "Accept: application/json");
const post = (body: string) =>
  http("POST /graphql HTTP/1.1", HOST, "Content-Type: application/json", "", body);
const ok = (...body: string[]) =>
  http("HTTP/1.1 200 OK", "Content-Type: application/json", "", ...body);

const QUERY =
  '{"query":"query ProductPage($id: ID!) { product(id: $id) { id name price averageRating reviews(first: 10) { id rating text author { id name } } } }","variables":{"id":"1"}}';
const DATA =
  '{"data":{"product":{"id":"1","name":"Trail shoes","price":8900,"averageRating":4.6,"reviews":[{"id":"r9","rating":5,"text":"Great grip","author":{"id":"u4","name":"Ama"}}, …]}}}';
const HASH = "9c1e…";

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: three requests for one page (REST)
  "rest-product": get("/api/products/1"),
  "product-41": ok('{"id":1,"name":"Trail shoes","price":8900,"sku":"TS-1",… 41 fields}'),
  "rest-reviews": get("/api/products/1/reviews?limit=10"),
  "reviews-10": ok('[{"id":"r9","rating":5,"text":"Great grip","authorId":"u4",…}, … 10 reviews]'),
  "rest-users": get("/api/users?ids=u4,u7,u2,…"),
  "users-10": ok('[{"id":"u4","name":"Ama","email":…,"joined":…}, … 10 people]'),
  // Calls from the Shop API to the services
  "load-product": text('Products.get("1")'),
  "product-row": text('{ id: "1", name: "Trail shoes", price: 8900, … }'),
  "load-reviews": text('Reviews.forProduct("1", { first: 10 })'),
  "review-rows": text('[{ id: "r9", rating: 5, authorId: "u4" }, … 10 reviews]'),
  "load-user": text('Users.get("u4")   (one call per review)'),
  "user-row": text('{ id: "u4", name: "Ama" }'),
  "load-users": text('Users.getMany(["u4","u7","u2", … 10 ids])   (one call)'),
  "user-rows": text('[{ id: "u4", name: "Ama" }, … 10 people]'),
  // Step 2: one query shaped like the page
  "gql-query": post(QUERY),
  "gql-data": ok(DATA),
  // Step 3: a schema checks every query
  "gql-typo": post('{"query":"{ product(id: \\"1\\") { name prise } }"}'),
  "gql-invalid": http(
    "HTTP/1.1 400 Bad Request",
    "Content-Type: application/json",
    "",
    '{"errors":[{"message":"Cannot query field \\"prise\\" on type \\"Product\\". Did you mean \\"price\\"?"}]}',
  ),
  // Step 7: mutations and the normalized cache
  "gql-mutation": post(
    '{"query":"mutation AddReview($productId: ID!, $rating: Int!, $text: String!) { addReview(productId: $productId, rating: $rating, text: $text) { review { id rating text } product { id averageRating reviewCount } } }","variables":{"productId":"1","rating":5,"text":"Light and comfy"}}',
  ),
  "save-review": text('Reviews.create({ productId: "1", rating: 5, text: "Light and comfy" })'),
  "review-saved": text('{ id: "r31", averageRating: 4.7, reviewCount: 31 }'),
  "mutation-data": ok(
    '{"data":{"addReview":{"review":{"id":"r31","rating":5,"text":"Light and comfy"},"product":{"id":"1","averageRating":4.7,"reviewCount":31}}}}',
  ),
  "cache-write": text("Product:1 → averageRating: 4.7, reviewCount: 31 (merged)"),
  "cache-read": text("read ProductPage(id: 1) from the cache"),
  "cache-hit": text("Product:1 found → no request needed"),
  // Step 8: persisted queries
  "gql-post": post(QUERY),
  "apq-get": http(
    `GET /graphql?operationName=ProductPage&variables={"id":"1"}&extensions={"persistedQuery":{"version":1,"sha256Hash":"${HASH}"}} HTTP/1.1`,
    HOST,
  ),
  "apq-data": http(
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "Cache-Control: public, max-age=60",
    "",
    DATA,
  ),
  "cdn-hit": http(
    "HTTP/1.1 200 OK",
    "Cache-Control: public, max-age=60",
    "Age: 12",
    "",
    "(the same answer, from the CDN)",
  ),
  // Scenario: one service fails
  "reviews-down": text("Reviews: 503 Service Unavailable"),
  "partial-data": ok(
    '{"data":{"product":{"id":"1","name":"Trail shoes","price":8900,"averageRating":4.6,"reviews":null}},"errors":[{"message":"Reviews unavailable","path":["product","reviews"]}]}',
  ),
  // Scenario: a query that's too deep
  "deep-query": post(
    '{"query":"{ product(id: \\"1\\") { reviews(first: 10) { author { reviews(first: 10) { author { reviews(first: 10) { text } } } } } } }"}',
  ),
  "deep-data": ok('{"data":{"product":{"reviews":[ … 1,110 reviews in all … ]}}}'),
  "depth-error": http(
    "HTTP/1.1 400 Bad Request",
    "Content-Type: application/json",
    "",
    '{"errors":[{"message":"Query depth 7 exceeds the maximum depth of 5"}]}',
  ),
};

/** Code shown in the worked examples (both languages). */
export const exampleCode = {
  rest: [
    "GET /api/products/1                  → 41 fields (the page uses 4)",
    "GET /api/products/1/reviews?limit=10 → 10 reviews with authorId",
    "GET /api/users?ids=u4,u7,…           → 10 names",
  ],
  query: [
    "query ProductPage($id: ID!) {",
    "  product(id: $id) {",
    "    id",
    "    name",
    "    price",
    "    averageRating",
    "    reviews(first: 10) {",
    "      id",
    "      rating",
    "      text",
    "      author { id name }",
    "    }",
    "  }",
    "}",
  ],
  request: [
    "POST /graphql HTTP/1.1",
    "Content-Type: application/json",
    "",
    '{"query":"query ProductPage($id: ID!) { product(id: $id) { … } }","variables":{"id":"1"}}',
  ],
  schema: [
    "type Product {",
    "  id: ID!",
    "  name: String!",
    "  price: Int!",
    "  averageRating: Float",
    "  reviews(first: Int = 10): [Review!]",
    "}",
  ],
  invalid: [
    '{"errors":[{"message":"Cannot query field \\"prise\\" on type \\"Product\\". Did you mean \\"price\\"?"}]}',
  ],
  resolvers: [
    "Query.product(id)  → Products.get(id)",
    "Product.reviews    → Reviews.forProduct(product.id, 10)",
    "Review.author      → Users.get(review.authorId)",
  ],
  nPlusOne: [
    "Reviews.forProduct(1, 10)   ← 1 call",
    'Users.get("u4")             ← 1 call per review',
    'Users.get("u7")',
    "…                           = 1 + 10 = 11 calls",
  ],
  dataloader: [
    "const userLoader = new DataLoader((ids) => users.getMany(ids)); // per request",
    "Review.author = (review) => userLoader.load(review.authorId);",
    '// 10 loads in one tick → users.getMany(["u4","u7",…]) once',
  ],
  mutation: [
    "mutation AddReview($productId: ID!, $rating: Int!, $text: String!) {",
    "  addReview(productId: $productId, rating: $rating, text: $text) {",
    "    review { id rating text }",
    "    product { id averageRating reviewCount }",
    "  }",
    "}",
  ],
  persisted: [
    `GET /graphql?operationName=ProductPage&variables={"id":"1"}&extensions={"persistedQuery":{"version":1,"sha256Hash":"${HASH}"}} HTTP/1.1`,
    "",
    "HTTP/1.1 200 OK",
    "Cache-Control: public, max-age=60",
  ],
  partial: [
    "{",
    '  "data": { "product": { "name": "Trail shoes", "price": 8900, "reviews": null } },',
    '  "errors": [{ "message": "Reviews unavailable", "path": ["product", "reviews"] }]',
    "}",
  ],
  deep: [
    "product(id: 1) {                 # 1",
    "  reviews(first: 10) {           # 2 → 10 reviews",
    "    author {                     # 3",
    "      reviews(first: 10) {       # 4 → 100 reviews",
    "        author {                 # 5",
    "          reviews(first: 10) {   # 6 → 1,000 reviews",
    "            text                 # 7",
  ],
  limits: [
    "depth limit 5        → this query (7 levels) is rejected",
    "GitHub: first/last 1–100 on every connection",
    "GitHub: at most 500,000 nodes per call, 5,000 points per hour",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  rest: { terms: ["over-fetching", "under-fetching"], message: "product-41" },
  "one-query": { terms: ["query", "field", "variables", "fragment"], message: "gql-query" },
  schema: { terms: ["schema", "type", "validation", "introspection"], message: "gql-invalid" },
  resolvers: { terms: ["resolver", "execution"], message: "load-reviews" },
  "n-plus-one": { terms: ["n-plus-one"], message: "load-user" },
  dataloader: { terms: ["dataloader", "batching"], message: "load-users" },
  "mutations-cache": {
    terms: ["mutation", "normalized-cache", "cache-id"],
    message: "mutation-data",
  },
  persisted: { terms: ["persisted-query", "trusted-documents", "cdn"], message: "apq-get" },
  // Scenario: one service fails
  "partial-data": { terms: ["partial-data"], message: "partial-data" },
  // Scenario: a query that's too deep
  "no-limit": { terms: ["depth-limit", "query-cost"], message: "deep-query" },
  "depth-limit": { terms: ["depth-limit", "query-cost"], message: "depth-error" },
};
