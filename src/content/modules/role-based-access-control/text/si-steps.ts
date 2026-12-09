import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, tooMany } from "./shared";

/**
 * Role-Based Access Control module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/role-based-access-control.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: රැකියා, මිනිස්සු නෙවෙයි ------------------------------------------------------------
  "key-for-everyone": step(
    "හැම කෙනෙක්ටම key එකක්",
    "Mia Kai ට එයාගේ අවසර එකින් එක දෙනවා (“Kai: keys 3යි”). Shop එකේ helpers විස්සක් ඉන්නවා, හැම කෙනෙක්ටම තමන්ගේම list එකක් තියෙනවා. දැන් අලුත් දෙයක් එනවා: refunds. Mia ට lists විස්සකටම ඒක එකතු කරන්න වෙනවා (“lists 20ක් මාරු කරන්න”). එකක් අමතක වෙනවා. Kai refund එකක් හදන්න හදනවා (“403: ඔයාව අමතක වුණා”).",
    {
      body: [
        p(
          "දොරවල් ගොඩක් තියෙන ලොකු ගෙයක් හිතන්න. හැම helper කෙනෙක්ටම හැම දොරකටම key එකක් ලැබෙනවා: kitchen එකට, garden එකට, ගබඩාවට. එතකොට අම්මා අලුත් දොරක් හදනවා. දැන් එයාට හැම helper කෙනෙක්ටම අලුත් key එකක් දෙන්න වෙනවා. Helpers විස්සක්! එයාට Kai අමතක වෙනවා. අහිංසක Kai අලුත් දොර ළඟ හිටගෙන ඉන්නවා, දොර ඇරෙන්නේ නැහැ.",
        ),
      ],
      example: [p("අලුත් teacher කෙනෙක්ට caretaker හැම key එකක්ම එකින් එක දෙන school එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "හැම කෙනෙක්ටම වෙන වෙනම අවසර",
            "ගොඩක් systems පටන් ගන්නේ ඔහොමයි: හැම user කෙනෙක්ටම access list එකක්.",
          ],
          [
            "ඒක හොඳට ලොකු වෙන්නේ නැහැ",
            "helpers විස්සයි අලුත් අවසරයක් එකයි කියන්නේ වෙනස් කිරීම් විස්සක්. හැම වෙනස් කිරීමක්ම වැරැද්දකට අවස්ථාවක්.",
          ],
          [
            "Check කරන්න අමාරුයි",
            "“Kai ට මොනවද කරන්න පුළුවන්?” කියලා දැනගන්න එයාගේ list එක කියවන්න ඕනේ. “ඇයි?” කියන එකට උත්තරයක් නැහැ.",
          ],
          [
            "වැරදි දෙපැත්තටම වෙනවා",
            "කෙනෙක්ව අමතක වෙනවා, තව කෙනෙක්ට තවදුරටත් ඕනේ නැති අවසර තියෙනවා. හැම user කෙනෙක්ටම lists තියන එක NIST කියන්නේ “වියදම් අධිකයි, වැරදි වෙන්න ලේසියි” කියලා.",
          ],
          [
            "RBAC පටන් ගන්න තැන",
            "මිනිස්සුයි අවසරයි ගොඩක්, ඉක්මනට වෙනස් වෙනවා. රැකියා වෙනස් වෙන්නේ කලාතුරකින් (NIST). ඒ නිසා රැකියා manage කරන්න.",
          ],
        ),
      ],
      example: [code("text", "හැම කෙනෙක්ටම list එකක්", exampleCode.keyForEveryone)],
    },
  ),

  "ring-for-every-job": step(
    "හැම රැකියාවකටම ring එකක්",
    "Shop එක රැකියා Role book එකේ ලියනවා (“helper: keys 3යි”). Mia Kai ට ring එකක් දෙනවා (“Kai: helper”). Kai refund එකක් හදනවා. API එක එයාගේ rings, ඊට පස්සේ ඒවායේ තියෙන keys බලනවා (“helper: refund ✓”), වැඩේ හරි (“refund එක හැදුවා ✓”). ඊළඟට අලුත් key එකක් ring එකට එක පාරක් එකතු කරනවා (“helper: +key 1ක්”), helpers විස්සටම ඒක ලැබෙනවා.",
    {
      body: [
        p(
          "අම්මට හොඳ අදහසක් එනවා: key rings! “Helper ring” එකේ kitchen key එක, garden key එක, ගබඩා key එක තියෙනවා. අලුත් helper කෙනෙක්ට helper ring එක දුන්නම ඇති. අලුත් දොරක්? අම්මා helper ring එකට අලුත් key එකක් දානවා, එතකොටම හැම helper කෙනෙක්ටම ඒක ලැබෙනවා.",
        ),
      ],
      example: [
        p(
          "හැම teacher කෙනෙක්ටම එකම teachers’ card එක ලැබෙනවා වගේ. අලුත් teacher කෙනෙක්ටත් එකක් ලැබෙනවා, ඒකෙන් staff room එක ඇරෙනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "එක list එකක් වෙනුවට දෙකක්",
            "මිනිස්සුන්ට roles, roles වලට permissions (NIST). කාටවත් permission එකක් කෙලින්ම ලැබෙන්නේ නැහැ.",
          ],
          [
            "Role එකක් කියන්නේ රැකියාවක්",
            "helper, manager වගේ. ඒකේ permissions කියන්නේ ඒ රැකියාවට ඕනේ දේවල්.",
          ],
          [
            "Permission එකක් කියන්නේ යම් වර්ගයක දෙයකට කරන action එකක්",
            "“refund:create”, “price:change”. “read”, “write” නෙවෙයි, ඔයාගේ business එකේ වචන (Sandhu, 1996).",
          ],
          ["Many to many", "කෙනෙක්ට roles කීපයක් තියෙන්න පුළුවන්, role එකකට මිනිස්සු ගොඩක්."],
          [
            "Roles කියන්නේ groups නෙවෙයි",
            "group එකක් මිනිස්සු එකතු කරනවා, ගොඩක් වෙලාවට එක එක්කෙනාටත් අවසර දෙන්න පුළුවන්. RBAC අවසර දෙන්නේ roles හරහා විතරයි (NIST).",
          ],
          ["Standard එකක්", "NIST model එක 2004 දී ANSI/INCITS 359 වුණා, 2012 දී update කළා (NIST)."],
        ),
      ],
      example: [code("text", "මිනිස්සුන්ට roles, roles වලට keys", exampleCode.ringForEveryJob)],
    },
  ),

  "ask-about-the-key": step(
    "Ring එක ගැන නෙවෙයි, key එක ගැන අහන්න",
    "API එක ගාණවල් check කරන්නේ මෙහෙමයි: manager කෙනෙක්ද? (“manager කෙනෙක්ද?”). Shop එක Kai ට price key එක විතරක් තියෙන අලුත් ring එකක් හදනවා (“Kai: helper, pricing”). ඒත් Kai manager කෙනෙක් නෙවෙයි (“403: manager නෙවෙයි”). Code එක වෙනස් කරලා key එක ගැන අහනවා (“price:change?”). Role book එක ඔව් කියනවා (“pricing: ඔව්”), වැඩේ හරි (“ගාණ මාරු කළා ✓”).",
    {
      body: [
        p(
          "දොර අහන්න ඕනේ “ඔයා gardener කෙනෙක්ද?” කියලා නෙවෙයි. “මගේ key එක ඔයා ළඟ තියෙනවද?” කියලා. ඇයි? දවසක අම්මා අලුත් ring එකක් හදනවා, “පොඩි gardener ring” එක, ගබඩා key එක විතරක් තියෙන. Gardeners ගැන අහන දොරට මේ ring එක තේරෙන්නේ නැහැ. තමන්ගේ key එක ගැන අහන දොරට key එක එල්ලිලා තියෙන්නේ මොන ring එකේද කියන එක වැඩක් නැහැ.",
        ),
      ],
      example: [
        p(
          "Bus driver ට ඕනේ ticket එක බලන්න. ඔයා ළමයෙක්ද ආච්චි කෙනෙක්ද කියන එක වැඩක් නැහැ, ticket එකක් තියෙනවා නම්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Permission එක check කරන්න",
            "role එකේ නම නෙවෙයි. එතකොට අලුත් role එකකට code වෙනස් කරන්න ඕනේ නැහැ, Role book එක විතරයි.",
          ],
          [
            "Code එකේ role නම් ගොඩ ගැහෙනවා",
            "“admin හරි manager හරි accounts හරි…”. ඔහොම එකට ගැටගහපු role checks නිසා අවසර වැඩි වෙන්නත් අඩු වෙන්නත් පුළුවන් කියලා OWASP කියනවා.",
          ],
          [
            'ගොඩක් guides role === "admin" check කරනවා',
            "Next.js guide එකත්, examples කෙටි කරන්න. ලොකු වෙන app එකක මුලින්ම වෙනස් කරන්න ඕනේ ඒක.",
          ],
          [
            "එක function එකක් තීරණය කරනවා",
            "Authentication and Authorization module එකේ rule book එක වගේ.",
          ],
          ["Deny by default", "දන්නේ නැති කෙනෙක්ට, role එකකට, key එකකට උත්තරේ බැහැ (try කරලා බැලුවා)."],
          ["Test කරන්න ලේසියි", "roles, keys, බලාපොරොත්තු වෙන උත්තරේ තියෙන table එකක් (OWASP)."],
        ),
      ],
      example: [code("text", "Key එක ගැන අහන්න", exampleCode.askAboutTheKey)],
    },
  ),

  // ----- පරිච්ඡේදය 2: App එකේ roles -----------------------------------------------------------------
  "rings-inside-rings": step(
    "Rings ඇතුළේ rings",
    "Manager ගේ ring එකේ මුළු helper ring එකයි, තව keys දෙකකුයි තියෙනවා කියලා Role book එක පෙන්නනවා (“manager = helper + 2”). Mia order එකක් cancel කරනවා. එයාට helper ring එකක් නැහැ, ඒත් manager ring එකේ ඒක තියෙනවා (“helper හරහා: ඔව්”), ඒ නිසා වැඩේ හරි (“2041 cancel කළා ✓”). Kai ට rings දෙකක් තියෙනවා, දෙකේම keys ගණන් ගන්නවා (“Kai: helper, pricing”).",
    {
      body: [
        p(
          "ලොකු gardener ට ලොකු ring එකක් තියෙනවා. ඒකේ එල්ලිලා තියෙන්නේ… මුළු gardener ring එකම! ඊට අමතරව tool room key එක. ඉතින් gardener කෙනෙක්ට අරින්න පුළුවන් හැමදේම එයාටත් පුළුවන්, ටිකක් වැඩියෙනුත්. Kai ට පොඩි rings දෙකක් තියෙනවා: gardener ring එකයි පොඩි painter ring එකයි. දෙකේම දොරවල් ඔක්කොම එයාට අරින්න පුළුවන්.",
        ),
      ],
      example: [p("Principal ට teacher කෙනෙක්ට කරන්න පුළුවන් හැමදේම කරන්න පුළුවන්, තව දේවල් කීපයකුත්.")],
    },
    {
      body: [
        list(
          [
            "Role hierarchy එකක්",
            "ඉහළ role එකකට පහළ role එකක permissions උරුම වෙනවා (NIST, Hierarchical RBAC).",
          ],
          [
            "Keys ආයේ ආයේ ලියන්න ඕනේ නැහැ",
            "roles දෙක එකට තියාගන්නත් පුළුවන්: අලුත් helper key එකක් managers ලාටත් ලැබෙනවා (try කරලා බැලුවා).",
          ],
          [
            "Role එකකට roles කීපයකින් උරුම වෙන්න පුළුවන් (Sandhu, 1996)",
            "ඒත් tree එක නොගැඹුරුව තියාගන්න. ගැඹුරු trees කියවන්න අමාරුයි: Mia ට මේක කරන්න පුළුවන් ඇයි?",
          ],
          ["Roles කීපයක් එකතු වෙනවා", "කෙනෙක්ගේ ඕනම role එකක් ඉඩ දෙන දෙයක් එයාට කරන්න පුළුවන්."],
          [
            "Session එකකට roles on කරන්න පුළුවන්",
            "standard එකේ හැටියට Mia ට helper විදිහට වැඩ කරලා, ඕනේ වෙලාවට විතරක් manager වෙන්න පුළුවන්. Web apps වල මේක කරන්නේ ටික දෙනයි.",
          ],
          [
            "Result එක පෙන්නන්න",
            "කෙනෙක්ගේ effective keys, ඒ හැම එකක්ම ආවේ කොහෙන්ද කියලා පෙන්නන admin page එකකින් ගොඩක් අනුමාන අඩු වෙනවා.",
          ],
        ),
      ],
      example: [code("text", "Manager ට helper උරුමයි", exampleCode.ringsInsideRings)],
    },
  ),

  "show-only": step(
    "පාවිච්චි කරන්න පුළුවන් දේ විතරක් පෙන්නන්න",
    "Kai shop එකේ admin page එක open කරනවා. ඒක අහනවා එයාට මොනවද කරන්න පුළුවන් කියලා. API එක එයාගේ rings, keys බලලා keys list එකක් ආපහු යවනවා (“menu: buttons 6න් 4යි”). ගාණවල්, roles වල buttons පෙන්නන්නේ නැහැ. Kai “Refund” click කරනවා. API එක ආයෙත් check කරනවා (“refund:create? ඔව්”), වැඩේ හරි (“refund එක හැදුවා ✓”).",
    {
      body: [
        p(
          "Kai ගේ කාමරේ දොරවල්වල පින්තූර තියෙන board එකක් එල්ලලා තියෙනවා. ඒත් එයාගේ keys වලින් ඇරෙන දොරවල් විතරයි! ඉතින් එයා ඇරෙන්නේ නැති දොරවල් ළඟට දුවන්නේ නැහැ. ඒක හොඳයි. ඒත් පරිස්සමෙන්: board එකෙන් මුකුත් ඇරෙන්නේ නැහැ. හැම දොරක්ම තාමත් key එක බලනවා.",
        ),
      ],
      example: [p("Cartoon buttons විතරක් තියෙන ළමයින්ගේ TV remote එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Roles නෙවෙයි, keys යවන්න",
            "front end එකට. “refund:create” කියන්නේ මොනවද පෙන්නන්න ඕනේ කියලා. “helper” කිව්වොත් page එකට Role book එක ඉගෙනගන්න වෙනවා.",
          ],
          [
            "හංගනවද disable කරනවද?",
            "කවදාවත් ඕනේ නොවෙන දේ හංගන්න. ඉල්ලන්න පුළුවන් දේ කෙටි හේතුවක් එක්ක disable කරන්න: “Manager කෙනෙක්ගෙන් අහන්න”.",
          ],
          [
            "List එක පහසුවක්, ආරක්ෂාවක් නෙවෙයි",
            "client-side checks වලින් අත්දැකීම හොඳ කරන්න පුළුවන්, ඒත් කවදාවත් access තීරණය කරන්න බැහැ (OWASP). Server එක හැම request එකක්ම check කරනවා.",
          ],
          [
            "Next.js මේකට කියන්නේ optimistic check එකක් කියලා",
            "menu එකක් පෙන්නන්න ඇති. Secure check එක තියෙන්නේ data ළඟ.",
          ],
          [
            "Server එකේ හොයාගන්න",
            "Server Component එකකට keys කියවලා ගැලපෙන buttons විතරක් render කරන්න පුළුවන්. Browser එකට Role book එක පේන්නේම නැහැ.",
          ],
          ["List එක පරණ වෙන්න පුළුවන්", "ඒ තමයි “පරණ menu එක” scenario එක."],
        ),
      ],
      example: [code("text", "ගැලපෙන buttons විතරයි", exampleCode.showOnly)],
    },
  ),

  "two-people": step(
    "ලොකු වැඩකට දෙන්නෙක්",
    "Refund එකකට කොටස් දෙකක් තියෙනවා: Kai ඒක හදනවා, cashier Ravi ඒක ගෙවනවා. Mia ට Kai වත් cashier කරන්න ඕනේ (“Kai: + cashier?”). Role book එක බැහැ කියනවා (“helper + cashier: බැහැ”), Mia ට ඒක කියනවා (“දෙකම එකට බැහැ”). Kai refund 2041 හදනවා (“refund 2041 හැදුවා”), ඒක cashier එනකම් ඉන්නවා (“cashier එනකම් ඉන්නවා”).",
    {
      body: [
        p(
          "Cake sale එකේදී එක ළමයෙක් සල්ලි ගන්නවා, තව ළමයෙක් හවසට ඒවා ගණන් කරනවා. සල්ලි පෙට්ටියේ key එකයි ගණන් පොතේ key එකයි දෙකම එක්කෙනෙක්ට දෙන්නේ නැහැ. නැත්නම් එක ළමයෙක්ට කාසියක් අරගෙන මුකුත් අඩු නැහැ කියලා ලියන්න පුළුවන්. ළමයි දෙන්නෙක් ඉන්නකොට ඒක එච්චර ලේසි නැහැ.",
        ),
      ],
      example: [p("Bank එකක ලොකු safe එක අරින්න keys දෙකක් එක්ක දෙන්නෙක් ඕනේ වගේ.")],
    },
    {
      body: [
        list(
          [
            "Separation of duties (SoD)",
            "සමහර වැඩ ජෝඩු දෙකම එක්කෙනෙක්ට කරන්න බැහැ. සම්ප්‍රදායික උදාහරණය ගෙවීමක් පටන් ගන්න එකයි approve කරන එකයි (Ferraiolo and Kuhn, 1992).",
          ],
          ["Static SoD", "කාටවත් එකට තියාගන්න බැරි roles දෙකක්. Roles දෙනකොට check කරනවා (NIST)."],
          [
            "Dynamic SoD",
            "කෙනෙක්ට දෙකම තියෙන්න පුළුවන්, ඒත් එකම session එකේ දෙකම පාවිච්චි කරන්න බැහැ (NIST).",
          ],
          [
            "Hierarchy එක rule එකත් අරගෙන යනවා",
            "manager ට helper ring එක උරුමයි, ඒ නිසා Mia ටත් cashier වෙන්න බැහැ (try කරලා බැලුවා).",
          ],
          [
            "ඕනේ වැඩ කීපයකට විතරයි",
            "සල්ලි, ගාණවල්, roles දෙන එක. හැම button එකකටම නෙවෙයි (Ferraiolo and Kuhn).",
          ],
          [
            "“තමන්ගේ එක නෙවෙයි” කියන්නේ වෙන දෙයක්",
            "“කවුරුත් තමන්ගේම refund එක approve කරන්නේ නැහැ” කියන්න නම් ඒක හැදුවේ කවුද කියලා දැනගන්න ඕනේ. ඒක refund එකේ property එකක් (step 8).",
          ],
        ),
      ],
      example: [code("text", "වෙන් කරලා තියන roles දෙකක්", exampleCode.twoPeople)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Roles නවතින තැන ----------------------------------------------------------------
  "too-many-rings": step(
    "Rings ගොඩක්",
    "Shop එක Kandy වලත් open කරනවා. Helpers ලා refund කරන්න ඕනේ තමන්ගේ shop එකේ orders විතරයි, ඒ නිසා අලුත් rings එනවා: “helper Colombo”, “helper Kandy” වගේ (“roles 36ක්, තව එනවා”). දැන් Kai ට ගොඩක් තියෙනවා (“Kai: roles 5ක්”). ඊට පස්සේ shop එක ආපහු රැකියා තුනට යනවා (“roles 3යි”), shop එක හැම කෙනෙක්ගෙම හැම order එකකම property එකක් විදිහට ලියනවා (“Kai: helper, Colombo”).",
    {
      body: [
        p(
          "මුලින් තිබ්බේ එක gardener ring එකයි. ඊට පස්සේ ඉස්සරහ වත්තට එකක්, පිටිපස්සේ වත්තට එකක්, පිටිපස්සේ වත්තේ වම් පැත්තට එකක්… ටික කාලෙකින් ළමයින්ට වඩා rings වැඩියි, මොකක් මොකක්ද කියලා කාටවත් තේරෙන්නේ නැහැ. ඉතින් අම්මා ආයෙත් එක gardener ring එකකට යනවා. හැම ළමයෙක්ගෙම දොරේ එයාගේ වත්ත මොකක්ද කියලා ලියනවා.",
        ),
      ],
      example: [p("හරි key එක හොයාගන්න බැරි තරම් පිරිච්ච key chain එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Role explosion",
            "roles වැඩි වෙන්නේ ඒවා රැකියාව වෙනුවට මොන දේවල්ද කියලා කියන්න හදනකොට. Shops දොළහක රැකියා තුනක් කියන්නේ roles 36ක්.",
          ],
          [
            "OWASP ගේ අනතුරු ඇඟවීම්",
            "roles test කරන්නයි audit කරන්නයි අමාරු වෙනවා, දිග role lists HTTP headers වලට, tokens වලට ගැලපෙන්නේ නැහැ.",
          ],
          [
            "Least privilege",
            "හැම role එකකටම ලැබෙන්නේ ඒ රැකියාවට ඕනේ දේ විතරයි (Ferraiolo and Kuhn). OWASP එකතු කරනවා: පස්සේ වැඩිපුර දෙන එක අරගන්න එකට වඩා ලේසියි.",
          ],
          [
            "නිතර review කරන්න",
            "කාට මොන role එකද, කාටවත් ඕනේ නැති roles මොනවද. තාවකාලික roles වලට අවසන් දවසක් දෙන්න.",
          ],
          [
            "ලකුණක්",
            "roles දෙකක් අතර වෙනස තැනක්, team එකක්, customer කෙනෙක් නම් ඒක රැකියාවක් නෙවෙයි. ඒක property එකක්.",
          ],
          [
            "Apps වලට OWASP කැමති attribute- හෝ relationship-based access වලට",
            "මොකද RBAC විතරකට “මොන දේද” කියන්න බැහැ. ප්‍රායෝගිකව ගොඩක් apps රැකියා වලට roles තියාගෙන properties කීපයක් එකතු කරනවා.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Roles අඩුයි, property එකයි",
          tooMany({ before: "කලින්", after: "පස්සේ", roles: "roles", shop: "shop" }),
        ),
      ],
    },
  ),

  "only-your-shop": step(
    "ඔයාගේ shop එක විතරයි",
    "Kai Colombo වල order 2041 refund කරනවා. API එක දේවල් දෙකක් අහනවා: එයා helper කෙනෙක්ද, ඒ එයාගේ shop එකද? (“helper ✓ · Colombo ✓”). වැඩේ හරි (“refund එක හැදුවා ✓”). ඊට පස්සේ Kandy වල order 3017: ring එක හරි, shop එක වැරදියි (“helper ✓ · Kandy ✗”), ඒ නිසා බැහැ (“403: ඔයාගේ shop නෙවෙයි”).",
    {
      body: [
        p(
          "Gardener ring එකෙන් වත්තේ gate එක ඇරෙනවා. ඒත් Kai බලාගන්නේ Colombo වත්ත, Kandy වත්ත නෙවෙයි. Ring එක ඒක දන්නේ නැහැ! ඉතින් gate එක දේවල් දෙකක් අහනවා: “ඔයා ළඟ gardener ring එක තියෙනවද? මේ ඔයාගේ වත්තද?” දෙකටම ඔව් නම් විතරයි Kai ට ඇතුළට එන්න පුළුවන්.",
        ),
      ],
      example: [
        p("Library card එක වැඩ කරන්නේ ඔයාගේ නගරේ library එකේ විතරයි, හැම library එකකම නෙවෙයි."),
      ],
    },
    {
      body: [
        list(
          [
            "Role එකක් කියන්නේ මොන වගේ action එකක්ද කියලා",
            "මොන දේද කියලා නෙවෙයි. “Helpers ලාට orders refund කරන්න පුළුවන්”, ඒත් මොන orders ද?",
          ],
          [
            "Role එක ඕනේ, ඒත් හැමවෙලේම ඇති නැහැ",
            "1992 model එක access දෙන්නේ role එක ඉඩ දෙනවා නම් විතරයි (“only if”), තව කොන්දේසි එකතු කරන්න පුළුවන් වෙන්න (NIST).",
          ],
          [
            "ඉතුරු ටික තීරණය කරන්නේ ඒ දේ",
            "ඒකේ shop එක, අයිතිකාරයා, මුදල. මේ තමයි Secure API Communication module එකේ object-level check එක (BOLA).",
          ],
          [
            "RBAC ඉවර වෙන තැන",
            "properties ගැන rules කියන්නේ ABAC, ඒකට වෙනම module එකක් තියෙනවා. “Kai මේ shop එකේ වැඩ කරනවා” වගේ සම්බන්ධතා ගැන rules, ඒ කියන්නේ relationship-based access (ReBAC), ගැනත් ඒ module එකේ කියලා දෙනවා.",
          ],
          ["Roles සහ කොන්දේසි එකට තියෙන හදපු rule books", "CASL, Cedar, OpenFGA, Open Policy Agent."],
        ),
      ],
      example: [code("text", "Role එකයි shop එකයි", exampleCode.onlyYourShop)],
    },
  ),

  // ----- Scenario: අමතක වුණු පිටිපස්සේ දොර ----------------------------------------------------------
  "new-door-no-lock": step(
    "අලුත් දොරක්, lock එකක් නැහැ",
    "Team එක refunds ගෙවන්න route එකක් එකතු කරනවා. ඒක check කරන්නේ කවුරුහරි sign in වෙලාද කියලා විතරයි (“sign in වෙලාද? හරි”). Kai ඒක call කරලා refund 2041 තමන්ම ගෙවනවා (“check නොකර ගෙව්වා”). Team එක API එක වෙනස් කරනවා: හැම route එකක්ම තමන්ගේ key එක කියන්න ඕනේ, key එකක් නැති route එකක් reject කරනවා (“key එකක් නැහැ: බැහැ”). Kai ආයෙත් try කරනවා (“helper: refund:pay නැහැ”), උත්තරේ බැහැ (“403: අවසර නැහැ”).",
    {
      body: [
        p(
          "අම්මා සල්ලි පෙට්ටියට අලුත් දොරක් හදනවා. එයා හදිස්සියෙන් ඉන්නේ, lock එක දාන්න අමතක වෙනවා! Kai කෙලින්ම ඇතුළට යනවා. ඉතින් අම්මා rule එකක් දානවා: lock එකක් නැති දොරක් නැහැ. Lock එකක් නැති දොරක් lock එකක් දානකම් අරින්නේම නැහැ.",
        ),
      ],
      example: [p("අලුත් පිටිපස්සේ දොරක්, කවුරුවත් lock එකක් දාලා නැහැ.")],
    },
    {
      body: [
        list(
          ["Broken function level authorization", "OWASP API Security Top 10 (2023) එකේ අංක 5."],
          [
            "Sign in වෙලා කියන්නේ අවසර තියෙනවා කියන එක නෙවෙයි",
            "route එක check කළේ authentication, permission එක නෙවෙයි.",
          ],
          [
            "Address එකෙන් තීරණය කරන්න එපා",
            "admin functions ගොඩක් වෙලාවට සාමාන්‍ය ඒවා අතරේ තියෙනවා, දන්න path එකක වෙන HTTP method එකක් වෙන function එකක් වෙන්න පුළුවන් (OWASP).",
          ],
          ["Deny by default", "permission එකක් නොකියන route එකක් reject කරනවා (OWASP)."],
          [
            "හැම request එකක්ම check කරන්න",
            "route එකින් එක නෙවෙයි, එක මධ්‍යම ක්‍රමයකින් (OWASP). Next.js වල හැම Route Handler එකක්ම, හැම Server Action එකක්ම තනි දොරවල්.",
          ],
          ["Test කරන්න", "routes, roles, බලාපොරොත්තු වෙන උත්තර තියෙන table එකක්."],
        ),
      ],
      example: [code("text", "හැම route එකක්ම key එක කියනවා", exampleCode.newDoorNoLock)],
    },
  ),

  // ----- Scenario: පරණ menu එක ------------------------------------------------------------------
  "board-on-the-wall": step(
    "බිත්තියේ board එක",
    "Mia Kai ව warehouse එකට මාරු කරනවා (“Kai: warehouse”). Kai ගේ page එක තාම open, තාමත් “Refund” පෙන්නනවා (“menu: තාම Refund”). එයා click කරනවා. API එක check කරනවා (“warehouse: refund නැහැ”), බැහැ කියනවා (“403: අවසර නැහැ”). Page එක ආයෙත් keys අරගන්නවා, button එක නැති වෙනවා (“menu එක update වුණා”).",
    {
      body: [
        p(
          "Kai ගේ දොර පින්තූර තියෙන board එක ඊයේ එකක්. අද එයා වැඩ කරන්නේ ගබඩාවේ, gardener ring එක දැන් නැහැ. Board එකේ තාමත් වත්තේ gate එක පෙන්නනවා! එයා එතනට යනවා, gate එක ඇරෙන්නේ නැහැ. කිසි හානියක් නැහැ. ඒත් දැන් කවුරුහරි board එක මාරු කරන්න ඕනේ.",
        ),
      ],
      example: [p("පහුගිය term එකේ lessons තාමත් පෙන්නන බිත්තියේ timetable එකක් වගේ.")],
    },
    {
      body: [
        list(
          ["Page එකේ keys list එක snapshot එකක්", "ඒක load කරපු වෙලාවේ ඇත්ත."],
          ["Server එක හරි", "ඒ නිසා නරක දෙයක් වෙන්නේ නැහැ, ඒත් page එක අවුල්."],
          [
            "403 එකක් ආවොත්",
            "keys ආයෙත් අරගන්න, page එක refresh කරන්න (Next.js වල router.refresh()), මොකක්ද වෙනස් වුණේ කියලා කියන්න. ආයෙත් try කරන්න එපා: 403 එකක් ඉබේ වෙනස් වෙන්නේ නැහැ.",
          ],
          [
            "Roles වෙනස් වෙනකොට",
            "ඒ කෙනාගේ sessions ඉවර කරන්න හරි refresh කරන්න හරි. Roles තියෙන tokens expire වෙනකම් එහෙමම තියෙනවා (JWT module එක).",
          ],
          ["කෙටි cache times", "list එකට තිබ්බොත් පුදුම අඩුයි."],
        ),
      ],
      example: [code("text", "403 එකකට පස්සේ", exampleCode.boardOnTheWall)],
    },
  ),
};
