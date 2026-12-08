# Module script: Secure API Communication, a postcard and a locked box

- **Status:** Script approved and built (Phase 7, 2026-12-08).
- **Plan approved** 2026-12-08 with all six recommendations:
  - five steps on the journey, three on the API's own checks;
  - five parts: Ana's browser, the café's Wi-Fi, the shop's gateway, the Orders service and an attacker;
  - TLS 1.3, without the mathematics;
  - Next.js for chapter 3;
  - no attack code;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It uses the same shop and the same Ana as the other security modules. Sign-in, tokens, cookies, rate limits and the cost of a
  connection have modules of their own.
- **Fact check (2026-12-08)** against saved texts in `.playwright-mcp/sac-facts/`:
  - **MDN**: Transport Layer Security, and `Strict-Transport-Security`;
  - **OWASP**: the Transport Layer Security and REST Security Cheat Sheets;
  - **OWASP API Security Top 10 (2023)**: the list, API1 and API3;
  - the **Next.js** 16.4 documentation that's installed with the app (data security, environment variables).

  The behaviour was also **tried out** on this computer, with throwaway certificates that were never installed, Node.js and Chromium 159:
  `.playwright-mcp/sac-verify.mjs`. Values that aren't from a source are _illustrative_ (Review 1). What the check changed is in
  Review 9.

---

## Learning objectives

After this module, the learner can:

1. Say what someone on the same Wi-Fi can read and change, with HTTP and with HTTPS.
2. Explain what a certificate proves, and what it doesn't.
3. Make sure that a site is always visited over HTTPS.
4. Say where TLS ends, and how to protect what comes after.
5. Keep secrets out of addresses, logs and front-end code.
6. Name the checks an API still has to make itself, although everything arrives encrypted.

## The running example

Ana sits in a café and uses its Wi-Fi. Someone else there can listen in. She asks the shop for a price, and for her orders.

| Thing    | Value (illustrative)                   |
| -------- | -------------------------------------- |
| The shop | `shop.example`                         |
| The lamp | 25                                     |
| Cookie   | `session=8f3a…`: whoever has it is Ana |
| Orders   | 1042 is Ana's, 1043 is Ben's           |

## The scene

| Part           | Shape   | Label          | Role                                                    |
| -------------- | ------- | -------------- | ------------------------------------------------------- |
| Ana's browser  | client  | Ana's browser  | Sends the requests, and checks who it's talking to      |
| Café Wi-Fi     | hop     | Café Wi-Fi     | Carries everything, and can't be trusted                |
| Shop's gateway | gateway | Shop's gateway | `shop.example`: the shop's front door, where TLS ends   |
| Orders service | service | Orders service | Keeps the prices and orders                             |
| Attacker       | service | Attacker       | Listens in the café. In chapter 3, just another visitor |

**Wires:** the browser → the Wi-Fi → the gateway → the Orders service, and the Wi-Fi → the attacker, are always drawn. The attacker's own
way to the gateway is drawn only in step 7 and in the two scenarios.

**What you can see:** in chapters 1 and 2, watch what the attacker learns. In chapter 3, the journey is safe, so watch what the shop does with what arrives.

**Layout** (look-dev screenshots: `.playwright-mcp/sac/look-dark-end.png`, `look-light-end.png`, every wire drawn and a long badge on
every part): four parts in a line from left to right, and the attacker below. No labels, badges or wires overlap in either theme.

**No engine change and no new shapes:** packets, statuses, badges and one hidden wire.

---

## Chapter 1: The way there

### Step 1. A postcard

**Scene:** Ana's browser asks the shop for the lamp's price, without any protection. The Wi-Fi carries the request, and the attacker reads it (amber, at the attacker:
"reads: 8f3a"). The answer comes back. The attacker changes it on the way (red, at the attacker: "25 → 99"), and Ana gets the wrong price (red, at the browser: "price: 99").

#### Beginner

> Ana sends the shop a postcard: “I'm Ana, my secret word is Banana. What does the lamp cost?” Many hands carry it. A naughty postman reads it: “Aha, Banana!” And when the
> answer comes, he crosses out 25 and writes 99.

> **Like in real life:** whispering a secret through ten children. Everyone hears it, and something else comes out.

#### Advanced

> - **HTTP is plain text.** Every machine on the way can read it: the Wi-Fi, the provider, and everyone in between.
> - **They can change it, too.** Ana's browser can't notice (tried out).
> - **Whoever reads the cookie is Ana,** until it expires.
> - **It's called a man-in-the-middle attack,** or MITM. MDN says “manipulator in the middle”.
> - **Public pages need protection as well:** a script could be added to any of them (OWASP).

> **Example:**
>
> ```http
> GET /lamp HTTP/1.1
> Host: shop.example
> Cookie: session=8f3a…
> ```

**Terms:** Man in the middle (MITM)

### Step 2. The locked box

**Scene:** first, the browser and the shop agree on a key, right in front of everyone (at the gateway: "key: agreed ✓"). Now the same request goes out, locked. The attacker gets a copy again, and can't
open it (at the attacker: "only sees: shop.example"). The answer arrives unchanged (at the browser: "price: 25 ✓").

#### Beginner

> Now Ana and the shop have a box with a lock, and only they have a key. The postman shakes the box. He can't look inside! And if he breaks it, the shop sees that and throws it
> away. He can only read the address on it.

> **Like in real life:** a diary with a little lock.

#### Advanced

> - **TLS is what puts the S into HTTPS.** It does three things (MDN): nobody else can read, nobody can change anything unnoticed, and you know who you're talking to (step 3).
> - **The key is new for each connection.** In the handshake, both sides exchange public values, and each works out the same key. Someone who only listens can't.
> - **Everything in the HTTP message is inside:** path, query, headers, cookies and body.
> - **Still outside:** the server's name and address, and how much is sent when (tried out).
> - **One changed bit, and the connection breaks** (tried out).
> - **Use TLS 1.3,** and 1.2 only for older clients. Everything before that is off (OWASP).

> **Example:**
>
> ```text
> the Wi-Fi sees
>   shop.example
>   17 03 03 01 1a 8e c4 …
>
> only Ana and the shop see
>   GET /lamp
>   Cookie: session=8f3a…
> ```

**Terms:** TLS · Handshake

### Step 3. Is it really the shop?

**Scene:** Ana's browser wants to agree on a key again. But this time, the attacker answers instead of the shop (amber, at the attacker: "“I'm the shop!”"). The browser checks the badge, and it's home-made (amber, at the
browser: "badge: not real"). It stops, before anything was sent. Then the real shop answers (at the gateway: "badge ✓"), and the browser goes on (at the browser: "it's the shop ✓").

#### Beginner

> A locked box only helps if the right person has the other key! A man says: “I'm the shop. Let's share a key!” Ana says: “Show me your badge.” A real badge has a stamp from the town hall. His has none: he painted
> it himself. “Go away!”

> **Like in real life:** a policewoman shows you her card before you open the door.

#### Advanced

> - **A certificate is the badge.** It says: this key belongs to `shop.example`. A certificate authority (CA), which browsers already trust, has signed it.
> - **The browser checks** the name, the dates and the signature. And the server has to prove that it has the matching private key.
> - **If one of these is wrong, nothing is sent:** no path, no cookie (tried out).
> - **Never switch the check off in code,** not even “just for testing”: `rejectUnauthorized: false` lets every attacker in.
> - **The lock doesn't mean “honest”.** It only says that this really is `shop.example`. Swindlers get certificates too.
> - **They're free:** for example from Let's Encrypt. Many hosts do it for you (MDN).

> **Example:**
>
> ```text
> Name     shop.example
> Valid    1 Nov 2026 – 30 Jan 2027
> Key      04 a1 7c …
> Signed   by a trusted authority
> ```

**Terms:** Certificate · Certificate authority (CA)

---

## Chapter 2: Keep it locked

### Step 4. Always the box

**Scene:** Ana types the shop's address without “https”, so the browser starts with a postcard (amber, at the browser: "http://"). The shop answers: come back with the box. And it adds a rule (at the gateway: "HTTPS only, 1 year"). The browser remembers
it (at the browser: "remembers: HTTPS"). Next time, it takes the box at once (at the attacker: "can't read it").

#### Beginner

> Sometimes Ana forgets the box and starts writing a postcard. So the shop says: “Ana, please always take the box, for a whole year!” Mum sticks a note on the fridge. From now on, Ana can't forget.

> **Like in real life:** a car that doesn't drive off before you're buckled up.

#### Advanced

> - **A redirect alone isn't enough.** The first request has already gone out in the open, and an attacker can stop the redirect (MDN).
> - **HSTS is the rule:** `Strict-Transport-Security: max-age=31536000`. The browser then changes `http:` to `https:` by itself. It only counts if it came over HTTPS.
> - **And there's no more “continue anyway”** when a certificate is wrong (MDN).
> - **An API shouldn't redirect at all, but refuse** (OWASP). Otherwise the client has sent its token in the open, and nobody notices.
> - **No mixed content:** browsers don't let a secure page load scripts or data over HTTP (tried out).
> - **`Secure` cookies** stay at home without HTTPS (the cookie module).

> **Example:**
>
> ```http
> HTTP/1.1 301 Moved Permanently
> Location: https://shop.example/
>
> HTTP/1.1 200 OK
> Strict-Transport-Security:
>   max-age=31536000;
>   includeSubDomains
> ```

**Terms:** HSTS

### Step 5. Behind the front door

**Scene:** a locked request reaches the gateway, and is unlocked there (at the gateway: "unlocks here"). It travels on to the Orders service in the open (amber, at the Orders service: "no lock in here"). Then the shop uses locks inside as well, and both sides show
a badge (at the gateway: "shows its badge", and at the Orders service: "checks it ✓").

#### Beginner

> At the shop's front door, the box is opened. Then the letter is carried through a big, big building, and everyone who works there can read it! So they use boxes inside as well. And both must show a badge: the one who brings the box, and the one who takes it.

> **Like in real life:** a hospital. You need a card for the front door, and for the medicine cupboard too.

#### Advanced

> - **TLS ends where it's unlocked:** at the gateway, the load balancer or the CDN. Whoever runs that can read everything.
> - **Behind it, there's often no protection.** If an attacker gets inside, they can listen to everything. So encrypt again.
> - **Mutual TLS (mTLS):** the caller shows a certificate, too. The Orders service then only answers those it knows (tried out).
> - **A service mesh does that for you,** including new certificates (the API Gateway module).
> - **Rare in browsers** (MDN), because every visitor would need a certificate.
> - **It proves which service is calling, not for whom.** Ana's token still has to be passed on and checked.

> **Example:**
>
> ```text
> browser → gateway   TLS
>   the shop shows a certificate
>
> gateway → orders    mTLS
>   both show a certificate
> ```

**Terms:** TLS termination · Mutual TLS (mTLS)

---

## Chapter 3: What the lock can't do

### Step 6. Not on the slip

**Scene:** Ana's request is locked, and arrives safely. But the secret is in the address, and the gateway writes every address in its log (amber, at the gateway: "log: ?token=8f3a"). Then the secret moves into a header. Now the log is harmless (at the gateway:
"log: /orders"), and Ana gets her orders (at the browser: "orders ✓").

#### Beginner

> In every box, there's a little slip: “What is it about?” The shop pins all the slips on the wall, to count them. Ana wrote her secret word on the slip! Now it hangs there, and every visitor can read it.

> **Like in real life:** writing your PIN on your bank card.

#### Advanced

> - **TLS protects the way, not the two ends.** An address is encrypted on its journey, and then kept: in server logs, the browser's history and monitoring tools.
> - **So no passwords, tokens or API keys in URLs** (OWASP). Use a header or the body.
> - **Personal answers:** `Cache-Control: no-store`, so that no cache keeps them (OWASP).
> - **Errors:** say little to the outside. No stack traces (OWASP).
> - **Your own logs:** leave out cookies and `Authorization` headers.

> **Example:**
>
> ```text
> ✗ GET /orders?token=8f3a…
>
> ✓ GET /orders
>   Authorization: Bearer 8f3a…
> ```

**Terms:** Access log

### Step 7. Check what's inside

**Scene:** the attacker now uses HTTPS, just like everyone else (at the attacker: "locked, too ✓"). Their order arrives safely: minus five lamps. The Orders service does as it's told (red, at the Orders service: "−5 lamps: pays 125!"). Then the shop adds a check. The same
order comes again, and is refused (at the Orders service: "1 to 10 only").

#### Beginner

> A box arrives. The lock is fine. Inside there's a letter: “I want _minus_ five lamps, so you have to give me money!” A good lock doesn't make a letter sensible. So the shop reads every letter first, before it does anything.

> **Like in real life:** you have a ticket for the plane. Your bag is still checked.

#### Advanced

> - **Attackers have HTTPS as well.** It protects their request just as carefully.
> - **The checks in your form are only for comfort.** Anyone can call the API without it. That goes for Server Actions too (Next.js).
> - **On the server, check** type, length, range and format, and refuse everything else (OWASP). A schema does that in a few lines, for example with Zod.
> - **Take only the fields you expect.** If you save whatever comes, somebody will send their own price along (OWASP: mass assignment).
> - **Set limits:** too large is a 413, a wrong format is a 415.

> **Example:**
>
> ```text
> const Order = z.strictObject({
>   lampId: z.string().max(20),
>   count: z.int().min(1).max(10),
> });
>
> const order = Order.parse(body);
> ```

**Terms:** Input validation

### Step 8. Only what you need

**Scene:** Ana asks for her order, number 1042, and gets it (at the browser: "order 1042 ✓"). Then she tries 1043. The Orders service only checks that she's signed in, and sends it (red, at the browser: "Ben's order!"). Now it also checks whose order it is (at the Orders service:
"only Ana's own"), and she gets nothing (at the browser: "404").

#### Beginner

> Ana fetches her parcel, number 42. Then she gets curious: “And number 43?” But that's Ben's! It isn't enough that the shopkeeper knows Ana. He has to look whose name is on the parcel.

> **Like in real life:** at the cloakroom, you only get your own coat.

#### Advanced

> - **The most common hole in APIs** is number 1 in OWASP's list: broken object level authorization (BOLA). You're signed in and may use the function, but not for _this_ order.
> - **Check the record itself,** in every function that takes an ID from outside.
> - **IDs that can't be guessed** are a nice extra, and no replacement.
> - **Send only what the page shows.** Pick the fields one by one, not the whole record (OWASP, API3).
> - **In Next.js:** one data access layer that runs only on the server, checks every time, and returns small objects.
> - **Least privilege goes for machines too:** each service may do only what it needs.

> **Example:**
>
> ```text
> import "server-only";
>
> const order = await db.order.find({
>   id,
>   customerId: ana.id,
> });
> if (!order) notFound();
> return { id, status: order.status };
> ```

**Terms:** BOLA · Least privilege

---

## Scenarios

### The very first visit (branches from step 4)

This scenario has one step.

1. **Before the shop could say so.**
   - _Scene:_ Ana has never been to this shop, so her browser doesn't know the rule. She types the address, and it starts with a postcard (amber, at the browser: "http://"). The attacker doesn't pass on “come back with the box”. They talk to the shop with the box, and to Ana without (red, at the
     attacker: "in the middle"). Ana signs in, and the attacker reads along (red, at the attacker: "password: read!"). The shop joins a list that browsers have built in (at the browser: "on the list ✓"). Now even the first visit uses the box (at the attacker: "can't read it").
   - _Beginner:_ Mum's note on the fridge says: always take the box. But it's Ana's first letter to this shop, so there isn't a note yet! The postman says nothing, and reads along. That's why there's a big book in every house, with the names of all shops that always want the box.
   - _Advanced:_ this is SSL stripping. HSTS only works after the first secure visit. The preload list is built into browsers, so it works before that (MDN). It needs `preload`, `includeSubDomains` and at least one year. Think first: all subdomains must then have HTTPS, and it's hard to undo. Many browsers now
     also try HTTPS first by themselves.
   - _Everyday example:_ you learn the rules of the swimming pool at the entrance, not after you've slipped.
   - _Terms:_ SSL stripping · Preload list

### The key in the window (branches from step 6)

This scenario has one step.

1. **Everyone can read it.**
   - _Scene:_ the shop's page needs a secret key to call the Orders service. Somebody puts it into the page's code (amber, at the browser: "key in the code"). The attacker opens the page like any visitor, and finds it (red, at the attacker: "found the key!"). They use it to fetch every order (red, at the attacker: "all orders!"). The shop
     cancels the key, and keeps the new one on the server (at the gateway: "key stays here"). The old one doesn't work any more (at the attacker: "old key: 401").
   - _Beginner:_ the shopkeeper hangs the key to the storeroom in the shop window, so that his helper finds it quickly. What a good idea! Except that everybody who walks by finds it as well.
   - _Advanced:_ everything that's sent to a browser is public. Minifying isn't hiding, and HTTPS doesn't help, because the visitor is at the end of the line. In Next.js, every variable that starts with `NEXT_PUBLIC_` is written into the page's code. So let the browser call your own server, and have _that_ add the key. `import "server-only"`
     makes the build fail if such code ends up in the browser. If a key got out: cancel it first, then tidy up. Some keys are meant to be public; limit what those may do.
   - _Everyday example:_ hiding the house key under the doormat.
   - _Terms:_ API key

---

## Components

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ Ana, who writes the letters and locks the box.
  - _Advanced:_ agrees on keys, checks certificates, and remembers which sites want HTTPS.
- **Technologies:** any modern browser.

### Café Wi-Fi (hop)

- **Purpose:**
  - _Beginner:_ the postman, who may be naughty.
  - _Advanced:_ any network on the way. Assume that it listens and changes things.
- **Technologies:** Wi-Fi, mobile networks, internet providers.

### Shop's gateway (gateway)

- **Purpose:**
  - _Beginner:_ the shop's front door, where boxes are opened.
  - _Advanced:_ shows the certificate, ends TLS, and passes requests on inside.
- **Technologies:** nginx, Envoy, a cloud load balancer, a CDN.

### Orders service (service)

- **Purpose:**
  - _Beginner:_ the shopkeeper, who reads each letter before doing what it says.
  - _Advanced:_ checks what arrived, checks whose it is, and returns only what's needed.
- **Technologies:** Next.js, Express, Spring, Zod.

### Attacker (service)

- **Purpose:**
  - _Beginner:_ someone who'd like to read your letters.
  - _Advanced:_ first listens on the network, then calls the API like anyone else.
- **Technologies:** any computer.

## Glossary (all terms used above)

Access log · API key · BOLA · Certificate · Certificate authority (CA) · Handshake · HSTS · Input validation · Least privilege · Man in the middle (MITM) · Mutual TLS (mTLS) · Preload list ·
SSL stripping · TLS · TLS termination

## Review

1. **Illustrative values:** the domain, the price, the cookie `8f3a…`, the order numbers, the certificate's dates and key, and the encrypted bytes. _Recommended._

2. **The postcard and the box run through all the steps:** the postman is the network, the lock is TLS, the badge is the certificate, the note on the fridge is HSTS, and the slip is the address. _Recommended._

3. **How two people agree on a key in public isn't explained to the child.** It's one of the most surprising ideas there is, but it would need a step of its own. The Advanced text says what happens, not how. _Recommended._

4. **Step 6 got a new name.** In the plan, it was "Nothing on the outside". But TLS does encrypt the address, so "outside" would be wrong. It's now "Not on the slip": something inside the box that the shop keeps. _Recommended._

5. **The attacker is one part with two roles:** a listener in chapters 1 and 2, and an ordinary visitor in chapter 3. That's the point of chapter 3: the attacker has HTTPS too. _Recommended._

6. **In step 8, it's Ana who is curious.** Nobody has to be evil for this hole to matter. _Recommended._

7. **No attack code.** The scenarios only describe what happens. _Recommended._

8. **Not covered** (one line at most): key exchange and ciphers in detail, post-quantum keys, 0-RTT, certificate transparency and revocation, pinning, CAA, VPNs, SSRF, signed requests. _Recommended._

9. **What the fact check changed or sharpened:**
   - **APIs shouldn't redirect from HTTP to HTTPS, but refuse** (OWASP). That's in step 4, because many do the opposite.
   - **The shop's name is still readable on the way** (tried out), so step 2 doesn't promise more than TLS keeps.
   - **With a wrong certificate, not even the path was sent** (tried out, in Node.js and Chromium).
   - **One changed bit did break the connection** (tried out). My first test seemed to show the opposite, but it had changed the closing notice, after the answer had already arrived.
   - **MDN now says “manipulator in the middle”.** The text keeps the better-known name, and mentions the new one.
   - **OWASP says that comparing the user's ID with the ID in the request isn't enough.** So step 8 checks the record itself.

10. **Some claims come from general knowledge:** swindlers get certificates too, `rejectUnauthorized: false` (step 3), weak protection behind the gateway (step 5), leaving secrets out of your own logs (step 6), cancelling leaked keys and public keys
    (the second scenario), and browsers that try HTTPS first (the first scenario). _Recommended: keep them._

## Changes made while building

- **The scenarios have an example too:** the header for the preload list, and the two lines in `.env`.
- **"The key in the window" also shows the fix working:** the gateway asks the Orders service itself, with the new key.
- **Step 3's badge** is "I'm the shop!", without extra quotation marks, and **step 8's last badge** is "404: nothing here".
- **Some headings and sentences were reworded,** because the panel puts a colon after each heading, and some examples wrap to fit it.
