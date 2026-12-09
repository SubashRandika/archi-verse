import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Role-Based Access Control module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/role-based-access-control.md (approved 2026-12-09).
 */
export const si: LocaleText = {
  chapters: {
    jobs: "රැකියා, මිනිස්සු නෙවෙයි",
    app: "App එකේ roles",
    stop: "Roles නවතින තැන",
  },
  scenarios: {
    "back-door": {
      title: "අමතක වුණු පිටිපස්සේ දොර",
      summary:
        "අලුත් route එකක් කවුරුහරි sign in වෙලාද කියලා බලනවා, ඒත් එයාට මොනවද කරන්න පුළුවන් කියලා බලන්නේ නැහැ.",
    },
    "old-menu": {
      title: "පරණ menu එක",
      summary:
        "Kai ගේ page එක open වෙලා තියෙද්දී එයාගේ role එක වෙනස් වෙනවා. Page එක තාමත් පරණ buttons පෙන්නනවා.",
    },
  },
  steps: siSteps,
  messages: {
    saved: "Save කළා",
    yes: "ඔව්, ඒකට අවසර තියෙනවා",
    no: "නැහැ, ඒකට අවසර නැහැ",
    forbidden: "403: මම ඔයාව දන්නවා, ඒත් බැහැ",
    "create-refund": "Order 2041 ට refund එකක් හදන්න",
    "refund-made": "Refund එක හැදුවා",
    "roles-of-kai": "Kai ට මොන roles ද තියෙන්නේ?",
    "kai-roles": "Kai: helper",
    "kai-roles-2": "Kai: helper සහ pricing",
    "may-refund": "Kai ට refunds හදන්න පුළුවන්ද?",
    "give-keys": "Kai ට keys තුනක් දෙන්න",
    "save-keys": "Kai ගේම keys list එක",
    "keys-of-kai": "Kai ළඟ මොන keys ද තියෙන්නේ?",
    "kai-keys": "Kai ගේ keys: refunds නැහැ",
    "give-helper": "Kai ට helper role එක දෙන්න",
    "save-helper": "Kai helper කෙනෙක්",
    "give-pricing": "Kai ට pricing role එක දෙන්න",
    "save-pricing": "Kai helper කෙනෙක්, pricing කරනවා",
    "set-price": "Lamp එකේ ගාණ 3900 කරන්න",
    "may-price": "Kai ට ගාණවල් මාරු කරන්න පුළුවන්ද?",
    "price-set": "හරි: lamp එකේ ගාණ 3900යි",
    "cancel-2041": "Order 2041 cancel කරන්න",
    "roles-of-mia": "Mia ට මොන roles ද තියෙන්නේ?",
    "mia-roles": "Mia: manager",
    "may-cancel": "Manager කෙනෙක්ට orders cancel කරන්න පුළුවන්ද?",
    cancelled: "Order 2041 cancel කළා",
    "get-keys": "මට මොනවද කරන්න පුළුවන්?",
    "keys-of-roles": "මේ roles වල තියෙන්නේ මොන keys ද?",
    "key-list": "Kai ගේ keys හතර",
    "give-cashier": "Kai වත් cashier කරන්න",
    "may-both": "කාටහරි helper යි cashier යි දෙකම වෙන්න පුළුවන්ද?",
    "refused-together": "409: මේ roles දෙක වෙන් කරලා",
    "kai-roles-5": "Kai ගේ roles පහ",
    "refund-2041": "Colombo වල order 2041 refund කරන්න",
    "refund-3017": "Kandy වල order 3017 refund කරන්න",
    "kai-roles-shop": "Kai: helper, Colombo වල",
    "pay-2041": "Refund 2041 ගෙවන්න",
    paid: "Refund 2041 ගෙව්වා",
    "may-pay": "Kai ට refunds ගෙවන්න පුළුවන්ද?",
    "move-kai": "Kai දැන් වැඩ කරන්නේ warehouse එකේ",
    "save-warehouse": "Kai: warehouse, වෙන මුකුත් නැහැ",
    "kai-roles-warehouse": "Kai: warehouse",
    "key-list-warehouse": "Kai ගේ දැන් තියෙන එකම key එක",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Helper Kai, එයාගේ key rings එක්ක.",
        analogy: "Belt එකේ key ring එකක් එල්ලගත්තු helper කෙනෙක් වගේ.",
        jobs: ["එයාගේ වැඩ කරනවා", "එයාගේ keys වලින් ඇරෙන දොරවල් පාවිච්චි කරනවා", "එයාගේ board එක බලනවා"],
      },
      advanced: {
        summary:
          "Helper කෙනෙක්ගේ admin page එක: එයාගේ keys ඉඩ දෙන දේ පෙන්නනවා, requests යවනවා. මෙතන මුකුත් ආරක්ෂා කරන්නේ නැහැ.",
        howItWorks:
          "Page එක load වෙනකොට API එකෙන් Kai ගේ keys ඉල්ලලා ගැලපෙන buttons විතරක් පෙන්නනවා. හැම click එකක්ම API එක ආයෙත් check කරන request එකක්. 403 එකකට පස්සේ keys ආයෙත් අරගන්නවා.",
        responsibilities: [
          "ප්‍රයෝජනවත් buttons විතරක් පෙන්නන්න",
          "Session එක එක්ක requests යවන්න",
          "403 එකකට පස්සේ keys ආයෙත් load කරන්න",
        ],
        inputs: ["Kai click කරන දේ", "Kai ගේ keys list එක"],
        outputs: ["Requests"],
        technologies: ["ඕනම අලුත් browser එකක්", "Next.js admin app එකක්"],
        examples: ["menu: buttons 6න් 4යි", "403: ඔයාගේ shop නෙවෙයි"],
        advantages: ["Kai ට පාවිච්චි කරන්න බැරි buttons පේන්නේ නැහැ"],
        limitations: ["කිසිම rule එකක් බලාත්මක කරන්න බැහැ", "Keys list එක පරණ වෙන්න පුළුවන්"],
      },
      talksTo: ["Shop API"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "Key rings බෙදන Mia.",
        analogy: "Front desk එකේ key rings පෙට්ටිය තියෙන කෙනා වගේ.",
        jobs: ["Rings දෙනවා", "Rings ආපහු ගන්නවා", "එයාගේම වැඩත් කරනවා"],
      },
      advanced: {
        summary: "Manager ගේ admin page එක: roles දෙනවා, ගන්නවා, එයාගේම වැඩත් කරනවා.",
        howItWorks:
          "Role එකක් දෙන එකත් වෙන ඕනම request එකක් වගේමයි: API එක ඒකට Mia ගේ key එක (“role:assign”) check කරනවා, Role book එක අලුත් role එක Kai ට දැනටම තියෙන එකක් එක්ක ගැටෙනවද කියලා බලනවා.",
        responsibilities: ["මිනිස්සුන්ට රැකියාවට ඕනේ roles දෙන්න", "තවදුරටත් ඕනේ නැති ඒවා ගන්න"],
        inputs: ["Mia click කරන දේ"],
        outputs: ["Role වෙනස් කිරීම්", "එයාගේම requests"],
        technologies: ["ඕනම අලුත් browser එකක්", "Next.js admin app එකක්"],
        examples: ["Kai: + cashier?", "2041 cancel කළා ✓"],
        advantages: ["Key වෙනස් කිරීම් ගොඩක් වෙනුවට එක role වෙනස් කිරීමක්"],
        limitations: ["Roles දෙන එකත් බලවත් දෙයක්, ඒ නිසා ඒකටත් වෙනම key එකක් ඕනේ"],
      },
      talksTo: ["Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "Service",
      beginner: {
        summary: "දොරවල්. හැම එකක්ම key එක බලනවා.",
        analogy: "හරි key එකට විතරක් ඇරෙන දොරක් වගේ.",
        jobs: [
          "කෙනෙක්ට මොන rings ද කියලා අහනවා",
          "තමන්ගේ key එක ඒවායේ තියෙනවද කියලා අහනවා",
          "Lock නැති දොරක් නැහැ",
        ],
      },
      advanced: {
        summary:
          "හැම request එකකදීම කෙනාට තියෙන roles මොනවද, ඒවායෙන් ලැබෙන keys මොනවද කියලා අහලා, ඒ උත්තරේට අනුව වැඩ කරනවා. Key එකක් නොකියන routes reject කරනවා.",
        howItWorks:
          "Session එකෙන් අහන්නේ කවුද කියලා දන්නවා. එයාගේ roles බලලා, route එකේ permission එක එයාගේ keys අතරේ තියෙනවද කියලා අහනවා, ඊට පස්සේ ඒ දේ ගැනත් බලනවා: ඒකේ shop එක, අයිතිකාරයා. ඊට පස්සෙයි වැඩේ කරන්නේ.",
        responsibilities: [
          "හැම request එකක්ම check කරන්න",
          "Role නම් නෙවෙයි, permissions අහන්න",
          "Permission එකක් නැති routes reject කරන්න",
          "ඒ දේත් check කරන්න",
        ],
        inputs: ["Session එක්ක එන requests"],
        outputs: ["අවසර තියෙන දේ", "නැත්නම් 403"],
        technologies: ["Next.js Route Handlers සහ Server Actions", "Express", "Spring Security"],
        examples: ["price:change?", "helper ✓ · Kandy ✗"],
        advantages: ["Page එක මොනවා පෙන්නුවත් ස්ථිරයි"],
        limitations: ["Check එකක් නැති එක route එකක් ඇති"],
      },
      talksTo: ["Kai’s browser", "Mia’s browser", "Users DB", "Role book"],
    },
    users: {
      name: "Users DB",
      kind: "Database",
      beginner: {
        summary: "කාට මොන ring එකද කියන list එක.",
        analogy: "Front desk එකේ list එක වගේ: කවුද මොන ring එක ගත්තේ කියලා.",
        jobs: ["කාට මොන ring එකද කියලා මතක තියාගන්නවා", "මොන වත්ත කාගෙද කියලා මතක තියාගන්නවා"],
      },
      advanced: {
        summary: "කාට මොන role එකද, shop එක වගේ properties එක්ක තියාගන්නවා.",
        howItWorks:
          "මිනිස්සුයි ඒ අයගේ roles යි තියෙන table එකක්, many to many. Shop එක වගේ roles වලට නොදිය යුතු properties ඒ ළඟින් තියෙනවා. ඒකේ හැම වෙනසක්ම log කරන්න ඕනේ (OWASP).",
        responsibilities: ["Role assignments තියාගන්න", "Properties තියාගන්න", "වෙනස් කිරීම් log කරන්න"],
        inputs: ["Role වෙනස් කිරීම්", "API එකෙන් එන lookups"],
        outputs: ["කෙනෙක්ගේ roles"],
        technologies: ["PostgreSQL", "MySQL", "Keycloak", "Microsoft Entra ID"],
        examples: ["Kai: helper", "Kai: helper, Colombo"],
        advantages: ["එක වෙනසකින් කෙනෙක්ට මුළු රැකියාවම ලැබෙනවා"],
        limitations: ["කවුරුහරි review කරන්නේ නැත්නම් අවසර ගොඩ ගැහෙනවා"],
      },
      talksTo: ["Shop API"],
    },
    roles: {
      name: "Role book",
      kind: "Policy",
      beginner: {
        summary: "හැම key ring එකක්ම, කාටවත් එකට තියාගන්න බැරි rings මොනවද කියලත් තියෙන board එක.",
        analogy: "හැම ring එකටම hook එකක් තියෙන caretaker ගේ කාමරේ board එක වගේ.",
        jobs: [
          "හැම ring එකකම මොන keys ද කියලා කියනවා",
          "මොන rings ද අනිත් ඒවා ඇතුළේ තියෙන්නේ කියනවා",
          "Rings දෙකක් වෙන් කරලා තියනවා",
        ],
      },
      advanced: {
        summary:
          "Roles, ඒවායේ permissions, hierarchy එක, separation-of-duty rules. කලාතුරකින් වෙනස් කරනවා, review කරනවා.",
        howItWorks:
          "Role එකකට, උරුම වෙන ඒවත් එක්ක permissions list කරනවා. Permission එකක් ගැන ඇහුවම ඔව් හරි නැහැ හරි කියනවා, දන්නේ නැති දේකට නැහැ. Role එකක් දෙනකොට වෙන් කරලා තියන්න ඕනේ ජෝඩු check කරනවා.",
        responsibilities: [
          "Roles permissions වලට සම්බන්ධ කරන්න",
          "Hierarchy එක විසඳන්න",
          "ගැටෙන roles වෙන් කරලා තියන්න",
          "Deny by default",
        ],
        inputs: ["Roles සහ permission එකක්"],
        outputs: ["ඔව් හරි නැහැ හරි"],
        technologies: [
          "ඔයාගේම table එකක් හරි file එකක් හරි",
          "CASL",
          "Cedar",
          "OpenFGA",
          "Open Policy Agent",
        ],
        examples: ["manager = helper + 2", "helper + cashier: බැහැ"],
        advantages: ["කියවන්න, test කරන්න, review කරන්න ලේසියි"],
        limitations: ["මොන දේද කියන්න බැහැ: ඒකට properties ඕනේ"],
      },
      talksTo: ["Shop API"],
    },
  },
  badges: {
    "kai-3-keys": "Kai: keys 3යි",
    "twenty-lists": "lists 20ක් මාරු කරන්න",
    missed: "403: ඔයාව අමතක වුණා",
    "helper-3-keys": "helper: keys 3යි",
    "kai-helper": "Kai: helper",
    "helper-refund-yes": "helper: refund ✓",
    "refund-created": "refund එක හැදුවා ✓",
    "helper-plus-one": "helper: +key 1ක්",
    "is-manager": "manager කෙනෙක්ද?",
    "kai-helper-pricing": "Kai: helper, pricing",
    "not-a-manager": "403: manager නෙවෙයි",
    "asks-price-key": "price:change?",
    "pricing-yes": "pricing: ඔව්",
    "price-changed": "ගාණ මාරු කළා ✓",
    "manager-helper-2": "manager = helper + 2",
    "via-helper": "helper හරහා: ඔව්",
    "cancelled-2041": "2041 cancel කළා ✓",
    "menu-4-of-6": "menu: buttons 6න් 4යි",
    "check-refund": "refund:create? ඔව්",
    "plus-cashier": "Kai: + cashier?",
    "helper-cashier-no": "helper + cashier: බැහැ",
    "not-together": "දෙකම එකට බැහැ",
    "refund-2041-made": "refund 2041 හැදුවා",
    "waits-cashier": "cashier එනකම් ඉන්නවා",
    "roles-36": "roles 36ක්, තව එනවා",
    "kai-5-roles": "Kai: roles 5ක්",
    "roles-3": "roles 3යි",
    "kai-helper-colombo": "Kai: helper, Colombo",
    "colombo-ok": "helper ✓ · Colombo ✓",
    "kandy-no": "helper ✓ · Kandy ✗",
    "not-your-shop": "403: ඔයාගේ shop නෙවෙයි",
    "signed-in-fine": "sign in වෙලාද? හරි",
    "paid-unchecked": "check නොකර ගෙව්වා",
    "no-key-refused": "key එකක් නැහැ: බැහැ",
    "helper-no-pay": "helper: refund:pay නැහැ",
    "not-allowed": "403: අවසර නැහැ",
    "kai-warehouse": "Kai: warehouse",
    "menu-still-refund": "menu: තාම Refund",
    "warehouse-no-refund": "warehouse: refund නැහැ",
    "menu-updated": "menu එක update වුණා",
  },
  glossary: {
    permission: {
      term: "Permission",
      definition: "එක වර්ගයක දෙයකට එක action එකක් කරන්න තියෙන අවසරය, “refund:create” වගේ.",
    },
    "access-control-list": {
      term: "Access control list",
      definition: "කාට මොනවද කරන්න පුළුවන් කියන list එකක්, හැම කෙනෙක්ටම හරි හැම දේකටම හරි.",
    },
    role: {
      term: "Role",
      definition: "Helper, manager වගේ රැකියාවක්, ඒ රැකියාවට ඕනේ permissions එක්ක.",
    },
    "role-assignment": {
      term: "Role assignment",
      definition: "කෙනෙක්ට role එකක් දෙන එක, ඒකත් එක්ක ඒකේ permissions ඔක්කොම.",
    },
    "permission-check": {
      term: "Permission check",
      definition: "Role එකේ නම අහනවා වෙනුවට කෙනෙක් ළඟ permission එකක් තියෙනවද කියලා අහන එක.",
    },
    "role-hierarchy": {
      term: "Role hierarchy",
      definition: "වෙන roles වල permissions උරුම වෙන roles.",
    },
    "effective-permissions": {
      term: "Effective permissions",
      definition: "කෙනෙක්ට කරන්න පුළුවන් හැමදේම, එයාගේ roles ඔක්කොමෙන්, ඒවාට උරුම වෙන දේවලුත් එක්ක.",
    },
    "permission-based-ui": {
      term: "Permission-based UI",
      definition: "කෙනෙක්ගේ permissions ඉඩ දෙන දේ විතරක් පෙන්නන front end එකක්.",
    },
    "optimistic-check": {
      term: "Optimistic check",
      definition: "දේවල් පෙන්නන්න කරන ඉක්මන් check එකක්. ඇත්ත check එක server එක ආයෙත් කරනවා.",
    },
    "separation-of-duties": {
      term: "Separation of duties",
      definition: "සමහර වැඩ ජෝඩු දෙන්නෙක් කරන්න ඕනේ.",
    },
    "role-explosion": {
      term: "Role explosion",
      definition: "කාටවත් මතක තියාගන්න බැරි තරම් roles ගොඩක්.",
    },
    "least-privilege": {
      term: "Least privilege",
      definition: "හැම කෙනෙක්ටම එයාගේ රැකියාවට ඕනේ දේ විතරක් දෙන එක.",
    },
    "object-level-check": {
      term: "Object-level check",
      definition: "ඒ දේම check කරන එක: ඒක කාගෙද, කොහෙටද අයිති කියලා.",
    },
    "function-level-authorization": {
      term: "Function-level authorization",
      definition: "කෙනෙක්ට function එකක් පාවිච්චි කරන්නවත් පුළුවන්ද කියලා check කරන එක, refunds ගෙවන එක වගේ.",
    },
    "stale-permissions": {
      term: "Stale permissions",
      definition: "කෙනෙක්ගේ permissions වල පරණ වෙච්ච copy එකක්.",
    },
  },
};
