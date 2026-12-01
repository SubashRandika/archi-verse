import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** API Versioning module, English. SERVER ONLY. */

/** Mobile app 2.0 and 1.0: the same app, a new and an old install. */
const app = (current: boolean): ComponentDoc => ({
  name: current ? "Mobile app 2.0" : "Mobile app 1.0",
  kind: "Client",
  beginner: {
    summary: current
      ? "The newest version of the shop’s app, on people’s phones."
      : "An old version of the shop’s app, still on phones that haven’t updated.",
    analogy: current
      ? "Like this year’s printed catalogue."
      : "Like last year’s catalogue, still on someone’s kitchen table.",
    jobs: ["Shows the shopper their orders", "Asks the shop for them"],
  },
  advanced: {
    summary: current
      ? "The current release: it reads the new price shape, sends its version, and checks the minimum supported version."
      : "A release that can’t be changed from the server: it only understands the API as it was when it shipped.",
    howItWorks:
      "It’s updated only when the user installs a new release, so its code stays exactly as it shipped until then. Every API answer must still make sense to it.",
    responsibilities: [
      "Call the API and show the answers",
      "Read tolerantly",
      "Send its version and respect the minimum supported version",
    ],
    inputs: ["API answers"],
    outputs: ["Requests with its app version"],
    technologies: ["iOS", "Android", "React Native"],
    examples: current ? ["2.0 ≥ minimum 1.5 · OK"] : ["1.0 · 12% of app traffic"],
    advantages: ["Works offline-first and fast once installed"],
    limitations: current
      ? ["Will be the old app one day"]
      : ["Breaks on any breaking change", "Can only be fixed by the user updating"],
  },
  talksTo: ["API gateway"],
});

/** Orders and Orders v1: the current deployment and the old one. */
const orders = (old: boolean): ComponentDoc => ({
  name: old ? "Orders v1" : "Orders",
  kind: "Backend service",
  beginner: {
    summary: old
      ? "The old order helper, still writing prices the old way."
      : "The shop’s order helper, writing prices the new way.",
    analogy: old
      ? "Like the old counter, kept open for people with old tickets."
      : "Like the shop’s main counter.",
    jobs: ["Looks up orders", "Writes the answer"],
  },
  advanced: {
    summary: old
      ? "An old deployment kept running for v1 until it’s retired."
      : "The current implementation of the orders API.",
    howItWorks: old
      ? "The gateway routes v1 requests to it. It has to receive every security patch and bug fix the current version gets, for as long as it runs."
      : "It answers in the current shape; older shapes are produced by separate deployments (URL versioning) or by transforms at the edge.",
    responsibilities: ["Store and return orders"],
    inputs: ["Requests routed by the gateway"],
    outputs: [old ? "Orders in the v1 shape" : "Orders in the current shape"],
    technologies: ["Any backend service", "A database behind it"],
    examples: old ? ["total $96.11 · bug still here"] : ["total $96.12"],
    advantages: old ? ["Old clients keep working unchanged"] : ["One place to change"],
    limitations: old
      ? ["A second deployment to run, patch and monitor"]
      : ["Every breaking change needs a plan for old clients"],
  },
  talksTo: ["API gateway"],
});

export const en: LocaleText = {
  chapters: {
    breaking: "What breaks a client",
    strategies: "Ways to version",
    retiring: "Retiring a version",
  },
  scenarios: {
    "fix-v2-only": {
      title: "The fix that only reached v2",
      summary:
        "A bug is fixed in the current deployment but not in the old one, so users of the old app keep getting it.",
    },
    "sunset-day": {
      title: "Sunset day",
      summary:
        "Version 1 is retired. An app that doesn’t check shows an empty screen; an app that checks its minimum version asks the user to update.",
    },
  },
  steps: enSteps,
  messages: {
    "get-order": "Ask for order 1042",
    "load-order": "The gateway asks Orders",
    "order-row": "The order, in the current shape",
    "order-v1": "The order: price is a number",
    "order-added": "The order with a new field, estimatedDelivery",
    "order-v2": "The order: price is now an object",
    "v1-get": "Ask for the order at /v1",
    "v2-get": "Ask for the order at /v2",
    "v1-row": "The order from the old code",
    "header-get-old": "Same URL, Api-Version: 2025-01-15",
    "header-get-new": "Same URL, Api-Version: 2026-06-01",
    "order-v1-vary": "The v1 answer, with Vary: Api-Version",
    "order-v2-vary": "The v2 answer, with Vary: Api-Version",
    "order-transformed": "The current answer, transformed to the v1 shape",
    "deprecated-response": "A v1 answer with Deprecation and Sunset",
    "order-new-status": "An order with a status the app doesn’t know yet",
    "config-get": "The app asks: am I new enough?",
    "config-get-old": "The old app asks: am I new enough?",
    "app-config": "Minimum supported version: 1.5",
    "v2-total": "Ask for the order total at /v2",
    "v1-total": "Ask for the order total at /v1",
    "total-row": "The right total (bug fixed)",
    "total-row-bug": "The wrong total (old bug)",
    "total-right": "Total $96.12",
    "total-wrong": "Total $96.11: the old bug",
    "gone-410": "410 Gone: version 1 was retired",
  },
  components: {
    web: {
      name: "Web app",
      kind: "Client",
      beginner: {
        summary: "The shop’s website in a browser.",
        analogy: "Like the menu on the restaurant wall: changed the moment the cook changes it.",
        jobs: ["Shows the shopper their orders"],
      },
      advanced: {
        summary:
          "Deployed together with the API, so it moves to a new version at once. It still needs to read tolerantly.",
        howItWorks:
          "Every page load fetches the latest build, so there are no old copies in use for long. A tab left open for days is the exception.",
        responsibilities: [
          "Call the API and show the answers",
          "Handle unknown enum values with a fallback",
        ],
        inputs: ["API answers"],
        outputs: ["Requests"],
        technologies: ["React", "Next.js", "fetch"],
        examples: ["unknown status → fallback"],
        advantages: ["Always on the newest version"],
        limitations: ["Open tabs can run yesterday’s code for a while"],
      },
      talksTo: ["API gateway"],
    },
    "app-new": app(true),
    "app-old": app(false),
    gateway: {
      name: "API gateway",
      kind: "Edge component",
      beginner: {
        summary:
          "The shop’s front door: it checks which way you want the answer and sends you to the right place.",
        analogy: "Like a receptionist who knows which counter speaks your language.",
        jobs: ["Checks which version you asked for", "Sends you to the right counter"],
      },
      advanced: {
        summary:
          "Reads the version (path, header or query), transforms answers between versions, routes to the right deployment, adds Deprecation and Sunset headers, and logs the version of every request.",
        howItWorks:
          "Version reads the requested version (or applies the default), Route picks the deployment, and Transform reshapes the answer for older versions on the way back.",
        responsibilities: [
          "Read the version and apply a default",
          "Route or transform per version",
          "Announce deprecation and measure usage",
        ],
        inputs: ["Requests with a version in the path, a header or the query"],
        outputs: ["Answers in the shape each client asked for"],
        technologies: ["Kong", "Apigee", "Azure API Management", "AWS API Gateway", "NGINX"],
        examples: ["2 deployments to run", "1 deployment · transforms × 1"],
        advantages: ["One place for version rules", "Usage numbers per version"],
        limitations: ["Transforms must keep up with the core", "Another hop on every request"],
      },
      talksTo: ["Web app", "Mobile app 2.0", "Mobile app 1.0", "Orders", "Orders v1"],
    },
    orders: orders(false),
    "orders-v1": orders(true),
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "deployed-today": "deployed today",
    "old-share": "1.0 · 12% of app traffic",
    "ignores-field": "ignores new field · fine",
    "price-ok": "$89.00 · fine",
    "price-nan": "price: NaN",
    "two-deployments": "2 deployments to run",
    "same-url": "same URL · Vary: Api-Version",
    "one-deployment": "1 deployment · transforms × 1",
    "price-fixed": "price: 89.00 · fine",
    "v1-traffic": "v1 traffic 12% · sunset Jun 30",
    fallback: "unknown status → fallback",
    "min-ok": "2.0 ≥ minimum 1.5 · OK",
    "fix-shipped": "fix shipped",
    "total-right": "total $96.12",
    "total-wrong": "total $96.11 · bug still here",
    "v2-only": "fix shipped · v2 only",
    "after-sunset": "after Jun 30 · v1 → 410",
    "empty-screen": "410 Gone · empty screen",
    "please-update": "below minimum · please update",
  },
  glossary: {
    "client-version": {
      term: "Client version",
      definition: "The build of an app a user is running; old ones stay in use for months.",
    },
    contract: {
      term: "Contract",
      definition: "What an API promises about its requests and answers, field by field.",
    },
    "additive-change": {
      term: "Additive change",
      definition: "A change that adds something (a field, an endpoint) and breaks no client.",
    },
    "tolerant-reader": {
      term: "Tolerant reader",
      definition: "A client that reads only what it needs and ignores what it doesn’t know.",
    },
    "breaking-change": {
      term: "Breaking change",
      definition:
        "A change an existing client can’t handle, such as removing a field or changing its type.",
    },
    "url-versioning": {
      term: "URL versioning",
      definition: "Putting the version in the path, such as /v1/orders and /v2/orders.",
    },
    "major-version": {
      term: "Major version",
      definition: "A version number that changes only with breaking changes: v1, v2.",
    },
    "header-versioning": {
      term: "Header versioning",
      definition: "Sending the version in a request header (or query) on an unchanged URL.",
    },
    "date-based-version": {
      term: "Date-based version",
      definition: "A version named by its release date, such as 2026-03-10.",
    },
    vary: {
      term: "Vary",
      definition: "A response header listing the request headers that chose this answer.",
    },
    "version-transform": {
      term: "Version transform",
      definition: "Code that turns the current answer into an older version’s shape.",
    },
    deprecation: {
      term: "Deprecation",
      definition: "Announcing that something will go away; it still works for now.",
    },
    sunset: {
      term: "Sunset",
      definition: "The date a deprecated version is expected to stop answering.",
    },
    "minimum-supported-version": {
      term: "Minimum supported version",
      definition: "The oldest app version still allowed; older ones are asked to update.",
    },
    "open-enum": {
      term: "Open enum",
      definition: "A set of values that can grow, so clients need a fallback for new ones.",
    },
    "contract-test": {
      term: "Contract test",
      definition: "A test that checks a client’s expectations against the API’s contract.",
    },
  },
};
