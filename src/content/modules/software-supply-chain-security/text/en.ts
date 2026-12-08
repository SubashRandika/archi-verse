import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Software Supply Chain Security module, English. SERVER ONLY.
 * Source: docs/modules/software-supply-chain-security.md (approved 2026-12-08).
 */
export const en: LocaleText = {
  chapters: {
    "whats-in-it": "What’s in the cake?",
    "kitchen-door": "At the kitchen door",
    "out-of-kitchen": "Out of the kitchen",
  },
  scenarios: {
    "someone-elses-script": {
      title: "A script from someone else",
      summary: "The shop’s page loads a script from another site. Then that site gets a new owner.",
    },
    "borrowed-tool": {
      title: "The borrowed tool",
      summary:
        "The build server uses a tool from someone else. Overnight, its name points to another one.",
    },
  },
  steps: enSteps,
  messages: {
    "ask-icing": "GET demo-icing",
    "pkg-icing": "demo-icing 1.4.2",
    "pkg-cream": "demo-cream 2.1.0",
    "pkg-sugar": "demo-sugar 1.0.0",
    recipe: "The recipe: what the shop needs",
    page: "The shop’s page",
    "pkg-bad": "demo-icing 1.4.3, with bad code in it",
    "ask-range": "The newest demo-icing from 1.4.0 on",
    "page-bad": "The shop’s page, with bad code in it",
    "pkg-lookalike": "demo-icng, the look-alike",
    "ask-lookalike": "GET demo-icng, mistyped",
    lockfile: "The lockfile: exact versions and hashes",
    "ask-exact": "GET exactly demo-icing 1.4.2",
    "pkg-changed": "demo-icing 1.4.2, but with another hash",
    "ask-bad": "GET demo-icing 1.4.3, because it’s on the list",
    secret: "The shop’s key, on its way out",
    "old-key": "The attacker tries the old key",
    "key-refused": "401: this key doesn’t work any more",
    "advisory-cream": "News: demo-cream has a hole",
    "ask-cream": "GET the fixed demo-cream",
    "pkg-cream-fixed": "demo-cream 2.1.1, fixed",
    "lockfile-new": "The updated lockfile",
    "pkg-labelled": "demo-icing 1.5.0, with its label",
    "ask-labelled": "GET demo-icing 1.5.0",
    "token-publish": "A bad version, with a stolen token",
    "publish-refused": "403: tokens aren’t allowed here",
    "advisory-sugar": "News: demo-sugar has a hole",
    "ask-sugar": "GET the fixed demo-sugar",
    "pkg-sugar-fixed": "demo-sugar 1.0.1, fixed",
    "page-script": "The page, with a script from another site",
    "ask-script": "GET the script",
    "script-changed": "The script, changed",
    "page-seal": "The page, with a seal for the script",
    "tool-moved": "The name v4, now on another tool",
    "tool-refused": "Only the tool with this fingerprint",
  },
  components: {
    author: {
      name: "Package author",
      kind: "Maintainer",
      beginner: {
        summary: "The cook who makes the icing.",
        analogy: "Like a baker whose name is on the jar.",
        jobs: ["Makes the icing", "Brings it to the market", "Keeps the apron safe"],
      },
      advanced: {
        summary: "Maintains a package. Whoever controls this account decides what others install.",
        howItWorks:
          "The author changes the source code and publishes a new version. With a token or by hand, a stolen sign-in is enough to do the same. With trusted publishing, the version is built and published by the author’s CI, and gets a signed label.",
        responsibilities: [
          "Protect the account",
          "Publish from CI",
          "Forbid old tokens",
          "Fix holes quickly",
        ],
        inputs: ["Source code", "Reports about holes"],
        outputs: ["New versions"],
        technologies: ["npm account", "Security key", "GitHub Actions"],
        examples: ["account stolen", "from my own CI"],
        advantages: ["Saves thousands of others the work"],
        limitations: ["Often one person, in their free time"],
      },
      talksTo: ["Package registry"],
    },
    registry: {
      name: "Package registry",
      kind: "Registry (npm)",
      beginner: {
        summary: "The market, with every jar from every cook.",
        analogy: "Like a huge shelf where anyone may put something.",
        jobs: ["Keeps all the jars", "Hands them out", "Takes bad ones away"],
      },
      advanced: {
        summary:
          "Stores all versions, and serves them with their hashes. It doesn’t promise that they’re harmless.",
        howItWorks:
          "Anyone can publish a package under a free name. The registry keeps each version and its hash, and signs it. It looks for malware and removes what’s reported, but a bad version can be online for hours.",
        responsibilities: [
          "Serve each version unchanged",
          "Check who publishes",
          "Remove malware",
          "Spread news about holes",
        ],
        inputs: ["New versions from authors"],
        outputs: ["Packages, hashes and signatures", "Lists of known holes"],
        technologies: ["npm", "GitHub Packages", "Verdaccio"],
        examples: ["new: 1.4.3", "1.4.3: removed"],
        advantages: ["One place for almost everything"],
        limitations: ["Nobody checks each version before it’s public"],
      },
      talksTo: ["Package author", "Developer’s laptop", "Build server", "Attacker"],
    },
    laptop: {
      name: "Developer’s laptop",
      kind: "Computer",
      beginner: {
        summary: "Mia, who writes the shopping list.",
        analogy: "Like someone who reads every label first.",
        jobs: ["Picks the ingredients", "Writes the exact list", "Listens to the news"],
      },
      advanced: {
        summary:
          "Where packages are chosen and updated, and where the lockfile comes from. Holds valuable sign-ins.",
        howItWorks:
          "npm install or npm update fetches packages and writes the lockfile. The changes go through a pull request, where somebody looks at them. Install scripts can run here too, next to SSH keys and .env files.",
        responsibilities: [
          "Choose packages with care",
          "Review lockfile changes",
          "Wait with new versions",
          "Hurry with security fixes",
        ],
        inputs: ["Packages", "News about holes"],
        outputs: ["package.json and the lockfile"],
        technologies: ["npm", "pnpm", "Yarn", "Renovate"],
        examples: ["list: 1.4.2 + seal", "waits 3 days"],
        advantages: ["A person can still ask: do we need this?"],
        limitations: ["Full of secrets, so it’s worth attacking"],
      },
      talksTo: ["Package registry", "Build server"],
    },
    build: {
      name: "Build server",
      kind: "CI",
      beginner: {
        summary: "The kitchen where the cake is baked.",
        analogy: "Like a kitchen with a doorman.",
        jobs: ["Checks the seals", "Bakes the cake", "Writes the list on the box"],
      },
      advanced: {
        summary:
          "Installs the packages, builds, tests and deploys. Runs other people’s code, so it needs as few secrets as possible.",
        howItWorks:
          "For each change, it starts fresh, runs npm ci, builds and tests. A separate job with a short-lived key deploys the result. It can also check labels, and write an SBOM.",
        responsibilities: [
          "Install exactly what’s in the lockfile",
          "Keep secrets in the last job",
          "Pin the tools it uses",
          "Keep an SBOM for each release",
        ],
        inputs: ["package.json and the lockfile", "Packages", "Tools from others"],
        outputs: ["The finished shop", "An SBOM"],
        technologies: ["GitHub Actions", "GitLab CI", "Jenkins"],
        examples: ["seal fits ✓", "scripts off, no keys"],
        advantages: ["Every build goes through the same checks"],
        limitations: ["Whoever gets in here reaches every customer"],
      },
      talksTo: ["Package registry", "Developer’s laptop", "Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Ana, who eats the cake.",
        analogy: "Like a guest who trusts the baker.",
        jobs: ["Gets the finished cake", "Looks at the seal on the sprinkles"],
      },
      advanced: {
        summary: "Runs everything that was built in, with the shop’s rights.",
        howItWorks:
          "It can’t tell the shop’s own code from a package’s code: both are in the same files. It can only compare a script with a hash (SRI), and limit where data is sent (CSP).",
        responsibilities: ["Run the page", "Check hashes, if there are any"],
        inputs: ["The shop’s files", "Scripts from other sites"],
        outputs: ["What Ana sees and does"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["bad code inside", "seal broken: blocked"],
        advantages: ["Gets a fix with the next visit"],
        limitations: ["Trusts whatever the shop delivers"],
      },
      talksTo: ["Build server", "Attacker"],
    },
    attacker: {
      name: "Attacker",
      kind: "Somebody outside",
      beginner: {
        summary: "The thief who wants to spoil the cake.",
        analogy: "Like a wolf in grandma’s nightgown.",
        jobs: ["Dresses up as the cook", "Paints similar labels", "Looks for keys"],
      },
      advanced: {
        summary: "Doesn’t attack the shop itself, but something it trusts.",
        howItWorks:
          "One package is used by thousands of apps, so one stolen account reaches all of them. They take over accounts, register similar names, change tools and scripts, and use stolen sign-ins to go on.",
        responsibilities: ["None: they don’t belong to the shop"],
        inputs: ["Stolen sign-ins", "Free names and sites"],
        outputs: ["Bad versions", "Changed tools and scripts"],
        technologies: ["Any computer"],
        examples: ["new owner", "has the key!"],
        advantages: ["One weak spot is enough"],
        limitations: ["Often noticed within hours or days, so they’re in a hurry"],
      },
      talksTo: ["Package registry", "Build server", "Ana’s browser"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "asks-1": "asks for 1",
    "gets-3": "gets 3",
    "shop-ok": "the shop ✓",
    "account-stolen": "account stolen",
    "new-143": "new: 1.4.3",
    "takes-143": "takes 1.4.3",
    "bad-inside": "bad code inside",
    "new-icng": "new: demo-icng",
    mistyped: "npm i demo-icng",
    "wrong-package": "wrong package!",
    "name-checked": "name checked ✓",
    "list-seal": "list: 1.4.2 + seal",
    "seal-fits": "seal fits ✓",
    "seal-broken": "seal broken: stop",
    "script-runs": "install script runs",
    "has-key": "has the key!",
    "scripts-off": "scripts off, no keys",
    "gets-nothing": "gets nothing",
    "hour-old": "1.4.3: 1 hour old",
    waits: "waits 3 days",
    removed: "1.4.3: removed",
    "hole-cream": "demo-cream: hole!",
    fixed: "fixed ✓",
    "own-ci": "from my own CI",
    label: "1.5.0 + label",
    "label-fits": "label fits ✓",
    "token-refused": "stolen token: refused",
    "list-3": "list: 3 packages",
    "hole-sugar": "demo-sugar: hole!",
    "two-of-20": "in 2 of 20 apps",
    "new-owner": "new owner",
    "changed-runs": "changed script runs",
    "adds-seal": "adds a seal",
    "seal-blocked": "seal broken: blocked",
    "tool-v4": "tool: v4",
    "other-tool": "runs another tool",
    "tool-exact": "tool: exactly 3f9c",
  },
  glossary: {
    "supply-chain": {
      term: "Supply chain",
      definition: "Everything your software is made from and with, and everyone behind it.",
    },
    "transitive-dependency": {
      term: "Transitive dependency",
      definition: "A package that you didn’t choose, but one of your packages needs.",
    },
    "version-range": {
      term: "Version range",
      definition: "Which versions of a package are fine, such as ^1.4.0.",
    },
    typosquatting: {
      term: "Typosquatting",
      definition: "Publishing something bad under a name that people might mistype.",
    },
    slopsquatting: {
      term: "Slopsquatting",
      definition: "Publishing something bad under a name that an AI assistant made up.",
    },
    "dependency-confusion": {
      term: "Dependency confusion",
      definition: "A public package is installed instead of a private one with the same name.",
    },
    lockfile: {
      term: "Lockfile",
      definition: "A list of the exact version and hash of every installed package.",
    },
    "integrity-hash": {
      term: "Integrity hash",
      definition: "A file’s fingerprint. If the file changes, the fingerprint doesn’t fit.",
    },
    "install-script": {
      term: "Install script",
      definition: "A program that a package runs while it’s being installed.",
    },
    cooldown: {
      term: "Cooldown",
      definition: "Waiting a few days before you install a new version.",
    },
    "known-vulnerability": {
      term: "Known vulnerability",
      definition: "A security hole that’s already public, often with a fix.",
    },
    provenance: {
      term: "Provenance",
      definition: "A signed statement of where and from what a package was built.",
    },
    "trusted-publishing": {
      term: "Trusted publishing",
      definition: "A package is published by its author’s CI, without a long-lived token.",
    },
    sbom: {
      term: "SBOM",
      definition: "Software bill of materials: the list of everything that’s in an app.",
    },
    sri: {
      term: "Subresource Integrity (SRI)",
      definition: "A hash in the script tag, so the browser runs the file only if it fits.",
    },
    pinning: {
      term: "Pinning",
      definition: "Naming one exact version, so that nothing else can take its place.",
    },
  },
};
