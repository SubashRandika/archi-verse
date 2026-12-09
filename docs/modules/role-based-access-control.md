# Module script: Role-Based Access Control (RBAC), key rings

- **Status:** Script approved (2026-12-09) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-09, with downloads allowed:
  - the key-ring analogy: a permission is a key, and a role is a key ring;
  - five parts in two lanes: two staff browsers, the Shop API, the Users DB ("who has which role") and the Role book ("what each role may do");
  - two scenarios: "The forgotten back door" and "The old menu";
  - Next.js and React for the front-end examples, and no attack code;
  - ABAC and relationship-based access in one line each, for the ABAC module;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the
  technical detail with a worked example.
- It uses the same shop as the other security modules, with two of its staff: Kai and Mia.
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/rbac-facts/`:
  - **NIST:** the RBAC project page and its FAQ (the 2004 and 2012 standard, its four parts, roles and groups, "only if"); Ferraiolo and Kuhn, _Role-Based Access Controls_ (1992); Sandhu et al., _Role-Based Access Control Models_ (1996).
    The 2000 paper that became the standard couldn't be downloaded: NIST's own link is broken (Review 1).
  - **OWASP:** the Authorization Cheat Sheet, and API Security Top 10 2023, API5: Broken Function Level Authorization;
  - the **Next.js** 16.4 documentation that's installed with the app: authentication and authorization;
  - _(tried out)_ means the example code was run here: `.playwright-mcp/rbac-verify.mjs`, results in `rbac-verify.log`.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Explain why rights are given to roles, and roles to people, instead of rights to people.
2. Check for a permission in code, not for a role's name.
3. Use role hierarchies and several roles per person without losing track.
4. Build a front end that shows only what someone may use, and still relies on the server.
5. Keep two jobs apart with separation of duties.
6. Recognise role explosion, and say where RBAC ends and attributes begin.

## The running example

| Thing        | Value (illustrative)                                                      |
| ------------ | ------------------------------------------------------------------------- |
| Kai          | a **helper** in the Colombo shop                                          |
| Mia          | a **manager**. She gives people their roles                               |
| Ravi         | the **cashier**. He pays refunds out (only named, not in the scene)       |
| Helpers may  | see orders, cancel orders, create refunds                                 |
| Managers may | everything helpers may, and change prices and give roles                  |
| Cashiers may | pay refunds out                                                           |
| Orders       | 2041 is from Colombo, 3017 from Kandy                                     |
| In the story | permission = a key, role = a key ring, Role book = the board of key rings |

## The scene

| Part          | Shape    | Label         | Role                                                  |
| ------------- | -------- | ------------- | ----------------------------------------------------- |
| Kai's browser | client   | Kai's browser | A helper at work                                      |
| Mia's browser | client   | Mia's browser | The manager: gives roles, and works as well           |
| Shop API      | service  | Shop API      | Does things, if the person holds the right key        |
| Users DB      | database | Users DB      | **Who has which role**                                |
| Role book     | document | Role book     | **What each role may do**, and which roles stay apart |

**Wires:** Kai's browser → Shop API, Mia's browser → Shop API, Shop API → Users DB, Shop API → Role book. All four are always drawn.

**What you can see:** for every request, the API asks two questions in turn. Up to the Users DB: "Which rings does this person have?" Down to the Role book: "Is the key on one of them?"

**Layout** (look-dev screenshots: `.playwright-mcp/rbac/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): the two browsers on the left, Mia above and Kai below, the API in the middle, and the two lanes to its right: Users DB above, Role book below. Nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: Jobs, not people

### Step 1. A key for every person

**Scene:** Mia gives Kai his rights, one by one (at the Users DB: "Kai: 3 keys"). The shop has twenty helpers, and each has a list of their own. Now there's something new: refunds. Mia has to add it to twenty lists (at the Users DB: "20 lists to change"). She misses one. Kai tries to create a refund (amber, at Kai's browser:
"403: you were missed").

#### Beginner

> Imagine a big house with lots of doors. Every helper gets a key for each door: kitchen, garden, shed. Then Mum builds a new door. Now she has to give a new key to every single helper. Twenty helpers! She forgets Kai. Poor Kai stands at the new door, and it won't open.

> **Like in real life:** a school where every new teacher gets every key, one at a time, from the caretaker.

#### Advanced

> - **Rights given to each person** are how many systems start: an access list for every user.
> - **It doesn't grow well.** Twenty helpers and one new right make twenty changes, and every change is a chance to make a mistake.
> - **It's hard to check.** "What may Kai do?" means reading his list. "Why may he?" has no answer.
> - **Mistakes go both ways:** someone is missed, and someone keeps rights they no longer need. NIST calls lists for each user "costly and prone to error".
> - **RBAC's starting point:** people and rights are many, and change often. Jobs change rarely (NIST). So manage the jobs.

> **Example:**
>
> ```text
> kai   order:view  order:cancel
> nila  order:view  order:cancel
> sam   order:view
> … 20 people, 20 lists
> ```

**Terms:** Permission · Access control list

### Step 2. A ring for every job

**Scene:** the shop writes the jobs into the Role book (at the Role book: "helper: 3 keys"). Mia gives Kai one ring (at the Users DB: "Kai: helper"). Kai creates a refund. The API looks up his rings (at the Users DB: "Kai: helper"), then the keys on them (at the Role book: "helper: refund ✓"), and it works (at Kai's browser: "refund created ✓").
Next, a new key is added once, to the ring (at the Role book: "helper: +1 key"), and all twenty helpers have it.

#### Beginner

> Mum has a better idea: key rings! The “helper ring” holds the kitchen key, the garden key and the shed key. A new helper simply gets the helper ring. And a new door? Mum puts one new key on the helper ring, and every helper has it at once.

> **Like in real life:** all teachers get the same teachers' card. A new teacher gets one too, and it opens the staff room.

#### Advanced

> - **Two lists instead of one:** people get roles, and roles get permissions (NIST). Nobody gets a permission directly.
> - **A role is a job,** like helper or manager, and its permissions are what that job needs.
> - **A permission is an action on a kind of thing:** "refund:create", "price:change". Not "read" or "write": the words of your business (Sandhu, 1996).
> - **Many to many:** a person can have several roles, and a role has many people.
> - **Roles are not groups.** A group collects people, and often rights can still be given to each person. RBAC allows rights only through roles (NIST).
> - **Standardised:** the NIST model became ANSI/INCITS 359 in 2004, revised in 2012 (NIST).

> **Example:**
>
> ```ts
> const roles = {
>   helper: ["order:view", "order:cancel", "refund:create"],
> };
> const users = { kai: ["helper"] };
> ```

**Terms:** Role · Role assignment

### Step 3. Ask about the key, not the ring

**Scene:** the API checks prices like this: is it a manager? (at the Shop API: "is it a manager?"). The shop creates a new ring for Kai, with just the price key (at the Users DB: "Kai: helper, pricing"). But Kai isn't a manager (amber, at Kai's browser: "403: not a manager"). The code changes, and asks for the key (at the Shop API:
"price:change?"). The Role book says yes (at the Role book: "pricing: yes"), and it works (at Kai's browser: "price changed ✓").

#### Beginner

> The door shouldn't ask: “Are you a gardener?” It should ask: “Have you got my key?” Why? Because one day Mum makes a new ring, the “little gardener ring”, with just the shed key. A door that asks about gardeners doesn't know this ring. A door that asks for its key doesn't care which ring the key hangs on.

> **Like in real life:** the bus driver wants to see a ticket. Whether you're a pupil or a grandma doesn't matter, if you have one.

#### Advanced

> - **Check for the permission,** not for a role's name. A new role then needs no code change, only a change in the Role book.
> - **Role names in code pile up:** "admin or manager or accounts…". OWASP names such chained role checks as a cause of both too much and too little access.
> - **Many guides check `role === "admin"`,** the Next.js guide too, to keep examples short. In an app that grows, that's the first thing to change.
> - **One function decides,** as in the rule book of the Authentication and Authorization module.
> - **Deny by default:** an unknown person, role or key gets no (tried out).
> - **Easy to test:** a table of roles, keys and the expected answer (OWASP).

> **Example:**
>
> ```ts
> // breaks when roles change
> if (user.role === "manager") …
>
> // keeps working
> if (can(user, "price:change")) …
> ```

**Terms:** Permission check

---

## Chapter 2: Roles in the app

### Step 4. Rings inside rings

**Scene:** the Role book shows that the manager's ring holds the whole helper ring, and two keys more (at the Role book: "manager = helper + 2"). Mia cancels an order. She has no helper ring, but her manager ring includes it (at the Role book: "via helper: yes"), so it works (at Mia's browser: "2041 cancelled ✓"). Kai has two rings,
and the keys of both count (at the Users DB: "Kai: helper, pricing").

#### Beginner

> The head gardener has a big ring. And on it hangs… the whole gardener ring! Plus the key to the tool room. So she can open everything a gardener can, and a bit more. Kai has two small rings: the gardener ring and the little painter ring. He can open all the doors of both.

> **Like in real life:** the head teacher can do everything a teacher can, and a few things more.

#### Advanced

> - **A role hierarchy:** a senior role inherits the permissions of a junior one (NIST, Hierarchical RBAC).
> - **It saves repeating keys,** and keeps the two roles in step: a new helper key reaches managers too (tried out).
> - **A role may inherit from several** (Sandhu, 1996), but keep the tree shallow. Deep trees are hard to read: why may Mia do this?
> - **Several roles add up:** a person may do whatever any of their roles allows.
> - **Roles can be switched on per session** in the standard: Mia could work as a helper and switch to manager only when she needs to. Few web apps do this (general).
> - **Show the result:** an admin page that lists a person's _effective_ keys, and where each one comes from, saves a lot of guessing (general).

> **Example:**
>
> ```ts
> manager: {
>   inherits: ["helper"],
>   keys: ["price:change",
>          "role:assign"],
> }
> ```

**Terms:** Role hierarchy · Effective permissions

### Step 5. Show only what you may use

**Scene:** Kai opens the shop's admin page. It asks what he may do. The API looks up his rings and keys, and sends back a list of keys (at Kai's browser: "menu: 4 of 6 buttons"). The buttons for prices and roles aren't shown. Kai clicks "Refund". The API checks again anyway (at the Shop API: "refund:create? yes"), and it works
(at Kai's browser: "refund created ✓").

#### Beginner

> In Kai's room hangs a board with pictures of doors. But only the doors that his keys can open! So he doesn't keep running to doors that won't open. That's nice. But careful: the board doesn't open anything. Every door still looks at the key.

> **Like in real life:** a TV remote for children, with only the cartoon buttons on it.

#### Advanced

> - **Send keys, not roles,** to the front end: "refund:create" says what to show. "helper" would make the page learn the Role book.
> - **Hide or disable?** Hide what someone will never need. Disable, with a short reason, what they might ask for: "Ask a manager" (general).
> - **The list is a convenience, not protection.** Client-side checks may improve the experience, but must never decide access (OWASP). The server checks every request.
> - **Next.js calls this an optimistic check:** fine for showing a menu. The secure check sits next to the data.
> - **Work it out on the server.** A Server Component can read the keys and render only the buttons that fit. The browser never sees the Role book.
> - **The list can grow old:** that's "The old menu".

> **Example:**
>
> ```tsx
> const keys = await getKeys();
>
> {
>   keys.has("price:change") && <ChangePriceButton />;
> }
> ```

**Terms:** Permission-based UI · Optimistic check

### Step 6. Two people for one big thing

**Scene:** a refund has two halves: Kai creates it, and Ravi the cashier pays it out. Mia wants to make Kai a cashier too (at Mia's browser: "Kai: + cashier?"). The Role book says no (at the Role book: "helper + cashier: no"), and Mia is told (amber, at Mia's browser: "not allowed together"). Kai creates refund 2041
(at Kai's browser: "refund 2041 made"), and it waits for the cashier (at the Shop API: "waits for cashier").

#### Beginner

> At the cake sale, one child takes the money, and another counts it in the evening. Nobody gets both the cash box key and the counting book key. Otherwise one child could take a coin and write that nothing was missing. With two children, that doesn't work so easily.

> **Like in real life:** at a bank, the big safe needs two people with two keys.

#### Advanced

> - **Separation of duties (SoD):** for some pairs of tasks, no one person may do both. The classic pair is starting a payment and approving it (Ferraiolo and Kuhn, 1992).
> - **Static SoD:** two roles that nobody may hold together. Checked when roles are given (NIST).
> - **Dynamic SoD:** someone may hold both, but not use both in the same session (NIST).
> - **The hierarchy carries the rule:** a manager inherits the helper ring, so Mia can't be a cashier either (tried out).
> - **Only a few tasks need it:** money, prices, giving roles. Not every button (Ferraiolo and Kuhn).
> - **"Not your own" is different:** "nobody approves their own refund" needs to know who made it. That's a property of the refund (step 8).

> **Example:**
>
> ```ts
> const apart = [["helper", "cashier"]];
>
> assignRole(kai, "cashier");
> // Error: helper and cashier
> // can't be held together
> ```

**Terms:** Separation of duties

---

## Chapter 3: Where roles stop

### Step 7. Too many rings

**Scene:** the shop opens in Kandy. Helpers should refund only their own shop's orders, so new rings appear: "helper Colombo", "helper Kandy" and so on (at the Role book: "36 roles, and growing"). Kai now has several (at the Users DB: "Kai: 5 roles"). Then the shop goes back to three jobs (at the Role book: "3 roles") and notes the shop
as a property of each person and each order instead (at the Users DB: "Kai: helper, Colombo").

#### Beginner

> First there was one gardener ring. Then one for the front garden, one for the back garden, one for the left half of the back garden… Soon there are more rings than children, and nobody knows which is which. So Mum goes back to one gardener ring. And on each child's door, she writes which garden is theirs.

> **Like in real life:** a key chain so full that you can't find the right key any more.

#### Advanced

> - **Role explosion:** roles multiply when they try to say _which_ things, not which job. Three jobs in twelve shops make 36 roles (illustrative).
> - **OWASP's warnings:** roles grow hard to test and audit, and long role lists don't fit into HTTP headers or tokens.
> - **Least privilege:** each role gets only what its job needs (Ferraiolo and Kuhn). OWASP adds: it's easier to give more later than to take away.
> - **Review regularly:** who has which role, and which roles nobody needs. Give temporary roles an end date (general).
> - **A sign:** if the difference between two roles is a place, a team or a customer, it's not a job. It's a property.
> - **OWASP prefers attribute- or relationship-based access for apps,** because RBAC alone can't say "which thing". In practice, many apps keep roles for jobs, and add a few properties.

> **Example:**
>
> ```text
> before  helper-colombo
>         helper-kandy …
>         36 roles
>
> after   helper + shop
>         3 roles
> ```

**Terms:** Role explosion · Least privilege

### Step 8. Only your shop

**Scene:** Kai refunds order 2041 from Colombo. The API asks two things: is he a helper, and is it his shop? (at the Shop API: "helper ✓ · Colombo ✓"). It works (at Kai's browser: "refund created ✓"). Then order 3017 from Kandy: the ring is right, the shop isn't (at the Shop API: "helper ✓ · Kandy ✗"),
so no (amber, at Kai's browser: "403: not your shop").

#### Beginner

> The gardener ring opens the garden gate. But Kai looks after the Colombo garden, not the one in Kandy. The ring can't know that! So the gate asks two things: “Have you got the gardener ring? And is this your garden?” Only if both are yes, Kai may come in.

> **Like in real life:** a library card works in your own town's library, not in every library.

#### Advanced

> - **A role says which kind of action,** not which thing. "Helpers may refund orders", but which orders?
> - **The role is needed, but not always enough.** The 1992 model grants access _only if_ the role allows it, so that more conditions can be added (NIST).
> - **The thing decides the rest:** its shop, its owner, its amount. This is the object-level check from the Secure API Communication module (BOLA).
> - **Where RBAC ends:** rules about properties are ABAC, which has its own module. It also introduces relationship-based access (ReBAC), for rules such as "Kai works in this shop".
> - **Ready-made rule books** that combine roles and conditions: CASL, Cedar, OpenFGA, Open Policy Agent (general).

> **Example:**
>
> ```ts
> can(kai, "refund:create", o2041);
> // true
> can(kai, "refund:create", o3017);
> // false: Kandy
> ```

**Terms:** Object-level check

---

## Scenarios

### The forgotten back door (branches from step 3)

This scenario has one step.

1. **A new door, no lock.**
   - _Scene:_ the team adds a route for paying refunds out. It checks only that someone is signed in (at the Shop API: "signed in? fine"). Kai calls it, and pays refund 2041 out himself (red, at the Shop API: "paid, unchecked"). The team changes the API: every route must name its key, and a route without one is refused
     (at the Shop API: "no key listed: refused"). Kai tries again (at the Role book: "helper: no refund:pay"; amber, at Kai's browser: "403: not allowed").
   - _Beginner:_ Mum builds a new door to the cash box. She's in a hurry, and forgets the lock! Kai walks straight in. So Mum makes a rule: no door without a lock. A door without a lock isn't opened at all, until it gets one.
   - _Advanced:_ this is **broken function level authorization**, number 5 in OWASP's API Security Top 10 (2023). **Signed in isn't allowed:** the route checked authentication, not the permission. **Don't judge by the address:** admin functions often sit among normal ones, and another HTTP method on a known path can be another function (OWASP). **Deny by default:** a route
     that names no permission is refused (OWASP). **Check every request** with one central mechanism, not route by route (OWASP). In Next.js, every Route Handler and every Server Action is a door of its own. **Test it:** a table of routes, roles and expected answers.
   - _Example:_

     ```ts
     route(
       "POST /refunds/:id/pay",
       {
         key: "refund:pay",
       },
       payRefund,
     );
     // no key: refused at start
     ```

   - _Everyday example:_ a new back door, and nobody fitted a lock.
   - _Terms:_ Function-level authorization

### The old menu (branches from step 5)

This scenario has one step.

1. **The board on the wall.**
   - _Scene:_ Mia moves Kai to the warehouse (at the Users DB: "Kai: warehouse"). Kai's page is still open, and still shows "Refund" (at Kai's browser: "menu: still Refund"). He clicks. The API checks (at the Role book: "warehouse: no refund") and says no (amber, at Kai's browser: "403: not allowed"). The page fetches the keys again,
     and the button disappears (at Kai's browser: "menu updated").
   - _Beginner:_ Kai's board with the door pictures is from yesterday. Today he works in the storeroom, and his gardener ring is gone. The board still shows the garden gate! He walks there, and the gate stays shut. No harm done. But now someone should change the board.
   - _Advanced:_ **The page's list of keys is a snapshot.** It was true when it was loaded. **The server is right,** so nothing bad happens, but the page is confusing. **On a 403,** fetch the keys again, refresh the page (in Next.js, `router.refresh()`), and say what changed. Don't retry: a 403 won't change by itself (Authentication and
     Authorization module). **When roles change,** end or refresh the person's sessions, because tokens that carry roles stay as they are until they expire (JWT module). **Short cache times** for the list keep surprises rare (general).
   - _Example:_

     ```ts
     if (res.status === 403) {
       await reloadKeys();
       router.refresh();
     }
     ```

   - _Everyday example:_ a timetable on the wall that still shows last term's lessons.
   - _Terms:_ Stale permissions

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, the helper, with his key rings.
  - _Advanced:_ the admin page of a helper: shows what his keys allow, and sends requests. Nothing here protects anything.
- **Technologies:** any modern browser; a Next.js admin app.

### Mia's browser (client)

- **Purpose:**
  - _Beginner:_ Mia, who hands out the key rings.
  - _Advanced:_ the manager's admin page: gives and takes roles, and does her own work.
- **Technologies:** any modern browser; a Next.js admin app.

### Shop API (service)

- **Purpose:**
  - _Beginner:_ the doors. Each one looks at the key.
  - _Advanced:_ asks which roles the person has and which keys they give, with every request, and keeps to the answer. Refuses routes that name no key.
- **Technologies:** Next.js Route Handlers and Server Actions, Express, Spring Security.

### Users DB (database)

- **Purpose:**
  - _Beginner:_ the list of which child has which ring.
  - _Advanced:_ keeps who has which role, and properties such as the shop. Every change to it should be logged (OWASP).
- **Technologies:** PostgreSQL, MySQL; or the identity provider's groups and roles (Keycloak, Microsoft Entra ID).

### Role book (document)

- **Purpose:**
  - _Beginner:_ the board with all the key rings, and which rings nobody may have together.
  - _Advanced:_ the roles, their permissions, the hierarchy and the separation-of-duty rules. Changed rarely, and reviewed.
- **Technologies:** your own table or file, CASL, Cedar, OpenFGA, Open Policy Agent.

## Glossary (all terms used above)

Access control list · Effective permissions · Function-level authorization · Least privilege · Object-level check · Optimistic check · Permission · Permission check · Permission-based UI · Role · Role assignment · Role explosion · Role hierarchy · Separation of duties · Stale permissions

## Review

1. **One source couldn't be downloaded:** the 2000 paper by Sandhu, Ferraiolo and Kuhn that became the standard. NIST's link returns "not found". The NIST FAQ describes the standard's four parts, and the 1992 and 1996 papers cover the rest, so nothing in the script depends on it. The standard itself (INCITS 359) costs money, and wasn't bought.
   Six points are marked _(general)_: roles switched on per session being rare in web apps, the effective-keys page, hide or disable, reviews with end dates, short cache times, and the ready-made rule books. _Recommended: keep them._

2. **Illustrative values:** names, orders, shops, "20 helpers", "4 of 6 buttons", "36 roles". Kai, Mia and Ravi are new. Ana appears in the other security modules as a customer, and RBAC is mostly about staff. _Recommended._

3. **Key rings run through all the steps:** a key is a permission, a ring is a role, the board of rings is the Role book, and the list of who holds which ring is the Users DB. _Recommended._

4. **Two lanes behind the API:** up to "who has which role", down to "what each role may do". Each request visibly asks both. _Recommended._

5. **Separation of duties uses a cashier, not a manager's approval.** Static SoD is about roles that nobody may hold together. "Nobody approves their own refund" needs data about the refund, so it's one line in step 6 and belongs to step 8's idea. _Recommended._

6. **Step 8 is "only your shop", not "only your own order".** Kai is staff, so his limit is his shop. It's the same idea (the role isn't enough, the thing decides the rest), and it follows straight on from step 7's 36 roles. _Recommended._

7. **OWASP's advice is honest in the module:** it prefers attribute- and relationship-based access over RBAC for applications. Step 7 and step 8 say so, and say where roles still help (jobs). _Recommended._

8. **Not covered** (one line at most): ABAC and ReBAC in detail, the standard's formal model and its functions, roles in identity providers and SCIM, roles across several companies (multi-tenancy), and audit logging. _Recommended._

9. **What trying things out changed or sharpened:**
   - **The hierarchy carries the separation-of-duty rule:** making Mia a cashier was refused too, because her manager ring contains the helper ring. That's now a line in step 6.
   - **Checking a role's name missed the new "pricing" role,** and checking the key found it. That's step 3's story.
   - **An unknown person or key gave "no"** without any extra code, because a missing role has no keys.

10. **Small code liberties:** the examples leave out types and imports, and `can`, `getKeys`, `assignRole`, `route`, `reloadKeys` and `ChangePriceButton` are invented helpers, to keep the lines short. _Recommended._

## Changes made while building

- **The parts keep their English names in Sinhala,** as in the other modules, so the panel matches the labels in the scene.
- **Refusing a role that clashes answers 409 Conflict,** not 403: Mia may give roles, but this pair isn't allowed. The script didn't name a status.
- **In step 7, no message crosses the wire to the Role book,** so it stays dim while the Users DB lane lights up.
- **Some headings and sentences were reworded,** because the panel puts a colon after each heading.
- **Changed with the ABAC module (2026-12-09):** step 8 no longer says that ReBAC has a module of its own, because the catalog has none. It now says the ABAC module introduces it (ABAC script, Review 7).
