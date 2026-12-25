import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Error Boundaries module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/error-boundaries.md (approved 2026-12-25).
 *
 * The products and their values are illustrative. What's marked "tried out" was run with React
 * 19.3 in Chromium (.playwright-mcp/eb-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const json = (body: string) => http("HTTP/1.1 200 OK", "Content-Type: application/json", "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Inside the page
  fell: text("TypeError: Cannot read properties", "of undefined (reading 'name')"),
  words: text("<p>We can’t show this right now.</p>"),
  drawn: text("(the box is drawn)"),
  open: text("(the box is put on the page again)"),
  "open-teapot": text("click: the teapot"),
  "press-buy": text("click: Buy"),
  again: text("click: Try again"),
  // Between the page and the shop's server
  "get-reviews": http("GET /reviews/kettle HTTP/1.1", "Host: shop.example"),
  "get-more": http("GET /reviews/kettle?page=2 HTTP/1.1", "Host: shop.example"),
  "get-teapot": http("GET /reviews/teapot HTTP/1.1", "Host: shop.example"),
  "ok-reviews": json('{ "stars": 4.6, "reviews": [ … ] }'),
  "ok-teapot": json('{ "stars": 4.8, "reviews": [ … ] }'),
  "no-name": json('{ "stars": 5, "author": null }'),
  unavailable: http("HTTP/1.1 503 Service Unavailable"),
  "first-page": text("<h1>Kettle</h1>", "<p>€29</p>"),
  grey: text("<div>(grey shape)</div>"),
  report: http(
    "POST /errors HTTP/1.1",
    "Host: shop.example",
    "",
    "TypeError at Review (in Reviews)",
  ),
};

/** Worked examples. */
export const exampleCode = {
  oneFall: [
    "<Title />",
    "<Price />",
    "<Reviews />   // throws an error",
    "",
    "// what’s left on the page:",
    '<div id="root"></div>',
  ],
  hangUpANet: [
    "class Net extends Component {",
    "  state = { error: null };",
    "",
    "  static getDerivedStateFromError(e) {",
    "    return { error: e };",
    "  }",
    "  componentDidCatch(e, info) {",
    "    report(e, info.componentStack);",
    "  }",
    "  render() {",
    "    return this.state.error",
    "      ? this.props.fallback",
    "      : this.props.children;",
    "  }",
    "}",
  ],
  closestNet: [
    "// in the net’s render()",
    "const { error } = this.state;",
    "",
    "if (error && !isMine(error)) {",
    "  throw error; // to the next net",
    "}",
  ],
  popcornSeller: [
    "async function buy() {",
    "  setProblem(null);",
    "  try {",
    '    await addToBasket("kettle");',
    "  } catch {",
    '    setProblem("We couldn’t add it.");',
    "  }",
    "}",
  ],
  afterTheShow: [
    "const [, setState] = useState();",
    "",
    "try {",
    "  await loadMore();",
    "} catch (error) {",
    "  setState(() => {",
    "    throw error; // to the net",
    "  });",
    "}",
  ],
  behindTheCurtain: [
    "// breaks in the browser: the net",
    "<Net fallback={<NoReviews />}>",
    "",
    "  {/* breaks on the server: grey */}",
    "  <Suspense fallback={<Grey />}>",
    "    <Reviews />",
    "  </Suspense>",
    "",
    "</Net>",
  ],
  climbUpAgain: [
    "// in the net",
    "tryAgain = () => {",
    "  this.props.onTryAgain?.();",
    "  this.setState({ error: null });",
    "};",
    "",
    "<button onClick={this.tryAgain}>",
    "  Try again",
    "</button>",
  ],
  whoSawIt: [
    "createRoot(element, {",
    "  onCaughtError: report,",
    "  onUncaughtError: report,",
    "  onRecoverableError: report,",
    "}).render(<Shop />);",
    "",
    "// clicks and late code",
    "window.addEventListener(",
    '  "error", reportEvent);',
    "window.addEventListener(",
    '  "unhandledrejection", reportEvent);',
  ],
  remembersTheFall: [
    "let kept;",
    "",
    "function loadReviews() {",
    "  kept ??= fetchReviews();",
    "  return kept; // even if it failed",
    "}",
  ],
  forgetItFirst: [
    "function forgetReviews() {",
    "  kept = undefined;",
    "}",
    "",
    "<Net onTryAgain={forgetReviews}>",
    "  <Reviews />",
    "</Net>",
  ],
  sameError: [
    "// kettle → teapot:",
    "// same place, same net, same state",
    "<Net fallback={<NoReviews />}>",
    "  <Reviews of={product} />",
    "</Net>",
  ],
  newNet: [
    "<Net",
    "  key={product.id}",
    "  fallback={<NoReviews />}",
    ">",
    "  <Reviews of={product} />",
    "</Net>",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "one-fall": { terms: ["render", "uncaught-error"], message: "fell" },
  "hang-up-a-net": { terms: ["error-boundary", "fallback", "component-stack"], message: "words" },
  "closest-net": { terms: ["error-boundary", "fallback"], message: "fell" },
  "popcorn-seller": { terms: ["event-handler", "state"], message: "press-buy" },
  "after-the-show": { terms: ["promise", "transition"], message: "unavailable" },
  "behind-the-curtain": { terms: ["ssr", "suspense"], message: "first-page" },
  "climb-up-again": { terms: ["state", "error-boundary"], message: "again" },
  "who-saw-it": { terms: ["component-stack", "uncaught-error", "source-map"], message: "report" },
  // Scenario: try again, and again
  "remembers-the-fall": { terms: ["promise", "state"], message: "unavailable" },
  "forget-it-first": { terms: ["promise"], message: "get-reviews" },
  // Scenario: the error that came along
  "same-error": { terms: ["state", "error-boundary"], message: "open-teapot" },
  "new-net": { terms: ["key", "state"], message: "ok-teapot" },
};
