import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Pagination module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/pagination.md (approved 2026-11-29).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Why pages --------------------------------------------------------------
  "everything-at-once": step(
    "Everything at once",
    "The Product list asks for every product. The Products DB reads all 10,000 rows, a huge, slow answer comes back (“4.8 MB · 2.1 s”), and the list struggles to draw it (“10,000 cards · janky”).",
    {
      body: [
        p(
          "You ask for the toy catalogue, and someone drops the whole shop’s catalogue on you, every page at once. It’s too heavy to carry, and you only wanted to look at the first page.",
        ),
      ],
      example: [
        p("Asking a waiter for the menu and getting every dish the kitchen has ever made."),
      ],
    },
    {
      body: [
        p(
          "Returning a whole collection costs at every layer: the database reads and serializes every row, the response takes long to transfer and parse, and the browser builds a DOM node per item.",
        ),
        p(
          "It also gets worse as the data grows: an API that is fine with 200 products fails with 200,000.",
        ),
      ],
      example: [code("text", "The whole catalogue vs one page", exampleCode.sizes)],
    },
  ),

  "one-page": step(
    "One page at a time",
    "The Product list asks for 20 products. The Products DB reads 20 rows (“read 20 · sent 20”) and the list shows them (“showing × 20”). The answer says what to ask for next.",
    {
      body: [
        p(
          "Now you get one page of the catalogue. When you’ve looked at it, you ask for the next one.",
        ),
      ],
      example: [
        p("A book you read one page at a time, not all the pages spread out on the floor."),
      ],
    },
    {
      body: [
        p(
          "A page has a size (limit) and a way to ask for the next one. The response says whether there is more (hasMore, or a next link), so the client never has to guess.",
        ),
        p(
          "The query needs an ORDER BY that gives one unique order. PostgreSQL warns that without one, LIMIT returns “an unpredictable subset of the query’s rows”, and pages can overlap.",
        ),
        p(
          "APIs cap the page size: GitHub’s per_page is at most 100 for most endpoints, and Stripe’s limit ranges from 1 to 100, with a default of 10.",
        ),
      ],
      example: [code("sql", "The first page", exampleCode.firstPage)],
    },
  ),

  // ----- Chapter 2: Offset vs cursor -------------------------------------------------------
  "offset-pages": step(
    "Offset pages",
    "The list asks for page 3. The API turns it into OFFSET 40 LIMIT 20 (“page 3 · OFFSET 40”); the Products DB reads 60 rows and sends 20 (“read 60 · sent 20”); the list shows “items 41–60”.",
    {
      body: [
        p(
          "To find page 3, the helper counts from the start of the catalogue: page 1, page 2, then gives you page 3.",
        ),
      ],
      example: [p("“Skip the first 40 people in the queue and talk to the next 20.”")],
    },
    {
      body: [
        p(
          "Offset pagination turns a page number into a number of rows to skip: OFFSET (page − 1) × limit. It is simple, works with any sort order, and lets the user jump straight to page 37.",
        ),
        p(
          "Its two weaknesses come next: deep pages are slow, and pages shift when rows are added or removed (the scenario).",
        ),
      ],
      example: [code("sql", "Page 3", exampleCode.offsetPage)],
    },
  ),

  "deep-pages": step(
    "Deep pages get slow",
    "Page 1 is quick (“read 20 · sent 20”). Then the list jumps to page 500: the Products DB reads almost the whole table to send 20 rows (“read 10,000 · sent 20 · slow”).",
    {
      body: [
        p(
          "To find page 500, the helper still counts every page from the start: 1, 2, 3 … 499. That takes a long time, just to give you one page.",
        ),
      ],
      example: [p("Finding the 500th house on a street by walking past all 499 before it.")],
    },
    {
      body: [
        p(
          "The database can’t jump to row 9,981: it produces every row before it and throws them away. PostgreSQL’s docs say it directly: the rows skipped by an OFFSET “still have to be computed inside the server; therefore a large OFFSET might be inefficient.”",
        ),
        p(
          "The cost grows with the page number, so the deepest pages, often the ones crawlers and bots ask for, are the most expensive.",
        ),
      ],
      example: [code("text", "Illustrative timings on the same table", exampleCode.deepTimings)],
    },
  ),

  "cursor-pages": step(
    "Cursor pages",
    "The list asks for the page after product 9941 with a cursor. The Products DB seeks straight there and reads only 21 rows (“read 21 · sent 20”), and the page after product 21, at the very end, costs the same.",
    {
      body: [
        p(
          "Now the helper puts a bookmark where you stopped. Next time, they open the catalogue right at the bookmark, no counting needed.",
        ),
      ],
      example: [
        p("A bookmark in a book, instead of counting the pages from the start every time."),
      ],
    },
    {
      body: [
        p(
          "Cursor (keyset) pagination remembers the last item seen and asks for the items after it. With an index on the sort key, the database seeks straight there, so every page costs the same.",
        ),
        p(
          'The cursor is opaque: the server encodes what it needs (here {"id":9941} in base64url) and the client only passes it back. The Relay connection spec says the same: a cursor is an opaque string. That leaves the server free to change what’s inside.',
        ),
        p(
          "Asking for 21 rows and sending 20 tells the server whether there is a next page, without counting.",
        ),
        p(
          "The trade-off: no “jump to page 37”, only next and previous. Stripe (starting_after, ending_before, has_more) and GitHub’s before/after endpoints work this way.",
        ),
      ],
      example: [code("sql", "The page after product 9941", exampleCode.cursorPage)],
    },
  ),

  // ----- Chapter 3: In the front end -------------------------------------------------------
  "infinite-scroll": step(
    "Infinite scroll",
    "The end of the list comes into view (“end in view · loading”), so the list asks for the next page with the last cursor. It happens again, and three pages are on screen (“pages × 3 · showing × 60”).",
    {
      body: [
        p(
          "When you reach the bottom of the page, the next page appears by itself, so you can keep looking without pressing anything.",
        ),
      ],
      example: [p("The conveyor belt at a sushi restaurant that keeps bringing more plates.")],
    },
    {
      body: [
        p(
          "An IntersectionObserver watches a sentinel element after the last row; when it enters the viewport, the list fetches the next page. MDN lists infinite scrolling as one of its main uses, and it doesn’t run code on every scroll event the way a scroll listener does.",
        ),
        p(
          "TanStack Query’s useInfiniteQuery keeps the pages: initialPageParam is where to start, getNextPageParam reads the next cursor from the last page (no next page when it returns undefined or null), fetchNextPage loads it, and hasNextPage and isFetchingNextPage drive the UI.",
        ),
        p(
          "When the data goes stale, it refetches the pages one after another from the first, so stale cursors don’t cause duplicates or gaps.",
        ),
      ],
      example: [code("text", "useInfiniteQuery with a cursor", exampleCode.infinite)],
    },
  ),

  totals: step(
    "Totals and page numbers",
    "To show “page 3 of 500”, the API first counts every product (“count · read 10,000”). Then the cheaper way: it reads the planner’s estimate (“estimate · read 1 row”) and the list shows “page 3 · about 10,000”.",
    {
      body: [
        p(
          "To say “page 3 of 500”, the helper has to count every product in the shop, every single time you ask. Often “there are lots more” is enough.",
        ),
      ],
      example: [p("Counting every grain in a bag of rice just to say “it’s a big bag”.")],
    },
    {
      body: [
        p(
          "count(*) has to visit every matching row (PostgreSQL keeps no stored row count), so an exact total costs as much as reading the whole result. The choices:",
        ),
        list(
          ["Exact", "fine for small or heavily filtered results."],
          [
            "Estimated",
            "pg_class.reltuples is “only an estimate used by the planner”, updated by VACUUM and ANALYZE: show “about 10,000”.",
          ],
          ["Capped", "count up to 1,000 and show “1,000+”."],
          ["None", "“Load more” and infinite scroll don’t need a total at all."],
        ),
        p(
          "Numbered pages need offsets (or a cursor per page), so they suit admin tables and search results that people jump around in. Feeds and catalogues are better served by cursors.",
        ),
      ],
      example: [code("sql", "Exact vs estimated", exampleCode.counts)],
    },
  ),

  "coming-back": step(
    "Long lists and coming back",
    "The shopper has scrolled 50 pages (“1,000 cards in the DOM”). They open a product, then press Back: the list returns at the same place, straight from the cache (“back · same place ✓”), and no request is sent.",
    {
      body: [
        p(
          "You looked at lots of toys, then went to see one up close. When you come back, the list is still open at the same toy, so you don’t have to start again from the top.",
        ),
      ],
      example: [p("A bookmark that stays in the book when you put it down.")],
    },
    {
      body: [
        p("Long lists need care in three places:"),
        list(
          [
            "Memory and rendering",
            "1,000 cards are 1,000 DOM subtrees. Virtualization renders only the rows on screen (its own concept), and TanStack Query’s maxPages keeps only the last few pages in memory.",
          ],
          [
            "Coming back",
            "keep the pages in a cache so Back shows them at once, and restore the scroll position. With history.scrollRestoration = “auto” the browser restores it, but only if the content is already there when the page shows.",
          ],
          [
            "Sharing and reloading",
            "put the position in the URL (?after=… or ?page=3), so a reload or a shared link opens the same place.",
          ],
        ),
      ],
      example: [code("text", "The position in the URL", exampleCode.urls)],
    },
  ),

  // ----- Scenario: a product arrives mid-scroll ---------------------------------------------
  "offset-repeats": step(
    "Offset repeats an item",
    "The list shows page 1 (10000 … 9981). The Shop admin adds product 10001. The list asks for page 2 with OFFSET 20, and everything has moved down by one: product 9981 comes back again (“item 9981 twice”).",
    {
      body: [
        p(
          "Someone squeezes in at the front of the queue while you’re counting. Now the person you already counted gets counted again.",
        ),
      ],
      example: [p("Losing your place in a book because someone added a page at the front.")],
    },
    {
      body: [
        p(
          "An offset counts positions, not items. An insert before the current position shifts every later row down by one, so the next page repeats an item. A delete shifts them up, so an item is skipped and never shown.",
        ),
        p("The faster the data changes, the more often it happens."),
      ],
      example: [code("text", "Page 2 after the insert", exampleCode.shifted)],
    },
  ),

  "cursor-steady": step(
    "A cursor doesn’t care",
    "The same insert, but page 2 asks for the products after 9981. It gets 9980 … 9961 (“no repeats ✓”). The new product shows up at the top when the list is refreshed.",
    {
      body: [
        p(
          "With a bookmark, it doesn’t matter who squeezes in at the front: you carry on from exactly where you stopped.",
        ),
      ],
      example: [p("A bookmark stays on the same page, whatever is added at the front.")],
    },
    {
      body: [
        p(
          "A cursor names an item, not a position, so inserts and deletes before it don’t move it. New items appear when the list reloads from the top, or with a “new items” banner.",
        ),
      ],
      example: [code("sql", "Page 2 with a cursor", exampleCode.steady)],
    },
  ),

  // ----- Scenario: sorting by price ----------------------------------------------------------
  "ties-skipped": step(
    "Ties get skipped",
    "Sorted by price, page 1 ends with product 812 at 4990.00, and two more products cost exactly 4990.00. The cursor holds only the price, so page 2 starts above 4990.00 and those two never appear (“skipped × 2”).",
    {
      body: [
        p(
          "Your bookmark says “the 50-rupee toys”, but there were three 50-rupee toys and you’d only seen one. Starting “after 50 rupees” misses the other two.",
        ),
      ],
      example: [p("Two people with the same name: “after Nimal” doesn’t say which Nimal.")],
    },
    {
      body: [
        p(
          "A cursor needs a unique position. When the sort key isn’t unique, the items that share the last value are skipped (with >) or repeated (with >=).",
        ),
      ],
      example: [code("sql", "A cursor on the price alone", exampleCode.ties)],
    },
  ),

  "tie-breaker": step(
    "Add a tie-breaker",
    "The cursor now holds the price and the id. Page 2 asks for everything after (4990.00, 812) and gets the two products it missed (“no gaps ✓”).",
    {
      body: [
        p("Now the bookmark says “the 50-rupee toys, after the red one”. Nothing gets missed."),
      ],
      example: [p("“After Nimal Perera” instead of just “after Nimal”.")],
    },
    {
      body: [
        p(
          "Sort by the key and a unique column, and compare both at once with a row comparison, which PostgreSQL evaluates left to right. An index on (price, id) keeps it fast.",
        ),
      ],
      example: [code("sql", "The price and the id", exampleCode.tieBreaker)],
    },
  ),
};
