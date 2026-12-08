import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { cooldown, exampleCode, jobs, label, rangeDays } from "./shared";

/**
 * Software Supply Chain Security module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/software-supply-chain-security.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: What's in the cake? --------------------------------------------------------------
  "many-cooks": step(
    "One cake, many cooks",
    "The laptop asks the registry for one package (“asks for 1”). Three come back, one after the other (“gets 3”). The laptop passes the recipe on. The build server fetches the same three and builds the shop, and it reaches Ana (“the shop ✓”).",
    {
      body: [
        p(
          "Mia wants to bake a cake. She buys icing at the market. But the icing is made with cream, and the cream with sugar! Mia only wanted one thing, and now three cooks have a hand in her cake. She’s never met any of them.",
        ),
      ],
      example: [p("You invite one friend to your birthday, and he brings his friends.")],
    },
    {
      body: [
        list(
          [
            "You choose a few packages, and they choose the rest",
            "these are transitive dependencies. This app’s own project lists 40 packages, and its lockfile has 835 entries (December 2026).",
          ],
          [
            "No walls between them",
            "parts usually have the same rights as the app itself (OWASP): on the laptop, on the build server and in Ana’s browser.",
          ],
          [
            "The supply chain is everything on the way",
            "packages, their authors, the registry, the build tools and the build server. It’s number 3 in OWASP’s Top 10 of 2025.",
          ],
          [
            "Each package is a decision to trust someone",
            "is it looked after? What does it bring along? Would ten lines of your own do?",
          ],
          ["Who brought this?", "npm explain and npm ls tell you."],
        ),
      ],
      example: [code("text", "Where does demo-sugar come from?", exampleCode.manyCooks)],
    },
  ),

  "bad-ingredient": step(
    "A bad ingredient",
    "The attacker gets hold of the author’s account (“account stolen”). In the author’s name, they publish a new version (“new: 1.4.3”). The build server takes the newest that fits (“takes 1.4.3”). The shop is built, and reaches Ana (“bad code inside”).",
    {
      body: [
        p(
          "A thief takes the icing cook’s apron and hat. At the market, he puts a new jar on the shelf: “Fresh icing!” It looks the same as always. Mia’s kitchen takes it, because it’s the newest. Now the whole cake tastes horrible, and Ana has bitten into it.",
        ),
      ],
      example: [p("Someone in a postman’s uniform. You open the door without thinking.")],
    },
    {
      body: [
        list(
          [
            "^1.4.0 means",
            "1.4.0 or anything newer, below 2.0.0. So the author decides what you get, or whoever has their account.",
          ],
          [
            "Without a lockfile, npm takes 1.4.3 at once",
            "nobody in the shop’s team has to change a line.",
          ],
          [
            "In the browser, it’s like XSS (that module)",
            "the code runs as the shop, so it can read what Ana types.",
          ],
          [
            "A Content Security Policy doesn’t stop it from running",
            "it’s part of the shop’s own files. The policy can only limit where data is sent.",
          ],
          [
            "It happened to axios",
            "in March 2026, two bad versions were published through a maintainer’s account. They were online for about three hours.",
          ],
          [
            "If you publish packages",
            "sign in with a security key as well. A fake sign-in page can hardly get around that (npm).",
          ],
        ),
      ],
      example: [code("text", "The newest that fits", rangeDays("yesterday", "today"))],
    },
  ),

  "look-alike-jar": step(
    "The look-alike jar",
    "The attacker publishes a package with almost the same name (“new: demo-icng”). The developer mistypes (“npm i demo-icng”) and gets the wrong one (“wrong package!”). Second try: the developer copies the name from the author’s page (“name checked ✓”), and the right one arrives.",
    {
      body: [
        p(
          "Next to the good icing, the thief puts a jar with nearly the same label. One little letter is missing! Mia is in a hurry and grabs the wrong one. From now on, she reads every label slowly, letter by letter.",
        ),
      ],
      example: [p("Salt and sugar look the same. Better read what’s on the box.")],
    },
    {
      body: [
        list(
          [
            "Typosquatting",
            "a name that’s one slip of the finger away. npm tries to block these names.",
          ],
          [
            "Slopsquatting",
            "an AI assistant suggests a package that doesn’t exist, and an attacker registers that name (OWASP).",
          ],
          [
            "Dependency confusion",
            "your company has a private package called recipes. Somebody publishes a public recipes with a higher version, and npm may take that one (OWASP).",
          ],
          [
            "Give private packages a scope, and the scope a registry",
            "then npm doesn’t ask the public registry for them at all.",
          ],
          ["New names show up in the lockfile", "so look at its changes in every pull request."],
        ),
      ],
      example: [code("text", "Where @shop packages come from", exampleCode.lookAlikeJar)],
    },
  ),

  // ----- Chapter 2: At the kitchen door --------------------------------------------------------------
  "sealed-list": step(
    "The sealed shopping list",
    "The laptop writes down exactly what it got, and passes the list on (“list: 1.4.2 + seal”). Again, the attacker publishes a bad version (“new: 1.4.3”). The build server still takes 1.4.2 (“seal fits ✓”), and Ana gets a good shop (“the shop ✓”). Next time, a changed file comes as 1.4.2. The build server compares, and stops (“seal broken: stop”).",
    {
      body: [
        p(
          "Mia writes a very exact list: “Icing, jar number 142, with the red seal.” Now the kitchen takes only that jar. A newer one? Not on the list! And jar 142 with a broken seal? It goes straight back.",
        ),
      ],
      example: [p("The lid on a jam jar that goes “pop”. No pop? Then somebody has opened it.")],
    },
    {
      body: [
        list(
          [
            "The lockfile (package-lock.json)",
            "the exact version and the hash of every package, including those you never chose. Commit it.",
          ],
          [
            "On the build server, use npm ci",
            "it installs exactly that, changes nothing, and stops if package.json says something else.",
          ],
          ["One changed byte, and it stops", "the error is called EINTEGRITY."],
          [
            "npm install follows the lockfile too",
            "but npm update, or npm install demo-icing, fetches the newest version that fits.",
          ],
          [
            "It says “the same as before”, not “good”",
            "if the first jar was bad, you’ll get the same bad jar every time.",
          ],
          ["A package’s own lockfile doesn’t count", "only yours does."],
        ),
      ],
      example: [code("json", "One entry in the lockfile", exampleCode.sealedList)],
    },
  ),

  "keys-in-kitchen": step(
    "The keys in the kitchen",
    "This time, the bad version did get onto the list. It runs a program while it’s being installed (“install script runs”). That finds the shop’s key and sends it out (“has the key!”). The team changes the key and two habits (“scripts off, no keys”). The same package comes again, and the old key is worth nothing (“gets nothing”).",
    {
      body: [
        p(
          "The man who brings the icing walks right into the kitchen. Nobody has even opened the jar yet! But on a hook hangs the key to the shop, and, whoops, it’s gone. So Mia gets a new lock, and makes two rules: deliveries stay at the door. And no keys on the hook.",
        ),
      ],
      example: [p("When the plumber comes, your piggy bank isn’t standing on the sink.")],
    },
    {
      body: [
        list(
          [
            "Packages can run programs while they’re installed",
            "preinstall, install and postinstall. npm 10 simply lets them, and they can read every environment variable.",
          ],
          [
            "npm 12 blocks them",
            "until you allow a package with npm approve-scripts. In older versions, set ignore-scripts=true. Few packages need them: in this app’s project, 1 of 835.",
          ],
          [
            "That isn’t enough",
            "the package’s code also runs when the build uses it, or the tests do.",
          ],
          [
            "So keep the secrets away",
            "install, build and test without any. Only the last job, which deploys, gets a key: short-lived, and able to do very little.",
          ],
          ["Laptops count as well", "they hold sign-ins, SSH keys and .env files."],
          [
            "Shai-Hulud (September 2025) was a worm",
            "an install script stole sign-ins, and used them to infect the next packages: more than 500 (CISA).",
          ],
          ["If it did run", "assume that every secret there is known. Replace them all."],
        ),
      ],
      example: [code("text", "Scripts off, secrets apart", jobs("no secrets", "one key"))],
    },
  ),

  "not-too-new": step(
    "Not too new, not too old",
    "A new version appears (“1.4.3: 1 hour old”). The team doesn’t take it yet (“waits 3 days”). Meanwhile, others notice that it’s bad (“1.4.3: removed”). Then comes other news: the cream they already use has a hole (“demo-cream: hole!”). Now they don’t wait. The fixed cream goes to the build server and to Ana (“fixed ✓”).",
    {
      body: [
        p(
          "New icing at the market! Mia waits a few days. If it made anybody’s tummy ache, she’d hear about it. But what if somebody calls: “Your old cream has gone bad!”? Then she doesn’t wait. She changes it straight away.",
        ),
      ],
      example: [
        p("Let Dad try the soup first, in case it’s hot. But don’t eat last month’s yoghurt."),
      ],
    },
    {
      body: [
        list(
          [
            "A cooldown",
            "only take versions that are a few days old. By then, others have often noticed. The bad axios (step 2) was gone after three hours.",
          ],
          [
            "npm 12 has a setting for it",
            "min-release-age=3, in days. In npm 10, there’s --before with a date.",
          ],
          [
            "Check that a setting works",
            "npm 10 ignores the new one without a word, and installs the bad version.",
          ],
          [
            "Security fixes skip the queue",
            "waiting too long is a risk as well, because known holes are tried on everyone. In npm 12, min-release-age-exclude makes an exception.",
          ],
          [
            "npm audit",
            "sends your packages’ names and versions to the registry, and lists known holes. It can’t know about a bad release that nobody has noticed, and not every hole it lists affects you.",
          ],
          [
            "Let a bot suggest updates",
            "such as Dependabot or Renovate. Tests run, and a person looks.",
          ],
        ),
      ],
      example: [code("text", "Only what’s at least 3 days old", cooldown("1 hour", "1 year"))],
    },
  ),

  // ----- Chapter 3: Out of the kitchen ---------------------------------------------------------------
  "who-made-this": step(
    "Who made this?",
    "The author now publishes in a different way: not by hand, but from a build server of their own (“from my own CI”). The package arrives with a label (“1.5.0 + label”). The shop’s build server checks it (“label fits ✓”). Then the attacker tries with a stolen token, and the registry says no (“stolen token: refused”).",
    {
      body: [
        p(
          "The icing cook has an idea. Every jar gets a label that can’t be copied: “Made in my kitchen, from this recipe.” And the old market passes, which anybody could steal? They don’t count any more. The thief comes with one anyway. “Sorry, no.”",
        ),
      ],
      example: [p("The stamp on an egg tells you which farm it’s from.")],
    },
    {
      body: [
        list(
          [
            "Provenance is a signed statement",
            "built from this source code, at this commit, by this build system. It’s also written into a public log (npm).",
          ],
          [
            "Trusted publishing",
            "the author’s CI shows who it is, with a short-lived token (see the OpenID Connect module). So there’s no long-lived token left to steal. The author has to forbid the old tokens as well (npm).",
          ],
          ["Staged publishing", "a person has to approve each version before it’s public (npm)."],
          [
            "Check it",
            "npm audit signatures verifies the registry’s signatures and the provenance.",
          ],
          [
            "It says where from, not how good (npm)",
            "if the author’s source code or CI was broken into, the bad package gets a genuine label.",
          ],
          [
            "SLSA has levels for such labels",
            "1: there is one, but it’s easy to fake. 2: it’s signed. 3: the build itself is protected, too.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "What’s on the label",
          label({
            source: "source",
            commit: "commit",
            built: "built by the author’s CI",
            signed: "signed",
          }),
        ),
      ],
    },
  ),

  "list-on-box": step(
    "The list on the box",
    "The build server builds the shop and writes down everything that’s in it (“list: 3 packages”). Ana gets the shop. Weeks later, there’s news (“demo-sugar: hole!”). The team looks at the lists of all its apps (“in 2 of 20 apps”). They know where to go, and the fixed shop reaches Ana (“fixed ✓”).",
    {
      body: [
        p(
          "On every cake box, Mia writes what’s inside: icing, cream, sugar. One day, somebody calls: “The sugar is bad!” Mia has baked twenty cakes. Must she taste them all? No! She reads the boxes: it’s in two of them.",
        ),
      ],
      example: [
        p("The ingredients on a packet of biscuits. Someone who can’t eat nuts looks there first."),
      ],
    },
    {
      body: [
        list(
          [
            "An SBOM (software bill of materials) is that list, for machines",
            "every package with its version. Two common formats are CycloneDX and SPDX.",
          ],
          ["npm can write it", "the command is npm sbom."],
          [
            "Make one with every release, and keep it",
            "the lockfile in the repository has moved on by the time you ask.",
          ],
          [
            "It answers “are we affected?”",
            "when a hole was found in Log4j in 2021 (Log4Shell), that was the first thing everyone had to find out.",
          ],
          [
            "What’s missing",
            "code that somebody copied by hand, and scripts that the page loads from other sites.",
          ],
          [
            "A list doesn’t fix anything",
            "someone has to be responsible, and an urgent release has to be quick.",
          ],
        ),
      ],
      example: [code("json", "Part of an SBOM", exampleCode.listOnTheBox)],
    },
  ),

  // ----- Scenario: a script from someone else --------------------------------------------------------
  "seal-in-page": step(
    "The seal in the page",
    "The shop’s page also loads a little script directly from another site. That site now belongs to the attacker (“new owner”). They change the script, and Ana’s browser runs it (“changed script runs”). The lockfile never saw it. Then the build server puts a seal into the page (“adds a seal”). The changed script comes again, and the browser refuses (“seal broken: blocked”).",
    {
      body: [
        p(
          "The cake leaves the kitchen, and it’s perfect. But at Ana’s table, a stranger sprinkles something on top! He didn’t come through the kitchen, so nobody checked him. Now Ana has a little card: “Only the sprinkles with this seal.”",
        ),
      ],
      example: [p("The sticker on a pizza box. If it’s torn, somebody has looked inside.")],
    },
    {
      body: [
        list(
          ["The lockfile isn’t enough", "it only covers what npm installs."],
          [
            "Subresource Integrity (SRI)",
            "the hash is in the script tag. If the file doesn’t fit, the browser doesn’t run it.",
          ],
          [
            "It needs crossorigin",
            "and a server that allows it (CORS). Without that attribute, even the right file from another site is blocked.",
          ],
          ["It only fits files that never change", "every update needs a new hash."],
          ["The simplest way", "serve the file yourself."],
          [
            "It happened to polyfill.io",
            "in 2024, the site was sold, and its script began to redirect visitors to other sites (Cloudflare).",
          ],
        ),
      ],
      example: [code("text", "A script tag with a seal", exampleCode.sealInThePage)],
    },
  ),

  // ----- Scenario: the borrowed tool -----------------------------------------------------------------
  "yesterdays-tool": step(
    "Yesterday’s tool",
    "The build server uses a tool from someone else, under the name “v4” (“tool: v4”). The attacker breaks in there, and hangs the name “v4” on a tool of their own. The next build runs it (“runs another tool”), and the key leaves (“has the key!”). The team changes the key, and names the tool by its fingerprint (“tool: exactly 3f9c”). The attacker’s tool doesn’t get in (“gets nothing”).",
    {
      body: [
        p(
          "Every day, Mia borrows the mixer with the sticker “4”. At night, the thief peels the sticker off and puts it on his mixer. So Mia now looks at the number that’s scratched into the metal. That one can’t be peeled off.",
        ),
      ],
      example: [
        p("At the cloakroom, they go by the number on your ticket, not by “the blue coat”."),
      ],
    },
    {
      body: [
        list(
          [
            "A tag can be moved",
            "in GitHub Actions, example/tool@v4 is a tag. Whoever gets into that repository can point it at other code (GitHub).",
          ],
          ["A full commit hash can’t", "it always means the same code."],
          [
            "Even better, a lockfile for workflows",
            "GitHub now has one. It also covers the tools that your tools use (GitHub).",
          ],
          ["Few rights", "give the job’s token only what it needs: contents: read, for example."],
          [
            "Not the whole answer",
            "a fixed hash doesn’t help if that tool itself downloads something new.",
          ],
          [
            "It happened to tj-actions/changed-files",
            "in March 2025, this popular action was altered and revealed secrets (CISA).",
          ],
        ),
      ],
      example: [code("text", "In the workflow file", exampleCode.yesterdaysTool)],
    },
  ),
};
