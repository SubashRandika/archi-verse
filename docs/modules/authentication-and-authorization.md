# Module script: Authentication and Authorization, two guards at a castle

- **Status:** Script approved (2026-12-08) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-08 with all six recommendations:
  - two lanes and six parts: Ana's browser and an attacker, the sign-in service with the users database, the shop's API with the rule book;
  - passwords in depth, with MFA and passkeys in one line;
  - only the idea of a rule book (RBAC and ABAC come later);
  - little on sessions, tokens and other people's orders, because other modules cover them;
  - Next.js for the front-end examples, and no attack code;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the
  technical detail with a worked example.
- It uses the same shop and the same Ana as the other security modules.
- **Fact check (2026-12-08)**, against what's on this computer. New downloads were blocked (Review 1).
  - **NIST** SP 800-63B-4 (August 2025), saved for an earlier module: `.playwright-mcp/session-facts/nist63b.txt`;
  - **OWASP**, saved for earlier modules: the Session Management and REST Security Cheat Sheets;
  - the **Next.js** 16.4 documentation that's installed with the app: authentication, data security and Server Actions;
  - _(tried out)_ means tested here, with made-up passwords: `.playwright-mcp/aa-verify.mjs`, results in `aa-verify.log`.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Tell authentication from authorization, and a 401 from a 403.
2. Explain how passwords are stored so that a stolen database doesn't give them away.
3. Slow down someone who guesses passwords, without locking out the real user.
4. Say why a hidden button protects nothing, and where the check belongs.
5. Choose "shut unless opened", and put all rules in one place.
6. Decide when to look up rights again, and when to ask who someone is again.

## The running example

| Thing         | Value (illustrative)                                           |
| ------------- | -------------------------------------------------------------- |
| Ana           | a customer. In December, she also worked as a **helper**       |
| Customers may | see and cancel their own orders                                |
| Helpers may   | also change prices                                             |
| Orders        | 1042 is Ana's, 1043 is Ben's                                   |
| The password  | "banana": a bad one, so that it's easy to follow               |
| In the story  | sign-in service = gate guard, API = door guard, rules = a book |

## The scene

| Part            | Shape    | Label           | Role                                          |
| --------------- | -------- | --------------- | --------------------------------------------- |
| Ana's browser   | client   | Ana's browser   | Signs in, and asks for things                 |
| Sign-in service | identity | Sign-in service | Finds out **who** someone is                  |
| Users DB        | database | Users DB        | Keeps the accounts and the password hashes    |
| Shop API        | service  | Shop API        | Does things, if they're allowed               |
| Rule book       | document | Rule book       | Says **who may do what**                      |
| Attacker        | service  | Attacker        | Wants to get in (steps 2 and 3, one scenario) |

**Wires:** always drawn: browser → sign-in service → Users DB (the "who" lane), and browser → Shop API → rule book (the "may" lane). Attacker → sign-in service and attacker → Users DB are
drawn only where they're used.

**What you can see:** the upper lane answers "Who are you?", the lower lane "May you?". Watch which lane a request takes.

**Layout** (look-dev screenshots: `.playwright-mcp/aa/look-dark-end.png`, `look-light-end.png`, with every wire and a badge on every part): the browser on the left, the two lanes to its right, and the
attacker above. With badges of up to 24 characters, nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses, badges and two hidden wires.

---

## Chapter 1: Who are you?

### Step 1. Two guards

**Scene:** Ana signs in. The sign-in service compares with the Users DB (at the sign-in service: "it's Ana ✓") and gives her a pass (at the browser: "has a pass"). Now she asks the API for her orders. It looks in the rule book (at the rule book: "own orders: yes") and sends them. Then she
tries to change a price (at the rule book: "prices: no"). The answer is no (amber, at the browser: "403: not allowed").

#### Beginner

> A castle has two kinds of guards. The one at the gate asks: “Who are you?” Ana says the secret word, and gets a ribbon for her arm. Inside, there's a guard at every door. He asks something else: “Are you allowed in here?” Kitchen: yes. Treasure room: no! But she's still Ana.

> **Like in real life:** at the swimming pool. The ticket gets you in. But for the big slide, you must be tall enough.

#### Advanced

> - **Authentication (authn):** who are you? **Authorization (authz):** may you do this? Signing in only answers the first.
> - **How often:** authn once per session, and authz with every single request.
> - **401 and 403:** 401 means "I don't know who you are", although it's called Unauthorized. 403 means "I know you, and no" (OWASP). Some answer 404, so that nobody learns that the thing exists.
> - **After a 401, signing in helps. After a 403, it doesn't.** So a front end should treat them differently.
> - **Everyone can be someone:** "not signed in" is also a case for the rules. They may see the lamps, but no orders.
> - **Broken access control is number 1** in OWASP's Top 10 of 2025, and authentication failures are number 7.

> **Example:**
>
> ```ts
> const user = await getUser();
> if (!user) return status(401);
> if (!can(user, "price:change")) return status(403);
> ```

**Terms:** Authentication · Authorization

### Step 2. Nobody writes it down

**Scene:** the Users DB keeps the passwords as they are (amber, at the Users DB: "ana: banana"). The attacker steals a copy (red) and can sign in as anyone (red, at the attacker: "knows every password"). The shop changes that (at the Users DB: "ana: d1ff8…"). The attacker steals a copy
again. Now they'd have to guess (at the attacker: "must guess, slowly").

#### Beginner

> Where does the guard keep the secret words? If he writes them on a list, a thief can steal it! So he has a magic mixer. “Banana” goes in, and purple mush comes out. He only keeps the mush. When Ana says her word, he mixes it again: same mush? Come in! And nobody can turn mush back into a banana.

> **Like in real life:** you can't take the egg back out of the cake.

#### Advanced

> - **A hash goes one way only.** Not even the shop knows Ana's password. A site that can e-mail you yours is doing it wrong.
> - **A salt** is a random value for each account, stored next to the hash. So two people with the same password have different hashes (tried out), and a thief has to guess for each one separately.
> - **Slow on purpose.** On this computer, one core made about 450,000 guesses a second with SHA-256, and two with scrypt (tried out). An attacker's machines are far faster, but they're slowed down too.
> - **Use a proven scheme** for passwords: Argon2id, scrypt or bcrypt (general). Never a plain SHA-256, and never your own.
> - **Store the cost as well,** so that you can raise it over the years (NIST).
> - **It doesn't save bad passwords.** "banana" is among the first guesses.
> - **Or keep no passwords at all,** and let an identity provider do it (the OpenID Connect module).

> **Example:**
>
> ```text
> Both chose "banana":
>
> ana  scrypt  salt 9f3c…  d1ff948d…
> ben  scrypt  salt 41a7…  1f635238…
> ```

**Terms:** Password hash · Salt

### Step 3. The guessing game

**Scene:** the attacker has a list of passwords that leaked from another site. They try one after the other (amber, at the sign-in service: "wrong", "wrong"). Nobody stops them, and one is right (red, at the attacker: "I'm Ana now!"). Ana changes her password, and the shop adds a limit (at the sign-in service: "5 tries, then wait"). The next
guesses are turned away (at the attacker: "has to wait").

#### Beginner

> The thief stands at the gate: “Is it Apple?” No. “Pear?” No. “Banana?” Yes! He only had to keep trying. So the guard makes a rule: after five wrong words, go and sit on the bench. First for a minute, then for an hour. Guessing is no fun any more.

> **Like in real life:** a bicycle lock with four numbers. Anyone can open it, if they may try all night.

#### Advanced

> - **Credential stuffing:** many people use one password everywhere. If another site leaks it, it's tried at yours.
> - **Limit wrong tries for each account:** at most 100 in a row, says NIST, and fewer is fine. Waiting times that grow are kinder than a lock. Otherwise, anyone could lock Ana out.
> - **Don't say what was wrong:** "name or password is wrong" (general). Otherwise, an attacker learns who has an account.
> - **The time can tell, too.** With an unknown name, the answer came after 0.03 ms instead of 500, because there was nothing to hash (tried out). So hash something anyway.
> - **Good rules for passwords (NIST):** at least 15 characters if it's the only proof, no "one digit and one symbol", no regular changes. Refuse known leaked ones, and allow pasting.
> - **A second proof** stops most of this. That's MFA, with a module of its own.

> **Example:**
>
> ```text
> wrong tries    wait
> 5              30 seconds
> 6              2 minutes
> 7              10 minutes
> 8              1 hour
> ```

**Terms:** Credential stuffing · Rate limiting

---

## Chapter 2: May you come in?

### Step 4. A guard at every door

**Scene:** Ana's page doesn't show the button for changing prices (at the browser: "button: hidden"). She sends the request anyway. The API doesn't check, and does it (red, at the Shop API: "lamp now costs 1"). The shop puts the price back, and the API now looks in the rule book each time (at the rule book:
"prices: helpers only"). Ana tries again (amber, at the browser: "403: not allowed").

#### Beginner

> The king hangs a curtain in front of the treasure room. “Now nobody can see the door!” But there's no guard. Ana lifts the curtain, and walks in. A curtain isn't a guard! So now somebody stands at each door, and asks every time.

> **Like in real life:** hiding the biscuits on the top shelf. You know where the chair is.

#### Advanced

> - **The browser belongs to the visitor.** Hidden buttons, protected routes and checks in JavaScript can all be got around. They're for comfort.
> - **So the server checks, with every request.** The session says who it is. Whether they may is asked again each time.
> - **As close to the data as possible.** In Next.js, that's a data access layer: every function in it checks first.
> - **Not in a layout:** it isn't rendered again when you move between pages (Next.js).
> - **Not only in `proxy.ts`:** it's good for quick redirects, but shouldn't ask the database (Next.js).
> - **Do hide the button, too.** It's friendlier. Let the page ask the same rules.

> **Example:**
>
> ```ts
> import "server-only";
>
> export async function setPrice(id, p) {
>   const user = await verifySession();
>   if (!can(user, "price:change")) throw new Forbidden();
>   return db.lamp.update(id, p);
> }
> ```

**Terms:** Data access layer

### Step 5. Shut unless opened

**Scene:** the shop gets a new page: all sales of the year. Nobody thought of a rule for it. Ana asks for it. The rule book lists what's forbidden, and this isn't in it (red, at the rule book: "not forbidden: yes"). She sees everything (red, at the browser: "all sales!"). The shop turns the book around: now it lists
what's allowed (at the rule book: "not allowed: no"). Ana asks again (amber, at the browser: "403: not allowed").

#### Beginner

> The castle gets a new room. The guard has a list: “These doors are forbidden.” The new room isn't on it. “Then I suppose you may go in!” Oh dear. So he gets another list: “These doors are allowed.” The new room isn't on that one either. So it stays shut, until somebody writes it down.

> **Like in real life:** at a friend's house, you only open the cupboards they've shown you.

#### Advanced

> - **Deny by default:** whatever has no rule is forbidden.
> - **It's about which mistake you notice.** A rule forgotten in an "allowed" list: someone complains within the hour. Forgotten in a "forbidden" list: nobody says a word.
> - **The same goes for trouble.** If the rules can't be read, or the check crashes, the answer is no: fail closed.
> - **For paths:** list the public ones, not the protected ones.
> - **For fields:** list what may be sent or changed (the Secure API Communication module).
> - **Test it:** call every route without signing in, and expect a 401. A new route then fails the test by itself.

> **Example:**
>
> ```ts
> function can(user, action) {
>   const rule = rules[action];
>   if (!rule) return false;
>   return rule(user);
> }
> ```

**Terms:** Deny by default · Fail closed

### Step 6. The rule book

**Scene:** Ana wants to cancel order 1042. The API asks the rule book three things at once: who, what and which (at the Shop API: "Ana, cancel, 1042?"). The rule book answers (at the rule book: "her own: yes"), and the order is cancelled (at the browser: "1042 cancelled ✓"). Then the same with 1043 (at the Shop API:
"Ana, cancel, 1043?"). It's Ben's (at the rule book: "Ben's: no"; amber, at the browser: "403: not allowed").

#### Beginner

> Every guard had his own idea. “Children may come in.” “No, only with a hat!” So the king writes one big book for all of them. Now each guard asks the book three things: Who is it? What do they want? And with which thing? Ana wants to eat an apple, and it's hers: yes. It's Ben's: no.

> **Like in real life:** a board game. If you argue, you look at the rules, and not at who's loudest.

#### Advanced

> - **Rules that are scattered drift apart.** The page allows what the API forbids, and nobody knows what's true.
> - **So one function answers everywhere:** may this user do this action with this thing?
> - **Deciding and enforcing are separate.** The rule book decides. The API asks, and keeps to the answer.
> - **It needs the thing itself,** not just its number. Otherwise, it can't know whose it is (BOLA, in the Secure API Communication module).
> - **How to write the rules** is a topic of its own: by role (RBAC), or by properties such as "owner" or "department" (ABAC).
> - **Easy to test:** a table of users, actions and expected answers.
> - **Ready-made rule books:** CASL, Cedar, OpenFGA, Open Policy Agent (general).

> **Example:**
>
> ```ts
> can(ana, "cancel", order1042); // true
> can(ana, "cancel", order1043); // false
> can(ana, "price:change", lamp); // false
> ```

**Terms:** Policy

---

## Chapter 3: Things change

### Step 7. Christmas is over

**Scene:** Ana was a helper in December, and her pass says so (at the browser: "pass: helper"). Now it's January. The shop changes the rule book (at the rule book: "Ana: customer"). But the API believes the pass (red, at the Shop API: "pass says: helper"), and Ana can still change prices. Then the API
stops believing it, and looks in the book (at the Shop API: "looks it up"). Ana tries again (amber, at the browser: "403: not allowed").

#### Beginner

> At Christmas, Ana helped in the castle kitchen. She got a red ribbon: “Helper”. Now Christmas is over, but she still wears it! The guard sees red, and lets her in to the biscuits. So from now on, the ribbon only says “Ana”. For everything else, the guard looks in the book. And there it says: not a helper any more.

> **Like in real life:** a library card from your old town. It still looks nice, but it doesn't work any more.

#### Advanced

> - **Rights in a token are a photo.** They were true when it was issued, and stay in it until it expires (the JWT module).
> - **The usual answer:** the pass says who, and the rights are looked up when they're needed.
> - **The trade-off:** a lookup costs time, and a token doesn't. For showing a menu, the token will do. For changing something, look it up. Next.js calls these checks optimistic and secure.
> - **When somebody leaves** or changes jobs: end their sessions, too.
> - **Rights pile up.** Every job adds some, and nobody takes any away. So go through them regularly, and give temporary ones an end date.

> **Example:**
>
> ```text
> the pass, from December
>   { "user": "ana", "role": "helper" }
>
> the rule book, today
>   ana   customer
> ```

**Terms:** Privilege creep

### Step 8. Ask again

**Scene:** Ana has gone to get some juice, and left her laptop open. Someone else sits down and wants to change her e-mail address. The API isn't satisfied with the pass (at the Shop API: "who's there, really?"). They'd have to sign in again, and don't know the password (amber, at the sign-in service: "wrong"). Nothing has
changed. Ana comes back and does it herself (at the sign-in service: "it's Ana ✓"; at the Shop API: "e-mail changed ✓").

#### Beginner

> Ana takes off her ribbon and goes swimming. A rascal finds it, and puts it on! With it, he can walk through the garden. But at the treasure room, the guard says: “I see the ribbon. But tell me the secret word again.” The rascal goes red, and runs away.

> **Like in real life:** Mum's phone is unlocked. But to pay with it, it wants to see her face again.

#### Advanced

> - **A session proves that Ana was here this morning,** not that she's sitting there now. It may also have been stolen.
> - **So ask again before something important** (OWASP): a new password, a new e-mail address, a payment, deleting the account. That's called reauthentication, or step-up if a stronger proof is asked for.
> - **Remember when the last proof was.** If it's a few minutes old, don't ask again. In OpenID Connect, that's `auth_time`.
> - **Not all the time:** those who always have to type their password stop looking where they type it.
> - **Sessions need an end as well.** At its lowest level, NIST wants a new sign-in after 30 days at most. For sensitive data, after 24 hours, or one hour of doing nothing.
> - **Send a message about the change,** and to the old address.

> **Example:**
>
> ```ts
> const MINUTE = 60_000;
> const age = Date.now() - session.provedAt;
>
> if (age > 5 * MINUTE) redirect("/sign-in-again");
> ```

**Terms:** Reauthentication

---

## Scenarios

### Forgot the secret word (branches from step 3)

This scenario has one step.

1. **The other way in.**
   - _Scene:_ the attacker doesn't guess Ana's password. They click “Forgot your password?”. The sign-in service asks for the name of her first pet (amber, at the sign-in service: "first pet?"). Ana has posted about Milo many times, so they know it (red, at the attacker: "new password!"). The shop drops that question, and sends a link to Ana instead
     (at the browser: "link: works once"). The attacker waits in vain (at the attacker: "gets no link").
   - _Beginner:_ the thief says: “I'm Ana, but I've forgotten the secret word!” The guard asks: “Then what's your cat called?” Everybody knows that! So the guard has a better idea. He sends a pigeon to Ana's window, with a new word. The thief can wait at the gate for as long as he likes.
   - _Advanced:_ “Forgot your password?” is a second way to sign in, so it must be as strong as the first. **No security questions** (NIST): the answers can be looked up. **A link or a code:** random, once only, and short-lived. NIST allows 24 hours at most by e-mail, and 10 minutes by text message. **Store only its hash** (general), like a password. **Always the same answer:**
     “If there's an account, we've sent an e-mail” (general). **Afterwards:** end the other sessions, and tell Ana.
   - _Example:_ what's stored for the link: `user ana · hash 7be1… · until 10:30 · used no`
   - _Everyday example:_ a strong front door, and the key under the flowerpot.
   - _Terms:_ Account recovery

### The unguarded side door (branches from step 4)

This scenario has one step.

1. **Two doors, one guard.**
   - _Scene:_ the page for changing prices is well guarded. Ana asks for it, and the API looks in the rule book (at the Shop API: "page: helpers only"). She doesn't get it (amber, at the browser: "403: not allowed"). But the button on that page calls a Server Action, and that has an address of its own. Ana calls it directly (red, at the Shop API: "action: no guard!"), and the lamp costs 1. The team adds
     a check there as well (at the Shop API: "action: checks too"). Ana tries again (amber, at the browser: "403: not allowed").
   - _Beginner:_ at the kitchen's front door stands a big guard. Nobody gets past him! But the kitchen also has a little door, where the plates go out. Nobody's standing there. Ana is small. Guess which door she takes?
   - _Advanced:_ in Next.js, **a Server Action is an entrance of its own:** anyone can send it a POST request, whether or not they can see the page. **The page's check doesn't cover it** (Next.js). So check inside each action, just like in a public API. **Its secret-looking ID doesn't protect it** either. The same goes for Route Handlers. **Best of all,** the action calls the data access
     layer (step 4), and the check is there: then no door can be forgotten.
   - _Example:_

     ```ts
     "use server";

     export async function changePrice(form) {
       const user = await verifySession();
       if (!can(user, "price:change")) throw new Forbidden();
       // …
     }
     ```

   - _Everyday example:_ the front door is locked, and the cellar window is open.
   - _Terms:_ Server Action

---

## Components

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ Ana, who walks around in the castle.
  - _Advanced:_ signs in, keeps the pass and sends requests. Nothing that happens here is protection.
- **Technologies:** any modern browser.

### Sign-in service (identity)

- **Purpose:**
  - _Beginner:_ the guard at the gate. He asks who you are.
  - _Advanced:_ authenticates users, limits wrong tries, and issues sessions.
- **Technologies:** Auth.js, Keycloak, Auth0, Microsoft Entra ID.

### Users DB (database)

- **Purpose:**
  - _Beginner:_ the shelf with the jars of mush.
  - _Advanced:_ keeps accounts, with salted password hashes.
- **Technologies:** PostgreSQL, MySQL; Argon2id, scrypt or bcrypt for the hashes.

### Shop API (service)

- **Purpose:**
  - _Beginner:_ the guard at the doors inside. He asks whether you may.
  - _Advanced:_ asks the rule book with each request, and keeps to the answer.
- **Technologies:** Next.js, Express, Spring.

### Rule book (document)

- **Purpose:**
  - _Beginner:_ the king's big book.
  - _Advanced:_ the one place that decides who may do what with which thing.
- **Technologies:** your own function, CASL, Cedar, OpenFGA, Open Policy Agent.

### Attacker (service)

- **Purpose:**
  - _Beginner:_ the thief at the gate.
  - _Advanced:_ steals databases, guesses passwords, and looks for weaker ways in.
- **Technologies:** any computer.

## Glossary (all terms used above)

Account recovery · Authentication · Authorization · Credential stuffing · Data access layer · Deny by default · Fail closed · Password hash · Policy · Privilege creep · Rate limiting ·
Reauthentication · Salt · Server Action

## Review

1. **The downloads were blocked again,** although you'd allowed them. This time, they're hardly needed: NIST, two OWASP pages and Next.js were already here. Five points marked _(general)_ have no saved source, but they're well-known practice: which hash schemes, not saying what was wrong (twice), storing only a link's hash, and the list of
   ready-made rule books. _Recommended: keep them, and build without the downloads._

2. **Illustrative values:** names, orders, prices, hashes, "5 tries", the waiting times and "5 minutes". "banana" is a bad password on purpose. _Recommended._

3. **The castle runs through all the steps:** the gate guard is authentication, the door guards are authorization, the ribbon is the session, the mush is the hash, and the king's book holds the rules. _Recommended._

4. **Two lanes instead of two guards.** In the scene, the guards are the sign-in service and the API. The distinction should be visible before any text is read. _Recommended._

5. **It's mostly Ana who tries things she shouldn't,** as in the Secure API Communication module. She's curious, not evil. The real attacker appears only where somebody breaks in. _Recommended._

6. **Step 4 and "The unguarded side door" tell similar stories.** The step is about the browser (hidden isn't protected), the scenario about the server (one entrance checked, the other not). _Recommended: keep both, because the second is the mistake that Next.js developers really make._

7. **The measured times are from this computer** and one core, in Node.js. They show the difference between a fast and a slow hash, not how strong a password is. _Recommended._

8. **Not covered** (one line at most): MFA and passkeys, SSO, RBAC and ABAC in detail, peppers, sessions and tokens themselves, machine-to-machine access, consent, and audit logs. _Recommended._

9. **What trying things out changed or sharpened:**
   - **The response time gave away whether an account exists:** 0.03 ms against 500. I'd expected a difference, but not one that anybody could see with the naked eye. So it has its own line in step 3.
   - **The same password twice gave two different hashes** with a salt, and the same one without.
   - **NIST's current rules are stricter than many know:** 15 characters if the password is the only proof, and no forced symbols or regular changes.

10. **Small code liberties:** the examples leave out types and imports, and `can`, `getUser`, `status` and `Forbidden` are invented helpers, to keep the lines short. _Recommended._

## Changes made while building

- **The attacker stands a little closer, and the camera frames three outermost parts** instead of all six. The box around all six reached into empty corners, so the scene was small and off-centre.
- **Step 1's first point became two:** one for authentication, one for authorization.
- **In step 3, the growing waiting times are four short lines,** and some other examples wrap or leave out a parameter to fit the panel.
- **In "The unguarded side door", the last "403: not allowed"** is shown in the scene, but not quoted a second time.
- **Some headings and sentences were reworded,** because the panel puts a colon after each heading.
