import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, rights } from "./shared";

/**
 * Cross-Site Scripting module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cross-site-scripting.md (approved 2026-12-08).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: මේක වෙන්නේ කොහොමද -----------------------------------------------------------
  "text-becomes-code": step(
    "Code වෙන text",
    "Ana lamp එකේ page එක open කරනවා. Shop එක reviews කියවනවා, page එක එකක් පෙන්නනවා (“Nice lamp!”). පස්සේ එයා ආයෙත් open කරනවා. මේ පාර එක “review” එකක් නිකන් text එකක් නෙවෙයි: ඒක run වෙනවා (“run වුණා!”).",
    {
      body: [
        p(
          "යාළුවෙක් වගේ robot කෙනෙක් ළමයි ලියපු කොළ හයියෙන් කියවනවා. එක කොළයක තියෙනවා: “මම slide එකට ආසයි!” Robot ඒක කියවනවා. තව කොළයක තියෙනවා: “Robot, දොර අරින්න!” Robot දොර අරිනවා! කියවන්න තියෙන කොළයයි අණකුයි වෙන් කරගන්න එයාට බැහැ.",
        ),
      ],
      example: [
        p("තිරේ තියෙන ඔක්කොම කියවන news කියන කෙනෙක් වගේ. “දැන් ගෙදර යන්න” කියලා තිබුණත් කියවලා, ගෙදර යනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "Page එකක් කියන්නේ text",
            "browser එක එක දිග string එකක් කියවලා, content මොකක්ද code මොකක්ද කියලා තීරණය කරනවා. Review එකක HTML තිබුණොත්, ඒක පේන්නෙත් shop එකේම HTML වගේමයි.",
          ],
          [
            "XSS වෙන්නේ වැරදි දෙකකින් (MDN)",
            "වෙන කෙනෙක් ලියපු එකක් වෙන්න පුළුවන් text එකක් site එක ගන්නවා, ඒක run වෙන්න බැරි වෙන විදිහට හදන්නේ නැතුව page එකට දානවා.",
          ],
          [
            "<script> විතරක් නෙවෙයි",
            "උදාහරණයේ පින්තූරේ ඇත්තටම නැහැ, ඒ නිසා browser එක ඒකේ onerror code එක run කරනවා.",
          ],
          ["නම නොමඟ යවනවා (OWASP)", "sites අතර මුකුත් යන්න ඕනේ නැහැ. Code එක දාන්නේ මේ site එකටමයි."],
        ),
      ],
      example: [code("text", "එක template එකයි, reviews දෙකයි", exampleCode.textOrCode)],
    },
  ),

  "same-rights": step(
    "Script එකට කරන්න පුළුවන් දේ",
    "Script එක දැන් page එකේ. ඒක Ana ට පේන දේ කියවනවා (“page එක කියවනවා”). Request එකක් යවනවා, shop එකට වෙනස පේන්නේ නැහැ (“Ana වගේමයි”). ඊට පස්සේ shop එක හදපු නැති දෙයක් පෙන්නනවා (“බොරු sign-in එකක්”).",
    {
      body: [
        p(
          "Robot වැඩ කරන්නේ play centre එකේ, ඒ නිසා එයා ළඟ යතුරු ඔක්කොම තියෙනවා. එයා නරක කොළයකට කීකරු වුණොත්, ඒ කොළයටත් යතුරු ඔක්කොම හම්බවෙනවා. ඇත්තම robot නිසා හැමෝම විශ්වාස කරනවා.",
        ),
      ],
      example: [p("Shop එකේ uniform එක ඇඳගෙන, counter එක පිටිපස්සේ ඉන්න නාඳුනන කෙනෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Shop එකේම code එකට තියෙන අයිතිම (MDN)",
            "page එක කියවන්න, වෙනස් කරන්න, localStorage කියවන්න, Ana විදිහට requests යවන්න පුළුවන්.",
          ],
          [
            "Same-origin policy එක උදව් වෙන්නේ නැහැ",
            "ඒකෙන් නවත්තන්නේ වෙන sites වල scripts. මේක run වෙන්නේ shop එකේ page එක ඇතුළේමයි.",
          ],
          [
            "කරන්න බැරි දේ",
            "HttpOnly cookies කියවන්න, වෙන sites වල pages බලන්න. හැබැයි Ana විදිහට වැඩ කරන්න cookie එක කියවන්න ඕනේ නැහැ (cookie module එක), localStorage එකේ token එකක් තිබුණොත් ඒක ගන්නත් පුළුවන් (OAuth 2.0 module එක).",
          ],
          [
            "කොච්චර නරකද?",
            "ඒක page එක open කරන්නේ කවුද කියන එක මත තියෙන්නේ. Staff කෙනෙක් නම්, එයාට කරන්න පුළුවන් හැමදේම.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Shop එකේ page එකේ script එකක්",
          rights(
            [
              "page එක කියවනවා",
              "localStorage කියවනවා",
              "Ana ට පේන දේ වෙනස් කරනවා",
              "Ana විදිහට requests යවනවා",
            ],
            ["HttpOnly cookie එකක් කියවනවා", "වෙන site එකක pages කියවනවා"],
          ),
        ),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 2: එන පාරවල් තුනක් --------------------------------------------------------------
  stored: step(
    "Stored",
    "Attacker “review” එකක් යවනවා, shop එක ඒක save කරනවා (“හැමෝටම save වුණා”). Ana page එක open කරනවා, ඒක run වෙනවා (“run වුණා!”). එයා පහුවදා ආයෙත් එනවා, ඒක ආයෙත් run වෙනවා (“ආයෙත් run වුණා”).",
    {
      body: [
        p(
          "කවුරුහරි board එකේ නරක කොළයක් ගහනවා. දැන් robot ඒක එන හැම ළමයෙක්ටම කියවනවා, අදත් හෙටත්, කවුරුහරි ඒක ගලවනකම්.",
        ),
      ],
      example: [p("වැරදි පාරක් පෙන්නන road sign එකක් වගේ. ඒක ළඟින් යන හැමෝම අතරමං වෙනවා.")],
    },
    {
      body: [
        list(
          [
            "Text එක save වෙනවා",
            "ඊට පස්සේ page එක open කරන හැමෝටම පෙන්නනවා. ඒ නිසා මේ වර්ගය විශේෂයෙන්ම බරපතලයි (MDN).",
          ],
          ["Ana වැරැද්දක් කරන්නේ නැහැ", "click කරන්න අමුතු link එකක් නැහැ."],
          [
            "Save වෙන ඕනම text එකක් වෙන්න පුළුවන්",
            "නමක්, address එකක්, support message එකක්. ඒක පේන්නේ ඔයාගේ staff එකට විතරක් නම් හොඳ නෙවෙයි, තව නරකයි: එයාලට අයිතිවාසිකම් වැඩියි (පියවර 2).",
          ],
          [
            "ඔයාගේ database එක විශ්වාස කරන්න පුළුවන් තැනක් නෙවෙයි",
            "තව team එකකින් එන data, import කරපු data ත් එහෙමයි (OWASP).",
          ],
        ),
      ],
      example: [code("text", "Server එක page එක හදනවා (ආරක්ෂිත නැහැ)", exampleCode.stored)],
    },
  ),

  reflected: step(
    "Reflected",
    "Attacker Ana ට link එකක් එවනවා. එයා ඒක open කරනවා, නරක text එක address එක ඇතුළේම shop එකට යනවා. Shop එකේ search page එක ඒක ආපහු කියනවා (“link එකම ආපහු කියනවා”), ඒ නිසා ඒක Ana ගේ page එකේ run වෙනවා (“run වුණා!”). Database එකට මේකේ සම්බන්ධයක් නැහැ (“save වුණේ නැහැ”).",
    {
      body: [
        p(
          "කවුරුහරි ඔයාට නවපු කොළයක් දෙනවා: “මේක robot ට පෙන්නන්න!” ඔයා පෙන්නනවා. Robot ඒක කියවලා දොර අරිනවා. ඒ කොළය board එකේ තිබුණෙම නැහැ. ඒක අරන් ගියේ ඔයාමයි.",
        ),
      ],
      example: [p("ඔයා කියන ඕනම දෙයක් ආපහු කියන ගිරවෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Text එක තියෙන්නේ request එකේ",
            "සාමාන්‍යයෙන් address එකේ. Server එක ඒක කෙළින්ම උත්තරේට දානවා: “Results for …”.",
          ],
          [
            "කවුරුහරි link එක open කරන්න ඕනේ",
            "හැබැයි ඒක ඇත්තටම යන්නේ shop එකට, ඒ නිසා විශ්වාස කරන්න පුළුවන් වගේ පේනවා.",
          ],
          [
            "SameSite මේක නවත්තන්නේ නැහැ",
            "Lax නම්, link එකක් open කරද්දී cookie එකත් යනවා (cookie module එක). Script එක run වුණාට පස්සේ, ඒකේ requests එන්නේ shop එකේම page එකෙන්.",
          ],
          ["Error pages ත් එහෙමයි", "“Page … not found” කියන එක මේක නිතර වෙන තැනක්."],
        ),
      ],
      example: [code("text", "Search page එකක් (ආරක්ෂිත නැහැ)", exampleCode.reflected)],
    },
  ),

  "in-the-browser": step(
    "Browser එක ඇතුළේදී",
    "තව link එකක්, නරක text එක # එකට පස්සේ. Browser එක ඒ කොටස තමන් ළඟම තියාගන්නවා, ඒ නිසා shop එකට පේන්නේ සාමාන්‍ය request එකක් (“පේන්නේ /lamp විතරයි”), උත්තර දෙන්නෙත් පිරිසිදු page එකකින්. ඊට පස්සේ shop එකේම front-end code එක ඒ text එක page එකට දානවා (“අපේම code එක දානවා”), ඒක run වෙනවා (“run වුණා!”).",
    {
      body: [
        p(
          "මේ පාර කොළය ලොකු robot ට නෙවෙයි. ඔයාගේ ගෙදර පොඩි robot කෙනෙක් ඉන්නවා, එයත් ඔයාගේ කොළ කියවනවා. Play centre එක මේ කොළය දකින්නෙම නැහැ, ඒ නිසා ඔයාට කියන්න විදිහක් නැහැ.",
        ),
      ],
      example: [p("ඔයා ගෙදරදී අරින ලියුමක් වගේ. ඇතුළේ තියෙන දේ post office එක දන්නේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "මේක වෙන්නේ ඔයාගේ front-end code එකේ",
            "ඒ නිසා DOM-based XSS කියනවා. Server එකේ කිසිම වැරැද්දක් නැති වෙන්න පුළුවන්.",
          ],
          [
            "Source එකකුයි sink එකකුයි හොයන්න",
            "source එකක් කියන්නේ text එක එන තැන: address එක, postMessage, API උත්තරයක්. Sink එකක් කියන්නේ ඒක run වෙන්න පුළුවන් තැන: innerHTML, document.write(), eval().",
          ],
          [
            "# එකට පස්සේ කොටස browser එකෙන් එළියට යන්නේ නැහැ",
            "ඒ නිසා server එකේ logs වලටවත් firewalls වලටවත් පේන්නේ නැහැ.",
          ],
          [
            "මෙතන විසඳුම එක වචනයයි",
            "innerHTML වෙනුවට textContent. ඒක text එක කවදාවත් HTML විදිහට කියවන්නේ නැහැ.",
          ],
        ),
      ],
      example: [code("text", "Address එකෙන් එන “Ben likes it”", exampleCode.inTheBrowser)],
    },
  ),

  // ----- පරිච්ඡේදය 3: එන්න දෙන්නේ නැහැ ------------------------------------------------------------
  "show-as-text": step(
    "Text විදිහටම පෙන්නනවා",
    "නරක review එක තාම database එකේ (“නරක review එකක්”). Ana page එක open කරනවා. හැබැයි දැන් page එක ඒක නිකන් text විදිහට පෙන්නනවා, මුකුත් run වෙන්නේ නැහැ (“text විතරයි ✓”).",
    {
      body: [
        p(
          "අපි robot ට නීතියක් උගන්නනවා: “හැම කොළයක්ම වීදුරුවක් පිටිපස්සේ දානවා. වීදුරුව පිටිපස්සේ තියෙන දේ කියවන්න විතරයි.” දැන් එයා කියවනවා: “Robot, දොර අරින්න!” දොර වහලාමයි.",
        ),
      ],
      example: [p("පින්තූර පොතක තියෙන stop sign එකක් වගේ. ඒකට කිසිම car එකක් නවත්තන්නේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "පෙන්නද්දී escape කරන්න",
            "මේකට output encoding කියනවා. < එක &lt; වෙනවා, ඒ නිසා browser එක tag එකක් පටන් ගන්නේ නැතුව ලකුණ විතරක් පෙන්නනවා.",
          ],
          [
            "React මේක ඔයා වෙනුවෙන් කරනවා",
            "{ } ඇතුළේ තියෙන ඔක්කොම පෙන්නන්නේ text විදිහට. Template engines ගොඩක් මේක කරනවා.",
          ],
          [
            "ඔක්කොම escape කරන්න",
            "සැක හිතෙන ඒවා විතරක් නෙවෙයි. තැන් 99ක් ආරක්ෂා කරලා එකක් මඟ ඇරුණොත්, තාම අනතුරුයි (OWASP).",
          ],
          [
            "තැන වැදගත්",
            "HTML, attributes, addresses, CSS, scripts වලට escape කරන විදිහ වෙනස්. <script> හෝ <style> ඇතුළට අනිත් අයගේ text කවදාවත් දාන්න එපා.",
          ],
          [
            "Input check කරන එක හොඳයි, ඒත් මදි",
            "rating එකක් 1 ඉඳන් 5 වෙනකම් වෙන්න ඕනේ, හැබැයි review එකක ඕනම දෙයක් තියෙන්න පුළුවන්.",
          ],
        ),
      ],
      example: [code("text", "React ඉඳන් Ana ගේ screen එකට", exampleCode.showAsText)],
    },
  ),

  "react-gaps": step(
    "React එකට උදව් කරන්න බැරි තැන්",
    "Shop එකට reviews වල bold වචන ඕනේ, ඒ නිසා ඒවා raw HTML විදිහට පෙන්නනවා, නරක code එක ආයෙත් run වෙනවා (“raw HTML: run වුණා!”). ඊට පස්සේ HTML එක මුලින් clean කරනවා (“clean කළා ✓”). අන්තිමට, customer කෙනෙක්ගේ link එකක් ඇත්තටම code එකක්, ඒක ගන්නේ නැහැ (“නරක link එක ගත්තේ නැහැ ✓”).",
    {
      body: [
        p(
          "සමහර කොළ වල ලස්සන stickers, දිලිසෙන දේවල් තියෙනවා, වීදුරුව පිටිපස්සේ ඒවා හරියට පේන්නේ නැහැ. ඒ නිසා ලොකු කෙනෙක් ඒ කොළ මුලින් බලනවා. Stickers තියෙන්න පුළුවන්. Robot ට දෙන අණ කපලා දානවා.",
        ),
      ],
      example: [p("Airport එකේ security එක වගේ. Suitcase එක ගෙනියන්න පුළුවන්, කතුර බැහැ.")],
    },
    {
      body: [
        list(
          [
            "Raw HTML",
            "dangerouslySetInnerHTML එකෙන් React ගේ escaping එක off වෙනවා. මුලින් HTML එක test කරපු library එකකින් clean කරන්න; OWASP කියන්නේ DOMPurify. Clean කරන්නේ අන්තිමටම, ඊට පස්සේ වෙනස් කරන්න එපා, library එක update කරගෙන ඉන්න.",
          ],
          [
            "Links",
            "javascript: කියලා පටන් ගන්න address එකක් කියන්නේ code. React 19 ඒක href සහ src වල block කරනවා, හැබැයි ඔයාගේම check එකත් ඕනේ (OWASP). https: සහ http: වලට විතරක් ඉඩ දෙන්න.",
          ],
          ["කෙළින්ම DOM එකට යන එක", "innerHTML එක්ක ref එකක්, නැත්නම් පරණ plug-in එකක්, React මඟ අරිනවා."],
          [
            "Browser එකේම cleaner එක",
            "setHTML() තාම ප්‍රධාන browsers ඔක්කොගෙම නැහැ (MDN, 2026 දෙසැම්බර්).",
          ],
          ["හොඳම දේ", "HTML ගන්නම එපා. ගොඩක් වෙලාවට HTML නැති Markdown ඇති."],
        ),
      ],
      example: [code("text", "HTML එක clean කරලා, link එක check කරනවා", exampleCode.reactGaps)],
    },
  ),

  "second-lock": step(
    "දෙවෙනි lock එකක්",
    "ඔක්කොම කළත් මොකක්හරි ඇතුළට ආවා කියමු (“එකක් ඇතුළට ආවා”). තව locks තුනක් තියෙනවා. Script එක list එකේ නැහැ, ඒ නිසා run වෙන්නේ නැහැ (“list එකේ නැහැ”). Check නොකරපු text page එකට දාන්න front-end code එකට බැහැ (“check නැත්නම් බැහැ”). Cookie එක කොහොමත් කියවන්න බැහැ (“cookie එක හංගලා”). Ana ගේ page එකට මුකුත් වුණේ නැහැ (“මුකුත් run වුණේ නැහැ ✓”).",
    {
      body: [
        p(
          "Robots ලාටත් වරදිනවා. ඒ නිසා දොරටම lock එකක් දානවා, ඒක ඇරෙන්නේ list එකේ ඉන්න අයට විතරයි. Robot ට ඉල්ලන්න පුළුවන්. ඔයා list එකේ නැත්නම්, දොර වහලාමයි.",
        ),
      ],
      example: [p("Seat belt එකක් වගේ. ඒක තිබුණත් පරිස්සමට drive කරනවා.")],
    },
    {
      body: [
        list(
          [
            "Content Security Policy (CSP)",
            "තමන්ගේ scripts මොනවද කියලා server එක කියනවා, හැම page එකකටම අලුත් වෙන රහස් වචනයකින් (nonce). Inject කරපු scripts ඒ වචනේ දන්නේ නැහැ, onerror code සහ javascript: links කොහොමත් run වෙන්නේ නැහැ.",
          ],
          [
            "Trusted Types",
            "innerHTML වගේ අනතුරුදායක sinks නිකන් strings ගන්නේ නැහැ, ඒ නිසා හැම value එකක්ම ඔයා තෝරන cleaning function එකක් හරහා යන්න ඕනේ. 2026 පෙබරවාරි ඉඳන් ප්‍රධාන browsers ඔක්කොගෙම තියෙනවා (MDN).",
          ],
          ["HttpOnly", "cookie එක රහසක් කරනවා, හැබැයි script එක නවත්තන්නේ නැහැ (cookie module එක)."],
          [
            "මේවා backup විතරයි",
            "CSP විතරක් විශ්වාස කරන්න එපා කියලා OWASP කියනවා. මුලින්ම escape කරන්න. CSP වලට වෙනම module එකක් තියෙනවා.",
          ],
        ),
      ],
      example: [code("http", "එක header එකක CSP සහ Trusted Types", exampleCode.secondLock)],
    },
  ),

  // ----- Scenario: එද්දීම clean කරනවා --------------------------------------------------------------
  "too-early": step(
    "කලින් වැඩියි",
    "Shop එක දැන් reviews escape කරන්නේ save කරද්දී, පෙන්නන්නේ තියෙන විදිහටම. අලුත් නරක review එකකින් කරදරයක් නැහැ (“අලුත් ඒවා: escape කළා”). හැබැයි කලින් save කරපු පරණ එකක් තාම run වෙනවා (“පරණ එකක් run වුණා!”). Shop එක පෙන්නද්දී escape කරන තැන් වල, හොඳ text එක දෙපාරක් escape වෙනවා, ඒ නිසා customer කෙනෙක්ගේ නම වැරදියට පේනවා (“Ben &amp; Co”).",
    {
      body: [
        p(
          "Robot ගේ උදව්කාරයා දැන් කොළ board එකේ ගහද්දී බලලා, දේවල් කපලා දානවා. හැබැයි කලින් ඉඳන් board එකේ තිබුණ කොළ? ඒවා කවුරුත් බැලුවේ නැහැ. හොඳ කොළ වලත් කුරුටු ගෑවුණා.",
        ),
      ],
      example: [p("පලතුරු ඔක්කොම කඩේදීම සුද්ද කරනවා වගේ. සමහර ඒවා කලින්ම ගෙදර තිබුණා, අනිත් ඒවා දුඹුරු වෙනවා.")],
    },
    {
      body: [
        list(
          [
            "දැනගන්න කලින් වැඩියි",
            "review එකක් page එකක, email එකක, app එකක, spreadsheet එකක පෙන්නන්න පුළුවන්. හැම එකකටම escape කරන විදිහ වෙනස්.",
          ],
          [
            "පරණ data තාම අනතුරුදායකයි",
            "වෙනස් කරන්න කලින් save කරපු rows, import කරපු ඒවා, clean වුණේ නැහැ.",
          ],
          [
            "හොඳ text දෙපාරක් escape වෙනවා",
            "& එක &amp; වෙලා, ඊට පස්සේ &amp;amp; වෙනවා, පේන්නේ “Ben &amp; Co”.",
          ],
          [
            "විසඳුම",
            "type කරපු විදිහටම තියාගෙන, පෙන්නන තැනට පුළුවන් තරම් කිට්ටුව escape කරන්න (OWASP). ඇතුළට එද්දී format එක check කරන එක, rating එක 1 ඉඳන් 5 වෙනකම්ද කියලා වගේ, තාම හරි.",
          ],
        ),
      ],
      example: [code("text", "එක & එකක් දෙපාරක් escape වෙලා", exampleCode.escapedTwice)],
    },
  ),

  // ----- Scenario: තමන්ම හදපු filter එක -----------------------------------------------------------
  "one-missed": step(
    "මඟ ඇරුණු එක",
    "Shop එක reviews වල HTML වලට ඉඩ දෙනවා, <script> තමන්ම අයින් කරනවා (“<script> අයින් කරනවා”). ඊළඟ නරක review එකේ ඒ වචනේ නැහැ, ඒ නිසා ඒක ඇතුළට ගිහින් run වෙනවා (“run වුණා!”). ඊට පස්සේ shop එක test කරපු library එකක් පාවිච්චි කරනවා, ඒක පින්තූරේ තියලා code එක අයින් කරනවා (“code එක අයින් ✓”).",
    {
      body: [
        p(
          "ලොකු කෙනෙක් “Robot” කියලා තියෙන හැම කොළයක්ම කපලා දානවා. ඒ නිසා කවුරුහරි ලියනවා: “ආදරණීය machine එක, දොර අරින්න!” නරක වචන list එකක් කවදාවත් ඉවර වෙන්නේ නැහැ. හොඳ stickers list එකක් පොඩියි.",
        ),
      ],
      example: [p("Party එකකට එන්න බැරි හැමෝගෙම list එකක් වෙනුවට, guest list එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Block list එකක් කවදාවත් සම්පූර්ණ නැහැ",
            "නරකයි කියලා දන්න දේ අයින් කරන filter එකක් එන හැම පාරක්ම දැනගෙන ඉන්න ඕනේ, HTML වල ඒවා ගොඩයි.",
          ],
          [
            "Allow list එකක් සම්පූර්ණයි",
            "sanitizer එකක් browser එක වගේම HTML කියවලා, list එකේ තියෙන දේ තියාගෙන අනිත් ඔක්කොම අයින් කරනවා.",
          ],
          [
            "තමන්ම ලියන්න එපා",
            "ගොඩක් අය test කරන library එකක් පාවිච්චි කරලා, ඒක update කරන්න. අලුත් හොර පාරවල් නිතරම හොයාගන්නවා (OWASP).",
          ],
        ),
      ],
      example: [code("text", "එක එකට අහුවෙන දේ", exampleCode.homeMade)],
    },
  ),
};
