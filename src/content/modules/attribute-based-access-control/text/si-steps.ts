import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Attribute-Based Access Control module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/attribute-based-access-control.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Labels ගැන rules -----------------------------------------------------------------
  "rings-to-labels": step(
    "Rings වලින් labels වලට",
    "RBAC module එක ඉවර වුණේ roles 36කින්, හැම shop එකකම හැම රැකියාවකටම එකක් ගානේ. මෙතන ඒවා රැකියා තුනකට අඩු වෙනවා (“roles 36 → jobs 3”). ඒ වෙනුවට හැම කෙනෙක්ටම labels ලැබෙනවා (“Kai: helper, Colombo”), හැම order එකකටත් එහෙමමයි (“2041: Colombo, Rs 4,500”). Shop roles ඔක්කොම වෙනුවට එක rule එකක් (“හැම shop එකටම rule 1”).",
    {
      body: [
        p(
          "අම්මා හැම වත්තකටම key ring එකක් හදලා තිබුණා, ඒවා ගොඩක් වැඩියි. ඉතින් එයා අලුත් දෙයක් කරලා බලනවා. හැම ළමයෙක්ම name tag එකක් දාගන්නවා: “ඉස්සරහ වත්ත”. හැම gate එකකටම label එකක්: “ඉස්සරහ වත්ත”. Fridge එකේ එක rule card එකයි තියෙන්නේ: “Gate එකේ label එක ඔයාගේ name tag එකට ගැළපෙනවා නම් ඔයාට ඒක අරින්න පුළුවන්.” හැම gate එකටම, හැම ළමයෙක්ටම, එක card එකයි.",
        ),
      ],
      example: [
        p(
          "Cinema ticket එකක film එක, වෙලාව, seat එක තියෙනවා. Usher ticket එක කියවනවා. කවුද කොහෙද ඉඳගන්නේ කියලා කාටවත් list එකක් තියාගන්න ඕනේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "ABAC",
            "request එකකට ඉඩ දෙන්නේ හරි නොදෙන්නේ හරි ඉල්ලන කෙනාගේ properties (subject), ඒ දේවල් වල properties (object), තත්ත්වය (environment conditions), සහ ඒවා ගැන ලියපු policies ටිකක් බලලා (NIST SP 800-162).",
          ],
          ["Property එකක් (attribute)", "නමකුයි value එකකුයි: shop = Colombo (NIST)."],
          [
            "ඇයි",
            "RBAC ට හැම අමතර කොන්දේසියකටම අලුත්, පොඩි role එකක් ඕනේ, roles වැඩි වෙනවා: “role explosion” (NIST). ABAC එකේදී හැම දේකටම කලින්ම කාටවත් access දෙන්න ඕනේ නැහැ.",
          ],
          ["Roles නැති වෙන්නේ නැහැ", "රැකියාව තවත් property එකක් විතරයි, හැමවෙලේම ඕනෙත් නැහැ (OWASP)."],
          [
            "ඒකට මිලක් තියෙනවා",
            "මුළු ආයතනයටම ABAC දාන එක වියදම් අධිකයි කියලා NIST අනතුරු අඟවනවා, දේවල් වර්ග කීපයකින් පොඩියට පටන් ගන්න කියනවා.",
          ],
        ),
      ],
      example: [code("text", "Labels සහ එක rule එකක්", exampleCode.ringsToLabels)],
    },
  ),

  "four-labels": step(
    "Labels වර්ග හතරක්",
    "Kai order 2041 refund කරන්න ඉල්ලනවා. Labels වර්ග හතර ඒවා එන තැන්වල පත්තු වෙනවා. Action එක එයාගේ request එකේ (“කරන්නේ: refund 2041”). කෙනාගේ labels Users DB එකේ (“කවුද: helper, Colombo”), order එකේ ඒවා Orders DB එකේ (“මොකක්ද: Colombo, 4,500”). තත්ත්වය දැනගන්නේ request එක එනකොට (“කවදා: 10:00, shop Wi-Fi”).",
    {
      body: [
        p(
          "අම්මගේ rule card එකට දේවල් හතරක් බලන්න පුළුවන්. ඔයා කවුද? ඒ ඔයාගේ name tag එක. ඔයාට අල්ලන්න ඕනේ මොකක්ද? ඒ box එකේ label එක. ඒකෙන් ඔයාට කරන්න ඕනේ මොකක්ද: අරින්නද, ගන්නද, පාට කරන්නද? දැන් මොකද වෙන්නේ: නිදාගන්න වෙලාවද, වහිනවද? හැම rule එකක්ම හැදෙන්නේ මේ හතරෙන්.",
        ),
      ],
      example: [
        p("Lifeguard කෙනෙක් ඔයාගේ වයස, මොන pool එකද, පීනන්නද කිමිදෙන්නද, කුණාටුවක් එනවද කියලා බලනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "Subject attributes",
            "රැකියාව, shop එක, refund limit එක, කරපු training. Subject එක මනුස්සයෙක් හෝ machine එකක් වෙන්න පුළුවන් (NIST).",
          ],
          [
            "Object attributes",
            "shop එක, මුදල, status එක, අයිතිකාරයා. සාමාන්‍යයෙන් ඒවා දාන්නේ ඒ දේ හදනකොටම (NIST).",
          ],
          ["Action එක (operation)", "refund, view, cancel (NIST)."],
          [
            "Environment conditions",
            "කෙනාටවත් දේටවත් අයිති නැහැ: වෙලාව, දවස, තැන, දැන් තියෙන තර්ජන මට්ටම (NIST).",
          ],
          [
            "OWASP ගේ උදාහරණය",
            "sales representative කෙනෙක්ට වැඩ කරන පැයවල office network එකෙන් customer database එක අරින්න පුළුවන්, ඒත් මැදියමේ ගෙදර ඉඳන් බැහැ.",
          ],
          ["Cedar ඒවට කියන්නේ", "principal, action, resource, context."],
        ),
      ],
      example: [code("text", "ප්‍රශ්නයක කොටස් හතර", exampleCode.fourLabels)],
    },
  ),

  "one-rule": step(
    "එක rule එකක්, හැම shop එකටම",
    "Policies වල තියෙන්නේ එක rule එකයි (“helper + එකම shop”). Kai 2041 refund කරනවා. Engine එක සසඳනවා (“Colombo = Colombo ✓”), වැඩේ හරි (“refund එක හැදුවා ✓”). ඊට පස්සේ Kandy වල order 3017 (“Kandy ≠ Colombo ✗”), ඒ නිසා බැහැ (“403: ඔයාගේ shop නෙවෙයි”). Galle වල අලුත් shop එකක් අරිනවා. ඒකේ helpers ලාට “Galle” label එක ලැබෙනවා, rule එක තිබුණු විදිහටම තියෙනවා (“Galle: වෙනසක් නැහැ”).",
    {
      body: [
        p(
          "Rule card එකේ තියෙන්නේ: “Gate එකක් අරින්න පුළුවන් ඒකේ label එක ඔයාගේ name tag එකට ගැළපෙනවා නම් විතරයි.” Kai ගේ tag එකේ Colombo කියලා තියෙනවා. Colombo gate එක: ඔව්! Kandy gate එක: බැහැ. ඊට පස්සේ Galle වල අලුත් වත්තක් හදනවා. අම්මා rule card එක අල්ලන්නෙවත් නැහැ. අලුත් gardener ගේ name tag එකේ “Galle” කියලා ලියනවා විතරයි.",
        ),
      ],
      example: [
        p(
          "“පදිංචිකරුවන්ට පමණයි” කියන parking board එකක්. ඒකේ නම් list එකක් නැහැ. ඔයාගේ permit එකේ මේ පාර තියෙනවද කියලා විතරයි බලන්නේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "එක rule එකක් හැම shop එකකටම ඇති",
            "මොකද ඒක value එකක් කියනවා වෙනුවට properties දෙකක් සසඳනවා.",
          ],
          [
            "අලුත් shop එකක් කියන්නේ අලුත් data",
            "අලුත් rule එකක් හෝ role එකක් නෙවෙයි. AWS: ABAC එකට policies අඩුවෙන් ඇති, අලුත් resources වලට policy වෙනස් කරන්න ඕනේ නැහැ.",
          ],
          [
            "මේ තමයි object-level check එක",
            "Secure API Communication module එකේ තිබුණු (BOLA) එක, හැම order එකකටම rule එකක් විදිහට ලියලා.",
          ],
          [
            "Cedar",
            "scope එක විතරක් තියෙන policy එකක් RBAC වගේ වැඩ කරනවා. Properties කියවන “when” සහ “unless” කොන්දේසි තිබුණොත් ඒක ABAC.",
          ],
          ["කරලා බැලුවා", "Cedar 2041 ට ඉඩ දෙනවා, 3017 ප්‍රතික්ෂේප කරනවා."],
        ),
      ],
      example: [code("text", "එක Cedar policy එකක්", exampleCode.oneRule)],
    },
  ),

  // ----- පරිච්ඡේදය 2: තීරණයක් ගන්නේ කොහොමද ------------------------------------------------------------
  "ask-decide-enforce": step(
    "අහනවා, තීරණය කරනවා, ක්‍රියාත්මක කරනවා",
    "Kai 2041 refund කරනවා. Shop API එක තනියම තීරණය කරන්නේ නැහැ (“අහනවා, තීරණය නෙවෙයි”). ඒක engine එකෙන් අහනවා: “Kai ට 2041 refund කරන්න පුළුවන්ද?”. Engine එක Policies වලින් refunds ගැන rules කියවලා තීරණය කරනවා (“allow: helpers-own-shop”). උත්තරය ආපහු යනවා, API එක refund එක කරනවා (“refund එක හැදුවා ✓”).",
    {
      body: [
        p(
          "Gate එක තනියම තීරණය කරන්නේ නැහැ. ඒක bell එකක් ගහනවා, අම්මා එනවා. අම්මා rule card එක කියවලා ඔව් හරි බැහැ හරි කියනවා. Gate එක කරන්නේ අම්මා කියන දේ විතරයි. එතකොට ගෙදර හැම gate එකක්ම එකම card එක අනුව යනවා.",
        ),
      ],
      example: [
        p(
          "Shop assistant කෙනෙක් return එකක් approve කරගන්න manager ට කතා කරනවා. Manager තීරණය කරනවා, assistant සල්ලි දෙනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Enforcement point එක (PEP)",
            "තීරණයට අනුව යනවා: මෙතන Shop API එක (NIST SP 800-162, XACML).",
          ],
          ["Decision point එක (PDP)", "තීරණය ගන්නවා: Policy engine එක."],
          ["Information points (PIP)", "properties දෙනවා: databases දෙක."],
          ["Administration point එක (PAP)", "rules ලියන, test කරන, තියාගන්න තැන: Policies."],
          [
            "මැද තැනක හෝ හැම app එකකම",
            "decision point එක shared service එකක් වෙන්න පුළුවන්, නැත්නම් හැම app එකකම කොටසක් (NIST). Cedar library එකක්, Amazon Verified Permissions ඒක service එකක් විදිහට host කරනවා. Open Policy Agent සාමාන්‍යයෙන් හැම service එකක් ළඟම run වෙනවා.",
          ],
          [
            "Decoupling",
            "service එකේ code එක වෙනස් නොකර rules වෙනස් කරන්න පුළුවන්. Services තීරණ engine එකට “offload” කරනවා (Open Policy Agent).",
          ],
          ["හේතු එක්කම තීරණ", "Cedar තීරණය කරපු policies ආපහු දෙනවා, audit log එකකට ඕනේ ඒකමයි."],
          [
            "මිල",
            "හැම request එකකටම තවත් call එකක්. Engine එක ළඟින් තියාගන්න, ආරක්ෂිත තැන්වල properties cache කරන්න (NIST).",
          ],
        ),
      ],
      example: [code("text", "API එක අහනවා", exampleCode.askDecideEnforce)],
    },
  ),

  "where-labels-come-from": step(
    "Labels එන්නේ කොහෙන්ද",
    "Kai 3017 refund කරනවා. එයාගේ request එකේ තියෙන්නේ order එක විතරයි (“කරන්නේ: refund 3017”). Engine එක Kai ගේ labels Users DB එකෙන් ගන්නවා (“Kai: helper, Colombo”), order එකේ ඒවා Orders DB එකෙන් (“3017: Kandy”). ඒවා සසඳනවා (“Kandy ≠ Colombo ✗”), ඒ නිසා බැහැ (“403: ඔයාගේ shop නෙවෙයි”).",
    {
      body: [
        p(
          "අම්මා Kai ගෙන් අහන්නේ නැහැ එයාගේ වත්ත මොකක්ද කියලා. අම්මා තමන්ම ලියපු name tag එක කියවනවා. Gate එකේ label එකත් කියවනවා, Kai ඒකේ තියෙනවා කියන දේ නෙවෙයි. Kai ට වැරදෙන්න පුළුවන්. නැත්නම් පොඩි බොරුවක් කියන්න!",
        ),
      ],
      example: [p("Bank එක ඔයාගේ balance එක කියවන්නේ තමන්ගේ පොත් වලින්, ඔයා slip එකේ ලියන ගාණෙන් නෙවෙයි.")],
    },
    {
      body: [
        list(
          ["Information points", "decision point එකට properties ලැබෙන තැන් (NIST)."],
          [
            "විශ්වාස කරන්න පුළුවන් තැන් විතරයි",
            "HR, identity provider, order එක අයිති service එක. “කෙනෙක්ට තමන්ගේම” properties “වෙනස් කරන්න බැරි වෙන්න ඕනේ” (NIST).",
          ],
          [
            "Object properties",
            "“ප්‍රතිඵලය හසුරුවන්න subject ට ඒවා වෙනස් කරන්න බැරි වෙන්න ඕනේ” (NIST). ඒ නිසා කවදාවත් request body එකෙන්, URL එකෙන්, hidden form field එකකින් නෙවෙයි.",
          ],
          [
            "Tokens",
            "signed token එකකට කෙනාගේ properties සමහරක් තියාගන්න පුළුවන්, ඒත් ඒවා sign in වුණු වෙලාවේ copy එකක්, පරණ වෙන්න පුළුවන්.",
          ],
          [
            "Fetch කරන්නේ කවුද?",
            "engine එක, information points හරහා (XACML), නැත්නම් API එක data load කරලා දෙනවා (Cedar එක්ක සාමාන්‍ය විදිහ). දෙකම හරි. වැදගත් data එන්නේ කොහෙන්ද කියන එක.",
          ],
          [
            "වේගය",
            "හැම request එකකටම හොයන එකට වෙලාව යනවා. NIST: cache කරපු properties වේගවත්, ඒත් තියාගන්න කාලය වැඩි වෙන තරමට ආරක්ෂාව අඩුයි.",
          ],
        ),
      ],
      example: [code("text", "Order එක database එකෙන්", exampleCode.whereLabelsComeFrom)],
    },
  ),

  "limits-and-clock": step(
    "Limits සහ ඔරලෝසුව",
    "Rule card එකට අලුත් පේළි දෙකක් (“+ limit + shift පැය”). Kai 2058 refund කරනවා (“Kai: limit Rs 10,000”, “2058: Rs 25,000”). ඒක එයාගේ limit එකට වැඩියි (“25,000 > 10,000 ✗”), ඒ නිසා බැහැ (“403: limit එකට වැඩියි”). Manager කෙනෙක්ට ඒක කරන්න පුළුවන්, මොකද තව rule එකක් managers ලාට ඉඩ දෙනවා. ඒ දවසේ රෑ Kai 2041 refund කරන්න හදනවා (“20:00: shift ඉවරයි ✗”, “403: shift වෙලාව නෙවෙයි”).",
    {
      body: [
        p(
          "Rule card එකට තව පේළි දෙකක් එනවා. “ඔයාට උස්සන්න පුළුවන් boxes විතරයි.” “නිදාගන්න කලින් විතරයි.” Kai ට ලොකුම box එක අරින්න ඕනේ: බැහැ, ඒක බර වැඩියි, අම්මගෙන් අහන්න. පස්සේ, නිදාගන්න වෙලාවෙන් පස්සේ, එයාට පොඩි box එක ඕනේ: බැහැ, දැන් පරක්කුයි. එකම Kai, එකම box එක, ඒත් වෙනස් වෙලාවක්.",
        ),
      ],
      example: [
        p(
          "දවසකට limit එකක් දක්වා විතරක් ගෙවන bank card එකක්, සමහර දේවල් විකුණන්නේ නියමිත පැයවල විතරක් වන shop එකක්.",
        ),
      ],
    },
    {
      body: [
        list(
          ["ඉලක්කම් සසඳන්න පුළුවන්", "order එකේ මුදල කෙනාගේ limit එකත් එක්ක."],
          [
            "Limit එකට වැඩි නම්",
            "වෙනත් rule එකක් managers ලාට ඉඩ දෙනවා. අලුත් role එකක් ඕනේ නැහැ, Mia ට ඒක කරන්න පුළුවන් (කරලා බැලුවා).",
          ],
          [
            "තත්ත්වයේ properties",
            "එන්නේ server එකෙන්, browser එකෙන් නෙවෙයි: server එකේ ඔරලෝසුව, shop එකේ time zone එකෙන්.",
          ],
          [
            "OWASP",
            "least privilege එකට ABAC, RBAC ට වඩා හොඳට ගැළපෙනවා, මොකද ඒකට දවසේ වෙලාව, device එක, තැන පාවිච්චි කරන්න පුළුවන්.",
          ],
          ["කෙළවරවල් test කරන්න", "වෙලාව ගැන rules වල: 17:59 සහ 18:00, time zones, නිවාඩු දවස්."],
          ["කරලා බැලුවා", "2058 ට සහ 20:00 ට බැහැ, Mia ට පුළුවන්."],
        ),
      ],
      example: [code("text", "Limit එකක් සහ shift පැය", exampleCode.limitsAndClock)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Rules එක්ක ජීවත් වෙන එක ---------------------------------------------------------
  "refuse-unless-yes": step(
    "Rule එකක් ඔව් කියන්නේ නැත්නම් බැහැ",
    "Kai 2077 refund කරනවා, ඒක ගිය සතියේ refund කරලා ඉවරයි. Helper rule එක ගැළපෙනවා (“shop ✓ · limit ✓”). ඒත් ඒකට විරුද්ධ rule එකකුත් ගැළපෙනවා (“දෙපාරක් refund නැහැ”). ප්‍රතික්ෂේප කිරීම දිනනවා (“forbid දිනනවා: deny”, “403: කලින්ම refund කළා”). ඊට පස්සේ Kai ගාණක් මාරු කරන්න හදනවා. Helpers ලාට ගාණ ගැන කිසිම rule එකක් නැහැ (“ගැළපෙන rule නැහැ: deny”), ඒ නිසා බැහැ (“403: අවසර නැහැ”).",
    {
      body: [
        p(
          "Card එකේ පේළි දෙකක් එකඟ නොවෙන්න පුළුවන්. “ඔයාට ඔයාගේම toy box එක අරින්න පුළුවන්” කියන එක ඔව් කියනවා. “හිස් box එකක් කවුරුවත් අරින්නේ නැහැ” කියන එක බැහැ කියනවා. අම්මගේ rule එක: එක පේළියක් බැහැ කිව්වොත්, බැහැ. ඒ ගැන කිසිම පේළියක් කතා කරන්නේ නැත්නම්, ඒකත් බැහැ. Box එක ඇරෙන්නේ පැහැදිලි ඔව් එකකට විතරයි.",
        ),
      ],
      example: [
        p("ඔයාගේ ticket එකෙන් pool එකට යන්න පුළුවන්, ඒත් “සුද්ද කරන නිසා වහලා” board එක තාමත් දිනනවා."),
      ],
    },
    {
      body: [
        list(
          ["Default deny", "rule එකක් ඉඩ දෙන්නේ නැත්නම් කිසිම දෙයකට ඉඩ නැහැ (Cedar, OWASP)."],
          [
            "Cedar වල forbid එකක් permit එකක් පරදනවා",
            "Forbid rules කියන්නේ කිසිම permit rule එකකට පනින්න බැරි “guardrails”. Mia ටත් 2077 refund කරන්න බැහැ (කරලා බැලුවා).",
          ],
          [
            "XACML ට උත්තර හතරක් තියෙනවා",
            "Permit, Deny, NotApplicable (කිසිම rule එකක් ගැළපුණේ නැහැ), Indeterminate (error එකක්). Rules එකඟ නොවෙනකොට තීරණය කරන්නේ ඒකේ combining algorithms, උදාහරණයක් “deny-overrides”.",
          ],
          [
            "Fail closed",
            "“deny-biased” enforcement point එකක් ඉඩ දෙන්නේ පැහැදිලි Permit එකකට විතරයි. අනිත් හැම දෙයක්ම ප්‍රතික්ෂේප කිරීමක් (XACML).",
          ],
          [
            "Errors",
            "Cedar fail වෙන rule එකක් පැනලා යනවා, ඒක report කරනවා. XACML Indeterminate කියනවා. කොහොම වුණත් API එක ප්‍රතික්ෂේප කරනවා.",
          ],
          ["Open Policy Agent", "සාමාන්‍යයෙන් policy එකක් පටන් ගන්නේ “default allow := false” එකෙන්."],
        ),
      ],
      example: [code("text", "හැමවෙලේම දිනන rule එකක්", exampleCode.refuseUnlessYes)],
    },
  ),

  "per-row": step(
    "Front end එක පේළියෙන් පේළිය අහනවා",
    "Kai එයාගේ orders list එක අරිනවා. API එක හතර ගැනම එකපාරටම engine එකෙන් අහනවා (“orders 4ට ප්‍රශ්නය 1යි”). Refund කරන්න පුළුවන් එකක් විතරයි (“refund කරන්න 4න් 1යි”). List එක ඉඩ තියෙන actions එක්ක ආපහු එනවා (“Refund 2041 ට විතරයි”). Kai ඒක click කරනවා. API එක කොහොමත් ආයෙත් අහනවා (“ආයෙත් check කළා: allow”), වැඩේ හරි (“refund එක හැදුවා ✓”). හැම තීරණයක්ම, ඒක ගත්ත rule එකත් එක්ක ලියලා තියනවා (“log: කවුද, මොකද, ඇයි”).",
    {
      body: [
        p(
          "Kai ගේ list එකේ boxes හතරක් තියෙනවා. එයා ඒක දකින්න කලින් අම්මා හැම box එකක්ම බලලා, එයාට අරින්න පුළුවන් එකට කොළ පාට sticker එකක් අලවනවා. ඉතින් Kai ට “Refund” button එක පේන්නේ ඒක වැඩ කරන තැන විතරයි. එයා ඒක එබුවම අම්මා කොහොමත් ආයෙත් බලනවා, මොකද sticker එකක් ගැලවිලා යන්න පුළුවන්.",
        ),
      ],
      example: [
        p("ඔයාගේ allergy එකට කන්න පුළුවන් කෑම mark කරපු menu එකක්. Waiter තාමත් kitchen එකෙන් අහනවා."),
      ],
    },
    {
      body: [
        list(
          ["Browser එකට rules run කරන්න බැහැ", "ඒක ළඟ properties හෝ rules නැහැ, තියෙන්නත් හොඳ නැහැ."],
          [
            "Server එක ඉඩ තියෙන actions යවනවා",
            "හැම item එකක් එක්කම, නැත්නම් එක batch ප්‍රශ්නයකට උත්තර දෙනවා. එතකොට buttons server එකට හරියටම ගැළපෙනවා.",
          ],
          ["හැම request එකක්ම තාමත් check කරන්න", "List එක snapshot එකක් (OWASP)."],
          [
            "List එකක් filter කරන එක",
            "“Kai ට refund කරන්න පුළුවන් මොන orders ද?” කියන එක partial evaluation වලින් database filter එකක් කරන්න පුළුවන් (Cedar, Open Policy Agent).",
          ],
          ["Audit", "හැම තීරණයක්ම ඒක ගත්ත rules එක්ක log කරන්න (Cedar ගේ diagnostics)."],
          [
            "ReBAC",
            "සම්බන්ධතා ගැන rules, “Kai මේ shop එකේ වැඩ කරනවා” හෝ “folder එක බලන්න පුළුවන් නම් file එකත් බලන්න පුළුවන්” වගේ. OpenFGA ඒවා Google ගේ Zanzibar වගේ tuples විදිහට තියාගන්නවා, “Kai ට බලන්න පුළුවන් මොනවද?” කියන එකටත් උත්තර දෙනවා. ඒකට RBAC කරන්න පුළුවන්, properties සම්බන්ධතා විදිහට ලිව්වොත් ABAC ත් (OpenFGA).",
          ],
          [
            "OWASP ගේ කැමැත්ත",
            "applications වලට RBAC ට වඩා ABAC සහ ReBAC. ගොඩක් apps ඒවා එකට පාවිච්චි කරනවා: රැකියා වලට roles, කොන්දේසි වලට properties, share කිරීම සහ අයිතිය වලට සම්බන්ධතා.",
          ],
        ),
      ],
      example: [code("json", "එක පේළියක්, ඒකේ actions එක්ක", exampleCode.perRow)],
    },
  ),

  // ----- Scenario: browser එකෙන් ආපු label එක -----------------------------------------------------------
  "shop-in-request": step(
    "Request එකේ තියෙන shop එක",
    "අලුත් page එකක් refund එකත් එක්ක order එකේ shop එකත් යවනවා (“refund 3017, Colombo”). API එක ඒක එහෙම්මම යවනවා (“shop එක request එකෙන්”). Engine එක සසඳනවා (“Colombo = Colombo ✓”), Kandy order එක refund වෙනවා (“Kandy order එක refund”). Team එක API එක වෙනස් කරනවා: දැන් shop එක එන්නේ Orders DB එකෙන් (“shop එක Orders DB එකෙන්”, “3017: Kandy”). Kai ආයෙත් හදනවා (“Kandy ≠ Colombo ✗”), උත්තරය බැහැ (“403: ඔයාගේ shop නෙවෙයි”).",
    {
      body: [
        p(
          "Kai කියනවා, “මේ Colombo gate එකක්!” Gate එක බලන්නෙවත් නැතුව එයාව විශ්වාස කරනවා. අපොයි! ඒ Kandy gate එක. එදා ඉඳන් gate එක හැමවෙලේම තමන්ගේම label එක කියවනවා.",
        ),
      ],
      example: [p("ඔයා first class කියලා කිව්වම විශ්වාස කරන ticket inspector කෙනෙක්.")],
    },
    {
      body: [
        list(
          [
            "Rule එක හරි; ඒකට දුන්න දේ වැරදියි",
            "access තීරණය කරන property එකක් ආවේ අහන කෙනාගෙන්මයි. NIST: object properties “ප්‍රතිඵලය හසුරුවන්න subject ට වෙනස් කරන්න බැරි වෙන්න ඕනේ”.",
          ],
          ["Browser එකෙන් IDs විතරක් යවන්න", "අනිත් හැමදේම server එකේ load කරන්න."],
          ["ඒකමයි", "URLs, hidden form fields, page එක තනියම දාන cookies, X-Shop වගේ headers වලටත්."],
          [
            "වරද්දගන්න අමාරු කරන්න",
            "order එක load කරලා engine එකෙන් අහන එක function එකක්, හැම route එකකම පාවිච්චි කරන්න.",
          ],
          ["Test කරන්න", "වැරදි shop එකක් යවලා, ප්‍රතික්ෂේප වෙනවා කියලා බලාපොරොත්තු වෙන්න."],
        ),
      ],
      example: [code("text", "Shop එක එන්නේ කොහෙන්ද", exampleCode.shopInRequest)],
    },
  ),

  // ----- Scenario: පරණ badge එක ------------------------------------------------------------------------
  "moved-not-on-paper": step(
    "මාරු වුණා, ඒත් කඩදාසියේ නැහැ",
    "Mia Kai ව Kandy shop එකට මාරු කරනවා (“Kai: helper, Kandy”). Kai ගේ token එක අද උදේ එකක්, තාමත් Colombo කියලා තියෙනවා (“token: shop Colombo”). API එක shop එක ගන්නේ token එකෙන් (“shop එක token එකෙන්”). Kai Colombo වල 2041 refund කරනවා (“පරණ shop එකට allow”). Team එක API එක වෙනස් කරනවා: shop එක එන්නේ Users DB එකෙන් (“Colombo ≠ Kandy ✗”), උත්තරය බැහැ (“403: ඔයාගේ shop නෙවෙයි”).",
    {
      body: [
        p(
          "Kai Kandy වත්තට මාරු වෙලා. ඒත් එයා තාමත් ඊයේ name tag එක දාගෙන ඉන්නේ, Colombo කියන එක! Colombo gate එක tag එක කියවලා ඇරෙනවා. ඉතින් අම්මා name tags කියවන එක නවත්තනවා. එයා අද උදේ වෙනස් කරපු තමන්ගේම notebook එක බලනවා.",
        ),
      ],
      example: [p("පරණ පන්ති කාමරේ තාමත් අරින ගිය අවුරුද්දේ school badge එකක්.")],
    },
    {
      body: [
        list(
          [
            "Token එකක් කියන්නේ copy එකක්",
            "ඒකේ තියෙන්නේ කෙනා sign in වුණු වෙලාවේ properties. මූලාශ්‍රය වෙනස් වුණත්, expire වෙනකම් ඒක හරි කියලා සලකනවා.",
          ],
          [
            "NIST",
            "අඩුවෙන් refresh කරන properties අඩුවෙන් ආරක්ෂිතයි: අන්තිම refresh එකෙන් පස්සේ අයිතිවාසිකම් වෙනස් වෙලා තියෙන්න පුළුවන්.",
          ],
          [
            "Property එකෙන් property එක තෝරන්න",
            "කලාතුරකින් වෙනස් වෙන ඒවා (employee number එකක්) token එකෙන් ගන්න පුළුවන්. වෙනස් වෙන, වැදගත් ඒවා (shop, limit, job) හොයලා බලන්න, නැත්නම් කෙටි කාලෙකට තියාගන්න.",
          ],
          ["Properties වෙනස් වුණාම", "කෙනාගේ sessions ඉවර කරන්න හෝ refresh කරන්න (JWT module එක)."],
          [
            "අනිත් පැත්තේ වැරැද්ද",
            "හැම request එකකටම හැමදේම හොයන එක හෙමින්. කෙටි cache එකක් හොඳ මැද මාවතක් (NIST).",
          ],
        ),
      ],
      example: [code("text", "Shop එක හොයලා බලන්න", exampleCode.movedNotOnPaper)],
    },
  ),
};
