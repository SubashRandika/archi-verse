import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { bothBadges, certificate, exampleCode, twoViews } from "./shared";

/**
 * Secure API Communication module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/secure-api-communication.md (approved 2026-12-08).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: යන පාර -----------------------------------------------------------------------
  postcard: step(
    "Postcard එකක්",
    "Ana ගේ browser එක shop එකෙන් lamp එකේ ගාණ අහනවා, කිසිම ආරක්ෂාවක් නැතුව. Wi-Fi එක request එක ගෙනියනවා, attacker ඒක කියවනවා (“කියවනවා: 8f3a”). උත්තරේ ආපහු එනවා. Attacker ඒක මඟදී මාරු කරනවා (“25 → 99”), Ana ට එන්නේ වැරදි ගාණ (“ගාණ: 99”).",
    {
      body: [
        p(
          "Ana shop එකට postcard එකක් යවනවා: “මම Ana, මගේ රහස් වචනේ Banana. Lamp එක කීයද?” ගොඩක් අත් මාරු වෙලා ඒක යනවා. දඟ තැපැල් මාමා කෙනෙක් ඒක කියවනවා: “ආ, Banana!” උත්තරේ එද්දී, එයා 25 කපලා 99 ලියනවා.",
        ),
      ],
      example: [p("ළමයි දහ දෙනෙක් හරහා කණට කරලා රහසක් කියනවා වගේ. හැමෝටම ඇහෙනවා, අන්තිමට එන්නේ වෙන එකක්.")],
    },
    {
      body: [
        list(
          [
            "HTTP කියන්නේ plain text",
            "මඟ තියෙන හැම machine එකකටම ඒක කියවන්න පුළුවන්: Wi-Fi එකට, provider ට, අතර ඉන්න හැමෝටම.",
          ],
          ["එයාලට මාරු කරන්නත් පුළුවන්", "Ana ගේ browser එකට ඒක දැනෙන්නේ නැහැ."],
          ["Cookie එක කියවන කෙනා Ana", "ඒක expire වෙනකම්."],
          [
            "මේකට කියන්නේ man-in-the-middle attack එකක්",
            "කෙටියෙන් MITM. MDN කියන්නේ “manipulator in the middle” කියලා.",
          ],
          ["Public pages වලටත් ආරක්ෂාව ඕනේ", "ඕනම එකකට script එකක් දාන්න පුළුවන් (OWASP)."],
        ),
      ],
      example: [code("http", "මඟ ඉන්න හැමෝටම මේක කියවන්න පුළුවන්", exampleCode.postcard)],
    },
  ),

  "locked-box": step(
    "Lock කරපු පෙට්ටිය",
    "මුලින් browser එකයි shop එකයි, හැමෝටම පේන්නම, යතුරක් ගැන එකඟ වෙනවා (“යතුර: එකඟයි ✓”). දැන් ඒ request එකම යන්නේ lock කරලා. Attacker ට ආයෙත් copy එකක් එනවා, හැබැයි අරින්න බැහැ (“පේන්නේ: shop.example”). උත්තරේ මාරු වෙන්නේ නැතුව එනවා (“ගාණ: 25 ✓”).",
    {
      body: [
        p(
          "දැන් Ana ටයි shop එකටයි lock එකක් තියෙන පෙට්ටියක් තියෙනවා, යතුර තියෙන්නේ එයාලට විතරයි. තැපැල් මාමා පෙට්ටිය හොලවනවා. ඇතුළ බලන්න බැහැ! එයා ඒක කැඩුවොත්, shop එක ඒක දැකලා විසි කරනවා. එයාට කියවන්න පුළුවන් උඩ තියෙන address එක විතරයි.",
        ),
      ],
      example: [p("පොඩි lock එකක් තියෙන diary එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "HTTPS වල S එක එන්නේ TLS නිසා",
            "ඒකෙන් දේවල් තුනක් වෙනවා (MDN): වෙන කාටවත් කියවන්න බැහැ, හොරෙන් මුකුත් මාරු කරන්න බැහැ, කතා කරන්නේ කාත් එක්කද කියලා ඔයා දන්නවා (පියවර 3).",
          ],
          [
            "හැම connection එකකටම අලුත් යතුරක්",
            "handshake එකේදී දෙපැත්තම public values මාරු කරගෙන, දෙපැත්තම එකම යතුර හදාගන්නවා. අහගෙන විතරක් ඉන්න කෙනෙක්ට ඒක බැහැ.",
          ],
          ["HTTP message එකේ ඔක්කොම ඇතුළේ", "path එක, query එක, headers, cookies, body එක."],
          ["තාම එළියේ", "server එකේ නමයි address එකයි, කොයි වෙලාවේ කොච්චර යවනවද කියන එකයි."],
          ["මාරු කළොත් දැනගන්නවා", "එක bit එකක් මාරු වුණත් connection එක කැඩෙනවා."],
          ["TLS 1.3 පාවිච්චි කරන්න", "1.2 පරණ clients වලට විතරයි. ඊට කලින් ඒවා ඔක්කොම off (OWASP)."],
        ),
      ],
      example: [
        code("text", "පැති දෙකක්", twoViews("Wi-Fi එකට පේන්නේ", "Ana ටයි shop එකටයි විතරක් පේන්නේ")),
      ],
    },
  ),

  "really-the-shop": step(
    "මේ ඇත්තටම shop එකද?",
    "Ana ගේ browser එකට ආයෙත් යතුරක් ගැන එකඟ වෙන්න ඕනේ. හැබැයි මේ පාර shop එක වෙනුවට උත්තර දෙන්නේ attacker (“මම තමයි shop එක!”). Browser එක badge එක බලනවා, ඒක ගෙදර හදපු එකක් (“badge: බොරු”). මුකුත් යවන්න කලින් ඒක නවතිනවා. ඊට පස්සේ ඇත්ත shop එක උත්තර දෙනවා (“badge ✓”), browser එක ඉස්සරහට යනවා (“shop එක තමයි ✓”).",
    {
      body: [
        p(
          "Lock කරපු පෙට්ටියකින් වැඩක් වෙන්නේ අනිත් යතුර හරි කෙනා ළඟ තියෙනවා නම් විතරයි! මනුස්සයෙක් කියනවා: “මම තමයි shop එක. අපි යතුරක් හදාගමු!” Ana කියනවා: “ඔයාගේ badge එක පෙන්නන්න.” ඇත්ත badge එකක නගර සභාවේ මුද්‍රාවක් තියෙනවා. එයාගේ එකේ නැහැ: එයාම පාට කරපු එකක්. “යන්න යන්න!”",
        ),
      ],
      example: [p("දොර අරින්න කලින් police නෝනා කෙනෙක් එයාගේ card එක පෙන්නනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Certificate එකක් තමයි badge එක",
            "ඒකේ තියෙනවා: මේ යතුර shop.example එකේ. Browsers දැනටමත් විශ්වාස කරන certificate authority (CA) එකක් ඒක sign කරලා.",
          ],
          [
            "Browser එක බලන දේවල්",
            "නම, දින, signature එක. ඒකට ගැළපෙන private key එක තියෙනවා කියලා server එකත් ඔප්පු කරන්න ඕනේ.",
          ],
          ["එකක් හරි වැරදි නම්, මුකුත් යවන්නේ නැහැ", "path එක නැහැ, cookie එක නැහැ."],
          [
            "Code එකෙන් මේ check එක off කරන්න එපා",
            "“test කරන්න විතරයි” කියලවත් එපා: rejectUnauthorized: false දැම්මොත් හැම attacker කෙනෙක්ටම එන්න පුළුවන්.",
          ],
          [
            "Lock එකෙන් කියන්නේ “අවංකයි” කියලා නෙවෙයි",
            "මේ ඇත්තටම shop.example කියලා විතරයි. වංචාකාරයින්ටත් certificates ගන්න පුළුවන්.",
          ],
          ["ඒවා නොමිලේ", "Let’s Encrypt වගේ තැනකින්. ගොඩක් hosts ඔයා වෙනුවෙන් ඒක කරනවා (MDN)."],
        ),
      ],
      example: [
        code(
          "text",
          "Badge එකේ තියෙන දේ",
          certificate({
            name: "නම",
            valid: "වලංගුයි",
            key: "Key එක",
            signed: "විශ්වාස CA එකක් sign කරලා",
          }),
        ),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 2: හැමදාම lock කරලා --------------------------------------------------------------
  "always-the-box": step(
    "හැමදාම පෙට්ටිය",
    "Ana shop එකේ address එක “https” නැතුව type කරනවා, ඒ නිසා browser එක පටන් ගන්නේ postcard එකකින් (“http://”). Shop එක කියනවා: පෙට්ටියත් අරන් එන්න. නීතියකුත් දානවා (“HTTPS විතරයි, අවුරුද්දක්”). Browser එක ඒක මතක තියාගන්නවා (“මතකයි: HTTPS”). ඊළඟ පාර කෙලින්ම පෙට්ටිය ගන්නවා (“කියවන්න බැහැ”).",
    {
      body: [
        p(
          "සමහර වෙලාවට Ana ට පෙට්ටිය අමතක වෙලා postcard එකක් ලියන්න පටන් ගන්නවා. ඒ නිසා shop එක කියනවා: “Ana, මුළු අවුරුද්දෙම පෙට්ටිය ගන්නකෝ!” අම්මා fridge එකේ කොළයක් අලවනවා. දැන් ඉතින් Ana ට අමතක වෙන්නේ නැහැ.",
        ),
      ],
      example: [p("Seat belt එක දානකම් යන්නේ නැති car එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Redirect එකක් විතරක් මදි",
            "පළවෙනි request එක දැනටමත් ඇරිලා ගිහින්, attacker කෙනෙක්ට redirect එක නවත්තන්නත් පුළුවන් (MDN).",
          ],
          [
            "නීතිය තමයි HSTS",
            "Strict-Transport-Security: max-age=31536000. ඊට පස්සේ browser එක තමන්ම http: එක https: කරනවා. ගණන් ගන්නේ HTTPS එකෙන් ආවොත් විතරයි.",
          ],
          ["“කමක් නැහැ, යමු” කියන්නත් බැහැ", "certificate එකක් වැරදි නම් (MDN)."],
          [
            "API එකක් redirect කරන්න හොඳ නැහැ, බැහැ කියන්න ඕනේ (OWASP)",
            "නැත්නම් client එක token එක ඇරලා යවලා ඉවරයි, කවුරුත් දැනගන්නේ නැහැ.",
          ],
          [
            "Mixed content බැහැ",
            "secure page එකකට HTTP වලින් scripts, data ගේන්න browsers ඉඩ දෙන්නේ නැහැ.",
          ],
          ["Secure cookies", "HTTPS නැත්නම් ඒවා ගෙදර (cookie module එක)."],
        ),
      ],
      example: [code("http", "මුලින් redirect එකක්, ඊට පස්සේ නීතිය", exampleCode.alwaysTheBox)],
    },
  ),

  "behind-the-door": step(
    "ඉස්සරහ දොරෙන් එහා",
    "Lock කරපු request එකක් gateway එකට එනවා, ඒක අරින්නේ එතන (“මෙතන අරිනවා”). එතනින් Orders service එකට යන්නේ ඇරලා (“මෙතන lock නැහැ”). ඊට පස්සේ shop එක ඇතුළෙත් locks දානවා. Gateway එක badge එකක් ගේනවා (“badge එක පෙන්නනවා”), Orders service එක ඒක බලනවා (“check කළා ✓”).",
    {
      body: [
        p(
          "Shop එකේ ඉස්සරහ දොර ළඟදී පෙට්ටිය අරිනවා. ඊට පස්සේ ලියුම ලොකු ලොකු building එකක් මැදින් ගෙනියනවා, එතන වැඩ කරන හැමෝටම ඒක කියවන්න පුළුවන්! ඒ නිසා එයාලා ඇතුළෙත් පෙට්ටි ගන්නවා. දෙන්නම badge එක පෙන්නන්න ඕනේ: පෙට්ටිය ගේන කෙනයි, ගන්න කෙනයි.",
        ),
      ],
      example: [p("ඉස්පිරිතාලයක් වගේ. ඉස්සරහ දොරටත් card එකක් ඕනේ, බෙහෙත් අල්මාරියටත් ඕනේ.")],
    },
    {
      body: [
        list(
          [
            "TLS ඉවර වෙන්නේ අරින තැනින්",
            "gateway එකේ, load balancer එකේ, නැත්නම් CDN එකේ. ඒක කරගෙන යන කෙනාට ඔක්කොම කියවන්න පුළුවන්.",
          ],
          [
            "එතනින් එහා ගොඩක් වෙලාවට ආරක්ෂාවක් නැහැ",
            "attacker කෙනෙක් ඇතුළට ආවොත් ඔක්කොම අහගෙන ඉන්න පුළුවන්. ඒ නිසා ආයෙත් encrypt කරන්න.",
          ],
          [
            "Mutual TLS (mTLS)",
            "call කරන කෙනත් certificate එකක් පෙන්නනවා. එතකොට Orders service එක උත්තර දෙන්නේ දන්න අයට විතරයි.",
          ],
          [
            "Service mesh එකක් ඒක ඔයා වෙනුවෙන් කරනවා",
            "අලුත් certificates එක්කම (API Gateway module එක).",
          ],
          ["Browsers වල අඩුයි (MDN)", "එන හැම කෙනෙක්ටම certificate එකක් ඕන වෙනවා."],
          [
            "ඒකෙන් ඔප්පු වෙන්නේ call කරන service එක, කා වෙනුවෙන්ද කියලා නෙවෙයි",
            "Ana ගේ token එක තාම යවන්නත් check කරන්නත් ඕනේ.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Badge එක පෙන්නන්නේ කවුද?",
          bothBadges("shop එක certificate එක පෙන්නනවා", "දෙන්නම certificate පෙන්නනවා"),
        ),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 3: Lock එකට බැරි දේ --------------------------------------------------------------
  "not-on-the-slip": step(
    "කොළ කෑල්ලේ ලියන්න එපා",
    "Ana ගේ request එක lock කරලා, පරිස්සමට එනවා. හැබැයි රහස තියෙන්නේ address එකේ, gateway එක හැම address එකක්ම log එකේ ලියනවා (“log: ?token=8f3a”). ඊට පස්සේ රහස header එකකට දානවා. දැන් log එකෙන් කරදරයක් නැහැ (“log: /orders”), Ana ට orders එනවා (“orders ✓”).",
    {
      body: [
        p(
          "හැම පෙට්ටියකම පොඩි කොළ කෑල්ලක් තියෙනවා: “මේ මොකක් ගැනද?” ගණන් කරන්න ඕන නිසා shop එක ඒවා ඔක්කොම බිත්තියේ ගහනවා. Ana එයාගේ රහස් වචනේ ලිව්වේ කොළ කෑල්ලේ! දැන් ඒක බිත්තියේ, එන හැමෝටම කියවන්න පුළුවන්.",
        ),
      ],
      example: [p("Bank card එකේම PIN එක ලියනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "TLS ආරක්ෂා කරන්නේ පාර, දෙපැත්ත නෙවෙයි",
            "address එකක් යන පාරේදී encrypt වෙලා, ඊට පස්සේ තියාගන්නවා: server logs වල, browser history එකේ, monitoring tools වල.",
          ],
          [
            "ඒ නිසා URLs වල passwords, tokens, API keys දාන්න එපා (OWASP)",
            "header එකක් හෝ body එක පාවිච්චි කරන්න.",
          ],
          ["පෞද්ගලික උත්තර", "කිසිම cache එකක් තියාගන්නේ නැති වෙන්න Cache-Control: no-store (OWASP)."],
          ["Errors", "එළියට කියන්නේ ටිකයි. Stack traces එපා (OWASP)."],
          ["ඔයාගේම logs", "cookies, Authorization headers දාන්න එපා."],
        ),
      ],
      example: [code("text", "Token එක යන තැන", exampleCode.notOnTheSlip)],
    },
  ),

  "check-inside": step(
    "ඇතුළේ තියෙන දේ බලන්න",
    "දැන් attacker ත් හැමෝම වගේ HTTPS පාවිච්චි කරනවා (“මේකත් lock ✓”). එයාගේ order එක පරිස්සමට එනවා: lamps ඍණ පහක්. Orders service එක කියපු දේම කරනවා (“−5 lamps: 125ක් දෙනවා!”). ඊට පස්සේ shop එක check එකක් දානවා. ඒ order එකම ආයෙත් එනවා, බැහැ කියනවා (“1 ඉඳන් 10ට විතරයි”).",
    {
      body: [
        p(
          "පෙට්ටියක් එනවා. Lock එක හරි. ඇතුළේ ලියුමක්: “මට lamps ඍණ පහක් ඕනේ, ඒ නිසා ඔයාලා මට සල්ලි දෙන්න!” Lock එක හොඳ වුණා කියලා ලියුම තේරුමක් ඇති එකක් වෙන්නේ නැහැ. ඒ නිසා shop එක මුකුත් කරන්න කලින් හැම ලියුමක්ම කියවනවා.",
        ),
      ],
      example: [p("Plane එකට ticket එකක් තියෙනවා. ඒත් ඔයාගේ bag එක check කරනවා.")],
    },
    {
      body: [
        list(
          ["Attackers ලටත් HTTPS තියෙනවා", "එයාලගේ request එකත් ඒ විදිහටම ආරක්ෂා කරනවා."],
          [
            "Form එකේ checks තියෙන්නේ පහසුවට විතරයි",
            "ඕනම කෙනෙක්ට ඒක නැතුව API එක call කරන්න පුළුවන්. Server Actions වලටත් එහෙමයි (Next.js).",
          ],
          [
            "Server එකේ check කරන්න",
            "type, length, range, format, අනිත් ඔක්කොම ප්‍රතික්ෂේප කරන්න (OWASP). Zod වගේ schema එකකින් පේළි කීපයකින් ඒක කරන්න පුළුවන්.",
          ],
          [
            "බලාපොරොත්තු වෙන fields විතරක් ගන්න",
            "එන හැමදේම save කළොත්, කවුරුහරි තමන්ගෙම ගාණකුත් එවනවා (OWASP: mass assignment).",
          ],
          ["සීමා දාන්න", "ලොකු වැඩි නම් 413, format එක වැරදි නම් 415."],
        ),
      ],
      example: [code("text", "Order එකකට schema එකක්", exampleCode.checkInside)],
    },
  ),

  "only-what-you-need": step(
    "ඕන දේ විතරයි",
    "Ana එයාගේ order එක, අංක 1042, ඉල්ලනවා, ලැබෙනවා (“order 1042 ✓”). ඊට පස්සේ 1043 try කරනවා. Orders service එක බලන්නේ එයා sign in වෙලාද කියලා විතරයි, ඒ නිසා ඒකත් යවනවා (“Ben ගේ order එක!”). දැන් ඒක කාගෙද කියලත් බලනවා (“Ana ගේ ඒවා විතරයි”), එයාට මුකුත් එන්නේ නැහැ (“404: මුකුත් නැහැ”).",
    {
      body: [
        p(
          "Ana එයාගේ පාර්සලේ, අංක 42, ගන්නවා. ඊට පස්සේ හිතෙනවා: “43 මොකක්ද?” හැබැයි ඒක Ben ගේ! කඩේ මාමා Ana ව දන්නවා කියලා මදි. පාර්සලේ තියෙන්නේ කාගෙ නමද කියලා එයා බලන්න ඕනේ.",
        ),
      ],
      example: [p("Bags තියන තැනකින් ඔයාට දෙන්නේ ඔයාගේම bag එක විතරයි වගේ.")],
    },
    {
      body: [
        list(
          [
            "OWASP එකේ API risks list එකේ අංක 1",
            "broken object level authorization (BOLA). ඔයා sign in වෙලා, function එක පාවිච්චි කරන්නත් පුළුවන්, හැබැයි මේ order එකට බැහැ.",
          ],
          ["Record එකම check කරන්න", "එළියෙන් ID එකක් ගන්න හැම function එකකම."],
          ["අනුමාන කරන්න බැරි IDs", "හොඳ අමතර දෙයක්, ඒත් check එක වෙනුවට නෙවෙයි."],
          [
            "Page එකේ පෙන්නන දේ විතරක් යවන්න",
            "මුළු record එකම නෙවෙයි, fields එකින් එක තෝරන්න (OWASP, API3).",
          ],
          [
            "Next.js වල",
            "server එකේ විතරක් run වෙන, හැම පාරම check කරන, පොඩි objects දෙන data access layer එකක්.",
          ],
          ["Machines වලටත් least privilege", "හැම service එකකටම පුළුවන් ඕන දේ විතරයි."],
        ),
      ],
      example: [code("text", "මේ කාගේ order එකද?", exampleCode.onlyWhatYouNeed)],
    },
  ),

  // ----- Scenario: පළවෙනිම visit එක ------------------------------------------------------------------
  "before-the-rule": step(
    "Shop එකට කියන්න කලින්",
    "Ana කවදාවත් මේ shop එකට ගිහින් නැහැ, ඒ නිසා browser එක නීතිය දන්නේ නැහැ. ඒක පටන් ගන්නේ postcard එකකින් (“http://”). “පෙට්ටියත් අරන් එන්න” කියන එක attacker ඉස්සරහට දෙන්නේ නැහැ. එයා shop එකත් එක්ක කතා කරන්නේ පෙට්ටියෙන්, Ana එක්ක නැතුව (“මැද ඉන්නවා”). Ana sign in වෙනවා, attacker ඒක කියවනවා (“password: කියෙව්වා!”). Shop එක browsers ඇතුළේම තියෙන list එකකට එකතු වෙනවා (“list එකේ ✓”). දැන් පළවෙනි පාරත් පෙට්ටියෙන් (“කියවන්න බැහැ”).",
    {
      body: [
        p(
          "Fridge එකේ අම්මාගේ කොළේ තියෙනවා: හැමදාම පෙට්ටිය ගන්න. හැබැයි මේ Ana මේ shop එකට ලියන පළවෙනි ලියුම, ඒ නිසා තාම කොළයක් නැහැ! තැපැල් මාමා මුකුත් නොකියා කියවනවා. ඒ නිසා හැම ගෙදරකම ලොකු පොතක් තියෙනවා, හැමදාම පෙට්ටිය ඕන shops ඔක්කොගෙම නම් එක්ක.",
        ),
      ],
      example: [p("Swimming pool එකේ නීති කියන්නේ ඇතුළු වෙද්දී, ලිස්සලා වැටුණට පස්සේ නෙවෙයි වගේ.")],
    },
    {
      body: [
        list(
          ["මේකට කියන්නේ SSL stripping", "HSTS වැඩ කරන්නේ පළවෙනි secure visit එකට පස්සේ."],
          ["Preload list එක browsers ඇතුළේම තියෙනවා", "ඒ නිසා ඊට කලිනුත් වැඩ (MDN)."],
          ["ඒකට ඕන දේ", "preload, includeSubDomains, අඩුම අවුරුද්දක්."],
          ["මුලින් හිතන්න", "subdomains ඔක්කොටම HTTPS ඕනේ, ආපහු හරවන්න අමාරුයි."],
          ["දැන් මේක අඩුයි", "ගොඩක් browsers දැන් මුලින්ම HTTPS try කරනවා."],
        ),
      ],
      example: [code("http", "List එකට ලෑස්තියි", exampleCode.firstVisit)],
    },
  ),

  // ----- Scenario: ජනේලේ එල්ලපු යතුර -----------------------------------------------------------------
  "everyone-can-read": step(
    "හැමෝටම කියවන්න පුළුවන්",
    "Orders service එක call කරන්න shop එකේ page එකට රහස් key එකක් ඕනේ, ඒ නිසා කවුරුහරි ඒක page එකේ code එකට දානවා (“key එක code එකේ”). Attacker ඕනම කෙනෙක් වගේ page එක open කරලා, ඒක හොයාගන්නවා (“key එක හම්බවුණා!”). ඒකෙන් හැම order එකක්ම ගන්නවා (“orders ඔක්කොම!”). Shop එක key එක cancel කරලා, අලුත් එක server එකේ තියාගන්නවා (“key එක මෙතන”). පරණ එක දැන් වැඩ නැහැ (“පරණ key: 401”).",
    {
      body: [
        p(
          "උදව්කාරයාට ඉක්මනට හොයාගන්න, කඩේ මාමා ගබඩාවේ යතුර කඩේ ජනේලේ එල්ලනවා. මොන තරම් හොඳ අදහසක්ද! හැබැයි පාරේ යන හැමෝටමත් ඒක පේනවා.",
        ),
      ],
      example: [p("ගෙදර යතුර පාපිස්ස යට හංගනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Browser එකකට යවන හැමදේම public",
            "minify කළාට හැංගෙන්නේ නැහැ. HTTPS වලිනුත් වැඩක් නැහැ, මොකද පාරේ අන්තිමට ඉන්නේ බලන්න එන කෙනාම.",
          ],
          ["NEXT_PUBLIC_", "Next.js වල, මෙහෙම පටන් ගන්න හැම variable එකක්ම page එකේ code එකට ලියනවා."],
          [
            "විසඳුම",
            'browser එක ඔයාගේම server එක call කරන්න දෙන්න, key එක දාන්නේ ඒක. import "server-only" දැම්මම, එහෙම code එකක් browser එකට ගියොත් build එක fail වෙනවා.',
          ],
          ["Key එකක් එළියට ගියා නම්", "මුලින් cancel කරන්න, ඊට පස්සේ පිළිවෙල කරන්න."],
          ["සමහර keys public වෙන්නමයි තියෙන්නේ", "ඒවාට පුළුවන් දේ සීමා කරන්න."],
        ),
      ],
      example: [code("text", ".env එකේ පේළි දෙකක්", exampleCode.keyInWindow)],
    },
  ),
};
