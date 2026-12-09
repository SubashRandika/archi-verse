import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Attribute-Based Access Control module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/attribute-based-access-control.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Rules about labels ---------------------------------------------------------------
  "rings-to-labels": step(
    "From rings to labels",
    "The RBAC module ended with 36 roles, one for each job in each shop. Here they shrink to three jobs (“36 roles → 3 jobs”). Each person gets labels instead (“Kai: helper, Colombo”), and so does each order (“2041: Colombo, Rs 4,500”). One rule replaces the shop roles (“1 rule for all shops”).",
    {
      body: [
        p(
          "Mum had made a key ring for every garden, and there were far too many. So she tries something new. Every child wears a name tag: “Front garden”. Every gate gets a label: “Front garden”. And on the fridge there’s one rule card: “You may open a gate if its label matches your name tag.” One card, for every gate and every child.",
        ),
      ],
      example: [
        p(
          "A cinema ticket shows the film, the time and the seat. The usher reads the ticket. Nobody keeps a list of who may sit where.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "ABAC",
            "grants or denies a request from the properties of the person (subject), the properties of the thing (object), the situation (environment conditions), and a set of policies written in terms of them (NIST SP 800-162).",
          ],
          ["A property (attribute)", "a name and a value: shop = Colombo (NIST)."],
          [
            "Why",
            "RBAC needs a new, narrow role for every extra condition, and roles multiply: “role explosion” (NIST). ABAC needs nobody to be given access to each thing in advance.",
          ],
          [
            "Roles don’t go away",
            "the job becomes one property among others, and isn’t always needed (OWASP).",
          ],
          [
            "It has a price",
            "NIST warns that ABAC across a whole organisation is expensive, and suggests starting small, with a few kinds of things.",
          ],
        ),
      ],
      example: [code("text", "Labels and one rule", exampleCode.ringsToLabels)],
    },
  ),

  "four-labels": step(
    "Four kinds of labels",
    "Kai asks to refund order 2041. The four kinds of label light up where they come from. The action is in his request (“do: refund 2041”). The person’s labels are in the Users DB (“who: helper, Colombo”), and the order’s in the Orders DB (“what: Colombo, Rs 4,500”). The situation is known when the request arrives (“when: 10:00, shop Wi-Fi”).",
    {
      body: [
        p(
          "Mum’s rule card can look at four things. Who are you? That’s your name tag. What do you want to touch? That’s the label on the box. What do you want to do with it: open it, take it, paint it? And what’s happening right now: is it bedtime, is it raining? Every rule is made from these four.",
        ),
      ],
      example: [
        p(
          "A lifeguard looks at how old you are, which pool it is, whether you want to swim or dive, and whether a storm is coming.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Subject attributes",
            "job, shop, refund limit, training done. A subject can be a person or a machine (NIST).",
          ],
          [
            "Object attributes",
            "shop, amount, status, owner. They’re usually set when the thing is created (NIST).",
          ],
          ["The action (operation)", "refund, view, cancel (NIST)."],
          [
            "Environment conditions",
            "they belong to neither the person nor the thing: time, day, place, the current threat level (NIST).",
          ],
          [
            "OWASP’s example",
            "a sales representative may open the customer database from the office network during working hours, but not from home at midnight.",
          ],
          ["Cedar calls them", "principal, action, resource and context."],
        ),
      ],
      example: [code("text", "The four parts of a question", exampleCode.fourLabels)],
    },
  ),

  "one-rule": step(
    "One rule, every shop",
    "The Policies hold one rule (“helper + same shop”). Kai refunds 2041. The engine compares (“Colombo = Colombo ✓”), and it works (“refund created ✓”). Then order 3017 from Kandy (“Kandy ≠ Colombo ✗”), so no (“403: not your shop”). A new shop opens in Galle. Its helpers get the label “Galle”, and the rule stays as it is (“Galle: no change”).",
    {
      body: [
        p(
          "The rule card says: “Open a gate only if its label matches your name tag.” Kai’s tag says Colombo. The Colombo gate: yes! The Kandy gate: no. Then a new garden is planted in Galle. Mum doesn’t touch the rule card at all. She just writes “Galle” on the new gardener’s name tag.",
        ),
      ],
      example: [
        p(
          "A “residents only” parking sign. It doesn’t list names. It asks whether your permit shows this street.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "One rule covers every shop",
            "because it compares two properties instead of naming a value.",
          ],
          [
            "A new shop is new data",
            "not a new rule or role. AWS: ABAC needs fewer policies, and new resources need no policy change.",
          ],
          [
            "It’s the object-level check",
            "from the Secure API Communication module (BOLA), written as a rule for every order.",
          ],
          [
            "Cedar",
            "a policy with only a scope works like RBAC. Conditions in “when” and “unless” that read properties make it ABAC.",
          ],
          ["Tried out", "Cedar allows 2041 and refuses 3017."],
        ),
      ],
      example: [code("text", "One Cedar policy", exampleCode.oneRule)],
    },
  ),

  // ----- Chapter 2: How a decision is made -----------------------------------------------------------
  "ask-decide-enforce": step(
    "Ask, decide, enforce",
    "Kai refunds 2041. The Shop API doesn’t decide on its own (“asks, doesn’t decide”). It asks the engine: “May Kai refund 2041?”. The engine reads the rules for refunds from the Policies, and decides (“allow: helpers-own-shop”). The answer goes back, and the API does the refund (“refund created ✓”).",
    {
      body: [
        p(
          "The gate doesn’t make up its own mind. It rings a bell, and Mum comes. Mum reads the rule card and says yes or no. The gate only does what Mum says. That way, every gate in the house follows the same card.",
        ),
      ],
      example: [
        p(
          "A shop assistant calls the manager to approve a return. The manager decides, and the assistant hands over the money.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The enforcement point (PEP)",
            "keeps to the decision: here, the Shop API (NIST SP 800-162, XACML).",
          ],
          ["The decision point (PDP)", "makes it: the Policy engine."],
          ["The information points (PIP)", "supply the properties: the two databases."],
          [
            "The administration point (PAP)",
            "where rules are written, tested and stored: the Policies.",
          ],
          [
            "Central or local",
            "the decision point can be a shared service, or a part of each app (NIST). Cedar is a library, and Amazon Verified Permissions hosts it as a service. Open Policy Agent usually runs next to each service.",
          ],
          [
            "Decoupling",
            "the rules can change without changing the service’s code. Services “offload” decisions to the engine (Open Policy Agent).",
          ],
          [
            "Decisions with reasons",
            "Cedar returns the policies that decided, which is what an audit log needs.",
          ],
          [
            "The cost",
            "one more call for every request. Keep the engine close, and cache properties where that’s safe (NIST).",
          ],
        ),
      ],
      example: [code("text", "The API asks", exampleCode.askDecideEnforce)],
    },
  ),

  "where-labels-come-from": step(
    "Where labels come from",
    "Kai refunds 3017. His request names only the order (“do: refund 3017”). The engine fetches Kai’s labels from the Users DB (“Kai: helper, Colombo”) and the order’s from the Orders DB (“3017: Kandy”). It compares them (“Kandy ≠ Colombo ✗”), so no (“403: not your shop”).",
    {
      body: [
        p(
          "Mum doesn’t ask Kai which garden is his. She reads the name tag she wrote herself. And she reads the label on the gate, not what Kai says is on it. Kai could make a mistake. Or tell a little fib!",
        ),
      ],
      example: [
        p(
          "A bank reads your balance from its own books, not from the number you write on the slip.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Information points", "where the decision point gets its properties (NIST)."],
          [
            "Trusted sources only",
            "human resources, the identity provider, the service that owns the order. “An individual should not be able to alter his or her own” properties (NIST).",
          ],
          [
            "Object properties",
            "“must not be modifiable by the subject to manipulate the outcome” (NIST). So never from the request body, the URL or a hidden form field.",
          ],
          [
            "Tokens",
            "a signed token can carry some of the person’s properties, but they’re a copy from sign-in, and can be out of date.",
          ],
          [
            "Who fetches?",
            "either the engine, through the information points (XACML), or the API, which loads the data and hands it over (the usual way with Cedar). Either is fine. What matters is where the data comes from.",
          ],
          [
            "Speed",
            "looking things up for every request costs time. NIST: cached properties are faster, but less safe the longer they’re kept.",
          ],
        ),
      ],
      example: [code("text", "The order from the database", exampleCode.whereLabelsComeFrom)],
    },
  ),

  "limits-and-clock": step(
    "Limits and the clock",
    "Two new lines on the rule card (“+ limit + shift hours”). Kai refunds 2058 (“Kai: limit Rs 10,000”, “2058: Rs 25,000”). It’s over his limit (“25,000 > 10,000 ✗”), so no (“403: over your limit”). A manager can do it, because another rule allows managers. That evening, Kai tries to refund 2041 (“20:00: after shift ✗”, “403: outside shift hours”).",
    {
      body: [
        p(
          "The rule card gets two more lines. “Only boxes you can lift.” And “Only before bedtime.” Kai wants to open the giant box: no, it’s too heavy, ask Mum. Later, after bedtime, he wants the small box: no, it’s too late. The same Kai, the same box, but a different moment.",
        ),
      ],
      example: [
        p(
          "A bank card that pays only up to a daily limit, and a shop that sells some things only during certain hours.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Numbers can be compared", "the order’s amount with the person’s limit."],
          [
            "Above the limit",
            "a different rule allows managers. No new role is needed, and Mia can do it (tried out).",
          ],
          [
            "Situation properties",
            "come from the server, not the browser: the server’s clock, in the shop’s time zone.",
          ],
          [
            "OWASP",
            "ABAC fits least privilege better than RBAC, because it can use time of day, device and place.",
          ],
          ["Test the edges of time rules", "17:59 and 18:00, time zones, holidays."],
          ["Tried out", "refused for 2058 and at 20:00, allowed for Mia."],
        ),
      ],
      example: [code("text", "A limit and shift hours", exampleCode.limitsAndClock)],
    },
  ),

  // ----- Chapter 3: Living with rules ----------------------------------------------------------------
  "refuse-unless-yes": step(
    "Refuse unless a rule says yes",
    "Kai refunds 2077, which was refunded last week. The helper rule matches (“own shop ✓ · limit ✓”). But so does a rule against it (“never refund twice”). The refusal wins (“a forbid wins: deny”, “403: already refunded”). Then Kai tries to change a price. No rule mentions prices for helpers (“no rule matched: deny”), so no (“403: not allowed”).",
    {
      body: [
        p(
          "Two lines on the card can disagree. “You may open your own toy box” says yes. “Nobody opens a box that’s already empty” says no. Mum’s rule: if one line says no, it’s no. And if no line talks about it at all, that’s a no too. Only a clear yes opens the box.",
        ),
      ],
      example: [
        p("Your ticket lets you into the pool, but the “closed for cleaning” sign still wins."),
      ],
    },
    {
      body: [
        list(
          ["Default deny", "nothing is allowed unless a rule allows it (Cedar, OWASP)."],
          [
            "A forbid beats a permit in Cedar",
            "forbid rules are “guardrails” that no permit rule can cross. Even Mia can’t refund 2077 (tried out).",
          ],
          [
            "XACML has four answers",
            "Permit, Deny, NotApplicable (no rule matched) and Indeterminate (an error). Its combining algorithms decide when rules disagree, for example “deny-overrides”.",
          ],
          [
            "Fail closed",
            "a “deny-biased” enforcement point allows only a clear Permit. Everything else is a refusal (XACML).",
          ],
          [
            "Errors",
            "Cedar skips a rule that fails, and reports it. XACML answers Indeterminate. Either way, the API refuses.",
          ],
          ["Open Policy Agent", "usually starts a policy with “default allow := false”."],
        ),
      ],
      example: [code("text", "A rule that always wins", exampleCode.refuseUnlessYes)],
    },
  ),

  "per-row": step(
    "The front end asks per row",
    "Kai opens his list of orders. The API asks the engine about all four at once (“4 orders, 1 question”). Only one may be refunded (“1 of 4 refundable”). The list comes back with the allowed actions (“Refund only on 2041”). Kai clicks it. The API asks again anyway (“checked again: allow”), and it works (“refund created ✓”). Every decision is written down, with the rule that made it (“logged: who, what, why”).",
    {
      body: [
        p(
          "Kai’s list has four boxes. Before he sees it, Mum looks at each box and puts a green sticker on the one he may open. So Kai only sees a “Refund” button where it will work. When he presses it, Mum checks again anyway, because a sticker can fall off.",
        ),
      ],
      example: [
        p(
          "A menu that marks the dishes you may have with your allergy. The waiter still asks the kitchen.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The browser can’t run the rules",
            "it doesn’t have the properties or the rules, and shouldn’t.",
          ],
          [
            "The server sends the allowed actions",
            "with each item, or answers one batch question. The buttons then match the server exactly.",
          ],
          ["Still check every request", "the list is a snapshot (OWASP)."],
          [
            "Filtering a list",
            "“Which orders may Kai refund?” can be turned into a database filter by partial evaluation (Cedar, Open Policy Agent).",
          ],
          ["Audit", "log each decision with the rules that made it (Cedar’s diagnostics)."],
          [
            "ReBAC",
            "rules about relationships, such as “Kai works in this shop” or “you may see a file if you may see its folder”. OpenFGA stores them as tuples, like Google’s Zanzibar, and can also answer “which things may Kai see?”. It can cover RBAC, and ABAC when properties are written as relationships (OpenFGA).",
          ],
          [
            "OWASP’s preference",
            "ABAC and ReBAC over RBAC, for applications. Many apps combine them: roles for jobs, properties for conditions, relationships for sharing and ownership.",
          ],
        ),
      ],
      example: [code("json", "One row, with its actions", exampleCode.perRow)],
    },
  ),

  // ----- Scenario: the label from the browser --------------------------------------------------------
  "shop-in-request": step(
    "The shop in the request",
    "A new page sends the order’s shop with the refund (“refund 3017, Colombo”). The API passes it on as it is (“shop from the request”). The engine compares (“Colombo = Colombo ✓”), and the Kandy order is refunded (“Kandy order refunded”). The team changes the API: the shop now comes from the Orders DB (“shop from Orders DB”, “3017: Kandy”). Kai tries again (“Kandy ≠ Colombo ✗”), and the answer is no (“403: not your shop”).",
    {
      body: [
        p(
          "Kai says, “This is a Colombo gate!” And the gate believes him, without looking. Oops! It was the Kandy gate. Since then, the gate always reads its own label.",
        ),
      ],
      example: [p("A ticket inspector who believes you when you say your ticket is first class.")],
    },
    {
      body: [
        list(
          [
            "The rule was right; its input was wrong",
            "a property that decides access came from the person asking. NIST: object properties “must not be modifiable by the subject to manipulate the outcome”.",
          ],
          ["Send only IDs from the browser", "load everything else on the server."],
          [
            "The same goes for",
            "URLs, hidden form fields, cookies the page sets itself, and headers such as X-Shop.",
          ],
          [
            "Make it hard to get wrong",
            "one function that loads the order and asks the engine, used by every route.",
          ],
          ["Test it", "send a wrong shop, and expect a refusal."],
        ),
      ],
      example: [code("text", "Where the shop comes from", exampleCode.shopInRequest)],
    },
  ),

  // ----- Scenario: the old badge ---------------------------------------------------------------------
  "moved-not-on-paper": step(
    "Moved, but not on paper",
    "Mia moves Kai to the Kandy shop (“Kai: helper, Kandy”). Kai’s token is from this morning, and still says Colombo (“token: shop Colombo”). The API takes the shop from the token (“shop from the token”). Kai refunds 2041 in Colombo (“allowed on old shop”). The team changes the API: the shop comes from the Users DB (“Colombo ≠ Kandy ✗”), and the answer is no (“403: not your shop”).",
    {
      body: [
        p(
          "Kai has moved to the Kandy garden. But he’s still wearing yesterday’s name tag, the one that says Colombo! The Colombo gate reads the tag and opens. So Mum stops reading name tags. She looks in her own notebook, which she changed this morning.",
        ),
      ],
      example: [p("Last year’s school badge, which still opens the old classroom.")],
    },
    {
      body: [
        list(
          [
            "A token is a copy",
            "it holds the properties from when the person signed in. It’s trusted until it expires, even if the source has changed.",
          ],
          [
            "NIST",
            "properties that are refreshed less often are less safe: rights may have changed since the last refresh.",
          ],
          [
            "Choose per property",
            "ones that rarely change (an employee number) can come from the token. Ones that change and matter (shop, limit, job) are looked up, or kept short.",
          ],
          ["When properties change", "end or refresh the person’s sessions (the JWT module)."],
          [
            "The opposite mistake",
            "looking everything up for every request is slow. A short cache is a good middle way (NIST).",
          ],
        ),
      ],
      example: [code("text", "Look the shop up", exampleCode.movedNotOnPaper)],
    },
  ),
};
