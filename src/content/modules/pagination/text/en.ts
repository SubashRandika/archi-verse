import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** Pagination module, English. SERVER ONLY. */

const page = (label: string) => ({
  [`get-${label}`]: `The Product list asks for ${label.replace(/-/g, " ")}`,
});

export const en: LocaleText = {
  chapters: {
    "why-pages": "Why pages",
    "offset-vs-cursor": "Offset vs cursor",
    "front-end": "In the front end",
  },
  scenarios: {
    "mid-scroll": {
      title: "A product arrives mid-scroll",
      summary:
        "The admin adds a product while the shopper scrolls. The next offset page repeats an item; the next cursor page doesn't.",
    },
    "by-price": {
      title: "Sorting by price",
      summary:
        "A cursor that holds only the price skips the products that share it. Adding the id as a tie-breaker fixes it.",
    },
  },
  steps: enSteps,
  messages: {
    "get-all": "The Product list asks for every product",
    "select-all": "The API reads the whole table",
    "rows-all": "All 10,000 rows",
    "all-products": "Every product in one response",
    "get-first": "The Product list asks for the first 20",
    "select-first": "The API reads 20 rows",
    "rows-first": "The first 20 rows",
    "page-first": "The first page, with the next cursor",
    ...page("page-1"),
    "select-offset-0": "Page 1: skip 0, take 20",
    "rows-offset-0": "20 rows read, 20 sent",
    "page-1": "Page 1",
    ...page("page-3"),
    "select-offset-40": "Page 3: skip 40, take 20",
    "rows-offset-40": "60 rows read, 20 sent",
    "page-3": "Page 3",
    ...page("page-500"),
    "select-offset-9980": "Page 500: skip 9,980, take 20",
    "rows-offset-9980": "10,000 rows read, 20 sent",
    "page-500": "Page 500",
    "get-after-9941": "The Product list asks for the page after product 9941",
    "select-after-9941": "The 21 rows after product 9941",
    "rows-after-9941": "21 rows read: there is more",
    "page-after-9941": "The page after 9941, with the next cursor",
    "get-after-21": "The Product list asks for the page after product 21",
    "select-after-21": "The 21 rows after product 21",
    "rows-after-21": "Only 20 rows: the last page",
    "page-after-21": "The last page: no next cursor",
    "get-after-9981": "The Product list asks for the next page",
    "select-after-9981": "The 21 rows after product 9981",
    "rows-after-9981": "Products 9980 to 9960",
    "page-after-9981": "The next page, with its cursor",
    "get-after-9961": "The Product list asks for the page after that",
    "select-after-9961": "The 21 rows after product 9961",
    "rows-after-9961": "Products 9960 to 9940",
    "page-after-9961": "The page after that, with its cursor",
    "get-page-3-total": "The Product list asks for page 3 and the total",
    "select-count": "Counting every product",
    "count-result": "The exact count",
    "select-estimate": "Reading the planner's estimate",
    "estimate-result": "The estimated count",
    "page-3-total": "Page 3 with the exact total",
    "page-3-estimate": "Page 3 with an estimated total",
    "post-product": "The Shop admin adds a product",
    "insert-product": "The API saves the new product",
    "inserted-row": "Product 10001 is saved",
    "product-created": "Product 10001 created",
    "get-page-2": "The Product list asks for page 2",
    "select-offset-20": "Page 2: skip 20, take 20",
    "rows-offset-20": "Page 2 starts with 9981 again",
    "page-2": "Page 2, one product repeated",
    "get-after-price": "The Product list asks for the page after 4990.00",
    "select-after-price": "Everything priced above 4990.00",
    "rows-after-price": "Two products at 4990.00 are skipped",
    "page-after-price": "Page 2 starts at 5250.00",
    "get-after-price-id": "The Product list asks for the page after (4990.00, 812)",
    "select-after-price-id": "Everything after (4990.00, 812)",
    "rows-after-price-id": "Starts with the two products it missed",
    "page-after-price-id": "Page 2, nothing missed",
  },
  components: {
    "product-list": {
      name: "Product list",
      kind: "UI component",
      beginner: {
        summary: "The list of things you scroll through in the shop.",
        analogy: "Like a catalogue you read one page at a time.",
        jobs: ["Asks for the next page when you reach the bottom", "Remembers where you were"],
      },
      advanced: {
        summary:
          "Asks for pages with useInfiniteQuery and an IntersectionObserver, keeps them in the cache, and keeps the position in the URL.",
        howItWorks:
          "A sentinel element after the last row is watched by an IntersectionObserver. When it scrolls into view, fetchNextPage() asks for the page after the last cursor. The pages stay in TanStack Query's cache, so Back shows them at once.",
        responsibilities: [
          "Ask for one page at a time",
          "Pass the cursor back unchanged",
          "Keep the scroll position and the URL in step",
        ],
        inputs: ["Pages of products with the next cursor"],
        outputs: ["GET /products?limit=20&after=…"],
        technologies: ["TanStack Query", "IntersectionObserver", "A virtualization library"],
        examples: ["showing × 60", "back · same place ✓"],
        advantages: ["Fast first page", "Little memory per page"],
        limitations: [
          "Very long lists still need virtualization",
          "No “jump to page 37” with cursors",
        ],
      },
      talksTo: ["API"],
    },
    api: {
      name: "API",
      kind: "Backend service",
      beginner: {
        summary: "The helper who fetches one page of the catalogue at a time.",
        analogy: "Like a shop assistant who brings you one shelf of toys, not the whole store.",
        jobs: ["Fetches one page", "Says where the next page starts"],
      },
      advanced: {
        summary:
          "Turns page into OFFSET or decodes the after cursor, asks for one extra row to set hasMore, and encodes the next cursor.",
        howItWorks:
          "For offset pages it runs LIMIT 20 OFFSET (page − 1) × 20. For cursor pages it decodes the base64url cursor, runs WHERE id < last ORDER BY id DESC LIMIT 21, sends 20 rows, and sets hasMore from the 21st.",
        responsibilities: [
          "Cap the page size",
          "Always sort in a unique, stable order",
          "Encode and decode opaque cursors",
        ],
        inputs: ["GET /products with page or after", "POST /products from the admin"],
        outputs: ["A page of items, next and hasMore", "SQL to the Products DB"],
        technologies: ["Any web framework", "Relay-style connections in GraphQL"],
        examples: ["page 3 · OFFSET 40", "after 9941"],
        advantages: ["Every page costs the same with cursors"],
        limitations: ["Totals cost a full count", "Offsets shift when data changes"],
      },
      talksTo: ["Product list", "Products DB", "Shop admin"],
    },
    "products-db": {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "The shelves with every product on them.",
        analogy: "Like the store room behind the shop.",
        jobs: ["Finds the products for one page", "Counts them when asked"],
      },
      advanced: {
        summary:
          "PostgreSQL. An index on id (and on (price, id)) lets cursor pages seek straight to the right place; OFFSET still computes every skipped row.",
        howItWorks:
          "For OFFSET n it produces the first n rows and throws them away. For a keyset condition like id < 9941 it seeks in the index and reads only the rows it returns.",
        responsibilities: ["Return rows in a stable order", "Use the index for keyset pages"],
        inputs: ["SELECT … LIMIT … OFFSET …", "SELECT … WHERE id < … LIMIT 21"],
        outputs: ["Rows", "Counts and estimates"],
        technologies: ["PostgreSQL", "B-tree indexes"],
        examples: ["read 60 · sent 20", "read 10,000 · sent 20 · slow"],
        advantages: ["Keyset pages stay fast at any depth"],
        limitations: ["Large OFFSETs and exact counts read every row"],
      },
      talksTo: ["API"],
    },
    admin: {
      name: "Shop admin",
      kind: "Client",
      beginner: {
        summary: "The person who puts new toys on the shelves.",
        analogy: "Like someone stocking the shelves while you're still shopping.",
        jobs: ["Adds and removes products"],
      },
      advanced: {
        summary:
          "Adds and removes products through POST and DELETE /products while shoppers are paging, which is what shifts offset pages.",
        howItWorks:
          "Sends POST /products to the API, which inserts the row. Every product after it moves one position down, so an OFFSET-based next page repeats an item.",
        responsibilities: ["Keep the catalogue up to date"],
        inputs: ["The admin screens"],
        outputs: ["POST /products", "DELETE /products/{id}"],
        technologies: ["An admin web app"],
        examples: ["added product 10001"],
        advantages: ["New products show up right away"],
        limitations: ["Shifts offset pages for everyone mid-scroll"],
      },
      talksTo: ["API"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  // Counters read "× n", so they are right for 1 as well.
  badges: {
    "read-all": "read 10,000 · sent 10,000",
    "big-response": "4.8 MB · 2.1 s",
    janky: "10,000 cards · janky",
    "read-20": "read 20 · sent 20",
    "read-21": "read 21 · sent 20",
    showing: "showing × {count}",
    "page-1": "page 1 · OFFSET 0",
    "page-3": "page 3 · OFFSET 40",
    "page-500": "page 500 · OFFSET 9,980",
    "read-60": "read 60 · sent 20",
    "read-10000": "read 10,000 · sent 20 · slow",
    "items-1-20": "items 1–20",
    "items-41-60": "items 41–60",
    "items-last": "items 9,981–10,000",
    after: "after {count}",
    "items-after": "items after {count}",
    "last-page": "last page · hasMore false",
    "end-in-view": "end in view · loading",
    "pages-shown": "pages × 3 · showing × 60",
    "count-all": "count · read 10,000",
    estimate: "estimate · read 1 row",
    "page-of": "page 3 of 500",
    "page-about": "page 3 · about 10,000",
    "in-the-dom": "1,000 cards in the DOM",
    "product-open": "product 9512 open",
    back: "back · same place ✓",
    "no-request": "no request sent",
    "page-one-shown": "showing 10000 … 9981",
    inserted: "new row 10001",
    added: "added product 10001",
    "page-2": "page 2 · OFFSET 20",
    "read-40": "read 40 · sent 20",
    twice: "item 9981 twice",
    "no-repeats": "no repeats ✓",
    "price-page-one": "page 1 · up to 4990.00",
    "after-price": "after 4990.00",
    "after-price-id": "after (4990.00, 812)",
    skipped: "skipped × 2",
    "no-gaps": "no gaps ✓",
  },
  glossary: {
    collection: {
      term: "Collection",
      definition: "A list resource, such as /products, that can grow without limit.",
    },
    "payload-size": {
      term: "Payload size",
      definition: "How many bytes a response carries; it sets the download and parsing time.",
    },
    "page-size": {
      term: "Page size",
      definition:
        "How many items one page holds (limit or per_page); APIs usually cap it, often at 100.",
    },
    "stable-order": {
      term: "Stable order",
      definition:
        "An ORDER BY that puts the rows in one unique order, so pages never overlap or shuffle.",
    },
    "offset-pagination": {
      term: "Offset pagination",
      definition: "Asking for a page by how many items to skip: LIMIT 20 OFFSET 40 is page 3.",
    },
    "deep-pagination": {
      term: "Deep pagination",
      definition:
        "Asking for pages far from the start; with offsets the database reads every skipped row.",
    },
    "cursor-pagination": {
      term: "Cursor pagination",
      definition:
        "Asking for the items after a marker (the cursor) that the previous page returned.",
    },
    keyset: {
      term: "Keyset",
      definition:
        "The sort columns a cursor holds (such as id, or price and id), used in a WHERE condition that the index can seek to.",
    },
    "opaque-cursor": {
      term: "Opaque cursor",
      definition:
        "A cursor the client passes back unchanged without reading it; only the server knows what is inside.",
    },
    "infinite-scroll": {
      term: "Infinite scroll",
      definition: "Loading the next page by itself when the user reaches the end of the list.",
    },
    "intersection-observer": {
      term: "Intersection Observer",
      definition:
        "A browser API that reports when an element enters or leaves the viewport, without a scroll listener.",
    },
    sentinel: {
      term: "Sentinel",
      definition: "An element after the last row; when it scrolls into view, the next page loads.",
    },
    "total-count": {
      term: "Total count",
      definition: "The exact number of matching items; it costs a scan of every matching row.",
    },
    "count-estimate": {
      term: "Count estimate",
      definition:
        "An approximate total, such as PostgreSQL's pg_class.reltuples, that costs almost nothing to read.",
    },
    "scroll-restoration": {
      term: "Scroll restoration",
      definition:
        "Putting the user back at the same scroll position when they come back to a page.",
    },
    "url-state": {
      term: "URL state",
      definition:
        "Keeping the position (a page or a cursor) in the URL, so a reload or a shared link opens the same place.",
    },
    virtualization: {
      term: "Virtualization",
      definition: "Rendering only the rows on screen, however long the list is.",
    },
    "tie-breaker": {
      term: "Tie-breaker",
      definition:
        "A unique column added to the sort (such as id after price), so every item has its own position.",
    },
  },
};
