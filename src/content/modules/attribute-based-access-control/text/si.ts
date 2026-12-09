import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Attribute-Based Access Control module, Sinhala. SERVER ONLY. Friendly spoken style; technical
 * terms and the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/attribute-based-access-control.md (approved 2026-12-09).
 */
export const si: LocaleText = {
  chapters: {
    labels: "Labels ගැන rules",
    decision: "තීරණයක් ගන්නේ කොහොමද",
    living: "Rules එක්ක ජීවත් වෙන එක",
  },
  scenarios: {
    "browser-label": {
      title: "Browser එකෙන් ආපු label එක",
      summary: "API එක order එකේ shop එක request එකෙන් අරගෙන, ඒක විශ්වාස කරනවා.",
    },
    "old-badge": {
      title: "පරණ badge එක",
      summary: "Kai වෙන shop එකකට මාරු වෙලා, ඒත් එයාගේ token එකේ තාමත් පරණ එක තියෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    forbidden: "403: මම ඔයාව දන්නවා, ඒත් බැහැ",
    "refund-made": "Refund එක හැදුවා",
    "labels-of-kai": "Kai ගැන අපි මොනවද දන්නේ?",
    "kai-labels": "Kai: helper, Colombo, Rs 10,000 දක්වා",
    "labels-of-order": "Order එක ගැන අපි මොනවද දන්නේ?",
    "rules-for-refund": "Refunds ගැන තියෙන rules මොනවද?",
    "refund-rules": "Refunds ගැන rules තුනක්",
    "allow-why": "Allow, helpers-own-shop නිසා",
    deny: "Deny",
    "refund-2041": "Order 2041 refund කරන්න",
    "refund-3017": "Order 3017 refund කරන්න",
    "refund-2058": "Order 2058 refund කරන්න",
    "refund-2077": "Order 2077 refund කරන්න",
    "may-2041": "Kai ට 10:00 ට 2041 refund කරන්න පුළුවන්ද?",
    "may-3017": "Kai ට 10:00 ට 3017 refund කරන්න පුළුවන්ද?",
    "may-2058": "Kai ට 10:00 ට 2058 refund කරන්න පුළුවන්ද?",
    "may-2077": "Kai ට 10:00 ට 2077 refund කරන්න පුළුවන්ද?",
    "may-2041-late": "Kai ට 20:00 ට 2041 refund කරන්න පුළුවන්ද?",
    "order-2041": "2041: Colombo, Rs 4,500, ගෙවලා",
    "order-3017": "3017: Kandy, Rs 3,200, ගෙවලා",
    "order-2058": "2058: Colombo, Rs 25,000, ගෙවලා",
    "order-2077": "2077: Colombo, කලින්ම refund කරලා",
    "deny-forbid": "Deny, never-twice නිසා",
    "set-price": "Lamp එකේ ගාණ 3900 කරන්න",
    "may-price": "Kai ට ගාණක් මාරු කරන්න පුළුවන්ද?",
    "rules-for-price": "ගාණ ගැන තියෙන rules මොනවද?",
    "no-rules": "Helpers ලාට එකක්වත් නැහැ",
    "deny-none": "Deny: ගැළපෙන rule එකක් නැහැ",
    "list-orders": "Orders ටික පෙන්නන්න",
    "batch-4": "Kai ට මේ හතරෙන් එකින් එක refund කරන්න පුළුවන්ද?",
    "labels-of-orders": "Orders හතර ගැන අපි මොනවද දන්නේ?",
    "orders-4": "Orders හතරක් සහ ඒවායේ properties",
    "batch-answer": "2041 විතරයි",
    "orders-with-actions": "Orders, Kai ට කරන්න පුළුවන් දේවල් එක්ක",
    "refund-3017-shop": "3017 refund කරන්න. ඒක Colombo වල (page එක කියනවා)",
    "may-3017-colombo": "Kai ට Colombo order එකක් refund කරන්න පුළුවන්ද?",
    "refund-made-3017": "Kandy order එක refund වුණා",
    "may-token": "Colombo වල Kai ට (token එක කියනවා) 2041 refund කරන්න පුළුවන්ද?",
    "kai-labels-kandy": "Kai: helper, Kandy, Rs 10,000 දක්වා",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Helper Kai, එයාගේ name tag එක එක්ක.",
        analogy: "තමන්ගේ වත්ත මොකක්ද කියලා ලියපු name tag එකක් දාගත්තු ළමයෙක් වගේ.",
        jobs: ["එයාගේ වැඩ කරනවා", "Gates අරින්න ඉල්ලනවා", "වැඩ කරන buttons විතරක් දකිනවා"],
      },
      advanced: {
        summary:
          "Helper ගේ admin page එක. ඉඩ තියෙන actions list එකෙන් buttons පෙන්නනවා, IDs යවනවා, access තීරණය කරන properties කවදාවත් යවන්නේ නැහැ. මෙතන මුකුත් ආරක්ෂා කරන්නේ නැහැ.",
        howItWorks:
          "Orders list එක එන්නේ හැම order එකකටම Kai ට කරන්න පුළුවන් actions එක්ක, page එක ඒ buttons විතරක් පෙන්නනවා. හැම click එකක්ම order එකක ID එක තියෙන request එකක්, API එක ඒක ආයෙත් check කරනවා.",
        responsibilities: [
          "Server එක ඉඩ දෙන buttons පෙන්නන්න",
          "Properties නෙවෙයි, IDs යවන්න",
          "Session එක එක්ක requests යවන්න",
        ],
        inputs: ["Kai click කරන දේ", "හැම order එකකටම ඉඩ තියෙන actions"],
        outputs: ["IDs තියෙන requests"],
        technologies: ["ඕනම අලුත් browser එකක්", "Next.js admin app එකක්"],
        examples: ["Refund 2041 ට විතරයි", "403: ඔයාගේ shop නෙවෙයි"],
        advantages: ["වැඩ නොකරන buttons Kai ට පේන්නේ නැහැ"],
        limitations: ["කිසිම rule එකක් බලාත්මක කරන්න බැහැ", "ඒකෙන් යවන ඕනම දෙයක් වෙනස් කරන්න පුළුවන්"],
      },
      talksTo: ["Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "Service",
      beginner: {
        summary: "Gate එක. ඒක අම්මගෙන් අහලා, අම්මා කියන දේ කරනවා.",
        analogy: "Bell එකක් තියෙන gate එකක් වගේ: ඒක bell එක ගහලා ඔව්ද බැහැද කියලා බලන් ඉන්නවා.",
        jobs: ["තීරණයක් ඉල්ලනවා", "උත්තරයට අනුව යනවා", "ඉඩ තියෙනකොට වැඩේ කරනවා"],
      },
      advanced: {
        summary:
          "Enforcement point එක (PEP). ප්‍රශ්නය හදනවා (කවුද, මොන action එකද, මොකකටද, මොන තත්ත්වයකද), engine එකෙන් අහනවා, උත්තරයට අනුව යනවා. “allow” නැති ඕනම දෙයක් ප්‍රතික්ෂේප කිරීමක්.",
        howItWorks:
          "හැම request එකකටම session එකෙන්, route එකෙන්, server එකේ ඔරලෝසුවෙන් ප්‍රශ්නය හදලා Policy engine එකට යවනවා, උත්තරය allow නැත්නම් ප්‍රතික්ෂේප කරනවා. තීරණය කරන property එකක් කවදාවත් request එකෙන් ගන්නේ නැහැ.",
        responsibilities: [
          "හැම action එකකටම කලින් අහන්න",
          "Deny, errors, උත්තරයක් නැති වෙලාවට ප්‍රතික්ෂේප කරන්න",
          "Lists එක්ක ඉඩ තියෙන actions යවන්න",
        ],
        inputs: ["Requests", "තීරණ"],
        outputs: ["Engine එකට ප්‍රශ්න", "Browser එකට උත්තර"],
        technologies: ["Next.js Route Handlers සහ Server Actions", "Express", "API gateway එකක්"],
        examples: ["අහනවා, තීරණය නෙවෙයි", "orders 4ට ප්‍රශ්නය 1යි"],
        advantages: ["හැම තැනම එකම rules", "Code එකේ හැංගුණු rules නැහැ"],
        limitations: ["හැම request එකකටම තව call එකක්", "ආරක්ෂාව ඒක අහන ප්‍රශ්නය තරමටයි"],
      },
      talksTo: ["Kai’s browser", "Policy engine"],
    },
    engine: {
      name: "Policy engine",
      kind: "Service",
      beginner: {
        summary: "Rule card එක කියවන අම්මා.",
        analogy: "Rule book එක අතේ තියෙන referee කෙනෙක් වගේ: බලලා ඔව් හරි බැහැ හරි කියනවා.",
        jobs: ["Rules කියවනවා", "Labels බලනවා", "ඔව් හරි බැහැ හරි කියනවා"],
      },
      advanced: {
        summary:
          "Decision point එක (PDP). Properties වලට එරෙහිව rules check කරලා allow හරි deny හරි කියනවා, තීරණය කරපු rules එක්ක.",
        howItWorks:
          "Information points වලින් කෙනාගේ සහ order එකේ properties අරගෙන, action එකට අදාළ rules හොයලා check කරනවා. ගැළපෙන forbid එකක් දිනනවා. ගැළපෙන permit එකක් නැත්නම් deny.",
        responsibilities: [
          "Rules අනුව තීරණය කරන්න",
          "කිසිම rule එකක් ඉඩ නොදෙනකොට ප්‍රතික්ෂේප කරන්න",
          "තීරණය කරපු rules මොනවද කියන්න",
        ],
        inputs: ["ප්‍රශ්න", "Properties", "Rules"],
        outputs: ["Allow හෝ deny, හේතු එක්ක"],
        technologies: [
          "Cedar (library එකක්, නැත්නම් Amazon Verified Permissions)",
          "Open Policy Agent",
          "XACML products",
        ],
        examples: ["allow: helpers-own-shop", "ගැළපෙන rule නැහැ: deny"],
        advantages: ["Services වෙනස් නොකර rules වෙනස් කරන්න පුළුවන්", "හැම තීරණයක්ම log කරන්න පුළුවන්"],
        limitations: ["ඒකේ උත්තර හොඳ properties තරමටයි", "වේගවත් වෙන්නත්, හැමවෙලේම up වෙන්නත් ඕනේ"],
      },
      talksTo: ["Shop API", "Users DB", "Orders DB", "Policies"],
    },
    users: {
      name: "Users DB",
      kind: "Database",
      beginner: {
        summary: "අම්මගේ notebook එක: මොන ළමයාද මොන වත්ත බලාගන්නේ.",
        analogy: "අම්මා හැමෝගෙම name tag ලියන notebook එක වගේ.",
        jobs: ["හැම කෙනෙක්ගෙම රැකියාව දන්නවා", "එයාගේ shop එක දන්නවා", "එයාගේ limit එක දන්නවා"],
      },
      advanced: {
        summary:
          "මිනිස්සු සඳහා information point එකක් (PIP): රැකියාව, shop එක, refund limit එක. අයිති HR එකට හෝ identity provider එකට, වෙනස් කරන්නේ ඒගොල්ලෝ විතරයි.",
        howItWorks:
          "Engine එක Kai ගැන ඇහුවම එයාගේ දැන් තියෙන properties දෙනවා. Mia Kai ව වෙන shop එකකට මාරු කළාම, එයාගේ token එකේ තාම වෙනස් දෙයක් තිබුණත්, වෙනස එකපාරටම මෙතන තියෙනවා.",
        responsibilities: ["මිනිස්සුන්ගේ properties අලුත්ව තියාගන්න", "ඉක්මනට උත්තර දෙන්න"],
        inputs: ["HR හෝ managers ගෙන් එන වෙනස්කම්"],
        outputs: ["මිනිස්සුන්ගේ properties"],
        technologies: [
          "PostgreSQL, MySQL",
          "Identity provider එකේ user properties (Keycloak, Microsoft Entra ID)",
        ],
        examples: ["Kai: helper, Colombo", "Kai: limit Rs 10,000"],
        advantages: ["හැම property එකකටම විශ්වාස කරන්න පුළුවන් එක තැනක්"],
        limitations: ["හැම request එකකටම හොයන එකට වෙලාව යනවා", "වෙන තැන්වල copies පරණ වෙන්න පුළුවන්"],
      },
      talksTo: ["Policy engine"],
    },
    orders: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "Gates සහ boxes වල labels.",
        analogy: "හැම box එකකම අලවපු label එකක් වගේ: ඒක අයිති කොහෙටද, කොච්චර ලොකුද.",
        jobs: ["හැම order එකකම shop එක දන්නවා", "ඒකේ මුදල දන්නවා", "ඒක refund කරලාද කියලා දන්නවා"],
      },
      advanced: {
        summary:
          "Orders සඳහා information point එකක් (PIP): shop එක, මුදල, status එක. Order එක හදනකොට දානවා, අහන කෙනා කවදාවත් දාන්නේ නැහැ.",
        howItWorks:
          "Engine එක හරි API එක හරි order එක ID එකෙන් load කරනවා. Shop එකයි මුදලයි එන්නේ මෙතනින්, කවදාවත් request එකෙන් නෙවෙයි.",
        responsibilities: [
          "හැම order එකකම properties තියාගන්න",
          "අහන කෙනාට ඒවා වෙනස් කරන්න ඉඩ දෙන්න එපා",
        ],
        inputs: ["අලුත් orders", "Refunds"],
        outputs: ["Orders වල properties"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["2041: Colombo, Rs 4,500", "3017: Kandy"],
        advantages: ["Browser එකෙන් බොරුවට හදන්න බැරි properties"],
        limitations: ["හැම තීරණයකටම තවත් හෙවීමක්"],
      },
      talksTo: ["Policy engine"],
    },
    policies: {
      name: "Policies",
      kind: "Document",
      beginner: {
        summary: "Fridge එකේ තියෙන rule card එක.",
        analogy: "හැමෝම අනුගමනය කරන ගෙදර නීති card එකක් වගේ.",
        jobs: ["කාට මොනවද කරන්න පුළුවන් කියනවා", "කවදාවත් ඉඩ නැති දේ කියනවා", "කලාතුරකින් වෙනස් වෙනවා"],
      },
      advanced: {
        summary:
          "Administration point එක (PAP). Rules, version control එකේ තියාගෙන, review කරලා, live යන්න කලින් cases table එකකින් test කරලා.",
        howItWorks:
          "Permit rules කියන්නේ මොකකටද, කවදාද ඉඩ තියෙන්නේ කියලා. Forbid rules හැමවෙලේම දිනන guardrails. අලුත් shop එකකට අලුත් rule එකක් ඕනේ නැහැ, මොකද rules properties සසඳනවා.",
        responsibilities: ["Rules තියාගන්න", "Review සහ test වෙන්න", "කවුද මොනවද වෙනස් කළේ කියලා ලියාගන්න"],
        inputs: ["Review එකකට පස්සේ වෙනස්කම්"],
        outputs: ["Engine එකට rules"],
        technologies: ["Cedar policy files", "Rego (Open Policy Agent)", "XACML"],
        examples: ["helper + එකම shop", "දෙපාරක් refund නැහැ"],
        advantages: ["Cases ගොඩකට rules ටිකයි", "කියවන්නත් test කරන්නත් ලේසියි"],
        limitations: ["Rule එකක වැරැද්දක් එකපාරටම හැම තැනම අදාළ වෙනවා"],
      },
      talksTo: ["Policy engine"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "roles-36-to-3": "roles 36 → jobs 3",
    "kai-helper-colombo": "Kai: helper, Colombo",
    "order-2041": "2041: Colombo, Rs 4,500",
    "one-rule": "හැම shop එකටම rule 1",
    "do-refund-2041": "කරන්නේ: refund 2041",
    "when-10": "කවදා: 10:00, shop Wi-Fi",
    "who-helper-colombo": "කවුද: helper, Colombo",
    "what-colombo-4500": "මොකක්ද: Colombo, 4,500",
    "helper-same-shop": "helper + එකම shop",
    "colombo-eq-colombo": "Colombo = Colombo ✓",
    "refund-created": "refund එක හැදුවා ✓",
    "kandy-ne-colombo": "Kandy ≠ Colombo ✗",
    "not-your-shop": "403: ඔයාගේ shop නෙවෙයි",
    "galle-no-change": "Galle: වෙනසක් නැහැ",
    "asks-not-decides": "අහනවා, තීරණය නෙවෙයි",
    "allow-helpers-own-shop": "allow: helpers-own-shop",
    "do-refund-3017": "කරන්නේ: refund 3017",
    "order-3017-kandy": "3017: Kandy",
    "limit-shift": "+ limit + shift පැය",
    "kai-limit": "Kai: limit Rs 10,000",
    "order-2058": "2058: Rs 25,000",
    "over-limit": "25,000 > 10,000 ✗",
    "over-your-limit": "403: limit එකට වැඩියි",
    "after-shift": "20:00: shift ඉවරයි ✗",
    "outside-shift": "403: shift වෙලාව නෙවෙයි",
    "own-shop-limit": "shop ✓ · limit ✓",
    "never-twice": "දෙපාරක් refund නැහැ",
    "forbid-wins": "forbid දිනනවා: deny",
    "already-refunded": "403: කලින්ම refund කළා",
    "no-rule-matched": "ගැළපෙන rule නැහැ: deny",
    "not-allowed": "403: අවසර නැහැ",
    "four-orders-one-question": "orders 4ට ප්‍රශ්නය 1යි",
    "one-of-four": "refund කරන්න 4න් 1යි",
    "refund-only-2041": "Refund 2041 ට විතරයි",
    "checked-again": "ආයෙත් check කළා: allow",
    logged: "log: කවුද, මොකද, ඇයි",
    "refund-3017-colombo": "refund 3017, Colombo",
    "shop-from-request": "shop එක request එකෙන්",
    "kandy-refunded": "Kandy order එක refund",
    "shop-from-orders-db": "shop එක Orders DB එකෙන්",
    "kai-helper-kandy": "Kai: helper, Kandy",
    "token-colombo": "token: shop Colombo",
    "shop-from-token": "shop එක token එකෙන්",
    "allowed-on-old-shop": "පරණ shop එකට allow",
    "colombo-ne-kandy": "Colombo ≠ Kandy ✗",
  },
  glossary: {
    attribute: {
      term: "Attribute",
      definition: "නමකුයි value එකකුයි තියෙන property එකක්, shop = Colombo වගේ.",
    },
    abac: {
      term: "Attribute-based access control",
      definition:
        "කෙනාගේ, දේවල් වල, action එකේ, තත්ත්වයේ properties බලලා, rules ටිකක් අනුව access තීරණය කරන එක.",
    },
    "subject-attribute": {
      term: "Subject attribute",
      definition: "අහන කෙනාගේ property එකක්: එයාගේ රැකියාව, shop එක, limit එක.",
    },
    "object-attribute": {
      term: "Object attribute",
      definition: "අහන දේ ගැන property එකක්: ඒකේ shop එක, මුදල, status එක.",
    },
    "environment-condition": {
      term: "Environment condition",
      definition: "කෙනාගේවත් දේවත් නෙවෙයි, ඒ මොහොතේ property එකක්: වෙලාව, තැන, network එක.",
    },
    policy: {
      term: "Policy",
      definition: "කාට මොනවද කරන්න පුළුවන් කියලා properties වලින් ලියපු rule එකක්.",
    },
    pep: {
      term: "Policy enforcement point",
      definition: "තීරණයක් ඉල්ලලා ඒකට අනුව යන කොටස, API එක වගේ.",
    },
    pdp: {
      term: "Policy decision point",
      definition: "Rules check කරලා තීරණය කරන කොටස: policy engine එක.",
    },
    pap: {
      term: "Policy administration point",
      definition: "Rules ලියන, test කරන, තියාගන්න තැන.",
    },
    pip: {
      term: "Policy information point",
      definition: "Decision point එකට properties ලැබෙන තැනක්, database එකක් වගේ.",
    },
    "authoritative-source": {
      term: "Authoritative source",
      definition: "Property එකක් අයිති, ඒකට විශ්වාස කරන එකම තැන.",
    },
    "request-context": {
      term: "Request context",
      definition: "Request එක එනකොට ඇත්ත දේවල්, වෙලාව වගේ, server එක දාන ඒවා.",
    },
    "default-deny": {
      term: "Default deny",
      definition: "Rule එකක් ඉඩ දෙන්නේ නැත්නම් කිසිම දෙයකට ඉඩ නැහැ.",
    },
    "deny-overrides": {
      term: "Deny overrides",
      definition: "Rules එකඟ නොවෙනකොට ප්‍රතික්ෂේප කිරීම දිනනවා.",
    },
    "allowed-actions": {
      term: "Allowed actions",
      definition: "කෙනෙක්ට item එකකින් කරන්න පුළුවන් දේවල් list එක, item එකත් එක්කම යවන.",
    },
    rebac: {
      term: "Relationship-based access control",
      definition: "“මේ shop එකේ වැඩ කරනවා”, “මේ file එක අයිතියි” වගේ සම්බන්ධතා බලලා access තීරණය කරන එක.",
    },
    "decision-log": {
      term: "Decision log",
      definition: "හැම තීරණයකම record එකක්: කවුද ඇහුවේ, මොකකටද, උත්තරය, ඒකට හේතු වුණු rule එක.",
    },
    "untrusted-input": {
      term: "Untrusted input",
      definition: "අහන කෙනාට වෙනස් කරන්න පුළුවන් ඕනම දෙයක්, ඒ නිසා ඒකෙන් කවදාවත් access තීරණය කරන්න බැහැ.",
    },
    "stale-attribute": {
      term: "Stale attribute",
      definition: "හදපු වෙලාවෙන් පස්සේ මූලාශ්‍රයේ වෙනස් වෙච්ච property එකක copy එකක්.",
    },
  },
};
