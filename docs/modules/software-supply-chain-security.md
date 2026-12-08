# Module script: Software Supply Chain Security, a cake and its ingredients

- **Status:** Script approved and built (Phase 7, 2026-12-08). The fact check was completed after the approval.
- **Plan approved** 2026-12-08 with all six recommendations:
  - six parts: the package author, the package registry, the developer's laptop, the build server, Ana's browser and an attacker;
  - npm for the examples;
  - real incidents by name, in Advanced only, each with a source;
  - no attack code;
  - a short scenario about Subresource Integrity (SRI);
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the
  technical detail with a worked example.
- It uses the same shop and the same Ana as the other security modules.
- **Fact check (2026-12-08)**, against saved texts in `.playwright-mcp/ssc-facts/`:
  - _(manual)_ means npm's own manual, installed on this computer with npm 10.9.9.
  - _(tried out)_ means tested here with npm 10.9.9 and Chromium 159, harmless packages and a registry on this computer only:
    `.playwright-mcp/ssc-verify.mjs`, results in `ssc-verify.log`.
  - **OWASP**: Top 10:2025 (A03, Software Supply Chain Failures) and the NPM Security Cheat Sheet;
  - **npm**: trusted publishing, provenance, threats and mitigations, and the manual of npm 12 (settings, `approve-scripts`);
  - **GitHub Actions**: secure use, and workflow dependency lockfiles. **SLSA** 1.2: build levels. **MDN**: Subresource Integrity;
  - incidents: **CISA** (Shai-Hulud, tj-actions), the **axios** project's own report, and **Cloudflare** (polyfill.io).
  - Everything else is general knowledge, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Explain why one installed package can bring many others, and what they're allowed to do.
2. Name three ways for bad code to get in: a stolen account, a look-alike name and an install script.
3. Say what a lockfile and `npm ci` protect from, and what they don't.
4. Keep secrets away from code that comes from others.
5. Decide when to wait with an update, and when to hurry.
6. Explain what provenance and an SBOM tell you, and what they don't.

## The running example

The shop's team builds its website with a package called `demo-icing`.

| Thing        | Value (illustrative)                                     |
| ------------ | -------------------------------------------------------- |
| The package  | `demo-icing`, good up to 1.4.2. **1.4.3 is bad**         |
| It brings    | `demo-cream` 2.1.0, which brings `demo-sugar` 1.0.0      |
| The shop has | `"demo-icing": "^1.4.0"` in its `package.json`           |
| Look-alike   | `demo-icng`                                              |
| In the story | author = cook, registry = market, build server = kitchen |

## The scene

| Part               | Shape    | Label              | Role                                             |
| ------------------ | -------- | ------------------ | ------------------------------------------------ |
| Package author     | client   | Package author     | Writes `demo-icing` and publishes it             |
| Package registry   | database | Package registry   | Keeps every version of every package             |
| Developer's laptop | client   | Developer's laptop | Where the shop's team picks and updates packages |
| Build server       | service  | Build server       | Fetches the packages and builds the shop         |
| Ana's browser      | client   | Ana's browser      | Runs whatever was built                          |
| Attacker           | service  | Attacker           | Wants their own code in the shop                 |

**Wires:** always drawn: author → registry → build server → browser, registry → laptop → build server, and attacker → registry. Two more are drawn only where
they're used: build server → attacker (step 5 and "The borrowed tool"), and attacker → browser ("A script from someone else").

**What you can see:** bad code travels in red. Watch how far it gets.

**Layout** (look-dev screenshots: `.playwright-mcp/ssc/look-dark-end.png`, `look-light-end.png`, with every wire and a badge on every part): four parts in a line, the
laptop above and the attacker below. With badges of up to 24 characters, nothing overlaps in either theme. Longer ones would touch a wire, so this module stays below that.

**No engine change and no new shapes:** packets, statuses, badges and two hidden wires.

---

## Chapter 1: What's in the cake?

### Step 1. One cake, many cooks

**Scene:** the laptop asks the registry for one package (at the laptop: "asks for 1"). Three come back, one after the other (at the laptop: "gets 3"). The laptop passes the recipe on. The build server fetches the same three and builds the shop, and it reaches
Ana (at the browser: "the shop ✓").

#### Beginner

> Mia wants to bake a cake. She buys icing at the market. But the icing is made with cream, and the cream with sugar! Mia only wanted one thing, and now three cooks have a hand in her cake. She's never met any of them.

> **Like in real life:** you invite one friend to your birthday, and he brings his friends.

#### Advanced

> - **You choose a few packages, and they choose the rest:** transitive dependencies. This project lists 40, and its lockfile has 835 entries (counted in December 2026).
> - **No walls between them.** Parts usually have the same rights as the app itself (OWASP): on the laptop, on the build server and in Ana's browser.
> - **The supply chain is everything on the way:** packages, their authors, the registry, the build tools and the build server. It's number 3 in OWASP's Top 10 of 2025.
> - **Each package is a decision to trust someone.** Is it looked after? What does it bring along? Would ten lines of your own do?
> - **Who brought this?** `npm explain` tells you (tried out).

> **Example:**
>
> ```text
> $ npm ls demo-sugar
> shop
> └─ demo-icing@1.4.2
>    └─ demo-cream@2.1.0
>       └─ demo-sugar@1.0.0
> ```

**Terms:** Supply chain · Transitive dependency

### Step 2. A bad ingredient

**Scene:** the attacker gets hold of the author's account (red, at the author: "account stolen"). In the author's name, they publish a new version (amber, at the registry: "new: 1.4.3"). The build server takes the newest that fits (red, at the build server: "takes 1.4.3").
The shop is built, and reaches Ana (red, at the browser: "bad code inside").

#### Beginner

> A thief takes the icing cook's apron and hat. At the market, he puts a new jar on the shelf: “Fresh icing!” It looks the same as always. Mia's kitchen takes it, because it's the newest. Now the whole cake tastes horrible, and Ana has bitten into it.

> **Like in real life:** someone in a postman's uniform. You open the door without thinking.

#### Advanced

> - **`^1.4.0` means** 1.4.0 or anything newer, below 2.0.0. So the author decides what you get, or whoever has their account.
> - **Without a lockfile, npm took 1.4.3 at once** (tried out). Nobody in the shop's team had changed a line.
> - **In the browser, it's like XSS** (that module): the code runs as the shop, so it can read what Ana types.
> - **A Content Security Policy doesn't stop it from running,** because it's part of the shop's own files. It can limit where data is sent.
> - **It happened to axios** in March 2026: through a maintainer's account, two bad versions were published. They were online for about three hours (the project's report).
> - **If you publish packages:** two-factor sign-in with a security key, which a fake sign-in page can hardly get around (npm).

> **Example:**
>
> ```text
> package.json
>   "demo-icing": "^1.4.0"
>
> yesterday  → 1.4.2
> today      → 1.4.3  ✗
> ```

**Terms:** Version range

### Step 3. The look-alike jar

**Scene:** the attacker publishes a package with almost the same name (amber, at the registry: "new: demo-icng"). The developer mistypes (amber, at the laptop: "npm i demo-icng") and gets the wrong one (red, at the laptop: "wrong package!"). Second try: the developer copies the name
from the author's page (at the laptop: "name checked ✓"), and the right one arrives.

#### Beginner

> Next to the good icing, the thief puts a jar with nearly the same label. One little letter is missing! Mia is in a hurry and grabs the wrong one. From now on, she reads every label slowly, letter by letter.

> **Like in real life:** salt and sugar look the same. Better read what's on the box.

#### Advanced

> - **Typosquatting:** a name that's one slip of the finger away. npm tries to block these names.
> - **Slopsquatting:** an AI assistant suggests a package that doesn't exist, and an attacker registers that name (OWASP).
> - **Dependency confusion:** your company has a private package called `recipes`. Somebody publishes a public `recipes` with a higher version, and npm may take that one (OWASP).
> - **So give private packages a scope, and the scope a registry.** With the line below, npm didn't ask the public registry for them at all (tried out).
> - **New names show up in the lockfile,** so look at its changes in every pull request.

> **Example:**
>
> ```ini
> # .npmrc
> @shop:registry=https://npm.example
> ```

**Terms:** Typosquatting · Slopsquatting · Dependency confusion

---

## Chapter 2: At the kitchen door

### Step 4. The sealed shopping list

**Scene:** the laptop writes down exactly what it got, and passes the list on (at the laptop: "list: 1.4.2 + seal"). Again, the attacker publishes a bad version (amber, at the registry: "new: 1.4.3"). The build server still takes 1.4.2 (at the build server: "seal fits ✓"), and Ana gets a good shop (at the browser:
"the shop ✓"). Next time, a changed file comes as 1.4.2. The build server compares, and stops (amber, at the build server: "seal broken: stop"). Nothing goes out to Ana.

#### Beginner

> Mia writes a very exact list: “Icing, jar number 142, with the red seal.” Now the kitchen takes only that jar. A newer one? Not on the list! And jar 142 with a broken seal? It goes straight back.

> **Like in real life:** the lid on a jam jar that goes “pop”. No pop? Then somebody has opened it.

#### Advanced

> - **The lockfile** (`package-lock.json`) has the exact version and the hash of every package, including those you never chose. Commit it (manual).
> - **On the build server, use `npm ci`:** it installs exactly that, changes nothing, and stops if `package.json` says something else (manual, tried out).
> - **One changed byte, and it stops:** `EINTEGRITY` (tried out).
> - **`npm install` follows the lockfile too.** But `npm update`, or `npm install demo-icing`, fetched the bad version (tried out).
> - **It says “the same as before”, not “good”.** If the first jar was bad, you'll get the same bad jar every time.
> - **A package's own lockfile doesn't count,** only yours (manual).

> **Example:**
>
> ```json
> "node_modules/demo-icing": {
>   "version": "1.4.2",
>   "integrity": "sha512-MmK+9W…"
> }
> ```

**Terms:** Lockfile · Integrity hash

### Step 5. The keys in the kitchen

**Scene:** this time, the bad version did get onto the list. It's fetched (red), and runs a program while it's being installed (red, at the build server: "install script runs"). It finds the shop's key and sends it out (red, at the attacker: "has the key!"). The team changes the key and
two habits (at the build server: "scripts off, no keys"). The same package comes again. The attacker tries the old key, and it's worth nothing (at the attacker: "gets nothing").

#### Beginner

> The man who brings the icing walks right into the kitchen. Nobody has even opened the jar yet! But on a hook hangs the key to the shop, and, whoops, it's gone. So Mia gets a new lock, and makes two rules: deliveries stay at the door. And no keys on the hook.

> **Like in real life:** when the plumber comes, your piggy bank isn't standing on the sink.

#### Advanced

> - **Packages can run programs while they're installed:** `preinstall`, `install` and `postinstall`. npm 10 simply lets them (manual), and they can read every environment variable (tried out).
> - **npm 12 blocks them,** until you allow a package with `npm approve-scripts` (npm). In older versions: `ignore-scripts=true` (tried out). Few packages need it: in this project, 1 of 835.
> - **That isn't enough.** The package's code also runs when the build uses it, or the tests do.
> - **So keep the secrets away:** install, build and test without any. Only the last job, which deploys, gets a key. It should be short-lived and able to do very little.
> - **Laptops count as well:** they hold sign-ins, SSH keys and `.env` files.
> - **Shai-Hulud** (September 2025) was a worm: an install script stole sign-ins, and used them to infect the next packages. More than 500 were hit (CISA, OWASP).
> - **If it did run:** assume that every secret there is known. Replace them all.

> **Example:**
>
> ```text
> .npmrc
>   ignore-scripts=true
>
> install, build, test   no secrets
> deploy                 one key, short-lived
> ```

**Terms:** Install script

### Step 6. Not too new, not too old

**Scene:** a new version appears (amber, at the registry: "1.4.3: 1 hour old"). The team doesn't take it yet (at the laptop: "waits 3 days"). Meanwhile, others notice that it's bad (at the registry: "1.4.3: removed"). Then comes other news: the cream they already use has a hole (amber, at the laptop: "demo-cream: hole!").
Now they don't wait. The fixed cream goes to the build server and to Ana (at the browser: "fixed ✓").

#### Beginner

> New icing at the market! Mia waits a few days. If it made anybody's tummy ache, she'd hear about it. But what if somebody calls: “Your _old_ cream has gone bad!”? Then she doesn't wait. She changes it straight away.

> **Like in real life:** let Dad try the soup first, in case it's hot. But don't eat last month's yoghurt.

#### Advanced

> - **A cooldown:** only take versions that are a few days old. By then, others have often noticed. The bad axios (step 2) was gone after three hours.
> - **npm 12 has a setting for it:** `min-release-age=3`, in days (npm). In npm 10, there's `--before` with a date (manual, tried out).
> - **Check that a setting works:** npm 10 ignored the new one without a word, and installed the bad version (tried out).
> - **Security fixes skip the queue.** Waiting too long is a risk as well: known holes are tried on everyone. In npm 12, `min-release-age-exclude` makes an exception (npm).
> - **`npm audit`** sends your packages' names and versions to the registry, and lists known holes (manual). It can't know about a bad release that nobody has noticed, and not every hole it lists affects you.
> - **Let a bot suggest updates,** such as Dependabot or Renovate. Tests run, and a person looks.

> **Example:**
>
> ```text
> # .npmrc, npm 12
> min-release-age=3
>
> demo-icing 1.4.3   1 hour old  ✗
> demo-icing 1.4.2   1 year old  ✓
> ```

**Terms:** Cooldown · Known vulnerability

---

## Chapter 3: Out of the kitchen

### Step 7. Who made this?

**Scene:** the author now publishes in a different way: not by hand, but from a build server of their own (at the author: "from my own CI"). The package arrives with a label (at the registry: "1.5.0 + label"). The shop's build server checks it (at the build server: "label fits ✓"). Then the attacker tries with a stolen token (red, from the attacker), and the registry says no (at the registry: "stolen token: refused").

#### Beginner

> The icing cook has an idea. Every jar gets a label that can't be copied: “Made in my kitchen, from this recipe.” And the old market passes, which anybody could steal? They don't count any more. The thief comes with one anyway. “Sorry, no.”

> **Like in real life:** the stamp on an egg tells you which farm it's from.

#### Advanced

> - **Provenance** is a signed statement: built from this source code, at this commit, by this build system. It's also written into a public log (npm).
> - **Trusted publishing:** the author's CI shows who it is, with a short-lived token (OpenID Connect, see that module). So there's no long-lived token left to steal. Important: the author has to forbid the old tokens as well (npm).
> - **Staged publishing:** a person has to approve each version before it's public (npm).
> - **Check it:** `npm audit signatures` verifies the registry's signatures and the provenance (manual).
> - **It says where from, not how good** (npm). If the author's source code or CI was broken into, the bad package gets a genuine label.
> - **SLSA** has levels for such labels. 1: there is one, but it's easy to fake. 2: signed. 3: the build itself is protected, too.

> **Example:**
>
> ```text
> demo-icing 1.5.0
>   source   example.org/demo-icing
>   commit   9c1f…
>   built    by the author's CI
>   signed   ✓
> ```

**Terms:** Provenance · Trusted publishing

### Step 8. The list on the box

**Scene:** the build server builds the shop and writes down everything that's in it (at the build server: "list: 3 packages"). Ana gets the shop. Weeks later, there's news (amber, at the registry: "demo-sugar: hole!"). The team looks at the lists of all its apps (at the laptop: "in 2 of 20 apps"). They know where to go, and the fixed
shop reaches Ana (at the browser: "fixed ✓").

#### Beginner

> On every cake box, Mia writes what's inside: icing, cream, sugar. One day, somebody calls: “The sugar is bad!” Mia has baked twenty cakes. Must she taste them all? No! She reads the boxes: it's in two of them.

> **Like in real life:** the ingredients on a packet of biscuits. Someone who can't eat nuts looks there first.

#### Advanced

> - **An SBOM** (software bill of materials) is that list, for machines: every package with its version. Two common formats are CycloneDX and SPDX.
> - **npm can write it:** `npm sbom` (manual, tried out).
> - **Make one with every release, and keep it.** The lockfile in the repository has moved on by the time you ask.
> - **The question it answers is “are we affected?”** When a hole was found in Log4j in 2021 (Log4Shell), that was the first thing everyone had to find out.
> - **What's missing:** code that somebody copied by hand, and scripts that the page loads from other sites.
> - **A list doesn't fix anything.** Someone has to be responsible, and an urgent release has to be quick.

> **Example:**
>
> ```json
> "bomFormat": "CycloneDX",
> "components": [
>   { "name": "demo-sugar",
>     "version": "1.0.0" }
> ]
> ```

**Terms:** SBOM

---

## Scenarios

### A script from someone else (branches from step 4)

This scenario has one step.

1. **The seal in the page.**
   - _Scene:_ the shop's page also loads a little script directly from another site. That site now belongs to the attacker (amber, at the attacker: "new owner"). They change the script, and Ana's browser runs it (red, at the browser: "changed script runs"). The lockfile never saw it. Then the build server puts a seal into the page (at the build server: "adds a seal").
     The changed script comes again, and the browser refuses (at the browser: "seal broken: blocked").
   - _Beginner:_ the cake leaves the kitchen, and it's perfect. But at Ana's table, a stranger sprinkles something on top! He didn't come through the kitchen, so nobody checked him. Now Ana has a little card: “Only the sprinkles with this seal.”
   - _Advanced:_ the lockfile only covers what npm installs. **Subresource Integrity (SRI)** puts the hash in the script tag. The right file ran, and the changed one was blocked (tried out). It needs `crossorigin`, and a server that allows it: without that attribute, even the right file was blocked (tried out). It only fits files that never change. The simplest way is to
     serve the file yourself. It happened to polyfill.io: in 2024, the site was sold, and its script began to redirect visitors to other sites (Cloudflare).
   - _Example:_ `<script src="https://cdn.example/w.js" integrity="sha384-Vz8…" crossorigin="anonymous">`
   - _Everyday example:_ the sticker on a pizza box. If it's torn, somebody has looked inside.
   - _Terms:_ Subresource Integrity (SRI)

### The borrowed tool (branches from step 5)

This scenario has one step.

1. **Yesterday's tool.**
   - _Scene:_ the build server uses a tool from someone else, under the name “v4” (at the build server: "tool: v4"). The attacker breaks in there, and hangs the name “v4” on a tool of their own (red). The next build runs it (red, at the build server: "runs another tool"), and the key leaves (red, at the attacker: "has the key!"). The team changes the key, and
     names the tool by its fingerprint (at the build server: "tool: exactly 3f9c"). The attacker's tool doesn't get in (at the attacker: "gets nothing").
   - _Beginner:_ every day, Mia borrows the mixer with the sticker “4”. At night, the thief peels the sticker off and puts it on _his_ mixer. So Mia now looks at the number that's scratched into the metal. That one can't be peeled off.
   - _Advanced:_ in GitHub Actions, `uses: example/tool@v4` is a tag, and whoever gets into that repository can move it. A full commit hash always means the same code. Even better: GitHub now has a lockfile for workflows, which also covers the tools that your tools use (GitHub). Give the job's token as few rights as
     possible: `permissions: contents: read`. A fixed hash doesn't help if that tool itself downloads something new. It happened to tj-actions/changed-files: in March 2025, this popular action was altered and revealed secrets (CISA).
   - _Example:_

     ```yaml
     permissions:
       contents: read

     # ✗ uses: example/tool@v4
     uses: example/tool@3f9c… # v4.2.0
     ```

   - _Everyday example:_ at the cloakroom, they go by the number on your ticket, not by “the blue coat”.
   - _Terms:_ Pinning

---

## Components

### Package author (client)

- **Purpose:**
  - _Beginner:_ the cook who makes the icing.
  - _Advanced:_ maintains a package. Whoever controls this account decides what others install.
- **Technologies:** npm account, passkey, GitHub Actions.

### Package registry (database)

- **Purpose:**
  - _Beginner:_ the market, with every jar from every cook.
  - _Advanced:_ stores all versions, and serves them with their hashes and signatures. It doesn't promise that they're harmless.
- **Technologies:** npm, GitHub Packages, Verdaccio.

### Developer's laptop (client)

- **Purpose:**
  - _Beginner:_ Mia, who writes the shopping list.
  - _Advanced:_ where packages are chosen and updated, and where the lockfile comes from. Holds valuable sign-ins.
- **Technologies:** npm, pnpm, Yarn, Renovate.

### Build server (service)

- **Purpose:**
  - _Beginner:_ the kitchen where the cake is baked.
  - _Advanced:_ installs the packages, builds, tests and deploys. Runs other people's code, so it needs as few secrets as possible.
- **Technologies:** GitHub Actions, GitLab CI, Jenkins.

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ Ana, who eats the cake.
  - _Advanced:_ runs everything that was built in, with the shop's rights.
- **Technologies:** any modern browser.

### Attacker (service)

- **Purpose:**
  - _Beginner:_ the thief who wants to spoil the cake.
  - _Advanced:_ doesn't attack the shop itself, but something it trusts.
- **Technologies:** any computer.

## Glossary (all terms used above)

Cooldown · Dependency confusion · Install script · Integrity hash · Known vulnerability · Lockfile · Pinning · Provenance · SBOM · Slopsquatting · Subresource Integrity (SRI) · Supply chain ·
Transitive dependency · Trusted publishing · Typosquatting · Version range

## Review

1. **The online sources were still missing at checkpoint 1.** They were allowed and checked afterwards: all claims that were marked are now confirmed, corrected or softened (Review 9), and five real incidents are named, in Advanced only.

2. **Illustrative values:** the packages, versions and hashes, "3 days", "2 of 20 apps" and the addresses. The package names start with `demo-` so that no real package is called bad. They weren't taken on npm on 2026-12-08. _Recommended._

3. **The cake runs through all the steps:** the cook is the author, the market the registry, the list the lockfile, the seal the hash, and the kitchen the build server. The shop's developer is called Mia. _Recommended._

4. **Short badges:** at most 24 characters instead of 32, because of two wires. _Recommended._

5. **Ana never notices anything.** That's the point: she does nothing wrong, and neither does the shop. _Recommended._

6. **Step 5 starts where step 4 fails:** the bad version is on the list. Otherwise, it would look as if the lockfile solved everything. _Recommended._

7. **Two things from this project as examples:** 40 packages and 835 lockfile entries, and one package with an install script. They're dated, because they'll change. _Recommended._

8. **Not covered** (one line at most): licences, vulnerability scores, reachability, reproducible builds, container images, mirrors, code signing for apps, and laws. _Recommended._

9. **What trying things out changed or sharpened:**
   - **`npm install` follows the lockfile too.** Many believe that only `npm ci` does. The difference is that `npm ci` stops instead of changing the lockfile.
   - **npm 10 silently ignored `min-release-age`,** a setting from newer versions. So step 6 says: check that it works.
   - **SRI without `crossorigin` blocked even the right file** from another origin.

   And what the online sources changed:
   - **npm 12 blocks install scripts** until a package is approved, and has `min-release-age`. npm 10, which this project uses, does neither. Step 5 and step 6 now name both versions.
   - **Trusted publishing doesn't switch off the old tokens by itself** (npm). So step 7 says that the author has to forbid them, and the attacker comes with a stolen token instead of a password.
   - **GitHub Actions now has a lockfile for workflows,** which GitHub prefers to commit hashes ("The borrowed tool").
   - **"Many bad releases are found within hours or days"** had no source. Step 6 now says "often", and gives axios as an example.

10. **Some claims come from general knowledge:** no walls between packages, CSP and bad code in the shop's own files, passkeys (steps 1 and 2), separate jobs and replacing secrets (step 5), and what an SBOM leaves out (step 8). _Recommended: keep them._

## Changes made while building

- **Step 5 and "The borrowed tool" show the old key or tool being refused,** so that the wire to the attacker doesn't stay red after the problem is solved.
- **In step 6, the new version comes from the author and isn't red:** nobody knows yet that it's bad.
- **Slopsquatting** got its own glossary entry, and **staged publishing** a line in step 7.
- **Some Sinhala badges are shorter than the English ones,** to stay clear of the wires.
- **Some headings and sentences were reworded,** because the panel puts a colon after each heading.
