import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, tooMany } from "./shared";

/**
 * Role-Based Access Control module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/role-based-access-control.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Jobs, not people -----------------------------------------------------------------
  "key-for-everyone": step(
    "A key for every person",
    "Mia gives Kai his rights, one by one (“Kai: 3 keys”). The shop has twenty helpers, and each has a list of their own. Now there’s something new: refunds. Mia has to add it to twenty lists (“20 lists to change”). She misses one. Kai tries to create a refund (“403: you were missed”).",
    {
      body: [
        p(
          "Imagine a big house with lots of doors. Every helper gets a key for each door: kitchen, garden, shed. Then Mum builds a new door. Now she has to give a new key to every single helper. Twenty helpers! She forgets Kai. Poor Kai stands at the new door, and it won’t open.",
        ),
      ],
      example: [
        p("A school where every new teacher gets every key, one at a time, from the caretaker."),
      ],
    },
    {
      body: [
        list(
          [
            "Rights given to each person",
            "that’s how many systems start: an access list for every user.",
          ],
          [
            "It doesn’t grow well",
            "twenty helpers and one new right make twenty changes, and every change is a chance to make a mistake.",
          ],
          [
            "It’s hard to check",
            "“What may Kai do?” means reading his list. “Why may he?” has no answer.",
          ],
          [
            "Mistakes go both ways",
            "someone is missed, and someone keeps rights they no longer need. NIST calls lists for each user “costly and prone to error”.",
          ],
          [
            "RBAC’s starting point",
            "people and rights are many, and change often. Jobs change rarely (NIST). So manage the jobs.",
          ],
        ),
      ],
      example: [code("text", "One list for each person", exampleCode.keyForEveryone)],
    },
  ),

  "ring-for-every-job": step(
    "A ring for every job",
    "The shop writes the jobs into the Role book (“helper: 3 keys”). Mia gives Kai one ring (“Kai: helper”). Kai creates a refund. The API looks up his rings, then the keys on them (“helper: refund ✓”), and it works (“refund created ✓”). Next, a new key is added once, to the ring (“helper: +1 key”), and all twenty helpers have it.",
    {
      body: [
        p(
          "Mum has a better idea: key rings! The “helper ring” holds the kitchen key, the garden key and the shed key. A new helper simply gets the helper ring. And a new door? Mum puts one new key on the helper ring, and every helper has it at once.",
        ),
      ],
      example: [
        p(
          "All teachers get the same teachers’ card. A new teacher gets one too, and it opens the staff room.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Two lists instead of one",
            "people get roles, and roles get permissions (NIST). Nobody gets a permission directly.",
          ],
          [
            "A role is a job",
            "like helper or manager, and its permissions are what that job needs.",
          ],
          [
            "A permission is an action on a kind of thing",
            "“refund:create”, “price:change”. Not “read” or “write”, but the words of your business (Sandhu, 1996).",
          ],
          ["Many to many", "a person can have several roles, and a role has many people."],
          [
            "Roles are not groups",
            "a group collects people, and often rights can still be given to each person. RBAC allows rights only through roles (NIST).",
          ],
          [
            "Standardised",
            "the NIST model became ANSI/INCITS 359 in 2004, revised in 2012 (NIST).",
          ],
        ),
      ],
      example: [code("text", "People get roles, roles get keys", exampleCode.ringForEveryJob)],
    },
  ),

  "ask-about-the-key": step(
    "Ask about the key, not the ring",
    "The API checks prices like this: is it a manager? (“is it a manager?”). The shop creates a new ring for Kai, with just the price key (“Kai: helper, pricing”). But Kai isn’t a manager (“403: not a manager”). The code changes, and asks for the key (“price:change?”). The Role book says yes (“pricing: yes”), and it works (“price changed ✓”).",
    {
      body: [
        p(
          "The door shouldn’t ask: “Are you a gardener?” It should ask: “Have you got my key?” Why? Because one day Mum makes a new ring, the “little gardener ring”, with just the shed key. A door that asks about gardeners doesn’t know this ring. A door that asks for its key doesn’t care which ring the key hangs on.",
        ),
      ],
      example: [
        p(
          "The bus driver wants to see a ticket. Whether you’re a pupil or a grandma doesn’t matter, if you have one.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Check for the permission",
            "not for a role’s name. A new role then needs no code change, only a change in the Role book.",
          ],
          [
            "Role names in code pile up",
            "“admin or manager or accounts…”. OWASP names such chained role checks as a cause of both too much and too little access.",
          ],
          [
            'Many guides check role === "admin"',
            "the Next.js guide too, to keep examples short. In an app that grows, that’s the first thing to change.",
          ],
          [
            "One function decides",
            "as in the rule book of the Authentication and Authorization module.",
          ],
          ["Deny by default", "an unknown person, role or key gets no (tried out)."],
          ["Easy to test", "a table of roles, keys and the expected answer (OWASP)."],
        ),
      ],
      example: [code("text", "Ask for the key", exampleCode.askAboutTheKey)],
    },
  ),

  // ----- Chapter 2: Roles in the app -----------------------------------------------------------------
  "rings-inside-rings": step(
    "Rings inside rings",
    "The Role book shows that the manager’s ring holds the whole helper ring, and two keys more (“manager = helper + 2”). Mia cancels an order. She has no helper ring, but her manager ring includes it (“via helper: yes”), so it works (“2041 cancelled ✓”). Kai has two rings, and the keys of both count (“Kai: helper, pricing”).",
    {
      body: [
        p(
          "The head gardener has a big ring. And on it hangs… the whole gardener ring! Plus the key to the tool room. So she can open everything a gardener can, and a bit more. Kai has two small rings: the gardener ring and the little painter ring. He can open all the doors of both.",
        ),
      ],
      example: [p("The head teacher can do everything a teacher can, and a few things more.")],
    },
    {
      body: [
        list(
          [
            "A role hierarchy",
            "a senior role inherits the permissions of a junior one (NIST, Hierarchical RBAC).",
          ],
          [
            "It saves repeating keys",
            "and keeps the two roles in step: a new helper key reaches managers too (tried out).",
          ],
          [
            "A role may inherit from several (Sandhu, 1996)",
            "but keep the tree shallow. Deep trees are hard to read: why may Mia do this?",
          ],
          ["Several roles add up", "a person may do whatever any of their roles allows."],
          [
            "Roles can be switched on per session",
            "in the standard, Mia could work as a helper, and switch to manager only when she needs to. Few web apps do this.",
          ],
          [
            "Show the result",
            "an admin page that lists a person’s effective keys, and where each one comes from, saves a lot of guessing.",
          ],
        ),
      ],
      example: [code("text", "The manager inherits the helper", exampleCode.ringsInsideRings)],
    },
  ),

  "show-only": step(
    "Show only what you may use",
    "Kai opens the shop’s admin page. It asks what he may do. The API looks up his rings and keys, and sends back a list of keys (“menu: 4 of 6 buttons”). The buttons for prices and roles aren’t shown. Kai clicks “Refund”. The API checks again anyway (“refund:create? yes”), and it works (“refund created ✓”).",
    {
      body: [
        p(
          "In Kai’s room hangs a board with pictures of doors. But only the doors that his keys can open! So he doesn’t keep running to doors that won’t open. That’s nice. But careful: the board doesn’t open anything. Every door still looks at the key.",
        ),
      ],
      example: [p("A TV remote for children, with only the cartoon buttons on it.")],
    },
    {
      body: [
        list(
          [
            "Send keys, not roles",
            "to the front end. “refund:create” says what to show. “helper” would make the page learn the Role book.",
          ],
          [
            "Hide or disable?",
            "hide what someone will never need. Disable, with a short reason, what they might ask for: “Ask a manager”.",
          ],
          [
            "The list is a convenience, not protection",
            "client-side checks may improve the experience, but must never decide access (OWASP). The server checks every request.",
          ],
          [
            "Next.js calls this an optimistic check",
            "fine for showing a menu. The secure check sits next to the data.",
          ],
          [
            "Work it out on the server",
            "a Server Component can read the keys and render only the buttons that fit. The browser never sees the Role book.",
          ],
          ["The list can grow old", "that’s the scenario “The old menu”."],
        ),
      ],
      example: [code("text", "Only the buttons that fit", exampleCode.showOnly)],
    },
  ),

  "two-people": step(
    "Two people for one big thing",
    "A refund has two halves: Kai creates it, and Ravi the cashier pays it out. Mia wants to make Kai a cashier too (“Kai: + cashier?”). The Role book says no (“helper + cashier: no”), and Mia is told (“not allowed together”). Kai creates refund 2041 (“refund 2041 made”), and it waits for the cashier (“waits for cashier”).",
    {
      body: [
        p(
          "At the cake sale, one child takes the money, and another counts it in the evening. Nobody gets both the cash box key and the counting book key. Otherwise one child could take a coin and write that nothing was missing. With two children, that doesn’t work so easily.",
        ),
      ],
      example: [p("At a bank, the big safe needs two people with two keys.")],
    },
    {
      body: [
        list(
          [
            "Separation of duties (SoD)",
            "for some pairs of tasks, no one person may do both. The classic pair is starting a payment and approving it (Ferraiolo and Kuhn, 1992).",
          ],
          [
            "Static SoD",
            "two roles that nobody may hold together. Checked when roles are given (NIST).",
          ],
          ["Dynamic SoD", "someone may hold both, but not use both in the same session (NIST)."],
          [
            "The hierarchy carries the rule",
            "a manager inherits the helper ring, so Mia can’t be a cashier either (tried out).",
          ],
          [
            "Only a few tasks need it",
            "money, prices, giving roles. Not every button (Ferraiolo and Kuhn).",
          ],
          [
            "“Not your own” is different",
            "“nobody approves their own refund” needs to know who made it. That’s a property of the refund (step 8).",
          ],
        ),
      ],
      example: [code("text", "Two roles kept apart", exampleCode.twoPeople)],
    },
  ),

  // ----- Chapter 3: Where roles stop -----------------------------------------------------------------
  "too-many-rings": step(
    "Too many rings",
    "The shop opens in Kandy. Helpers should refund only their own shop’s orders, so new rings appear: “helper Colombo”, “helper Kandy” and so on (“36 roles, and growing”). Kai now has several (“Kai: 5 roles”). Then the shop goes back to three jobs (“3 roles”), and notes the shop as a property of each person and each order instead (“Kai: helper, Colombo”).",
    {
      body: [
        p(
          "First there was one gardener ring. Then one for the front garden, one for the back garden, one for the left half of the back garden… Soon there are more rings than children, and nobody knows which is which. So Mum goes back to one gardener ring. And on each child’s door, she writes which garden is theirs.",
        ),
      ],
      example: [p("A key chain so full that you can’t find the right key any more.")],
    },
    {
      body: [
        list(
          [
            "Role explosion",
            "roles multiply when they try to say which things, not which job. Three jobs in twelve shops make 36 roles.",
          ],
          [
            "OWASP’s warnings",
            "roles grow hard to test and audit, and long role lists don’t fit into HTTP headers or tokens.",
          ],
          [
            "Least privilege",
            "each role gets only what its job needs (Ferraiolo and Kuhn). OWASP adds: it’s easier to give more later than to take away.",
          ],
          [
            "Review regularly",
            "who has which role, and which roles nobody needs. Give temporary roles an end date.",
          ],
          [
            "A sign",
            "if the difference between two roles is a place, a team or a customer, it’s not a job. It’s a property.",
          ],
          [
            "OWASP prefers attribute- or relationship-based access for apps",
            "because RBAC alone can’t say “which thing”. In practice, many apps keep roles for jobs, and add a few properties.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Fewer roles, one property",
          tooMany({ before: "before", after: "after", roles: "roles", shop: "shop" }),
        ),
      ],
    },
  ),

  "only-your-shop": step(
    "Only your shop",
    "Kai refunds order 2041 from Colombo. The API asks two things: is he a helper, and is it his shop? (“helper ✓ · Colombo ✓”). It works (“refund created ✓”). Then order 3017 from Kandy: the ring is right, the shop isn’t (“helper ✓ · Kandy ✗”), so no (“403: not your shop”).",
    {
      body: [
        p(
          "The gardener ring opens the garden gate. But Kai looks after the Colombo garden, not the one in Kandy. The ring can’t know that! So the gate asks two things: “Have you got the gardener ring? And is this your garden?” Only if both are yes, Kai may come in.",
        ),
      ],
      example: [p("A library card works in your own town’s library, not in every library.")],
    },
    {
      body: [
        list(
          [
            "A role says which kind of action",
            "not which thing. “Helpers may refund orders”, but which orders?",
          ],
          [
            "The role is needed, but not always enough",
            "the 1992 model grants access only if the role allows it, so that more conditions can be added (NIST).",
          ],
          [
            "The thing decides the rest",
            "its shop, its owner, its amount. This is the object-level check from the Secure API Communication module (BOLA).",
          ],
          [
            "Where RBAC ends",
            "rules about properties are ABAC, which has its own module. It also introduces relationship-based access (ReBAC), for rules such as “Kai works in this shop”.",
          ],
          [
            "Ready-made rule books that combine roles and conditions",
            "CASL, Cedar, OpenFGA, Open Policy Agent.",
          ],
        ),
      ],
      example: [code("text", "The role, and the shop", exampleCode.onlyYourShop)],
    },
  ),

  // ----- Scenario: the forgotten back door -----------------------------------------------------------
  "new-door-no-lock": step(
    "A new door, no lock",
    "The team adds a route for paying refunds out. It checks only that someone is signed in (“signed in? fine”). Kai calls it, and pays refund 2041 out himself (“paid, unchecked”). The team changes the API: every route must name its key, and a route without one is refused (“no key listed: refused”). Kai tries again (“helper: no refund:pay”), and the answer is no (“403: not allowed”).",
    {
      body: [
        p(
          "Mum builds a new door to the cash box. She’s in a hurry, and forgets the lock! Kai walks straight in. So Mum makes a rule: no door without a lock. A door without a lock isn’t opened at all, until it gets one.",
        ),
      ],
      example: [p("A new back door, and nobody fitted a lock.")],
    },
    {
      body: [
        list(
          [
            "Broken function level authorization",
            "number 5 in OWASP’s API Security Top 10 (2023).",
          ],
          ["Signed in isn’t allowed", "the route checked authentication, not the permission."],
          [
            "Don’t judge by the address",
            "admin functions often sit among normal ones, and another HTTP method on a known path can be another function (OWASP).",
          ],
          ["Deny by default", "a route that names no permission is refused (OWASP)."],
          [
            "Check every request",
            "with one central mechanism, not route by route (OWASP). In Next.js, every Route Handler and every Server Action is a door of its own.",
          ],
          ["Test it", "a table of routes, roles and expected answers."],
        ),
      ],
      example: [code("text", "Every route names its key", exampleCode.newDoorNoLock)],
    },
  ),

  // ----- Scenario: the old menu ----------------------------------------------------------------------
  "board-on-the-wall": step(
    "The board on the wall",
    "Mia moves Kai to the warehouse (“Kai: warehouse”). Kai’s page is still open, and still shows “Refund” (“menu: still Refund”). He clicks. The API checks (“warehouse: no refund”) and says no (“403: not allowed”). The page fetches the keys again, and the button disappears (“menu updated”).",
    {
      body: [
        p(
          "Kai’s board with the door pictures is from yesterday. Today he works in the storeroom, and his gardener ring is gone. The board still shows the garden gate! He walks there, and the gate stays shut. No harm done. But now someone should change the board.",
        ),
      ],
      example: [p("A timetable on the wall that still shows last term’s lessons.")],
    },
    {
      body: [
        list(
          ["The page’s list of keys is a snapshot", "it was true when it was loaded."],
          ["The server is right", "so nothing bad happens, but the page is confusing."],
          [
            "On a 403",
            "fetch the keys again, refresh the page (in Next.js, router.refresh()), and say what changed. Don’t retry: a 403 won’t change by itself.",
          ],
          [
            "When roles change",
            "end or refresh the person’s sessions. Tokens that carry roles stay as they are until they expire (the JWT module).",
          ],
          ["Short cache times", "for the list keep surprises rare."],
        ),
      ],
      example: [code("text", "After a 403", exampleCode.boardOnTheWall)],
    },
  ),
};
