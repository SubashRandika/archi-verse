import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Fallback UI module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/fallback-ui.md (approved 2026-12-25).
 *
 * The product and its values are illustrative. What's marked "tried out" was run with React 19.3
 * in Chromium (.playwright-mcp/fb-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const json = (body: string) => http("HTTP/1.1 200 OK", "Content-Type: application/json", "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Between the page and its boxes
  open: text("(the box is put on the page)"),
  drawn: text("(the box is drawn)"),
  grey: text('<div aria-hidden="true"', "  style={{ minHeight: 300 }} />"),
  words: text("<p>We can’t show this right now.</p>"),
  "old-reviews": text("4.6 stars, from yesterday"),
  "press-buy": text("click: Buy"),
  again: text("click: Try again"),
  // From the boxes to the services
  "get-price": http("GET /products/kettle HTTP/1.1", "Host: shop.example"),
  "get-ideas": http("GET /ideas?for=kai HTTP/1.1", "Host: shop.example"),
  "get-reviews": http("GET /reviews/kettle HTTP/1.1", "Host: reviews.example"),
  "get-best": http("GET /reviews/best HTTP/1.1", "Host: reviews.example"),
  report: http("POST /fallbacks HTTP/1.1", "Host: shop.example", "", "TypeError"),
  // Answers
  "ok-price": json('{"price":29,"currency":"EUR"}'),
  "ok-ideas": json('{"for":"kai","ideas":["teapot","mug"]}'),
  popular: json('{"for":"everybody","ideas":["mug"]}'),
  "ok-reviews": json('{"stars":4.6,"reviews":[…]}'),
  "ok-none": json('{"stars":null,"reviews":[]}'),
  "no-name": json('{"reviews":[{"stars":5,"name":null}]}'),
  unavailable: http("HTTP/1.1 503 Service Unavailable"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  blankPage: [
    "<Price />",
    "",
    "<Suspense fallback={<GreyIdeas />}>",
    "  <Ideas />",
    "</Suspense>",
    "",
    "<Suspense fallback={<GreyReviews />}>",
    "  <Reviews />",
    "</Suspense>",
  ],
  saveSeat: [
    "function GreyReviews() {",
    "  return (",
    "    <div",
    '      aria-hidden="true"',
    "      style={{ minHeight: 300 }}",
    "    />",
    "  );",
    "}",
  ],
  noFlicker: [
    "const [busy, startTransition] =",
    "  useTransition();",
    "",
    "// the old reviews stay, until the",
    "// new ones are here",
    "startTransition(() => {",
    "  setReviews(loadReviews());",
    "});",
  ],
  emptyOrBroken: [
    "if (loading) return <GreyReviews />;",
    "if (error) return <CouldntLoad />;",
    "",
    "if (reviews.length === 0)",
    "  return <BeTheFirst />;",
    "",
    "return <List items={reviews} />;",
  ],
  sayUseful: [
    "<p>",
    "  We can’t show the reviews right now.",
    "  You can still buy the kettle.",
    "</p>",
    "<button",
    "  aria-disabled={busy}",
    "  onClick={() => busy || tryAgain()}",
    ">",
    "  Try again",
    "</button>",
  ],
  understudy: [
    "                may show instead",
    "reviews         yesterday’s + date",
    "ideas           what’s popular",
    "photo           a grey shape + text",
    "",
    "price           nothing: say so",
    "stock           nothing: say so",
  ],
  howBig: [
    "<Price />",
    "",
    "<SafetyNet fallback={<NoReviews />}>",
    "  <Suspense",
    "    fallback={<GreyReviews />}",
    "  >",
    "    <Reviews />",
    "  </Suspense>",
    "</SafetyNet>",
  ],
  tellEverybody: [
    '<p role="status">{news}</p>',
    "",
    "// in place of the button that’s gone",
    "// <h2 ref={heading} tabIndex={-1}>",
    "heading.current.focus();",
  ],
  sameHelp: [
    "plan A   reviews    Reviews service ✗",
    "plan B   best ones  Reviews service ✗",
    "plan C   (none)     → no page at all",
  ],
  needsNothing: [
    "<SafetyNet fallback={<PlainWords />}>",
    "  <SafetyNet",
    "    fallback={<BestReviews />}",
    "  >",
    "    <Reviews />",
    "  </SafetyNet>",
    "</SafetyNet>",
  ],
  weekWithout: [
    "           Mon   Tue   Wed   Thu",
    "errors       0     0     0     0",
    "fallbacks    ?     ?     ?     ?",
  ],
  ringTheBell: [
    "createRoot(element, {",
    "  onCaughtError(error) {",
    "    navigator.sendBeacon(",
    '      "/fallbacks",',
    "      error.name,",
    "    );",
    "  },",
    "});",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "blank-page": { terms: ["fallback", "suspense"], message: "ok-price" },
  "save-seat": { terms: ["skeleton", "layout-shift"], message: "ok-reviews" },
  "no-flicker": { terms: ["flicker", "transition"], message: "ok-reviews" },
  "empty-or-broken": { terms: ["empty-state", "error-state"], message: "ok-none" },
  "say-useful": { terms: ["error-state"], message: "unavailable" },
  understudy: { terms: ["stale-data"], message: "popular" },
  "how-big": { terms: ["error-boundary"], message: "no-name" },
  "tell-everybody": { terms: ["live-region", "focus"], message: "again" },
  // Scenario: the understudy's ill, too
  "same-help": { terms: ["fallback", "error-boundary"], message: "get-best" },
  "needs-nothing": { terms: ["fallback"], message: "words" },
  // Scenario: nobody noticed
  "week-without": { terms: ["fallback"], message: "unavailable" },
  "ring-the-bell": { terms: ["error-boundary"], message: "report" },
};
