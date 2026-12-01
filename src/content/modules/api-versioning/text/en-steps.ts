import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * API Versioning module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/api-versioning.md (approved 2026-12-01).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: What breaks a client -------------------------------------------------------
  clients: step(
    "Many clients, many versions",
    "All three clients ask for order 1042, and all get the same answer. The Web app is current (“deployed today”); Mobile app 1.0 is old (“1.0 · 12% of app traffic”).",
    {
      body: [
        p(
          "Lots of people have the shop’s app. Some got the newest one, and some still have an old one from last year. The shop can change its website any time, but it can’t reach into everyone’s phone and change their app.",
        ),
      ],
      example: [
        p(
          "Printed menus: you can change the menu in the restaurant, but the old ones people took home stay the same.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "You control some clients, not others",
            "a web app is redeployed with the API; a mobile app is updated only when its users install the new release, and some never do.",
          ],
          ["Third-party integrations", "are slower still: their code changes on their schedule."],
        ),
        p(
          "So every response the API sends is a contract with every client still running, and “change it and redeploy” only works for the clients you deploy yourself.",
        ),
      ],
      example: [code("http", "The same order for every client", ["GET /orders/1042 HTTP/1.1"])],
    },
  ),

  additive: step(
    "Adding is safe",
    "Orders adds estimatedDelivery. All three clients get it. The new ones show it; Mobile app 1.0 doesn’t know it and ignores it (“ignores new field · fine”).",
    {
      body: [
        p(
          "The shop starts writing the delivery day on every order slip. The new apps show it. The old app doesn’t know what it is, so it just skips it, and everything still works.",
        ),
      ],
      example: [
        p("A letter with an extra P.S.: you can read the letter fine even if you skip the P.S."),
      ],
    },
    {
      body: [
        p(
          "Additive changes don’t break a client that reads tolerantly: a new response field, a new optional parameter, a new endpoint, a new optional header (GitHub’s list).",
        ),
        list(
          [
            "Tolerant reader",
            "(Fowler): read only the fields you need, ignore the rest, and keep the reading code in one place.",
          ],
          [
            "New enum values",
            "are additive too (GitHub, Stripe’s “open enums”), so a client needs a fallback for a status it doesn’t know.",
          ],
        ),
      ],
      example: [code("json", "A new field the old app ignores", exampleCode.added)],
    },
  ),

  breaking: step(
    "Changing breaks",
    "Orders changes price to an object. The Web app and Mobile app 2.0 were updated for it and show $89.00 (“$89.00 · fine”). Mobile app 1.0 still expects a number and shows $NaN (“price: NaN”).",
    {
      body: [
        p(
          "Now the shop writes the price in a new way: “8900 cents, in dollars”. The new apps understand. The old app was expecting a plain number, gets confused, and shows nonsense.",
        ),
      ],
      example: [p("Someone changes the shape of a plug: every old socket stops working.")],
    },
    {
      body: [
        p(
          "Breaking changes (GitHub’s list): removing or renaming a field or parameter, changing a field’s type, adding a required parameter, making an optional one required, removing an enum value, adding validation, changing authentication.",
        ),
        p(
          "The old app formats an object as money and gets NaN. Nothing failed on the server, so no alert fires; only users see it.",
        ),
      ],
      example: [code("text", "One field, two shapes", exampleCode.breaking)],
    },
  ),

  // ----- Chapter 2: Ways to version ------------------------------------------------------------
  url: step(
    "A version in the URL",
    "Mobile app 1.0 calls /v1/orders/1042; Mobile app 2.0 calls /v2/orders/1042. The gateway’s Route station sends v1 to Orders v1 and v2 to Orders. Both apps are fine, but there are now two deployments (“2 deployments to run”).",
    {
      body: [
        p(
          "The shop keeps two counters: one with the old way of writing prices, one with the new way. Old apps go to the old counter, new apps to the new one. Everyone’s happy, but the shop has to staff two counters.",
        ),
      ],
      example: [p("A road with an old bridge and a new one next to it, both kept open.")],
    },
    {
      body: [
        list(
          [
            "How",
            "the major version is the first part of the path (Google AIP-185: v1, never v1.1). Easy to see, to route, to cache and to try in a browser.",
          ],
          [
            "Cost",
            "each major version is a deployment (or a code path) to run, patch and monitor, and the same order has a different URL in each version.",
          ],
          ["Who", "Google APIs and many public REST APIs."],
        ),
      ],
      example: [code("text", "Two versions, two deployments", exampleCode.url)],
    },
  ),

  header: step(
    "A version in a header",
    "Both apps call the same URL, /orders/1042, with an Api-Version header. The gateway’s Version station reads it, and Route picks the deployment (“same URL · Vary: Api-Version”).",
    {
      body: [
        p(
          "Now there’s one door, and you say which way you’d like the answer written: “the old way, please” or “the new way, please”. The shop checks your note and answers that way.",
        ),
      ],
      example: [p("One help line where you press 1 for English or 2 for Sinhala.")],
    },
    {
      body: [
        list(
          [
            "How",
            "a request header carries the version, often a release date: GitHub uses X-GitHub-Api-Version: 2026-03-10, Stripe uses Stripe-Version. Azure uses a query parameter instead, ?api-version=2021-06-04, required on every call.",
          ],
          [
            "Defaults matter",
            "GitHub treats a request with no header as 2022-11-28; Stripe uses the version pinned to the account on its first request.",
          ],
          [
            "Caches",
            "the URL no longer identifies the answer, so responses need Vary: Api-Version (RFC 9110), or a shared cache can hand a v2 answer to a v1 client.",
          ],
        ),
      ],
      example: [code("http", "The version in a header", exampleCode.header)],
    },
  ),

  transform: step(
    "One core, translated at the edge",
    "Orders v1 is switched off. Mobile app 1.0’s request goes to Orders like everyone else’s. On the way back, the gateway’s Transform station turns the v2 answer into the v1 shape (price back to a number), and the old app is fine (“1 deployment · transforms × 1”).",
    {
      body: [
        p(
          "The shop keeps only the new counter. When an old app asks, a helper at the door rewrites the new answer the old way before handing it over. One counter, and everyone still understands.",
        ),
      ],
      example: [
        p(
          "A translator: the speaker only speaks one language, and the translator makes it work for everyone else.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "How (Stripe)",
            "the API builds every response at the current version, then walks back through “version change modules”, each undoing one breaking change, until it reaches the caller’s version. Old versions live in small transforms instead of old code paths.",
          ],
          [
            "Cost",
            "each transform must stay correct as the core changes, and some changes (side effects, removed features) can’t be expressed as a transform.",
          ],
        ),
        p("Stripe does this in its API layer; the gateway here stands for the edge of the API."),
      ],
      example: [code("text", "Walking an answer back to v1", exampleCode.transform)],
    },
  ),

  // ----- Chapter 3: Retiring a version ---------------------------------------------------------
  deprecate: step(
    "Deprecate, then sunset",
    "Every v1 answer now carries Deprecation and Sunset headers. The gateway counts who still calls v1 (“v1 traffic 12% · sunset Jun 30”).",
    {
      body: [
        p(
          "The shop puts a note in every old-style answer: “we’ll stop writing it this way on 30 June next year”. And it counts how many people still ask the old way, so it knows when it’s safe to stop.",
        ),
      ],
      example: [p("A sign in a shop window: “closing on 30 June, come to our new shop”.")],
    },
    {
      body: [
        list(
          [
            "Deprecation",
            "(RFC 9745): this version is, or will be, deprecated; nothing changes in how it behaves. Its value is a structured date (@ and a Unix time).",
          ],
          [
            "Sunset",
            "(RFC 8594): the time it’s expected to stop answering; it mustn’t be earlier than the deprecation date. A Link with rel=“deprecation” or rel=“sunset” can point to the migration guide.",
          ],
          [
            "Measure, then decide",
            "log the version of every request, and contact the clients still on it. GitHub supports an old version for 24 months after a new one ships.",
          ],
        ),
      ],
      example: [code("http", "A deprecated answer", exampleCode.deprecation)],
    },
  ),

  "front-end": step(
    "The front end’s side",
    "The Web app gets an order with a status it doesn’t know yet (out_for_delivery) and shows a neutral label instead of crashing (“unknown status → fallback”). Mobile app 2.0 sends its version and gets the minimum supported version back (“2.0 ≥ minimum 1.5 · OK”).",
    {
      body: [
        p(
          "A good app is ready for surprises: if the shop says something new, the app says “on its way” instead of falling over. And every time it opens, the app asks the shop: “am I still new enough?”.",
        ),
      ],
      example: [p("Checking the date on the milk before you drink it.")],
    },
    {
      body: [
        list(
          [
            "Read tolerantly",
            "parse only what you use, validate at the boundary, and keep a default branch for every enum.",
          ],
          [
            "Send your version",
            "(App-Version: 2.0) so the API can measure and target old clients.",
          ],
          [
            "Check a minimum version",
            "at start-up and show “Please update” instead of breaking. It only helps if the old app shipped with the check.",
          ],
          [
            "Typed clients and contract tests",
            "generate types from an API spec (OpenAPI), and test the fields you read against it in CI.",
          ],
          [
            "GraphQL",
            "usually skips versions: add fields, mark old ones @deprecated(reason: …), and remove them when no client still asks for them.",
          ],
        ),
      ],
      example: [code("text", "A fallback and a version check", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: the fix that only reached v2 ------------------------------------------------
  "two-copies": step(
    "Two copies, one fixed",
    "A rounding bug in order totals is fixed in Orders (“fix shipped”). Mobile app 2.0 gets the right total (“total $96.12”); Mobile app 1.0’s request goes to Orders v1, which still has the bug (“total $96.11 · bug still here”).",
    {
      body: [
        p(
          "The shop fixed a mistake at the new counter but forgot the old one. People at the old counter still get the wrong change.",
        ),
      ],
      example: [p("Fixing a leak in the kitchen but not in the bathroom: the house still drips.")],
    },
    {
      body: [
        p(
          "Every version that runs its own code needs every fix: security patches, bug fixes, dependency updates. That cost grows with each version kept alive, which is why teams sunset old versions or move to transforms (step 6).",
        ),
      ],
      example: [code("text", "The same order, two totals", exampleCode.twoCopies)],
    },
  ),

  // ----- Scenario: sunset day ------------------------------------------------------------------
  "no-check": step(
    "An app that doesn’t check",
    "After 30 June, the gateway answers v1 requests with 410 Gone (“after Jun 30 · v1 → 410”). Mobile app 1.0 has no idea what that means and shows an empty screen (“410 Gone · empty screen”).",
    {
      body: [
        p(
          "The old counter is closed. The old app knocks, nobody answers, and it just stands there confused.",
        ),
      ],
      example: [p("Going to a shop that has moved, with no sign on the door.")],
    },
    {
      body: [
        p(
          "After the sunset date the server may answer 410 Gone (GitHub does) or another error (Azure answers 400 for an unsupported version). An app that treats every error as “try again later” shows a broken page forever.",
        ),
      ],
      example: [code("http", "A retired version", exampleCode.gone)],
    },
  ),

  "min-version": step(
    "An app that checks its minimum version",
    "The same day, but this Mobile app 1.0 checks /app-config at start-up, sees a minimum of 1.5, and shows “Please update” with a store link (“below minimum · please update”).",
    {
      body: [
        p(
          "This old app reads the sign on the door: “please get the new app”, and tells you so nicely.",
        ),
      ],
      example: [p("A shop that has moved, with a sign on the door showing the new address.")],
    },
    {
      body: [
        p(
          "The check has to ship in version 1.0 to help on sunset day: build it into the first release. Pair it with the Deprecation and Sunset headers so the cut-off date is known months ahead.",
        ),
      ],
      example: [code("text", "The minimum-version check", exampleCode.minimum)],
    },
  ),
};
