import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { chain, exampleCode, patientThief, raceLog, twoJobs, workingDay } from "./shared";

/**
 * Access Tokens and Refresh Tokens module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/access-tokens-and-refresh-tokens.md (approved 2026-12-07).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Tokens දෙකක්, වැඩ දෙකක් -----------------------------------------------------
  "why-two": step(
    "ඇයි දෙකක්?",
    "Tab 1 ළඟ tokens දෙකම තියෙනවා (“access මි. 10 · refresh පැ. 8”). ඒකෙන් එකක් එක්ක Orders API එකට call කරනවා (“ලැබෙන්නේ: access token”). විනාඩි දහයකට පස්සේ අනිත් එක Shop Accounts ට යවනවා (“ලැබෙන්නේ: refresh token”). Shop Accounts ඒක තමන්ගේ records වල හොයාගෙන (“rt_1 · active”) අලුත් tokens යවනවා.",
    {
      body: [
        p(
          "Carnival එකේදී ඔයාට දේවල් දෙකක් ලැබෙනවා: wristband එකකුයි renewal card එකකුයි. හැම ride එකකටම wristband එක පෙන්නනවා, හැබැයි ඒක වැඩ කරන්නේ විනාඩි දහයයි. Renewal card එක සාක්කුවේ තියාගෙන, අලුත් wristband එකක් ගන්න ticket desk එකට විතරක් පෙන්නනවා.",
        ),
      ],
      example: [
        p(
          "Bus ticket එක හැම driver කෙනෙක්ටම පෙන්නනවා, හැබැයි bank card එක පෙන්නන්නේ ticket machine එකට විතරයි වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Access token එක APIs වලට",
            "ඒක හැම call එකකම යවනවා, ඒ නිසා leak වෙන්න අවස්ථා ගොඩයි. ඒක කෙටි කාලෙකට වලංගුයි, app එකට ඉඩ දීපු දේට විතරක් සීමා වෙලා.",
          ],
          [
            "Refresh token එක authorization server එකට විතරයි (RFC 6749 §1.5)",
            "ඒක කවදාවත් API එකකට යවන්නේ නැහැ. User ට ආයෙත් sign in වෙන්න කියන්නේ නැතුව අලුත් access tokens ගන්නවා.",
          ],
          [
            "ඇයි වැඩි කාලයක් තියෙන එක token එකක් මදි?",
            "ඒක කොහෙන් හරි හොරකම් කරන ඕනම කෙනෙක්ට පැය ගාණක් පාවිච්චි කරන්න පුළුවන්. දෙකක් තියෙද්දී, එහෙ මෙහෙ යන එක වටින්නේ ටිකයි, ගොඩක් වටින එක යන්නේ බොහොම කලාතුරකින්.",
          ],
          [
            "Refresh tokens අනිවාර්ය නැහැ",
            "client එකකට එකක් දෙනවද කියලා server එක risk එක බලලා තීරණය කරන්නම ඕනේ (MUST) (RFC 9700 §4.14.2).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Tokens දෙකක්, වැඩ දෙකක්",
          twoJobs({
            often: "හැම call එකකම යවනවා",
            short: "විනාඩි 10: හොරකම් කළත් ඉක්මනට ඉවරයි",
            rarely: "විනාඩි 10 කට සැරයක් යවනවා",
            long: "පැය 8: හොරකම් කළොත් බරපතලයි",
          }),
        ),
      ],
    },
  ),

  lifetimes: step(
    "කොච්චර කල් වලංගුද",
    "මුලින්ම, වැඩි කාලයක් තියෙන access token එකක් (“access token: පැ. 8”): ඒක copy කරන හොරෙක්ට මුළු දවසම පාවිච්චි කරන්න පුළුවන් (“හොරකම්: පැ. 8 ක් වැඩ”). ඊට පස්සේ කෙටි එකක් (“access token: මි. 10”): ඒ හොරාටම ලැබෙන්නේ ටිකයි (“හොරකම්: මි. 10 ක් වැඩ”). ගෙවන මිල Shop Accounts එකේ පේනවා (“පැ. 8 ට refresh 48 ක් විතර”).",
    {
      body: [
        p(
          "Wristbands මුළු දවසම වැඩ කළොත්, ඔයාගේ එක හම්බවෙන ඕනම කෙනෙක්ට මුළු දවසම rides යන්න පුළුවන්. විනාඩි දහයක් විතරක් වැඩ කළොත්, හම්බවුණ එකකින් ඉක්මනටම වැඩක් නැති වෙනවා. හැබැයි එතකොට ඔයාට ticket desk එකට වැඩිපුර යන්න වෙනවා.",
        ),
      ],
      example: [
        p(
          "ඔයා hotel එකෙන් යද්දී room card එකේ code එක මාරු කරනවා වගේ, ඒ නිසා නැති වුණ card එකක් ප්‍රශ්නයක් වෙන්නේ දවසකට දෙකකට විතරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "කෙටි access token එකකින් හානිය අඩු වෙනවා",
            "leak එකක් වුණත්, දුන්නට පස්සේ අයිතිවාසිකම් වෙනස් වුණත්. ගෙවන මිල වැඩිපුර refresh කරන එක. සාමාන්‍යයෙන් විනාඩි කීපයක් ඉඳන් පැයක් වෙනකම්.",
          ],
          [
            "Refresh token එකකටත් අවසානයක් ඕනේ",
            "browser apps වලට server එක උපරිම කාලයක් දාන්න, නැත්නම් පාවිච්චි නොකළොත් expire කරන්නම ඕනේ (MUST) (RFC 10017 §6.3.2.3).",
          ],
          [
            "Rotation එකෙන් ඒක දික් වෙන්නේ නැහැ",
            "refresh token එකට ස්ථිර අවසානයක් තියෙනවා නම්, අලුත් එකක් පළවෙනි එකට වඩා කල් තියෙන්න බැහැ (MUST NOT) (§6.3.2.3). විනාඩි 10 කට පස්සේ දෙවෙනි එකට ඉතුරු පැය 7 විනාඩි 50 යි.",
          ],
          [
            "Sign-in එකට බඳින්න",
            "refresh token එකේ කාලය authorization server එකේ user ගේ session එකත් එක්ක යන්න ඕනේ (SHOULD), එතකොට එතනින් sign out වුණාම ඒකත් ඉවරයි.",
          ],
        ),
      ],
      example: [
        code("text", "උදේ 9 ඉඳන් හවස 5 වෙනකම් tokens", workingDay({ signIn: "ආයෙත් sign in වෙන්න" })),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 2: හරියට refresh කරනවා -----------------------------------------------------------
  "in-time": step(
    "වෙලාවට refresh කරනවා",
    "Access token එක ඉවර වෙන්න ටිකකට කලින් Tab 1 refresh කරනවා (“තව ත. 30 · දැන් refresh”), ඒ නිසා ඊළඟ call එක ප්‍රශ්නයක් නැතුව යනවා. පස්සේ call එකක් කොහොමත් fail වෙනවා (“401 · token එක ගත්තේ නැහැ”). Tab 1 refresh කරලා, එක පාරක් විතරක් ආයෙත් try කරනවා (“refresh කළා · එක පාරයි”).",
    {
      body: [
        p(
          "Ride එකකට පෝලිමේ ඉන්න කලින් wristband එක බලන්න. ඒක ඉවර වෙන්න ළඟ නම්, මුලින්ම අලුත් එකක් ගන්න, එතකොට gate එකෙන් ආපහු හරවන්නේ නැහැ. ඒත් හැරෙව්වොත්, අලුත් එකක් අරගෙන තව එක පාරක් try කරන්න.",
        ),
      ],
      example: [p("Engine එක නැවතුණාම නෙවෙයි, light එක පත්තු වුණාම car එකට petrol ගහනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Expire වෙන්න කලින්",
            "token එක ආපු වෙලාවයි expires_in එකයි මතක තියාගෙන, ටිකක් කලින් (තත්පර 30–60) refresh කරන්න, network සහ ඔරලෝසු ප්‍රමාද වලට ඉඩ දීලා. මේකට token එක කියවන්න එපා: client එකට ඒක opaque (RFC 9068 §6).",
          ],
          [
            "ඕන වෙලාවේ බලන්න",
            "timer එකකින් විතරක් මදි: background tabs වල timers හෙමින් යනවා, laptops නිදාගන්නවා.",
          ],
          [
            "401 එකකට පස්සෙත්",
            "token එකක් ඕනම වෙලාවක cancel වෙන්න පුළුවන්, client එකක් ඒකට ලෑස්ති වෙලා ඉන්න ඕනේ (RFC 7009 §2.1). Refresh කරලා, එක පාරක් ආයෙත් try කරන්න. ආයෙත් fail වුණොත් නවත්තන්න (scenario “Refresh loop එක”).",
          ],
          [
            "403 එකකට පස්සේ එපා",
            "ඒකෙන් කියන්නේ token එක හරි, හැබැයි මේක කරන්න ඉඩ නැහැ කියලා. අලුත් එකකින් වැඩක් නැහැ.",
          ],
        ),
      ],
      example: [code("text", "Refresh කරලා, එක පාරක් try කරනවා", exampleCode.inTime)],
    },
  ),

  "one-refresh": step(
    "Requests පහක්, refresh එකයි",
    "Token එක expire වුණ ගමන් Tab 1 එකපාර requests පහක් යවනවා, පහම ආපහු එනවා (“5 × 401”). පස් පාරක් refresh කරන්නේ නැතුව, අනිත් ඒවා බලන් ඉද්දී එක පාරයි refresh කරන්නේ (“refresh 1 · 5 ක් බලන් ඉන්නවා”). ඊට පස්සේ පහම ආයෙත් try කරනවා (“5 × 200”).",
    {
      body: [
        p(
          "යාළුවෝ පස් දෙනෙක් share කරගත්තු wristband එක ඉවර වෙලා, එකම වෙලාවේ rides පහකින් ආපහු හරවනවා. එයාලා ඔක්කොම ticket desk එකට දුවන්නේ නැහැ. එක්කෙනෙක් යනවා, අනිත් අය ඉන්නවා, ඊට පස්සේ ඔක්කොම අලුත් එක පාවිච්චි කරනවා.",
        ),
      ],
      example: [p("මුළු මේසෙටම බීම ගේන්න එක්කෙනෙක් යනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Refresh එක share කරන එක promise එකක් විදිහට තියාගන්න",
            "පළවෙනි කෙනා ඒක පටන් ගන්නවා, අනිත් හැමෝම ඒකටම await කරනවා, ඉවර වුණාම ඒක අයින් කරනවා (“single-flight” refresh එකක්).",
          ],
          [
            "Rotation එක්ක මේක පිළිවෙලට විතරක් නෙවෙයි",
            "හැම refresh token එකක්ම වැඩ කරන්නේ එක පාරයි, ඒ නිසා ඒකෙන්ම දෙවෙනි refresh එකක් හොරකමක් වගේ පේනවා (පියවර 6).",
          ],
          [
            "Refresh එක fail වුණොත්",
            "බලන් ඉන්න requests ඔක්කොම එකටම fail වෙනවා, user එක පාරක් sign in වෙනවා.",
          ],
          [
            "Libraries මේක කරනවා",
            "OAuth client libraries වලයි HTTP interceptors වලයි මේක ගොඩක් වෙලාවට තියෙනවා; තමන්ගේම එකක් ලියන්න කලින් බලන්න.",
          ],
        ),
      ],
      example: [code("text", "Single-flight refresh එකක්", exampleCode.oneRefresh)],
    },
  ),

  "two-tabs": step(
    "Tabs දෙකක්, refresh එකයි",
    "Tabs දෙකම share කරන්නේ එකම tokens, දෙකම දකිනවා ඒවා ඉවරයි කියලා. Tab 1 lock එකක් ගන්නවා (“lock එක ළඟ”), ඒ නිසා Tab 2 ට ඉන්න වෙනවා (“lock එක එනකම් ඉන්නවා”). Tab 1 refresh කරලා (“rt_1 → rt_2 save කළා”) lock එක අතහරිනවා. Tab 2 share කරන storage එක බලලා, අලුත් tokens දැනටමත් එතන තියෙනවා කියලා දකිනවා (“දැනටමත් අලුත් · call නැහැ”).",
    {
      body: [
        p(
          "ඔයයි නංගියි එකම renewal card එක share කරනවා. දෙන්නම එකම වෙලාවේ ඒක දුන්නොත් desk එකට තරහ යනවා. ඒ නිසා නීතියක් හදාගන්නවා: teddy එක අතේ තියෙන කෙනාට විතරයි desk එකට යන්න පුළුවන්. අනිත් කෙනා ඉඳලා, ඊට පස්සේ බලනවා: දැනටමත් අලුත් wristband එකක් තියෙනවද?",
        ),
      ],
      example: [p("Fitting room එකට එක යතුරක් තියෙන කඩයක් වගේ: යතුර තියෙන කෙනා ඇතුළට යනවා.")],
    },
    {
      body: [
        list(
          [
            "එක tab එකක promise එකකට තව tab එකක් නවත්තන්න බැහැ",
            "store කරපු tokens share කරන tabs ප්‍රශ්නෙත් share කරනවා: දෙකටම එකම මොහොතේ rt_1 යවන්න පුළුවන්.",
          ],
          [
            "Web Locks API එක (navigator.locks)",
            "origin එකක tabs සහ workers හැමෝටම වැඩ. එක වෙලාවකට එක්කෙනයි, අනිත් අය පෝලිමේ, callback එක ඉවර වුණාම lock එක නිදහස් වෙනවා. 2022 මාර්තු ඉඳන් ප්‍රධාන browsers ඔක්කොගෙම තියෙනවා, HTTPS pages වල.",
          ],
          [
            "Lock එක ලැබුණාම ආයෙත් බලන්න",
            "ඔයා බලන් ඉද්දී තව tab එකක් refresh කරලා ඇති; දැන් පරණ refresh token එක පාවිච්චි කළොත් ඒක දෙපාරක් වියදම් වෙනවා.",
          ],
          [
            "Share කරන storage එකට මිලක් තියෙනවා",
            "page එකේ ඕනම script එකකට ඒක කියවන්න පුළුවන් (පියවර 6). Memory එකේ විතරක් තියෙන tokens share වෙන්නේ නැහැ, ඒ නිසා හැම tab එකක්ම තනියම sign in වෙනවා.",
          ],
          [
            "Backend එකකටත් මේ ප්‍රශ්නේම තියෙනවා",
            "requests දෙකක් එකටම BFF එකකට එන්න පුළුවන්, ඒ නිසා ඒකටත් lock එකක් ඕනේ.",
          ],
        ),
      ],
      example: [code("text", "Tabs ඔක්කොටම එක refresh එකයි", exampleCode.twoTabs)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ආරක්ෂිතව තියාගන්නවා ----------------------------------------------------------
  catching: step(
    "හොරෙක්ව අල්ලනවා",
    "Inject කරපු script එකක් Tab 1 ගේ refresh token එක copy කරනවා (“rt_2 copy කළා”), attacker ඒක මුලින්ම පාවිච්චි කරනවා (“rt_2 ඉවරයි → rt_3”). පස්සේ Tab 1 ඒ rt_2 ම යවනවා. Shop Accounts ඒක දෙවෙනි පාරට දකිනවා (“ආයෙත් rt_2? · නවත්තන්න”), ඒකෙන් ආපු ඔක්කොම cancel කරනවා (“මුළු chain එකම cancel”). Ana ට ආයෙත් sign in වෙන්න වෙනවා (“ආයෙත් sign in වෙන්න”), attacker ගේ token එකෙනුත් වැඩක් නැහැ (“invalid_grant”).",
    {
      body: [
        p(
          "කවුරුහරි හොරෙන් ඔයාගේ renewal card එක copy කරලා, ඒ copy එක පාවිච්චි කළා. ඊට පස්සේ ඔයා ඔයාගේ එක දෙනවා. Desk එක කියනවා: “මේ අංකය දැනටමත් පාවිච්චි කරලා! ඔයාලගෙන් එක්කෙනෙක් අවංක නැහැ, ඒ කවුද කියලා මට කියන්න බැහැ.” ඒ නිසා cards දෙකම cancel කරලා, ඔයා කවුද කියලා ආයෙත් පෙන්නන්න කියනවා.",
        ),
      ],
      example: [
        p("දෙන්නෙක් එකම seat number එක අරන් එනවා, ඒ නිසා usher හැමෝගෙම tickets ආයෙත් බලනවා වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "Rotation",
            "හැම refresh එකකදීම අලුත් refresh token එකක් ලැබිලා පරණ එක ඉවර වෙනවා; ඒවා සම්බන්ධ විදිහ server එක මතක තියාගන්නවා (RFC 9700 §4.14.2). Public clients වලට මේක, නැත්නම් sender-constrained tokens තියෙන්නම ඕනේ (MUST) (§2.2.2).",
          ],
          [
            "ආයෙත් පාවිච්චි කරන එක තමයි alarm එක",
            "පාවිච්චි කරපු token එකක් ආපහු ආවොත්, ඒක දෙන්නෙක් ළඟ තියෙනවා. ඇත්ත කෙනා කවුද කියලා server එකට කියන්න බැහැ, ඒ නිසා active token එක revoke කරනවා, user ආයෙත් sign in වෙනවා.",
          ],
          [
            "මුලින්ම ගියේ කවුරු වුණත් වැඩ",
            "Ana ගේ tab එක මුලින් refresh කළා නම්, alarm එක වදින්නේ attacker try කරද්දී.",
          ],
          ["එවෙලේම නෙවෙයි", "හොරාට දැනටමත් ලැබුණු access tokens expire වෙනකම් වැඩ කරනවා."],
          [
            "Client එකේ යුතුකම",
            "අලුත් refresh token එකක් ආපු ගමන් පරණ එක විසි කරන්නම ඕනේ (MUST) (RFC 6749 §6).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "දෙපාරක් පාවිච්චි කරපු එක token එකක්",
          chain({ attacker: "(attacker)", again: "ආයෙත්!", cancel: "cancel" }),
        ),
      ],
    },
  ),

  misses: step(
    "Rotation එකට මඟ හැරෙන දේ",
    "Script එක අලුත්ම token එක දිගටම copy කරනවා (“rt_9 copy කළා”). දවල් 12 ට Ana Price Tracker වහනවා (“12:00 · වැහුවා”), ඒ නිසා එයාගේ browser එක ඒ token එක ආයෙත් පාවිච්චි කරන්නේ නැහැ. Attacker පාවිච්චි කරනවා, කිසිම වැරැද්දක් පේන්නේ නැහැ (“දෙපාරක් නැහැ · අහුවෙන්නේ නැහැ”). සීමාව වෙනකම් ඒක වැඩ (“17:00 · අන්තිමට ඉවරයි”). වඩා ආරක්ෂිත විදිහ browser එකේ tokens නොතියාගන්න එක (“හොඳ විදිහ: tokens server එකක”).",
    {
      body: [
        p(
          "බුද්ධිමත් හොරෙක් ඔයා ගෙදර යනකම් ඉන්නවා. අද ඔයා ආයෙත් card එක දෙන්නේ නැහැ, ඒ නිසා desk එක එකම අංකය දෙපාරක් දකින්නේ නැහැ, අහුවෙන්නෙත් නැහැ. Card එක නවතින්නේ carnival එක වැහුවාම විතරයි. Card එක අරන් යන්නේ නැතුව, ලොකු කෙනෙක් ළඟ තියන එක වඩා ආරක්ෂිතයි.",
        ),
      ],
      example: [p("ගෙදර අය නිවාඩු යනකම් ඉන්න හොරෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Rotation වැඩ කරන්න එක token එකක් දෙන්නෙක් පාවිච්චි කරන්න ඕනේ",
            "හැමවෙලේම අලුත්ම එක ළඟ තියෙන attacker කෙනෙක්ට app එක වහනකම්, offline වෙනකම් ඉන්න, නැත්නම් app එකේ copy එක මකන්න පුළුවන්. එතකොට අල්ලගන්න දෙවෙනි පාවිච්චියක් නැහැ (RFC 10017 §5.1.2).",
          ],
          ["ඒ නිසා උපරිම කාලය වැදගත්", "මෙතන 17:00 ට attack එක ඉවර කරන්නේ ඒකයි."],
          [
            "Tokens browser එකෙන් එළියේ තියන්න",
            "BFF එකක් එක්ක හොරකම් කරන්න refresh token එකක් නැහැ (RFC 10017 §6.1, සහ OAuth 2.0 module එක).",
          ],
          [
            "නැත්නම් key එකකට බඳින්න",
            "sender-constrained tokens (DPoP, RFC 9449) client එකේ private key එක නැතුව වැඩක් නැහැ.",
          ],
          ["Script එකත් නවත්තන්න", "මේ හැම attack එකක්ම පටන් ගන්නේ inject කරපු code එකකින් (XSS)."],
        ),
      ],
      example: [
        code(
          "text",
          "ඉවසිලිවන්ත හොරෙක්",
          patientThief({
            copies: "script එක rt_9 copy කරනවා",
            closes: "Ana tab එක වහනවා",
            uses: "attacker rt_9 පාවිච්චි කරනවා",
            quiet: "කවුරුත් ආයෙත් rt_9 යවන්නේ නැහැ",
            over: "උපරිම කාලය: ඉවරයි",
          }),
        ),
      ],
    },
  ),

  ending: step(
    "ඉවර කරනවා",
    "Ana sign out වෙනවා. Tab 1 තමන්ගේ tokens මකලා, refresh token එක cancel කරන්න කියලා Shop Accounts ට කියනවා (“rt_7 cancel කළා”), ඒ නිසා ඒකෙන් කාටවත් අලුත් access tokens හදන්න බැහැ (“sign out වුණා”). හැබැයි අන්තිම access token එක, කොහේ තිබ්බත්, තව විනාඩි කීපයක් වැඩ (“at_7 · තව මි. 10 ක් විතර”).",
    {
      body: [
        p(
          "Carnival එකෙන් යද්දී renewal card එක ආපහු දෙනවා, desk එක ඒක ඉරලා දානවා. ඒකෙන් කාටවත් අලුත් wristband එකක් ගන්න බැහැ. Wristband එක ඉවර වෙනකම් තව විනාඩි කීපයක් වැඩ කරනවා.",
        ),
      ],
      example: [
        p("Library card එක ආපහු දෙනවා වගේ: ආයෙ පොත් ගන්න බැහැ, හැබැයි බෑග් එකේ තියෙන පොත තාම බෑග් එකේ."),
      ],
    },
    {
      body: [
        list(
          [
            "මකලා, revoke කරන්න",
            "තමන්ගේ copy එක විසි කළාට හොරකම් කරපු එකක් cancel වෙන්නේ නැහැ. Refresh token එක එක්ක POST /revoke යැව්වම cancel වෙනවා (RFC 7009 §2.1).",
          ],
          [
            "Access tokens වලට මොකද වෙන්නේ?",
            "Server එකට පුළුවන් නම් ඒවත් cancel කරන්න ඕනේ (SHOULD). JWTs එක්ක සාමාන්‍යයෙන් බැහැ, ඒ නිසා ඒවා ඉබේම ඉවර වෙනවා: ඒවා කෙටි කරන්න තව හේතුවක් (§3).",
          ],
          ["නොදන්න token එකකටත් 200 කියනවා (§2.2)", "මොකද ඕන කරපු දේ දැනටමත් වෙලා."],
          [
            "ඉවර වෙන වෙනත් විදි",
            "password එක මාරු කළාම, නැත්නම් provider එකෙන් sign out වුණාම server එකට refresh tokens revoke කරන්න පුළුවන් (RFC 9700 §4.14.2).",
          ],
        ),
      ],
      example: [code("http", "Refresh token එකක් cancel කරනවා", exampleCode.revoke)],
    },
  ),

  // ----- Scenario: Refresh loop එක -----------------------------------------------------------------
  "asking-forever": step(
    "දිගටම ඉල්ලනවා",
    "Ana ගේ refresh token එක cancel කරලා. Call එකක් fail වෙනවා, ඒ නිසා Tab 1 refresh කරනවා; ඒකත් fail. Price Tracker ගේ මේ version එක ඒ ඇයි කියලා බලන්නේ නැතුව ආයෙත් පටන් ගන්නවා (“401 → refresh → 400 → …”). Shop Accounts ට requests ගලාගෙන එනවා (“විනාඩියට requests 300”), Ana දකින්නේ spinner එකක් විතරයි (“තාම load වෙනවා…”).",
    {
      body: [
        p(
          "ඔයාගේ renewal card එක cancel කරලා, හැබැයි කවුරුහරි හා කියයි කියලා ඔයා ride එකයි desk එකයි අතර දිගටම දුවනවා.",
        ),
      ],
      example: [p("Lift එක කැඩිලා තියෙද්දී button එක ආයෙ ආයෙ ඔබනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "invalid_grant කියන්නේ අන්තිම තීරණය",
            "refresh token එක වැරදියි, expire වෙලා, නැත්නම් revoke කරලා (RFC 6749 §5.2), ඒ නිසා ආයෙත් try කරලා වැඩක් නැහැ. Tokens මකලා user ව sign in වෙන්න යවන්න.",
          ],
          [
            "සීමා දෙකක්",
            "request එකක් උපරිම එක පාරක් ආයෙත් try කරන්න, refresh එකක් fail වුණා කියලා කවදාවත් ආයෙත් refresh කරන්න එපා.",
          ],
          [
            "Network errors සහ 5xx වෙනස්",
            "ඒවා, හැම පාරම වැඩිපුර ඉඳලා, ආයෙත් try කරන්න පුළුවන් (Retry and Exponential Backoff module එක).",
          ],
        ),
      ],
      example: [code("text", "නවත්තන්න ඕන වෙලාව දන්නවා", exampleCode.stopLooping)],
    },
  ),

  // ----- Scenario: වැරදිලා sign out වෙනවා ---------------------------------------------------------
  "looks-like-theft": step(
    "හොරකමක් වගේ පේනවා",
    "මේ version එකේ lock එකක් නැහැ, ඒ නිසා tabs දෙකම එකම මොහොතේ rt_1 යවනවා. Tab 1 ගේ එක මුලින් එනවා. Tab 2 ගේ එක දෙවෙනියට, දැනටමත් ඉවර වුණ token එකක් එක්ක එනවා, හොරෙක්ගෙන් ඒක වෙන් කරගන්න Shop Accounts ට බැහැ (“rt_1 දෙපාරක් · හොරෙක්ද?”). ඔක්කොම cancel කරනවා (“මුළු chain එකම cancel”), tabs දෙකම “sign out වුණා”.",
    {
      body: [
        p("ඔයයි නංගියි දෙන්නම එකපාර එකම card එක දුන්නා, desk එක හිතුවා ඔයාලගෙන් එක්කෙනෙක් ඒක හොරකම් කළා කියලා."),
      ],
      example: [
        p(
          "ඔයයි ඔයාගේ සහකරුයි එකම වෙලාවේ නගර දෙකකදී එකම card එක පාවිච්චි කළ නිසා bank එක ඒක block කරනවා වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Reuse detection එකට race එකක් attack එකකින් වෙන් කරන්න බැහැ",
            "ඒ නිසා client එක race එක වළක්වන්න ඕනේ: tab එකක් ඇතුළේ share කරන promise එකක් (පියවර 4), tabs අතරේ lock එකක් (පියවර 5).",
          ],
          [
            "නැති වුණ response එකකිනුත් මේක වෙනවා",
            "server එක rotate කරලා, හැබැයි client එකට අලුත් token එක ආවේ නැහැ, ඒක පරණ එක ආයෙත් යවනවා.",
          ],
          [
            "සමහර providers ලා පොඩි grace period එකක් දෙනවා",
            "තත්පර කීපයක් කලින් token එක ආයෙත් පිළිගන්නවා. ඒක එයාලගේම feature එකක්, හොරෙක්ටත් ඒ තත්පර කීපයම ලැබෙනවා.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Tabs දෙකක්, lock එකක් නැහැ",
          raceLog({ one: "(මුලින්)", two: "(දෙවෙනියට)", out: "tabs දෙකම sign out වුණා" }),
        ),
      ],
    },
  ),
};
