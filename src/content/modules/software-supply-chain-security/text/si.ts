import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Software Supply Chain Security module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/software-supply-chain-security.md (approved 2026-12-08).
 */
export const si: LocaleText = {
  chapters: {
    "whats-in-it": "Cake එකේ තියෙන්නේ මොනවද?",
    "kitchen-door": "Kitchen දොර ළඟ",
    "out-of-kitchen": "Kitchen එකෙන් එළියට",
  },
  scenarios: {
    "someone-elses-script": {
      title: "වෙන කෙනෙක්ගේ script එකක්",
      summary:
        "Shop එකේ page එක වෙන site එකකින් script එකක් ගේනවා. ඊට පස්සේ ඒ site එකට අලුත් අයිතිකාරයෙක් එනවා.",
    },
    "borrowed-tool": {
      title: "ඉල්ලගත්ත tool එක",
      summary:
        "Build server එක වෙන කෙනෙක්ගේ tool එකක් පාවිච්චි කරනවා. එක රැයකින් ඒ නම වෙන tool එකකට යනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "ask-icing": "demo-icing GET කරනවා",
    "pkg-icing": "demo-icing 1.4.2",
    "pkg-cream": "demo-cream 2.1.0",
    "pkg-sugar": "demo-sugar 1.0.0",
    recipe: "Recipe එක: shop එකට ඕන දේ",
    page: "Shop එකේ page එක",
    "pkg-bad": "නරක code එකක් තියෙන demo-icing 1.4.3",
    "ask-range": "1.4.0 ඉඳන් අලුත්ම demo-icing එක",
    "page-bad": "නරක code එකක් තියෙන shop page එක",
    "pkg-lookalike": "එක වගේ පේන demo-icng",
    "ask-lookalike": "වැරදිලා demo-icng GET කරනවා",
    lockfile: "Lockfile එක: හරියටම versions, hashes",
    "ask-exact": "හරියටම demo-icing 1.4.2 GET කරනවා",
    "pkg-changed": "demo-icing 1.4.2, හැබැයි වෙන hash එකක්",
    "ask-bad": "List එකේ තියෙන නිසා demo-icing 1.4.3 GET කරනවා",
    secret: "එළියට යන shop එකේ key එක",
    "old-key": "Attacker පරණ key එක try කරනවා",
    "key-refused": "401: මේ key එක දැන් වැඩ නැහැ",
    "advisory-cream": "ආරංචියක්: demo-cream එකේ hole එකක්",
    "ask-cream": "හදපු demo-cream එක GET කරනවා",
    "pkg-cream-fixed": "හදපු demo-cream 2.1.1",
    "lockfile-new": "අලුත් කරපු lockfile එක",
    "pkg-labelled": "demo-icing 1.5.0, label එකත් එක්ක",
    "ask-labelled": "demo-icing 1.5.0 GET කරනවා",
    "token-publish": "හොරකම් කරපු token එකකින් නරක version එකක්",
    "publish-refused": "403: මෙතන tokens බැහැ",
    "advisory-sugar": "ආරංචියක්: demo-sugar එකේ hole එකක්",
    "ask-sugar": "හදපු demo-sugar එක GET කරනවා",
    "pkg-sugar-fixed": "හදපු demo-sugar 1.0.1",
    "page-script": "වෙන site එකක script එකක් තියෙන page එක",
    "ask-script": "Script එක GET කරනවා",
    "script-changed": "මාරු කරපු script එක",
    "page-seal": "Script එකට seal එකක් තියෙන page එක",
    "tool-moved": "v4 කියන නම, දැන් වෙන tool එකක",
    "tool-refused": "මේ fingerprint එක තියෙන tool එක විතරයි",
  },
  components: {
    author: {
      name: "Package author",
      kind: "Maintainer",
      beginner: {
        summary: "Icing හදන cook.",
        analogy: "බෝතලේ තමන්ගේ නම තියෙන baker කෙනෙක් වගේ.",
        jobs: ["Icing හදනවා", "Market එකට ගේනවා", "Apron එක පරිස්සම් කරනවා"],
      },
      advanced: {
        summary: "Package එකක් බලාගන්නවා. අනිත් අය install කරන දේ තීරණය කරන්නේ මේ account එක තියෙන කෙනා.",
        howItWorks:
          "Author source code එක වෙනස් කරලා අලුත් version එකක් publish කරනවා. Token එකකින් හෝ අතින් නම්, හොරකම් කරපු sign-in එකකින් වෙන කෙනෙක්ටත් ඒක පුළුවන්. Trusted publishing වලදී version එක හදලා publish කරන්නේ author ගේ CI එක, sign කරපු label එකකුත් එනවා.",
        responsibilities: [
          "Account එක ආරක්ෂා කරනවා",
          "CI එකෙන් publish කරනවා",
          "පරණ tokens තහනම් කරනවා",
          "Holes ඉක්මනට හදනවා",
        ],
        inputs: ["Source code", "Holes ගැන reports"],
        outputs: ["අලුත් versions"],
        technologies: ["npm account", "Security key", "GitHub Actions"],
        examples: ["account එක ගියා!", "මගේම CI එකෙන්"],
        advantages: ["දහස් ගාණකට වැඩේ ඉතිරි කරනවා"],
        limitations: ["ගොඩක් වෙලාවට එක්කෙනයි, නිවාඩු වෙලාවට කරන්නේ"],
      },
      talksTo: ["Package registry"],
    },
    registry: {
      name: "Package registry",
      kind: "Registry (npm)",
      beginner: {
        summary: "හැම cook කෙනෙක්ගෙම හැම බෝතලයක්ම තියෙන market එක.",
        analogy: "ඕනම කෙනෙක්ට මොනවාහරි තියන්න පුළුවන් ලොකු රාක්කයක් වගේ.",
        jobs: ["බෝතල් ඔක්කොම තියාගන්නවා", "ඒවා දෙනවා", "නරක ඒවා අයින් කරනවා"],
      },
      advanced: {
        summary: "Versions ඔක්කොම තියාගෙන, hashes එක්ක දෙනවා. ඒවා හොඳයි කියලා පොරොන්දු වෙන්නේ නැහැ.",
        howItWorks:
          "නිදහස් නමක් යටතේ ඕනම කෙනෙක්ට package එකක් publish කරන්න පුළුවන්. Registry එක හැම version එකක්ම hash එකත් එක්ක තියාගෙන sign කරනවා. Malware හොයනවා, කියන ඒවා අයින් කරනවා, ඒත් නරක version එකක් පැය ගාණක් online තියෙන්න පුළුවන්.",
        responsibilities: [
          "හැම version එකක්ම මාරු නොකර දෙනවා",
          "Publish කරන්නේ කවුද බලනවා",
          "Malware අයින් කරනවා",
          "Holes ගැන ආරංචි දෙනවා",
        ],
        inputs: ["Authors ලගේ අලුත් versions"],
        outputs: ["Packages, hashes, signatures", "දන්න holes list"],
        technologies: ["npm", "GitHub Packages", "Verdaccio"],
        examples: ["අලුත්: 1.4.3", "1.4.3: අයින් කළා"],
        advantages: ["හැමදේම වගේ එක තැනක"],
        limitations: ["Public වෙන්න කලින් කවුරුත් හැම version එකක්ම බලන්නේ නැහැ"],
      },
      talksTo: ["Package author", "Developer’s laptop", "Build server", "Attacker"],
    },
    laptop: {
      name: "Developer’s laptop",
      kind: "Computer",
      beginner: {
        summary: "බඩු list එක ලියන Mia.",
        analogy: "මුලින්ම හැම label එකක්ම කියවන කෙනෙක් වගේ.",
        jobs: ["ඕන දේවල් තෝරනවා", "හරියටම list එක ලියනවා", "ආරංචි අහනවා"],
      },
      advanced: {
        summary: "Packages තෝරන, update කරන, lockfile එක හැදෙන තැන. වටින sign-ins තියෙනවා.",
        howItWorks:
          "npm install, npm update වලින් packages අරන් lockfile එක ලියනවා. වෙනස්කම් pull request එකකින් යනවා, එතන කවුරුහරි බලනවා. Install scripts මෙතනත් run වෙන්න පුළුවන්, SSH keys, .env files ළඟම.",
        responsibilities: [
          "පරිස්සමට packages තෝරනවා",
          "Lockfile එකේ වෙනස්කම් බලනවා",
          "අලුත් versions වලට ටිකක් ඉන්නවා",
          "Security fixes ඉක්මනට ගන්නවා",
        ],
        inputs: ["Packages", "Holes ගැන ආරංචි"],
        outputs: ["package.json, lockfile"],
        technologies: ["npm", "pnpm", "Yarn", "Renovate"],
        examples: ["list: 1.4.2 + seal", "දවස් 3ක් ඉන්නවා"],
        advantages: ["මනුස්සයෙක්ට තාම අහන්න පුළුවන්: මේක ඕනද?"],
        limitations: ["රහස් ගොඩයි, ඒ නිසා attack කරන්න වටින තැනක්"],
      },
      talksTo: ["Package registry", "Build server"],
    },
    build: {
      name: "Build server",
      kind: "CI",
      beginner: {
        summary: "Cake එක හදන kitchen එක.",
        analogy: "දොර ළඟ මුරකාරයෙක් ඉන්න kitchen එකක් වගේ.",
        jobs: ["Seals බලනවා", "Cake එක හදනවා", "පෙට්ටියේ list එක ලියනවා"],
      },
      advanced: {
        summary:
          "Packages install කරලා, build, test, deploy කරනවා. අනිත් අයගේ code run කරන නිසා රහස් පුළුවන් තරම් අඩුවෙන් ඕනේ.",
        howItWorks:
          "හැම වෙනසකටම අලුතින් පටන් අරන්, npm ci, build, test කරනවා. ටික වෙලාවක key එකක් තියෙන වෙනම job එකක් deploy කරනවා. Labels බලන්න, SBOM එකක් ලියන්නත් පුළුවන්.",
        responsibilities: [
          "Lockfile එකේ තියෙන දේම install කරනවා",
          "රහස් අන්තිම job එකේ විතරයි",
          "පාවිච්චි කරන tools pin කරනවා",
          "හැම release එකකටම SBOM එකක් තියාගන්නවා",
        ],
        inputs: ["package.json, lockfile", "Packages", "අනිත් අයගේ tools"],
        outputs: ["හදපු shop එක", "SBOM එකක්"],
        technologies: ["GitHub Actions", "GitLab CI", "Jenkins"],
        examples: ["seal එක හරි ✓", "scripts, keys නැහැ"],
        advantages: ["හැම build එකකටම එකම checks"],
        limitations: ["මෙතනට පනින කෙනෙක්ට හැම customer කෙනෙක් ළඟටම යන්න පුළුවන්"],
      },
      talksTo: ["Package registry", "Developer’s laptop", "Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Cake එක කන Ana.",
        analogy: "Baker ව විශ්වාස කරන අමුත්තෙක් වගේ.",
        jobs: ["හදපු cake එක ගන්නවා", "Sprinkles වල seal එක බලනවා"],
      },
      advanced: {
        summary: "Build එකේ තියෙන ඔක්කොම run කරනවා, shop එකේ අවසර එක්ක.",
        howItWorks:
          "Shop එකේ code එකයි package එකක code එකයි වෙන් කරලා අඳුරන්න බැහැ: දෙකම එකම files වල. Script එකක් hash එකකට ගැළපෙනවද බලන්නයි (SRI), data යවන තැන් සීමා කරන්නයි (CSP) විතරයි පුළුවන්.",
        responsibilities: ["Page එක run කරනවා", "Hashes තියෙනවා නම් බලනවා"],
        inputs: ["Shop එකේ files", "වෙන sites වල scripts"],
        outputs: ["Ana දකින, කරන දේ"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["ඇතුළේ නරක code", "seal කැඩිලා: block"],
        advantages: ["ඊළඟ visit එකේදීම fix එක එනවා"],
        limitations: ["Shop එක දෙන ඕනම දෙයක් විශ්වාස කරනවා"],
      },
      talksTo: ["Build server", "Attacker"],
    },
    attacker: {
      name: "Attacker",
      kind: "එළියේ ඉන්න කෙනෙක්",
      beginner: {
        summary: "Cake එක නරක් කරන්න බලන හොරා.",
        analogy: "ආච්චිගේ ඇඳුම ඇඳගත්ත වෘකයා වගේ.",
        jobs: ["Cook වගේ අඳිනවා", "එක වගේ labels අඳිනවා", "යතුරු හොයනවා"],
      },
      advanced: {
        summary: "Attack කරන්නේ shop එකට නෙවෙයි, shop එක විශ්වාස කරන දේකට.",
        howItWorks:
          "එක package එකක් apps දහස් ගාණක් පාවිච්චි කරනවා, ඒ නිසා හොරකම් කරපු එක account එකකින් ඒ ඔක්කොටම යන්න පුළුවන්. Accounts අල්ලගන්නවා, එක වගේ නම් register කරනවා, tools, scripts මාරු කරනවා, හොරකම් කරපු sign-ins වලින් ඉස්සරහට යනවා.",
        responsibilities: ["මුකුත් නැහැ: මෙයා shop එකේ නෙවෙයි"],
        inputs: ["හොරකම් කරපු sign-ins", "නිදහස් නම්, sites"],
        outputs: ["නරක versions", "මාරු කරපු tools, scripts"],
        technologies: ["ඕනම computer එකක්"],
        examples: ["අලුත් අයිතිකාරයා", "key එක ගත්තා!"],
        advantages: ["එක දුර්වල තැනක් ඇති"],
        limitations: ["ගොඩක් වෙලාවට පැය, දවස් කීපයකින් අහුවෙනවා, ඒ නිසා හදිසියි"],
      },
      talksTo: ["Package registry", "Build server", "Ana’s browser"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "asks-1": "1ක් ඉල්ලනවා",
    "gets-3": "3ක් ආවා",
    "shop-ok": "shop එක ✓",
    "account-stolen": "account එක ගියා!",
    "new-143": "අලුත්: 1.4.3",
    "takes-143": "1.4.3 ගන්නවා",
    "bad-inside": "ඇතුළේ නරක code",
    "new-icng": "අලුත්: demo-icng",
    mistyped: "npm i demo-icng",
    "wrong-package": "වැරදි package එක!",
    "name-checked": "නම බැලුවා ✓",
    "list-seal": "list: 1.4.2 + seal",
    "seal-fits": "seal එක හරි ✓",
    "seal-broken": "seal කැඩිලා: බැහැ",
    "script-runs": "script එක run වෙනවා",
    "has-key": "key එක ගත්තා!",
    "scripts-off": "scripts, keys නැහැ",
    "gets-nothing": "මුකුත් නැහැ",
    "hour-old": "1.4.3: පැයක් පරණයි",
    waits: "දවස් 3ක් ඉන්නවා",
    removed: "1.4.3: අයින් කළා",
    "hole-cream": "hole: demo-cream",
    fixed: "හැදුවා ✓",
    "own-ci": "මගේම CI එකෙන්",
    label: "1.5.0 + label",
    "label-fits": "label එක හරි ✓",
    "token-refused": "හොර token: බැහැ",
    "list-3": "list: packages 3ක්",
    "hole-sugar": "hole: demo-sugar",
    "two-of-20": "apps 20න් 2ක",
    "new-owner": "අලුත් අයිතිකාරයා",
    "changed-runs": "මාරු කරපු script එක",
    "adds-seal": "seal එකක් දානවා",
    "seal-blocked": "seal කැඩිලා: block",
    "tool-v4": "tool: v4",
    "other-tool": "වෙන tool එකක්",
    "tool-exact": "tool: 3f9c විතරයි",
  },
  glossary: {
    "supply-chain": {
      term: "Supply chain",
      definition: "ඔයාගේ software එක හැදිලා තියෙන ඔක්කොම දේවල්, ඒ හැමදේම පිටිපස්සේ ඉන්න අය.",
    },
    "transitive-dependency": {
      term: "Transitive dependency",
      definition: "ඔයා තෝරපු නැති, ඒත් ඔයාගේ package එකකට ඕන package එකක්.",
    },
    "version-range": {
      term: "Version range",
      definition: "Package එකක කොයි versions ද හොඳ කියලා, ^1.4.0 වගේ.",
    },
    typosquatting: {
      term: "Typosquatting",
      definition: "වැරදිලා type වෙන්න පුළුවන් නමකින් නරක දෙයක් publish කරන එක.",
    },
    slopsquatting: {
      term: "Slopsquatting",
      definition: "AI assistant කෙනෙක් හිතලා කියපු නමකින් නරක දෙයක් publish කරන එක.",
    },
    "dependency-confusion": {
      term: "Dependency confusion",
      definition: "Private package එකක් වෙනුවට ඒ නමම තියෙන public එකක් install වෙන එක.",
    },
    lockfile: {
      term: "Lockfile",
      definition: "Install කරපු හැම package එකකම හරියටම version එකයි hash එකයි තියෙන list එක.",
    },
    "integrity-hash": {
      term: "Integrity hash",
      definition: "File එකක fingerprint එක. File එක මාරු වුණොත් ඒක ගැළපෙන්නේ නැහැ.",
    },
    "install-script": {
      term: "Install script",
      definition: "Package එකක් install වෙද්දී run කරන program එකක්.",
    },
    cooldown: {
      term: "Cooldown",
      definition: "අලුත් version එකක් install කරන්න කලින් දවස් කීපයක් ඉන්න එක.",
    },
    "known-vulnerability": {
      term: "Known vulnerability",
      definition: "දැනටමත් හැමෝම දන්න security hole එකක්, ගොඩක් වෙලාවට fix එකකුත් එක්ක.",
    },
    provenance: {
      term: "Provenance",
      definition: "Package එක හැදුවේ කොහෙද, මොකෙන්ද කියලා sign කරපු ප්‍රකාශයක්.",
    },
    "trusted-publishing": {
      term: "Trusted publishing",
      definition: "දිගුකාලීන token එකක් නැතුව, author ගේ CI එකම package එක publish කරන එක.",
    },
    sbom: {
      term: "SBOM",
      definition: "Software bill of materials: app එකක තියෙන ඔක්කොම දේවල් list එක.",
    },
    sri: {
      term: "Subresource Integrity (SRI)",
      definition: "Script tag එකේ තියෙන hash එකක්, ගැළපෙනවා නම් විතරයි browser එක file එක run කරන්නේ.",
    },
    pinning: {
      term: "Pinning",
      definition: "හරියටම එක version එකක් කියන එක, වෙන මුකුත් ඒ වෙනුවට එන්න බැරි වෙන්න.",
    },
  },
};
