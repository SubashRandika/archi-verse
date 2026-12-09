# Module script: Attribute-Based Access Control (ABAC), name tags and a rule card

- **Status:** Script approved (2026-12-09) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-09, with downloads and Cedar's checker allowed:
  - the analogy: name tags, labels and a rule card;
  - six parts: Kai's browser, the Shop API (the enforcement point), a Policy engine of its own (the decision point), the Users DB and the Orders DB (where the properties come from) and the Policies (the rule card);
  - two scenarios: "The label from the browser" and "The old badge";
  - Cedar for the policy examples, checked with Cedar's own checker;
  - ReBAC, option (a): covered in step 8's Advanced text, and one sentence in the RBAC module's step 8 changes to match (Review 7);
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the
  technical detail with a worked example.
- It uses the same shop and staff as the RBAC module: Kai, a helper, and Mia, the manager. Mia is only named, not drawn.
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/abac-facts/`:
  - **NIST:** SP 800-162, _Guide to Attribute Based Access Control (ABAC) Definition and Considerations_ (2014); SP 800-205, _Attribute Considerations for Access Control Systems_ (2019).
  - **OASIS:** XACML 3.0 core specification: decisions, combining algorithms, and how an enforcement point treats them.
  - **OWASP:** the Authorization Cheat Sheet (its ABAC and ReBAC section quotes NIST SP 800-162).
  - **Cedar** documentation: policy syntax, and how a decision is made. **Open Policy Agent** documentation: introduction and philosophy. **OpenFGA**: authorization concepts (ReBAC, Zanzibar). **AWS IAM**: "What is ABAC for AWS?".
  - _(tried out)_ means the policy was run with Cedar 4.15's own checker here: `.playwright-mcp/abac-verify.mjs`, results in `abac-verify.log`. All 10 cases give the expected decision.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Say what ABAC is: a decision from the properties of the person, the thing, the action and the situation, and a set of rules.
2. Write one rule that compares properties, instead of one role for every case.
3. Name the parts of an ABAC system (enforcement, decision, information and administration points) and what each one does.
4. Say where properties must come from, and why never from the request.
5. Explain "refuse unless a rule says yes" and "a refusal wins".
6. Build a front end that shows only the actions the server will allow, and say when relationships (ReBAC) fit better than attributes.

## The running example

| Thing        | Value (illustrative)                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------- |
| Kai          | **helper**, shop **Colombo**, refund limit **Rs 10,000**, shift **9:00 to 18:00**              |
| Mia          | **manager**, shop Colombo. Named only, not in the scene                                        |
| Order 2041   | Colombo, Rs 4,500, paid                                                                        |
| Order 3017   | Kandy, Rs 3,200, paid                                                                          |
| Order 2058   | Colombo, Rs 25,000, paid                                                                       |
| Order 2077   | Colombo, Rs 1,800, **already refunded**                                                        |
| Time         | Kai works at 10:00, and once at 20:00                                                          |
| In the story | property = a name tag or a label, policy = the rule card, Policy engine = Mum reading the card |

## The scene

| Part          | Shape    | Label         | Role                                                                      |
| ------------- | -------- | ------------- | ------------------------------------------------------------------------- |
| Kai's browser | client   | Kai's browser | The helper at work                                                        |
| Shop API      | service  | Shop API      | **Enforces:** asks for a decision, then keeps to it (PEP)                 |
| Policy engine | service  | Policy engine | **Decides:** reads the rules and the properties, says allow or deny (PDP) |
| Users DB      | database | Users DB      | **Properties of people:** job, shop, refund limit (PIP)                   |
| Orders DB     | database | Orders DB     | **Properties of orders:** shop, amount, status (PIP)                      |
| Policies      | document | Policies      | **The rules,** written, tested and stored (PAP)                           |

**Wires:** Kai's browser → Shop API → Policy engine, and from the Policy engine to the Users DB, the Orders DB and the Policies. All five are always drawn.

**What you can see:** every request goes one way along the row, Kai → API → engine. Then the engine fans out: up for the person's properties, across for the order's, down for the rules. The answer comes back along the row.

**Layout** (look-dev screenshots: `.playwright-mcp/abac/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai, the API and the engine in a row from the left. To the engine's right, the Users DB above, the Orders DB level, and the Policies below. Nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: Rules about labels

### Step 1. From rings to labels

**Scene:** the RBAC module ended with 36 roles, one for each job in each shop. Here they shrink to three jobs (at the Policies: "36 roles → 3 jobs"). Each person gets labels instead (at the Users DB: "Kai: helper, Colombo"), and so does each order (at the Orders DB: "2041: Colombo, Rs 4,500"). One rule replaces the shop roles (at the Policies: "1 rule for all shops").

#### Beginner

> Mum had made a key ring for every garden, and there were far too many. So she tries something new. Every child wears a name tag: “Front garden”. Every gate gets a label: “Front garden”. And on the fridge there's one rule card: “You may open a gate if its label matches your name tag.” One card, for every gate and every child.

> **Like in real life:** a cinema ticket shows the film, the time and the seat. The usher reads the ticket. Nobody keeps a list of who may sit where.

#### Advanced

> - **ABAC** grants or denies a request from the properties of the person (subject), the properties of the thing (object), the situation (environment conditions), and a set of policies written in terms of them (NIST SP 800-162).
> - **A property (attribute)** is a name and a value: `shop = Colombo` (NIST).
> - **Why:** RBAC needs a new, narrow role for every extra condition, and roles multiply: "role explosion" (NIST). ABAC needs nobody to be given access to each thing in advance.
> - **Roles don't go away.** The job becomes one property among others, and isn't always needed (OWASP).
> - **It has a price.** NIST warns that ABAC across a whole organisation is expensive, and suggests starting small, with a few kinds of things.

> **Example:**
>
> ```text
> kai   job=helper  shop=Colombo
> 2041  shop=Colombo  amount=4500
>
> rule  job is helper, and
>       the shops match
> ```

**Terms:** Attribute · Attribute-based access control

### Step 2. Four kinds of labels

**Scene:** Kai asks to refund order 2041. The four kinds of label light up where they come from. The action is in his request (at Kai's browser: "do: refund 2041"). The person's labels are in the Users DB (at the Users DB: "who: helper, Colombo"), and the order's in the Orders DB (at the Orders DB: "what: Colombo, Rs 4,500"). The situation is known when the request arrives (at the Shop API: "when: 10:00, shop Wi-Fi").

#### Beginner

> Mum's rule card can look at four things. Who are you? That's your name tag. What do you want to touch? That's the label on the box. What do you want to do with it: open it, take it, paint it? And what's happening right now: is it bedtime, is it raining? Every rule is made from these four.

> **Like in real life:** a lifeguard looks at how old you are, which pool it is, whether you want to swim or dive, and whether a storm is coming.

#### Advanced

> - **Subject attributes:** job, shop, refund limit, training done. A subject can be a person or a machine (NIST).
> - **Object attributes:** shop, amount, status, owner. They're usually set when the thing is created (NIST).
> - **The action (operation):** refund, view, cancel (NIST).
> - **Environment conditions** don't belong to the person or the thing: time, day, place, the current threat level (NIST).
> - **OWASP's example:** a sales representative may open the customer database from the office network during working hours, but not from home at midnight.
> - **Cedar calls them** principal, action, resource and context.

> **Example:**
>
> ```text
> principal  kai
> action     refund
> resource   order 2041
> context    hour = 10
> ```

**Terms:** Subject attribute · Object attribute · Environment condition

### Step 3. One rule, every shop

**Scene:** the Policies hold one rule (at the Policies: "helper + same shop"). Kai refunds 2041. The engine compares (at the Policy engine: "Colombo = Colombo ✓"), and it works (at Kai's browser: "refund created ✓"). Then order 3017 from Kandy (at the Policy engine: "Kandy ≠ Colombo ✗"), so no (amber, at Kai's browser: "403: not your shop"). A new shop opens in Galle. Its helpers get the label "Galle", and the rule stays as it is (at the Policies: "Galle: no change").

#### Beginner

> The rule card says: “Open a gate only if its label matches your name tag.” Kai's tag says Colombo. The Colombo gate: yes! The Kandy gate: no. Then a new garden is planted in Galle. Mum doesn't touch the rule card at all. She just writes “Galle” on the new gardener's name tag.

> **Like in real life:** a "residents only" parking sign. It doesn't list names. It asks whether your permit shows this street.

#### Advanced

> - **One rule covers every shop,** because it compares two properties instead of naming a value.
> - **A new shop is new data,** not a new rule or role. AWS: ABAC needs fewer policies, and new resources need no policy change.
> - **It's the object-level check** from the Secure API Communication module (BOLA), written as a rule for every order.
> - **Cedar:** a policy with only a scope works like RBAC. Conditions in `when` and `unless` that read properties make it ABAC (Cedar).
> - **Tried out:** Cedar allows 2041 and refuses 3017 _(tried out)_.

> **Example:**
>
> ```text
> permit (
>   principal,
>   action == Action::"refund",
>   resource
> ) when {
>   principal.job == "helper" &&
>   principal.shop == resource.shop
> };
> ```

**Terms:** Policy

---

## Chapter 2: How a decision is made

### Step 4. Ask, decide, enforce

**Scene:** Kai refunds 2041. The Shop API doesn't decide on its own (at the Shop API: "asks, doesn't decide"). It asks the engine: "May Kai refund 2041?". The engine reads the rules for refunds from the Policies, and decides (at the Policy engine: "allow: helpers-own-shop"). The answer goes back, and the API does the refund (at Kai's browser: "refund created ✓").

#### Beginner

> The gate doesn't make up its own mind. It rings a bell, and Mum comes. Mum reads the rule card and says yes or no. The gate only does what Mum says. That way, every gate in the house follows the same card.

> **Like in real life:** a shop assistant calls the manager to approve a return. The manager decides, and the assistant hands over the money.

#### Advanced

> - **Four parts,** named by NIST SP 800-162 and XACML:
>   - the **enforcement point (PEP)** keeps to the decision: here, the Shop API;
>   - the **decision point (PDP)** makes it: the Policy engine;
>   - the **information points (PIP)** supply the properties: the two databases;
>   - the **administration point (PAP)** is where rules are written, tested and stored: the Policies.
> - **Central or local:** the decision point can be a shared service, or a part of each app (NIST). Cedar is a library, and Amazon Verified Permissions hosts it as a service. Open Policy Agent usually runs next to each service.
> - **Decoupling:** the rules can change without changing the service's code. Services "offload" decisions to the engine (Open Policy Agent).
> - **Decisions with reasons:** Cedar returns the policies that decided, which is what an audit log needs.
> - **The cost** is one more call for every request. Keep the engine close, and cache properties where that's safe (NIST, step 5).

> **Example:**
>
> ```text
> isAuthorized({
>   principal: kai,
>   action: "refund",
>   resource: order2041,
> })
> // allow
> ```

**Terms:** Policy enforcement point · Policy decision point · Policy administration point

### Step 5. Where labels come from

**Scene:** Kai refunds 3017. His request names only the order (at Kai's browser: "do: refund 3017"). The engine fetches Kai's labels from the Users DB (at the Users DB: "Kai: helper, Colombo") and the order's from the Orders DB (at the Orders DB: "3017: Kandy"). It compares them (at the Policy engine: "Kandy ≠ Colombo ✗"), so no (amber, at Kai's browser: "403: not your shop").

#### Beginner

> Mum doesn't ask Kai which garden is his. She reads the name tag she wrote herself. And she reads the label on the gate, not what Kai says is on it. Kai could make a mistake. Or tell a little fib!

> **Like in real life:** a bank reads your balance from its own books, not from the number you write on the slip.

#### Advanced

> - **Information points** are where the decision point gets its properties (NIST).
> - **Trusted sources only:** human resources, the identity provider, the service that owns the order. "An individual should not be able to alter his or her own" properties (NIST).
> - **Object properties "must not be modifiable by the subject** to manipulate the outcome" (NIST). So never from the request body, the URL or a hidden form field (scenario "The label from the browser").
> - **Tokens:** a signed token can carry some of the person's properties, but they're a copy from sign-in, and can be out of date (scenario "The old badge").
> - **Who fetches?** Either the engine, through the information points (XACML), or the API, which loads the data and hands it over (the usual way with Cedar). Either is fine. What matters is where the data comes from.
> - **Speed:** looking things up for every request costs time. NIST: cached properties are faster, but less safe the longer they're kept.

> **Example:**
>
> ```text
> const order = await db.order(id);
> // the shop comes from the database,
> // not from the request
> isAuthorized({ …, resource: order });
> ```

**Terms:** Policy information point · Authoritative source

### Step 6. Limits and the clock

**Scene:** two new lines on the rule card (at the Policies: "+ limit + shift hours"). Kai refunds 2058 (at the Users DB: "Kai: limit Rs 10,000"; at the Orders DB: "2058: Rs 25,000"). It's over his limit (at the Policy engine: "25,000 > 10,000 ✗"), so no (amber, at Kai's browser: "403: over your limit"). A manager can do it, because another rule allows managers. That evening, Kai tries to refund 2041 (at the Policy engine: "20:00: after shift ✗"; amber, at Kai's browser: "403: outside shift hours").

#### Beginner

> The rule card gets two more lines. “Only boxes you can lift.” And “Only before bedtime.” Kai wants to open the giant box: no, it's too heavy, ask Mum. Later, after bedtime, he wants the small box: no, it's too late. The same Kai, the same box, but a different moment.

> **Like in real life:** a bank card that pays only up to a daily limit, and a shop that sells some things only during certain hours.

#### Advanced

> - **Numbers can be compared:** the order's amount with the person's limit.
> - **Above the limit,** a different rule allows managers. No new role is needed, and Mia can do it _(tried out)_.
> - **Situation properties** come from the server, not the browser: the server's clock, in the shop's time zone (general).
> - **OWASP:** ABAC fits least privilege better than RBAC, because it can use time of day, device and place.
> - **Test the edges** of time rules: 17:59 and 18:00, time zones, holidays (general).
> - **Tried out:** refused for 2058 and at 20:00, allowed for Mia _(tried out)_.

> **Example:**
>
> ```text
> when {
>   principal.job == "helper" &&
>   principal.shop == resource.shop &&
>   resource.amount <=
>     principal.limit &&
>   context.hour >= 9 &&
>   context.hour < 18
> };
> ```

**Terms:** Request context

---

## Chapter 3: Living with rules

### Step 7. Refuse unless a rule says yes

**Scene:** Kai refunds 2077, which was refunded last week. The helper rule matches (at the Policy engine: "own shop ✓ · limit ✓"). But so does a rule against it (at the Policies: "never refund twice"). The refusal wins (at the Policy engine: "a forbid wins: deny"; amber, at Kai's browser: "403: already refunded"). Then Kai tries to change a price. No rule mentions prices for helpers (at the Policy engine: "no rule matched: deny"), so no (amber, at Kai's browser: "403: not allowed").

#### Beginner

> Two lines on the card can disagree. “You may open your own toy box” says yes. “Nobody opens a box that's already empty” says no. Mum's rule: if one line says no, it's no. And if no line talks about it at all, that's a no too. Only a clear yes opens the box.

> **Like in real life:** your ticket lets you into the pool, but the "closed for cleaning" sign still wins.

#### Advanced

> - **Default deny:** nothing is allowed unless a rule allows it (Cedar, OWASP).
> - **A forbid beats a permit** in Cedar. Forbid rules are "guardrails" that no permit rule can cross. Even Mia can't refund 2077 _(tried out)_.
> - **XACML has four answers:** Permit, Deny, NotApplicable (no rule matched) and Indeterminate (an error). Its combining algorithms decide when rules disagree, for example "deny-overrides".
> - **Fail closed:** a "deny-biased" enforcement point allows only a clear Permit. Everything else is a refusal (XACML).
> - **Errors:** Cedar skips a rule that fails, and reports it. XACML answers Indeterminate. Either way, the API refuses.
> - **Open Policy Agent** usually starts a policy with `default allow := false` (general).

> **Example:**
>
> ```text
> forbid (
>   principal,
>   action == Action::"refund",
>   resource
> ) when {
>   resource.status == "refunded"
> };
> ```

**Terms:** Default deny · Deny overrides

### Step 8. The front end asks per row

**Scene:** Kai opens his list of orders. The API asks the engine about all four at once (at the Shop API: "4 orders, 1 question"). Only one may be refunded (at the Policy engine: "1 of 4 refundable"). The list comes back with the allowed actions (at Kai's browser: "Refund only on 2041"). Kai clicks it. The API asks again anyway (at the Policy engine: "checked again: allow"), and it works (at Kai's browser: "refund created ✓"). Every decision is written down, with the rule that made it (at the Policy engine: "logged: who, what, why").

#### Beginner

> Kai's list has four boxes. Before he sees it, Mum looks at each box and puts a green sticker on the one he may open. So Kai only sees a “Refund” button where it will work. When he presses it, Mum checks again anyway, because a sticker can fall off.

> **Like in real life:** a menu that marks the dishes you may have with your allergy. The waiter still asks the kitchen.

#### Advanced

> - **The browser can't run the rules.** It doesn't have the properties or the rules, and shouldn't.
> - **The server sends the allowed actions** with each item, or answers one batch question. The buttons then match the server exactly.
> - **Still check every request** (OWASP). The list is a snapshot.
> - **Filtering a list:** "Which orders may Kai refund?" can be turned into a database filter by partial evaluation (Cedar, Open Policy Agent) (general).
> - **Audit:** log each decision with the rules that made it (Cedar's diagnostics).
> - **ReBAC:** rules about relationships, such as "Kai works in this shop" or "you may see a file if you may see its folder". OpenFGA stores them as tuples, like Google's Zanzibar, and can also answer "which things may Kai see?". It can cover RBAC, and ABAC when properties are written as relationships (OpenFGA).
> - **OWASP prefers ABAC and ReBAC** over RBAC for applications. Many apps combine them: roles for jobs, properties for conditions, relationships for sharing and ownership.

> **Example:**
>
> ```json
> {
>   "id": 2041,
>   "total": 4500,
>   "actions": ["refund"]
> }
> ```

**Terms:** Allowed actions · Relationship-based access control · Decision log

---

## Scenarios

### The label from the browser (branches from step 5)

This scenario has one step.

1. **The shop in the request.**
   - _Scene:_ a new page sends the order's shop with the refund (at Kai's browser: "refund 3017, Colombo"). The API passes it on as it is (at the Shop API: "shop from the request"). The engine compares (at the Policy engine: "Colombo = Colombo ✓"), and the Kandy order is refunded (red, at the Shop API: "Kandy order refunded"). The team changes the API: the shop now comes from the Orders DB
     (at the Shop API: "shop from Orders DB"; at the Orders DB: "3017: Kandy"). Kai tries again (at the Policy engine: "Kandy ≠ Colombo ✗"; amber, at Kai's browser: "403: not your shop").
   - _Beginner:_ Kai says, “This is a Colombo gate!” And the gate believes him, without looking. Oops! It was the Kandy gate. Since then, the gate always reads its own label.
   - _Advanced:_ **The rule was right; its input was wrong.** A property that decides access came from the person asking. NIST: object properties "must not be modifiable by the subject to manipulate the outcome". **Send only IDs** from the browser, and load everything else on the server. **The same goes for** URLs, hidden form fields, cookies the page sets itself, and headers such as `X-Shop` (general).
     **Make it hard to get wrong:** one function that loads the order and asks the engine, used by every route (general). **Test it:** send a wrong shop, and expect a refusal.
   - _Example:_

     ```text
     // wrong: from the request
     resource: { shop: body.shop }
     // right: from the database
     resource: await db.order(id)
     ```

   - _Everyday example:_ a ticket inspector who believes you when you say your ticket is first class.
   - _Terms:_ Untrusted input

### The old badge (branches from step 6)

This scenario has one step.

1. **Moved, but not on paper.**
   - _Scene:_ Mia moves Kai to the Kandy shop (at the Users DB: "Kai: helper, Kandy"). Kai's token is from this morning, and still says Colombo (at Kai's browser: "token: shop Colombo"). The API takes the shop from the token (at the Shop API: "shop from the token"). Kai refunds 2041 in Colombo (red, at the Shop API: "allowed on old shop"). The team changes the API:
     the shop comes from the Users DB (at the Policy engine: "Colombo ≠ Kandy ✗"; amber, at Kai's browser: "403: not your shop").
   - _Beginner:_ Kai has moved to the Kandy garden. But he's still wearing yesterday's name tag, the one that says Colombo! The Colombo gate reads the tag and opens. So Mum stops reading name tags. She looks in her own notebook, which she changed this morning.
   - _Advanced:_ **A token is a copy** of the properties from when the person signed in. It's true until it expires, even if the source has changed. **NIST:** properties that are refreshed less often are less safe: rights may have changed since the last refresh. **Choose per property:** ones that rarely change (an employee number) can come from the token. Ones that change and matter (shop, limit, job)
     are looked up, or kept short. **When properties change,** end or refresh the person's sessions (JWT module). **The opposite mistake:** looking everything up for every request is slow. A short cache is a good middle way (NIST).
   - _Example:_

     ```text
     // token: shop Colombo (09:00)
     // Users DB: Kandy (11:00)
     const user = await db.user(sub);
     isAuthorized({ principal: user, … });
     ```

   - _Everyday example:_ last year's school badge, which still opens the old classroom.
   - _Terms:_ Stale attribute

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, the helper, with his name tag.
  - _Advanced:_ the helper's admin page. Shows buttons from the list of allowed actions, and sends IDs, never properties that decide access. Nothing here protects anything.
- **Technologies:** any modern browser; a Next.js admin app.

### Shop API (service)

- **Purpose:**
  - _Beginner:_ the gate. It asks Mum, and does what she says.
  - _Advanced:_ the enforcement point (PEP). Puts the question together (who, which action, on what, in which situation), asks the engine, and keeps to the answer. Anything but "allow" is a refusal.
- **Technologies:** Next.js Route Handlers and Server Actions, Express, an API gateway.

### Policy engine (service)

- **Purpose:**
  - _Beginner:_ Mum, reading the rule card.
  - _Advanced:_ the decision point (PDP). Checks the rules against the properties, and answers allow or deny, with the rules that decided.
- **Technologies:** Cedar (a library, or Amazon Verified Permissions), Open Policy Agent, XACML products.

### Users DB (database)

- **Purpose:**
  - _Beginner:_ Mum's notebook: which child looks after which garden.
  - _Advanced:_ an information point (PIP) for people: job, shop, refund limit. Owned by HR or the identity provider, and changed only by them.
- **Technologies:** PostgreSQL, MySQL; the identity provider's user properties (Keycloak, Microsoft Entra ID).

### Orders DB (database)

- **Purpose:**
  - _Beginner:_ the labels on the gates and boxes.
  - _Advanced:_ an information point (PIP) for orders: shop, amount, status. Set when the order is created, never by the person asking.
- **Technologies:** PostgreSQL, MySQL.

### Policies (document)

- **Purpose:**
  - _Beginner:_ the rule card on the fridge.
  - _Advanced:_ the administration point (PAP). The rules, kept in version control, reviewed, and tested with a table of cases before they go live.
- **Technologies:** Cedar policy files, Rego (Open Policy Agent), XACML.

## Glossary (all terms used above)

Allowed actions · Attribute · Attribute-based access control · Authoritative source · Decision log · Default deny · Deny overrides · Environment condition · Object attribute · Policy · Policy administration point · Policy decision point · Policy enforcement point · Policy information point · Relationship-based access control · Request context · Stale attribute · Subject attribute · Untrusted input

## Review

1. **All the planned sources were downloaded.** Five points are marked _(general)_: server time in the shop's time zone, testing the edges of time rules, `default allow := false` in Open Policy Agent, partial evaluation for lists, and the extra advice in "The label from the browser" (headers, one shared function). _Recommended: keep them._

2. **Illustrative values:** the amounts, Kai's limit of Rs 10,000, the shift from 9:00 to 18:00, orders 2058 and 2077, the Galle shop, "36 roles → 3 jobs", "1 of 4 refundable". Orders 2041 and 3017 are the same as in the RBAC module. _Recommended._

3. **Name tags, labels and a rule card** run through all the steps: a name tag is a person's property, a label is a thing's, the rule card is the Policies, and Mum is the Policy engine. The gate is the API. It follows straight on from RBAC's last step, where Mum writes each child's garden on their door. _Recommended._

4. **The engine fetches the properties itself in the scene,** up to the Users DB and across to the Orders DB. That's the XACML picture, and it shows the information points clearly. Step 5's Advanced text says that with Cedar the API usually loads the data and hands it over. _Recommended._

5. **Cedar for the policies,** shown as `text`, because the app has no Cedar colouring. Rego and XACML are named, not shown. _Recommended._

6. **Step 8 holds both the front end and ReBAC.** ReBAC is two bullets in the Advanced text, not a scene. _Recommended._ The alternative is a ninth step for ReBAC, which would need a new part (a relationships store).

7. **The RBAC module's step 8 changes by one sentence,** in English and Sinhala. Now: "Rules about properties are ABAC. Rules about relationships, such as “Kai works in this shop”, are relationship-based (ReBAC). Both have their own modules." New: "Rules about properties are ABAC, which has its own module. It also introduces relationship-based access (ReBAC), for rules such as “Kai works in this shop”." The RBAC script records the change. _Recommended._

8. **Mia is named, not drawn.** She's the manager the refund over the limit goes to (step 6), and she moves Kai to Kandy ("The old badge"). That happens in the Users DB. Six parts are enough. _Recommended._

9. **What trying things out changed or sharpened:**
   - **A forbid stops Mia too:** the manager rule allows any amount, but "never refund twice" still wins. That's now a line in step 7.
   - **"No rule matched" leaves no reason:** Cedar's list of deciding rules is empty. So step 7's badge says "no rule matched: deny".
   - **Rule names:** the checker reports rules by the names they're stored under. "helpers-own-shop" is the name the shop would give it.

10. **Not covered** (one line at most): XACML's own syntax, NGAC, sharing properties between organisations, Cedar schemas and validation, Rego in detail, speeding up policies, and the formal ABAC models. Small code liberties: `db.order`, `db.user` and `isAuthorized` with plain names are shortened, and the examples leave out types and imports. _Recommended._

## Changes made while building

- **The parts keep their English names in Sinhala,** as in the other modules, so the panel matches the labels in the scene.
- **Some Advanced bullets were reworded,** because the panel puts a colon after each heading. For example, "Still check every request" now reads "the list is a snapshot (OWASP)", and "OWASP prefers ABAC and ReBAC" became "OWASP's preference".
- **In step 2, the question stops at the engine.** The step is about where the labels come from, so it ends with the four labels showing, before any decision.
- **Refund requests carry no amount or shop,** only the order's ID, to match step 5. Only "The label from the browser" sends a shop.
- **The RBAC module's step 8 sentence changed** in English and Sinhala, as Review 7 describes. The RBAC script records it.
