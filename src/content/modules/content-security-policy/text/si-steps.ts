import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, marks } from "./shared";

/**
 * Content Security Policy module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/content-security-policy.md (approved 2026-12-08).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Guest list එක ----------------------------------------------------------------
  everyone: step(
    "හැමෝම ඇතුළට එනවා",
    "Ana lamp එකේ page එක open කරනවා. Browser එක helper site එකෙන් chat box එක ගේනවා (“chat: run වෙනවා”), ඊට පස්සේ attacker ගේ site එකෙන් නරක script එකත් ගේනවා (“නරක script එක run වුණා!”). Browser එකට ඒ ඔක්කොම එක වගේ.",
    {
      body: [
        p(
          "Ana ගේ birthday party එක, දොර හොඳටම ඇරලා. එයාගේ යාළුවෝ එනවා. Magician එනවා. කවුරුත් invite නොකරපු දඟ ළමයෙකුත් ඇවිත් cake එක කනවා. දොර ළඟ ඉන්න මාමා කවුද කවුද කියලා දන්නේ නැහැ.",
        ),
      ],
      example: [p("Gate එකක් නැති school එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Page එකක තියෙන හැම script එකක්ම browser එක run කරනවා",
            "shop එක දාන්න හිතපු ඒවා මොනවද කියලා ඒකට දැනගන්න බැහැ.",
          ],
          [
            "නරක එක ඇතුළට ආවේ bug එකකින්",
            "escape නොකරපු text එකකින් (XSS module එක). දැන් ඒකට shop එකේම code එකට තියෙන අයිති තියෙනවා.",
          ],
          ["Content Security Policy (CSP) එකක් කරන දේ", "browser එකට වෙනස කියනවා."],
          [
            "ඒක දෙවෙනි lock එකක්",
            "bug එක නැති වෙන්නේ නැහැ, හැබැයි පාවිච්චි කරන එක ගොඩක් අමාරු වෙනවා (OWASP). මුලින්ම escape කරන්න.",
          ],
        ),
      ],
      example: [code("text", "එක page එකක scripts තුනක්", exampleCode.everyone)],
    },
  ),

  "the-list": step(
    "List එක",
    "දැන් shop එක page එකත් එක්ක list එකක් යවනවා (“list: shop + helper”). Shop එකේ script එකයි chat box එකයි run වෙනවා (“chat: run වෙනවා”). නරක script එක ගේන්න browser එක යන්නෙවත් නැහැ (“list එකේ නැහැ”).",
    {
      body: [
        p(
          "Ana ගේ අම්මා guest list එකක් ලියලා දොර ළඟ මාමාට දෙනවා. “Ana ගේ යාළුවෝ, magician. වෙන කවුරුත් නැහැ!” දඟ ළමයා දොර ළඟට එනවා. මාමා list එක බලනවා: “Sorry, ඔයා මේකේ නැහැනේ.”",
        ),
      ],
      example: [p("Montessori එකෙන් ඔයාව ගන්න එන්න පුළුවන් අයගේ list එක වගේ.")],
    },
    {
      body: [
        list(
          [
            "ඒක response header එකක්",
            "හැම නීතියක්ම (directive) මොන වගේ දෙයක්ද, කොහෙන් එන්න පුළුවන්ද කියලා කියනවා.",
          ],
          [
            "script-src 'self' https://helper.example",
            "මේකෙන් shop එකේම origin එකෙනුයි helper ගෙනුයි එන scripts වලට ඉඩ දෙනවා.",
          ],
          [
            "Inline code ත් බැහැ",
            "script-src එකක් තියෙනවා නම්, page එක ඇතුළේම තියෙන code, onclick සහ onerror code, javascript: links, eval() browser එක ගන්නේ නැහැ. වැදගත්ම දේ ඒක, මොකද නරක code නිතරම එන පාරවල් වලින් එකක් (MDN).",
          ],
          ["හැම response එකක් එක්කම යවන්න", "home page එකත් එක්ක විතරක් නෙවෙයි (OWASP, MDN)."],
        ),
      ],
      example: [code("http", "තැන් දෙකකින් scripts", exampleCode.theList)],
    },
  ),

  "more-than-scripts": step(
    "Scripts විතරක් නෙවෙයි",
    "නරක script එකක් කොහොමහරි run වුණා කියමු (“එකක් ඇතුළට ආවා”). ඒක කියවපු දේ attacker ගේ site එකට යවන්න හදනවා. Browser එක ඒක නවත්තනවා (“එතනට යවන්න බැහැ”). Helper site එකෙන් පින්තූරයක් ගේන එක හරි (“පින්තූරේ: පුළුවන්”).",
    {
      body: [
        p(
          "ගෙදරින් එළියට ගෙනියන්න පුළුවන් මොනවද කියලත් list එකේ තියෙනවා. යාළුවන්ට balloon එකක් ගෙනියන්න පුළුවන්. හැබැයි තෑගි මෙතනම! දොර ළඟ මාමා හැම bag එකක්ම බලනවා.",
        ),
      ],
      example: [p("Library එකක් වගේ. ඇතුළට එන්න පුළුවන්, පොතක් ගෙනිච්චොත් දොර ළඟදී beep ගානවා.")],
    },
    {
      body: [
        list(
          [
            "හැම වර්ගයකටම directive එකක්",
            "img-src (පින්තූර), style-src, font-src, frame-src, fetch() වලට යවන්න පුළුවන් තැන් වලට connect-src.",
          ],
          [
            "ඔයා නොදාන ඒවාට default-src",
            "හැබැයි ඔක්කොටම නෙවෙයි: base-uri, form-action, frame-ancestors වලට වෙනම පේළියක් ඕනේ.",
          ],
          [
            "වියදමක් නැති පේළි තුනක්",
            "object-src 'none' (plug-ins නැහැ), base-uri 'none' (scripts එන තැන කාටවත් මාරු කරන්න බැහැ), form-action 'self' (forms යන්නේ ගෙදරට).",
          ],
          [
            "Data ඇතුළේ තියාගන්න මේක විතරක් විශ්වාස කරන්න එපා",
            "run වෙන script එකකට වෙන පාරක් හොයාගන්න පුළුවන්. වඩා වැදගත් run වෙන්න නොදෙන එක.",
          ],
          [
            "frame-ancestors",
            "ඔයාගේ page එක frame එකක පෙන්නන්න පුළුවන් කාටද කියනවා (Clickjacking module එක).",
          ],
        ),
      ],
      example: [code("http", "ටිකක් දිග list එකක්", exampleCode.moreThanScripts)],
    },
  ),

  // ----- පරිච්ඡේදය 2: List එකේ ඉන්නේ කවුද? ---------------------------------------------------------
  addresses: step(
    "Addresses මදි",
    "List එක කලින් එකමයි (“list: shop + helper”). හැබැයි මේ පාර attacker ගේ review එක පෙන්නන්නේ helper site එකේ script එකක්, එතනට ඕනම කෙනෙක්ට upload කරන්න පුළුවන්. Address එකට ඉඩ තියෙනවා (“address එක list එකේ”), ඒ නිසා browser එක ඒක ගේනවා, ඒක run වෙනවා (“නරක script එක run වුණා!”).",
    {
      body: [
        p(
          "List එකේ තියෙනවා: “කන්ද පාරේ ඉන්න හැමෝටම එන්න පුළුවන්.” Ana ගේ යාළුවා ඉන්නේ එහෙ, ඒ නිසා හොඳයි. හැබැයි දඟ ළමයා ඉන්නෙත් එහෙ! දොර ළඟ මාමා බලන්නේ පාරේ නම විතරයි.",
        ),
      ],
      example: [p("School bus එකෙන් එන හැමෝටම ඇතුළට එන්න දෙනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Address එකෙන් කියන්නේ script එක තියෙන තැන, කරන දේ නෙවෙයි",
            "public script library එකක් වගේ, ඒ server එකට ඕනම කෙනෙක්ට upload කරන්න පුළුවන් නම්, attacker ටත් පුළුවන්.",
          ],
          [
            "මේ lists ලොකු වෙනවා",
            "එක analytics service එකකට විතරක් addresses 187ක් ඕන වුණා කියලා MDN කියනවා.",
          ],
          [
            "ගොඩක් ඒවා මඟ අරින්න පුළුවන් (web.dev)",
            "ඒ නිසා MDN, OWASP, web.dev තුනම කියන්නේ strict CSP එකක් දාන්න කියලා: address එක නෙවෙයි, script එකම ලකුණු කරන්න.",
          ],
          ["පින්තූර සහ fonts වලට addresses හොඳයි", "ඒවාට මුකුත් run කරන්න බැහැ."],
        ),
      ],
      example: [code("text", "මේ list එකෙන් ඇතුළට එන දේ", exampleCode.addresses)],
    },
  ),

  wristband: step(
    "හැම පාරම අලුත් wristband එකක්",
    "Shop එක රහස් වචනයක් හදලා, තමන්ගේ scripts වලට දාලා, browser එකට කියනවා (“wristband: 4Xb2”). ලකුණු කරපු scripts run වෙනවා (“chat: run වෙනවා”). නරක script එකට ලකුණක් නැහැ, ඒ නිසා එළියේ (“wristband නැහැ”). Ana page එක ආයෙත් open කරනවා, වචනේ අලුත් එකක් (“wristband: 9Km7”).",
    {
      body: [
        p(
          "දැන් list එකක් නැහැ. හැම guest කෙනෙක්ටම Ana ගේ අම්මා wristband එකක් දෙනවා, දොර ළඟ මාමා ඒකේ පාට බලනවා. අද නිල්. හෙට කොළ, ඒ නිසා පරණ එකක් පාවිච්චි කරන්න බැහැ. දඟ ළමයාට එකක් නැහැ.",
        ),
      ],
      example: [p("Swimming pool එකක දෙන wristband එක වගේ. හැමදාම වෙනස් පාටක්.")],
    },
    {
      body: [
        list(
          [
            "Nonce එකක් කියන්නේ random වචනයක්",
            "හැම response එකකටම අලුත්. ඒක header එකේ තියෙනවා, shop එකේම template එක ලියන හැම script එකකම තියෙනවා. දෙක ගැළපෙනවා නම් script එක run වෙනවා.",
          ],
          [
            "Attacker ට ඒක අනුමාන කරන්න බැහැ",
            "review එක ලිව්වේ වචනේ හැදෙන්න කලින්. අඩුම random bits 128ක් පාවිච්චි කරන්න (web.dev).",
          ],
          [
            "ඔයාගේම inline scripts වලටත් වැඩ",
            "හැබැයි onclick code වලට නැහැ: addEventListener පාවිච්චි කරන්න.",
          ],
          [
            "Template එකට දාන්න දෙන්න",
            "හැම script tag එකකටම වචනේ දාන program එකක්, attacker ගේ එකටත් ඒක දානවා (OWASP).",
          ],
          ["හැම visit එකකටම හදන page එකක් ඕනේ", "කලින් හදපු pages වලට hash එකක් තියෙනවා (පියවර 8)."],
        ),
      ],
      example: [code("http", "එකම වචනේ දෙපාරක්", exampleCode.wristband)],
    },
  ),

  "bring-guests": step(
    "Guests ගේන guests",
    "Chat box එක run වෙලා, දෙවෙනි script එකක් ගේන්න හදනවා. ඒකට wristband එකක් නැහැ (“2වෙනි script: නැවැත්තුවා”), ඒ නිසා chat එක වැඩ නැහැ. Shop එක policy එකට එක වචනයක් දානවා (“guests ලට guests ගේන්න පුළුවන්”). දැන් දෙවෙනි script එක run වෙනවා (“chat: වැඩ ✓”), නරක එක තාම නැහැ (“wristband නැහැ”).",
    {
      body: [
        p(
          "Magician ට wristband එකක් තියෙනවා. හැබැයි එයාගේ හාවාට නැහැ! දොර ළඟ මාමා හාවා නවත්තනවා, magic show එක නැහැ. ඒ නිසා Ana ගේ අම්මා කියනවා: “Wristband එකක් තියෙන අයට තමන්ගේ උදව්කාරයෝ ගේන්න පුළුවන්.” හාවා ඇතුළේ. කවුරුත් ගේන්නේ නැති දඟ ළමයා තාම එළියේ.",
        ),
      ],
      example: [p("තව කෙනෙක්ව ඇතුළට ගන්න, key card එකක් තියෙන plumber කෙනෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "'strict-dynamic' විශ්වාසය ඉස්සරහට දෙනවා",
            "හරි nonce එක තියෙන script එකකට තව scripts ගේන්න පුළුවන්.",
          ],
          [
            "Address lists off වෙනවා",
            "'self', hosts, 'unsafe-inline' එතකොට script-src එකේ ගණන් ගන්නේ නැහැ (MDN).",
          ],
          [
            "වාසියක් සහ අවාසියක් (MDN)",
            "විශ්වාස කරන script එකක් අනිත් අයගේ text වලින් script addresses හදනවා නම්, attacker ඇතුළේ. ඒ නිසා විශ්වාස scripts විතරක් invite කරන්න.",
          ],
          ["Browser support", "අලුත් browsers ඔක්කොම ඒක දන්නවා (web.dev)."],
        ),
      ],
      example: [code("http", "Strict policy එකක්", exampleCode.bringGuests)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත app එකක ----------------------------------------------------------------
  "try-first": step(
    "මුලින් try කරලා බලන්න",
    "Shop එක අලුත් policy එක test එකක් විදිහට යවනවා (“test: නවත්තන්නේ නැහැ”). ඔක්කොම තාම run වෙනවා, නවත්තන්න තිබුණ දේ browser එක shop එකට ලියලා යවනවා (“නවත්තනවා: chat”). Shop එකට chat box එක අමතක වෙලා. Policy එක හදලා on කරනවා (“දැන් ඇත්තටම ✓”). Chat box එක run වෙනවා, නරක script එක නැහැ (“wristband නැහැ”).",
    {
      body: [
        p(
          "Party එකට කලින් practice කරනවා. දොර ළඟ මාමා කාවවත් නවත්තන්නේ නැහැ. නවත්තන්න තිබුණ අය ලියාගන්නවා විතරයි. Ana ගේ අම්මා ඒක කියවනවා: “අනේ, ආච්චි! මට ආච්චිව අමතක වුණානේ.” ආච්චිට wristband එකක් දෙනවා. දැන් party එක පටන් ගන්න පුළුවන්.",
        ),
      ],
      example: [p("Fire drill එකක් වගේ. ගින්නක් නැහැ, හැබැයි හිරවෙන දොර මොකක්ද කියලා හොයාගන්නවා.")],
    },
    {
      body: [
        list(
          [
            "Content-Security-Policy-Report-Only",
            "මේ header එක report කරනවා විතරයි, මුකුත් block කරන්නේ නැහැ. ඒ නිසා ආරක්ෂාවකුත් නැහැ: test එක අතරේ නරක script එක තාම run වෙනවා.",
          ],
          [
            "Reports යන්නේ කොහෙටද?",
            "report-to එකෙන් address එකක් දෙන්න, ඒක තාම දන්නේ නැති browsers වලට පරණ report-uri එකත් දාන්න.",
          ],
          ["අනවශ්‍ය reports ත් එනවා", "browser extensions නිසාත් reports එනවා (web.dev)."],
          [
            "Headers දෙකම යවන්න පුළුවන්",
            "on වෙලා තියෙන ලිහිල් policy එකක්, test කරන තද policy එකක් (OWASP).",
          ],
          ["අන්තිමට check කරන්න", "CSP Evaluator හෝ Lighthouse වලින්."],
        ),
      ],
      example: [code("http", "Test කරන policy එකක්", exampleCode.tryFirst)],
    },
  ),

  "next-app": step(
    "Next.js app එකකදී",
    "මුලින් හැම visit එකකටම හදන page එකක්. Shop එක අලුත් nonce එකක් හදනවා (“දැන් හැදුවා: nonce”), ඒක ගැළපෙනවා (“nonce හරි ✓”). ඊට පස්සේ හැමෝටම එකම, කලින් හදපු page එකක්. ඒකට අලුත් nonce එකක් දාන්න බැහැ, ඒ නිසා shop එක fingerprints යවනවා (“කලින් හදපු: hash”), ඒවා ගැළපෙනවා (“hash හරි ✓”). නරක script එකේ fingerprint එක නැහැ (“ගැළපෙන්නේ නැහැ”).",
    {
      body: [
        p(
          "පොඩි party එකකදී Ana ගේ අම්මා හැම guest කෙනෙක්ටම wristband එකක් බඳිනවා. ලොකු party එකකදී ඒකට වෙලාවක් නැහැ. ඒ නිසා guests ලාගේ photos දොර ළඟ මාමාට දෙනවා. එයා හැම මූණක්ම බලනවා: “ඔව්, ඔයාව දන්නවා. එන්න!”",
        ),
      ],
      example: [p("ඔයාගේ නම තියෙන ticket එකක්, නැත්නම් ඔයාගේ මූණ දන්න guard කෙනෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Nonce",
            "proxy.ts එකේ හදන්න. Next.js ඒක header එකෙන් කියවලා තමන්ගේ scripts වලට දානවා. මිල: හැම page එකක්ම visit එකක් ගානේ render කරන්න ඕනේ, ඒ නිසා static pages නැහැ, ISR නැහැ, සාමාන්‍යයෙන් CDN cache එකකුත් නැහැ.",
          ],
          [
            "Hash",
            "script එකේ ඇතුළේ තියෙන දේ fingerprint එකක්. වෙනස් වෙන්නේ නැති නිසා static pages වලට හොඳයි. හැබැයි script එකේ එක අකුරක් මාරු වුණොත් hash එකත් මාරු වෙනවා.",
          ],
          [
            "Next.js එකට fingerprints ලියන්න පුළුවන්",
            "experimental.sri එකෙන්, හැබැයි නමේ තියෙනවා වගේ ඒක තාම experimental.",
          ],
          [
            "Examples පරිස්සමට කියවන්න",
            "Next.js guide එකේ nonces නැති example එක 'unsafe-inline' වලට ඉඩ දෙනවා. ඒක පටන් ගැන්මක්, හැබැයි inject කරපු inline code නවත්තන්නේ නැහැ.",
          ],
          ["මේ app එකත් උදාහරණයක්", "archi-verse static, inline scripts ත් තියෙනවා, ඒ නිසා hashes ඕනේ."],
        ),
      ],
      example: [
        code("text", "කොයි page එකටද කොයි ලකුණද?", marks("හැම visit එකකටම හදන", "කලින් හදපු, cache කරපු")),
      ],
    },
  ),

  // ----- Scenario: ඉක්මන් විසඳුම --------------------------------------------------------------------
  "just-make-it-work": step(
    "කොහොමහරි වැඩ කළොත් ඇති",
    "Chat box එකේ පොඩි inline code එකක් තියෙනවා, list එක ඒකට ඉඩ දෙන්නේ නැහැ (“chat: කැඩිලා”). කවුරුහරි හොයලා බලලා 'unsafe-inline' දානවා (“inline: ඔක්කොම පුළුවන්”). Chat එක වැඩ (“chat: වැඩ ✓”). නරක review එකක inline code එකත් වැඩ (“නරක code එක run වුණා!”).",
    {
      body: [
        p(
          "Clown කෙනෙක්ව දොර ළඟදී නැවැත්තුවා. “එයා costume එකක් ඇඳගෙනනේ, කමක් නැහැ,” තාත්තා කියනවා. “Costume එකක් ඇඳපු හැමෝටම එන්න දෙන්න!” දඟ ළමයා ඇඳගෙන ඉන්නේ මොකක්ද කියලා හිතන්නකෝ.",
        ),
      ],
      example: [p("උයද්දී beep ගානවා කියලා smoke alarm එකේ battery එක ගලවනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "'unsafe-inline' දෙකටම ඉඩ දෙනවා",
            "chat එකේ inline code එකයි attacker ගේ එකයි වෙන් කරගන්න browser එකට බැහැ. CSP එකක් තියෙන එකේ තේරුම ගොඩක් දුරට නැති වෙනවා කියලා MDN කියනවා.",
          ],
          ["විසඳුම", "ඒ script එකට විතරක් nonce එකක් හෝ hash එකක් දෙන්න, නැත්නම් file එකකට දාන්න."],
          [
            "Nonce එකකුත් හෝ hash එකකුත් තියෙනවා නම්",
            "අලුත් browsers 'unsafe-inline' ගණන් ගන්නේ නැහැ, ඒ නිසා ගොඩක් පරණ ඒවාට තියන්න පුළුවන්.",
          ],
          ["'unsafe-eval' වෙනස්", "ඒක තාම වැඩ කරනවා (MDN)."],
        ),
      ],
      example: [code("text", "ඒ script එක විතරක් ලකුණු කරන්න", exampleCode.quickFix)],
    },
  ),

  // ----- Scenario: කවදාවත් මාරු නොවුණ wristband එක --------------------------------------------------
  "same-word": step(
    "හැමදාම එකම වචනේ",
    "හැම visit එකකටම අලුත් වචනයක් නම් pages cache කරන්න බැහැ. ඒ නිසා shop එක හැමෝටම එකම වචනේ දෙනවා (“හැමදාම: 4Xb2”). Attacker page එක open කරලා, source එක බලලා, වචනේ review එකකට copy කරනවා (“copy කළා: 4Xb2”). දැන් නරක script එකටත් හරි ලකුණ තියෙනවා (“wristband: 4Xb2?”), ඒක run වෙනවා (“නරක script එක run වුණා!”).",
    {
      body: [
        p(
          "අම්මා wristbands ලොකු bag එකක් ගත්ත නිසා ඒවා හැමදාම නිල්. දඟ ළමයා ඒක දැකලා, කඩේට ගිහින් නිල් wristband එකක් ගන්නවා.",
        ),
      ],
      example: [p("පාරේ හැමෝම දන්න, දොරට තට්ටු කරන රහස් විදිහක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Nonce එකක් වැඩ කරන්නේ කවුරුත් දන්නේ නැත්නම් විතරයි",
            "ඒක settings වල, cache කරපු page එකක තියෙනවා නම්, නැත්නම් දවසෙන් හදනවා නම්, ඕනම කෙනෙක්ට කියවන්න පුළුවන්.",
          ],
          ["විසඳුම", "හැම response එකකටම අලුතෙන් හදන්න, page එක cache එකක තියාගන්න දෙන්න එපා."],
          ["Cache එක ඕනෙම නම් hashes පාවිච්චි කරන්න", "ඒවා රහසක් නෙවෙයි, ඒ නිසා කවුරු කියෙව්වත් කමක් නැහැ."],
        ),
      ],
      example: [code("text", "හැම response එකකටම අලුත් එකක්", exampleCode.sameWord)],
    },
  ),
};
