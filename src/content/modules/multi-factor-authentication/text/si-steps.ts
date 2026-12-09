import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Multi-Factor Authentication module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/multi-factor-authentication.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: එක සාක්ෂියක් ඇති නැත්තේ ඇයි -------------------------------------------------------
  "password-anyone-can-copy": step(
    "ඕනම කෙනෙක්ට copy කරන්න පුළුවන් password එකක්",
    "Cycling forum එකක් breach වුණා, Kai එතනත් එකම password එක පාවිච්චි කළා (“Kai ගේ password leak”). Kai sign in වෙනවා (“sign in ✓”). ඈත ඉඳන් stranger කෙනෙකුත් එහෙමම කරනවා. Staff Login දකින්නේ හරි password එකක් විතරයි (“password ✓ … ඒත් කවුද?”), ඒ කෙනාටත් ඇතුළට එන්න දෙනවා (“Kai විදිහට sign in”).",
    {
      body: [
        p(
          "Kai ගේ treehouse club එකට රහස් password එකක් තියෙනවා. ඒත් Kai park එකේදී ඒක සද්දෙට කිව්වා, කවුරුහරි ඒක ඇහුවා. දැන් ඒ කෙනා treehouse දොර ළඟ password එක කියනවා, දොර ඇරෙනවා! Password එකකින් ඔප්පු වෙන්නේ ඔයා password එක දන්නවා කියලා විතරයි. ඔයා Kai කියලා ඔප්පු වෙන්නේ නැහැ.",
        ),
      ],
      example: [p("Sticky note එකක ලියපු door code එකක්. Note එක කියවන ඕනම කෙනෙක්ට දොර අරින්න පුළුවන්.")],
    },
    {
      body: [
        list(
          ["Password එකක් කියන්නේ “දන්න දෙයක්”", "NIST ගේ වචන, ඒක දැනගන්න ඕනම කෙනෙක්ත් ඒක දන්නවා."],
          [
            "Leak වුණු passwords හැම තැනම try කරනවා",
            "එක breach එකක lists වෙන sites වල try කරනවා (credential stuffing). OWASP කියනවා MFA ඒකට “තියෙන හොඳම ආරක්ෂාව” කියලා.",
          ],
          ["Server එකට ඒ දෙන්නා වෙන් කරලා අඳුනගන්න බැහැ", "requests දෙකේම තියෙන්නේ හරි password එක."],
          ["Single-factor", "එක වර්ගයක එක සාක්ෂියක්. MFA වෙනත් වර්ගයක සාක්ෂියක් එකතු කරනවා."],
        ),
      ],
      example: [code("text", "එකම password එක, ඕනම කෙනෙක්", exampleCode.passwordAnyoneCanCopy)],
    },
  ),

  "three-kinds": step(
    "සාක්ෂි වර්ග තුනක්",
    "දැන් Staff Login වර්ග දෙකක සාක්ෂි ඉල්ලනවා. Kai දන්න දෙයක් (“දන්න දේ: password”). එයා ළඟ තියෙන දෙයක් (“තියෙන දේ: මේ phone එක”). එයාම වන දෙයක්, ඒකෙන් කරන්නේ phone එක unlock කරන එක විතරයි (“ඔයාම: phone එක අරිනවා”). Staff Login ට ඕනේ වෙනස් වර්ග දෙකක් (“වර්ග දෙකක සාක්ෂි ✓”).",
    {
      body: [
        p(
          "Treehouse එක තව තදින් බලනවා. ඔයාට password එක ඕනේ, ඒ ඔයා දන්න දෙයක්. ඔයාගේ club badge එකත් ඕනේ, ඒ ඔයා ළඟ තියෙන දෙයක්. සමහර clubs වල ඔයාගේ මූණ අඳුනන doorkeeper කෙනෙකුත් ඉන්නවා, ඒ ඔයාම වන දෙයක්. Password එක ඇහුණු කෙනා ළඟ තාමත් ඔයාගේ badge එක නැහැ.",
        ),
      ],
      example: [p("Bank card එකකුයි ඒකේ PIN එකයි. Card එක විතරක් ඇති නැහැ, PIN එක විතරකුත් ඇති නැහැ.")],
    },
    {
      body: [
        list(
          [
            "වර්ග තුනක්",
            "දන්න දෙයක් (password එකක්), තියෙන දෙයක් (phone එකක්, security key එකක්), ඔයාම වන දෙයක් (fingerprint එකක්, මූණ). NIST තුනම නම් කරනවා.",
          ],
          [
            "එකම වර්ගයේ දෙකක් MFA නෙවෙයි",
            "password එකකුයි security question එකකුයි දෙකම “දන්න දේ”. OWASP: security questions “NIST SP 800-63 අනුව පිළිගත හැකි authentication factor එකක් විදිහට තවදුරටත් සලකන්නේ නැහැ”.",
          ],
          [
            "NIST ගේ AAL2 වලදී",
            "single-factor සාක්ෂි දෙකක් අතර “එක physical authenticator එකක්”, ඒ කියන්නේ තියෙන දෙයක් තියෙන්නම ඕනේ.",
          ],
          [
            "Fingerprint එකක් කොහෙටවත් යවන්නේ නැහැ",
            "ඒකෙන් phone එක හෝ key එක unlock කරනවා, ඊට පස්සේ ඒක තමන්ව ඔප්පු කරනවා. NIST: biometric එකක් “තනියම authenticator එකක් විදිහට පිළිගන්නේ නැහැ”, device එකේම check කරන එකට කැමතියි.",
          ],
        ),
      ],
      example: [code("text", "වෙනස් වර්ග දෙකක්", exampleCode.threeKinds)],
    },
  ),

  // ----- පරිච්ඡේදය 2: දෙවෙනි factors -------------------------------------------------------------------
  "codes-from-phone": step(
    "Phone එකෙන් codes",
    "Kai authenticator app එකක් set up කරනවා. Staff Login secret එකක් හදලා තියාගන්නවා (“Kai: code secret”); QR code එකකින් ඒක phone එකට යනවා (“secret save කළා”). ඊළඟ දවසේ, password එකට පස්සේ phone එක code එකක් පෙන්නනවා (“code 287 082 · 30 s”). Kai ඒක type කරනවා. Staff Login එකම secret එකෙන්, එකම ඔරලෝසුවෙන් එකම code එක හදනවා (“එකම code ✓ · පළවෙනි පාර”), එයා ඇතුළට (“sign in ✓”).",
    {
      body: [
        p(
          "Kai ටයි doorkeeper ටයි එකම රහස් recipe එකක් තියෙනවා. හැම තත්පර තිහකටම, දෙන්නම recipe එකයි ඔරලෝසුවයි පාවිච්චි කරලා අලුත් අංකයක් හදනවා. Kai ගේ phone එක අංකය පෙන්නනවා, එයා ඒක දොර ළඟ කියනවා. Doorkeeper එකම අංකය හදනවා. ගැළපෙනවා! විනාඩියකට පස්සේ ඒ අංකයෙන් වැඩක් නැහැ.",
        ),
      ],
      example: [p("ඔබන හැම පාරම අලුත් අංකයක් පෙන්නන bank token එකක්.")],
    },
    {
      body: [
        list(
          [
            "TOTP",
            "code එක කියන්නේ shared secret එකයි 1970 ඉඳන් තත්පර 30 steps ගණනයි HMAC කරලා, ඉලක්කම් 6කට කපපු එක (RFC 6238, RFC 4226).",
          ],
          [
            "Secret එක share කරන්නේ එක පාරයි",
            "set up කරනකොට, සාමාන්‍යයෙන් QR code එකකින්. Server එක ඒක තියාගන්නවා, ඒ නිසා database leak එකක් වුණොත් හැමෝටම අලුත් secrets (OWASP).",
          ],
          [
            "Check කරන එක",
            "ඔරලෝසු වෙනසටයි type කරන වෙලාවටයි ඉඩ දෙන්න (NIST), හැම code එකක්ම එක පාරයි පිළිගන්න. එකම code එක තත්පර 30ක් තියෙනවා, ඒ නිසා server එකට ඒක මතක තියාගන්න වෙනවා.",
          ],
          [
            "Rate limits",
            "NIST: ඒ authenticator එක disable කරන්න කලින් පිළිවෙළින් වැරදි උත්සාහ 100ක් උපරිමයි.",
          ],
          ["Codes phish කරන්න පුළුවන්", "Kai type කරන ඕනම දෙයක් වෙන කෙනෙක්ට ආයෙත් type කරන්න පුළුවන්."],
          [
            "SMS codes",
            "NIST ඒවාට “restricted” කියනවා, SIM swaps සහ අල්ලගන්න messages නිසා (OWASP). ඒ වෙනුවට app එකක්, push එකක් හෝ passkey එකක් පාවිච්චි කරන්න.",
          ],
          [
            "කරලා බැලුවා",
            "RFC 6238 test table එකේ SHA-1 පේළි හයම ගැළපෙනවා. තත්පර 59 දීයි 31 දීයි ඉලක්කම් 6 code එක 287 082; 61 දී අලුත් එකක්.",
          ],
        ),
      ],
      example: [code("text", "Code එක හැදෙන විදිහ", exampleCode.codesFromPhone)],
    },
  ),

  "approve-on-phone": step(
    "Phone එකෙන් approve කරන එක",
    "Password එකට පස්සේ Staff Login Kai ගේ phone එකට sign in request එකක් යවනවා. Browser එක අංකයක් පෙන්නනවා (“පෙන්නන අංකය: 47”), phone එක Kai ට ඒක type කරන්න කියනවා (“පේන අංකය type කරන්න”). එයා 47 type කරනවා (“47 type කළා ✓”), phone එක ඒක ආපහු යවනවා, Staff Login සසඳනවා (“අංකය ගැළපෙනවා ✓”). Kai ඇතුළට (“sign in ✓”).",
    {
      body: [
        p(
          "දැන් doorkeeper Kai ගේ badge එකට call කරනවා, ඒක buzz කරනවා. ඒත් doorkeeper “ඒ ඔයාද?” කියලා විතරක් අහන්නේ නැහැ. එයා දොර ළඟ අංකයක් පෙන්නනවා, Kai ට ඒ අංකය badge එකේ type කරන්න වෙනවා. ඉතින් ඒක දැනගන්න Kai දොර ළඟ ඉන්නම ඕනේ.",
        ),
      ],
      example: [
        p(
          "Screen එකේ code එකක් පෙන්නන parcel locker එකක්, ඒක ඇරෙන්න ඔයා ඒ code එක app එකේ type කරනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Out-of-band",
            "දෙවෙනි factor එක phone එකයි server එකයි අතරේ කෙලින්ම, වෙනත් channel එකකින් යනවා (NIST §3.1.3).",
          ],
          [
            "“Approve” ඔබන එක විතරක් fatigue එකට ආරාධනාවක්",
            "channels අතර secret එකක් ගෙනියන්නේ නැතුව approve කරන එක NIST තවදුරටත් පිළිගන්නේ නැහැ, මොකද මිනිස්සු approve කරන්නේ “කරදරේ නවත්තන්න”.",
          ],
          [
            "Number matching",
            "browser එකේ පෙන්නන අංකය phone එකේ type කරන්නම ඕනේ. Phishing-resistant MFA තාම කරන්න බැරි තැන්වල CISA මේක නිර්දේශ කරනවා, ඒක “ඒ තරම් ශක්තිමත් නැති” වුණත්.",
          ],
          ["Limits", "sign in එකක් විනාඩි 10ක් ඇතුළත ඉවර වෙන්නම ඕනේ, push requests සීමා කරන්න ඕනේ (NIST)."],
          [
            "තාමත් phish කරන්න පුළුවන්",
            "fake page එකකටත් ඇත්ත අංකය පෙන්නන්න පුළුවන්. ඒ හිඩැස වහන්නේ passkeys විතරයි.",
          ],
        ),
      ],
      example: [code("json", "Phone එකේ prompt එක", exampleCode.approveOnPhone)],
    },
  ),

  passkeys: step(
    "Passkeys",
    "Kai passkey එකක් එකතු කරනවා. එයාගේ phone එක key pair එකක් හදලා private key එක තියාගන්නවා; Staff Login තියාගන්නේ public key එක විතරයි (“Kai: public key විතරයි”). Sign in වෙන්න Staff Login challenge එකක් යවනවා, browser එක ඒක phone එකට දෙනවා, Kai sensor එක ස්පර්ශ කරනවා (“fingerprint → sign”). Phone එක site එකේ නමත් එක්ක challenge එක sign කරනවා. Staff Login signature එකයි site එකයි check කරනවා (“signature ✓ · origin ✓”). Code නැහැ, password නැහැ (“sign in, code නැතුව ✓”).",
    {
      body: [
        p(
          "Kai ගේ badge එකට එයාගේම treehouse දොරේ විතරක් වැඩ කරන මැජික් stamp එකක් ලැබෙනවා. එයා badge එක උඩ ඇඟිල්ල තියනවා, ඒක doorkeeper ට check කරන්න පුළුවන් පින්තූරයක් stamp කරනවා. බොරු treehouse එකක් stamp එක ඉල්ලුවොත්, badge එක එතන stamp කරන්නේම නැහැ. ඒක වෙනස දන්නවා!",
        ),
      ],
      example: [p("කවුරුහරි ඔයාගේ ගෙදර copy එකක් හැදුවත්, ඔයාගේම ඉස්සරහ දොරට විතරක් හරියන ගෙදර key එකක්.")],
    },
    {
      body: [
        list(
          [
            "Public-key cryptography",
            "private key එක authenticator එකේ (phone, laptop, security key) තියෙනවා. Server එක තියාගන්නේ public key එක විතරයි (MDN).",
          ],
          [
            "Signature එක challenge එකයි origin එකයි cover කරනවා",
            "origin කියන්නේ ඉල්ලපු page එක (MDN). login.shop.example එකට හදපු key එකක් login.shop-example.com එකට පාවිච්චි කරන්න බැහැ.",
          ],
          [
            "ඒ තමයි phishing resistance",
            "NIST ඒකට “verifier name binding” කියනවා, WebAuthn උදාහරණයක් විදිහට නම් කරනවා. Codes සහ push “phishing-resistant විදිහට සලකන්න බැහැ” (SHALL NOT).",
          ],
          [
            "User verification check කරන්න",
            "ඒක ඉල්ලන්න, server එකේ flag එක check කරන්න. ස්පර්ශයක් විතරක් දෙවෙනි factor එකක් නෙවෙයි (OWASP).",
          ],
          [
            "Synced passkeys",
            "කෙනෙක්ගේ devices වලට platform එකේ account එක හරහා ඒවා share කරන්න පුළුවන් (MDN). Device-bound keys කවදාවත් එක device එකෙන් එළියට යන්නේ නැහැ.",
          ],
          [
            "NIST",
            "AAL2 services phishing-resistant option එකක් “දෙන්නම ඕනේ” (SHALL offer), AAL3 ට ඒක අනිවාර්යයි.",
          ],
        ),
      ],
      example: [code("text", "Passkey එකකින් sign in වෙන එක", exampleCode.passkeys)],
    },
  ),

  // ----- පරිච්ඡේදය 3: MFA එක්ක ජීවත් වෙන එක ---------------------------------------------------------
  "when-to-ask": step(
    "අහන්නේ කවදාද",
    "Kai අද උදේ passkey එකෙන් sign in වුණා, ආයෙත් අහන්නේ නැතුව එහෙ මෙහෙ යනවා (“prompt නැහැ: browsing”). ඊට පස්සේ එයාට refund එකක් ගෙවන්න ඕනේ. Staff Login අලුත් සාක්ෂියක් ඉල්ලනවා (“pay-out එකට step-up”). Kai sensor එක ස්පර්ශ කරනවා (“fingerprint ✓”), Staff Login වෙලාව සටහන් කරනවා (“10:06 ට අලුත් සාක්ෂිය”).",
    {
      body: [
        p(
          "Treehouse එක ඇතුළට ආවට පස්සේ හැම විනාඩියකම කවුරුවත් ඔයාගේ badge එක අහන්නේ නැහැ. ඒත් නිධාන පෙට්ටිය අරින්න නම්, doorkeeper ආයෙත් ඔයාගේ badge එක බලනවා. පෙට්ටියට විතරයි.",
        ),
      ],
      example: [
        p(
          "ඔයා පාවිච්චි කරනකොට phone එක unlock වෙලා තියෙනවා, ඒත් ලොකු ගෙවීමකට කලින් bank app එක ඔයාගේ මූණ ඉල්ලනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Sign in වෙනකොට", "factors දෙකම, session එකකට එක පාරක්."],
          [
            "Step-up",
            "සංවේදී දෙයකට කලින් ආයෙත් අහන්න. SSO එක්ක ඒ max_age හෝ prompt=login (Single Sign-On module එක).",
          ],
          ["Reauthentication", "AAL2 දී NIST: අඩුම තරමේ පැය 24කට සැරයක්, පැයක් වැඩක් නැතුව හිටියාමත්."],
          [
            "Assurance levels",
            "AAL2 ට factors දෙකක් ඕනේ. AAL3 ට export කරන්න බැරි phishing-resistant key එකක් ඕනේ (NIST).",
          ],
          [
            "“මේ device එක මතක තියාගන්න”",
            "දන්න browser එකකදී දෙවෙනි factor එක මඟ හරිනවා. ඒක පහසුයි, හොරකම් කරපු laptop එකකටත් ඒක ලැබෙනවා.",
          ],
        ),
      ],
      example: [code("text", "Staff Login එකේ එක දවසක්", exampleCode.whenToAsk)],
    },
  ),

  "lost-phone": step(
    "නැති වුණු phone එකක්",
    "Kai එයාගේ phone එක bus එකේ දාලා යනවා (“bus එකේ නැති වුණා”). එයා password එකයි print කරපු recovery codes වලින් එකකුයි පාවිච්චි කරලා sign in වෙනවා (“recovery code ✓”). Staff Login ඒ code එක කපලා දානවා (“code #3 කපලා දැම්මා”), නැති වුණු phone එකේ key එක අයින් කරනවා (“පරණ phone key අයින් කළා”). Kai එයාගේ අලුත් phone එක එකතු කරනවා (“අලුත් phone: අලුත් key”), ඒ ගැන email එකක් ලැබෙනවා (“email: අලුත් factor එකක්”).",
    {
      body: [
        p(
          "අපොයි, Kai ගේ club badge එක නැති වුණා! ඒත් එයා club එකට එකතු වෙනකොට එයාට අමතර රහස් වචන තියෙන පොඩි card එකක් ලැබුණා, එයා ඒක ගෙදර පරිස්සමින් තිබ්බා. එයා එක වචනයක් පාවිච්චි කරලා ඇතුළට යනවා, doorkeeper ඒක list එකෙන් කපනවා. ඊට පස්සේ Kai ට අලුත් badge එකක් ලැබෙනවා, පරණ එක වැඩ කරන එක නවතිනවා.",
        ),
      ],
      example: [p("විශ්වාසවන්ත අල්ලපු ගෙදර කෙනෙක් ළඟ තියන අමතර ගෙදර key එකක්.")],
    },
    {
      body: [
        list(
          [
            "Recovery codes",
            "set up කරනකොට දෙනවා, offline තියාගන්නවා, hashes විදිහට විතරක් store කරනවා, හැම එකක්ම එක පාරයි වැඩ. පාවිච්චි කළාට පස්සේ අලුත් එකක් දෙන්න (NIST §4.2.1.1).",
          ],
          [
            "Factors එකකට වඩා",
            "දෙවෙනි passkey එකක් හෝ security key එකක් තිබුණොත් එකක් නැති වුණාම ඔයා lock වෙන්නේ නැහැ (OWASP).",
          ],
          [
            "නැති වුණු device එකේ key එක අයින් කරන්න",
            "factor එකක් වෙනස් වෙන හැම වෙලාවකම ඒ කෙනාට කියන්න (OWASP).",
          ],
          [
            "Recovery තමයි දුර්වලම තැන",
            "help desks “social engineering” වලට ආරාධනා කරනවා කියලා NIST අනතුරු අඟවනවා. Recovery “සාමාන්‍ය authentication එකට වඩා දුර්වල වෙන්න හොඳ නැහැ” (OWASP).",
          ],
        ),
      ],
      example: [code("text", "Recovery codes", exampleCode.lostPhone)],
    },
  ),

  "sign-in-screen": step(
    "Sign in screen එක",
    "Sign in page එකේදී browser එක username field එකේම Kai ගේ passkey එක පෙන්නනවා (“passkey autofill එක”). ඉල්ලගත්තු laptop එකකදී එයා ඒ වෙනුවට code එකක් පාවිච්චි කරනවා, code field එක one-time codes වලට mark කරලා. එයා ඒක කීප පාරක් වැරදියට type කරනවා (“5ක් වැරදියි: විනාඩියක්”). නැවතුමෙන් පස්සේ එයා හරියට ගහනවා (“sign in ✓”).",
    {
      body: [
        p(
          "හොඳ treehouse දොරක ලොකු, පැහැදිලි board එකක් තියෙනවා: “Badge එක මෙතන!” ඔයා රහස් වචනය වැරදියට කිව්වොත්, ඒක කාරුණිකව “ආයෙත් try කරන්න” කියනවා. කවුරුහරි දිගටම අනුමාන කළොත්, දොර ආයෙත් අහන්න කලින් ටිකක් ඉන්නවා.",
        ),
      ],
      example: [p("වැරදි PINs පහකට පස්සේ විනාඩියක් ඉන්න phone එකක්.")],
    },
    {
      body: [
        list(
          [
            "Passkey autofill",
            'field එකට autocomplete="username webauthn", ඒ එක්කම mediation: "conditional" එක්ක navigator.credentials.get(). Browser එක field එකේ autofill එකේ passkeys පෙන්නනවා (MDN).',
          ],
          [
            "Code fields",
            'autocomplete="one-time-code" එකෙන් browser එකට හෝ phone එකට code එක පුරවන්න පුළුවන් (MDN). Number input එකක් නෙවෙයි, inputmode="numeric" පාවිච්චි කරන්න.',
          ],
          [
            "උත්සාහ සීමා කරන්න",
            "server එකේ, නැවතුම් එක්ක, අලුත් code එකක් යවනකොට ගණන reset කරන්න එපා (NIST).",
          ],
          [
            "හරි password එකකුයි fail වුණු දෙවෙනි factor එකකුයි නම්",
            "වෙනත් factor එකක් දෙන්න, වෙලාවයි තැනයි එක්ක ඒ උත්සාහය ගැන ඒ කෙනාට කියන්න (OWASP).",
          ],
          [
            "Accessibility",
            "code එකට වඩා කෙටි page time limit එකක් එපා, screen readers කියවන errors.",
          ],
        ),
      ],
      example: [code("text", "Sign in fields දෙකක්", exampleCode.signInScreen)],
    },
  ),

  // ----- Scenario: එහෙම්මම වගේ page එක ---------------------------------------------------------------
  "the-relay": step(
    "Relay එක",
    "Kai email එකක link එකක් අනුව හරියටම Staff Login වගේ පේන page එකකට යනවා (“Staff Login වගේමයි”). එයා password එකයි code එකයි type කරනවා. ඒ site එක එයා type කරන ගමන්ම ඒවා ඇත්ත Staff Login එකට යවනවා (“ගහන ගමන්ම යවනවා”). Staff Login දකින්නේ හරි password එකකුයි හරි code එකකුයි (“password ✓ · code ✓”), fake site එක session එක තියාගන්නවා (“Kai ගේ session: හොරකම්”). දැන් passkey එකක් එක්ක: fake site එක passkey එකක් ඉල්ලනවා, ඒ address එකට phone එකේ එකක්වත් නැහැ (“මේ site එකට passkey නැහැ”). යවන්න මුකුත් නැහැ (“යවන්න දෙයක් නැහැ”).",
    {
      body: [
        p(
          "කවුරුහරි ඇත්ත treehouse එක ළඟම බොරු treehouse එකක් හදනවා. Kai බොරු දොර ළඟ password එකයි අද අංකයයි කියනවා. උදව්කාරයෙක් ඇත්ත දොර ළඟට දුවගෙන ගිහින් ඒවා කලින්ම කියලා ඇතුළට යනවා! ඒත් Kai ගේ මැජික් badge එක බොරු දොර ළඟ stamp කරන්නේ නැහැ, ඉතින් badge එක එක්ක උදව්කාරයාට මුකුත් ලැබෙන්නේ නැහැ.",
        ),
      ],
      example: [p("ඔයාගේ card එකයි PIN එකයි කියවලා ඇත්ත machine එකට යවන බොරු cash machine එකක්.")],
    },
    {
      body: [
        list(
          [
            "Adversary in the middle",
            "fake page එක type කරන ගමන්ම හැමදේම relay කරනවා. NIST: codes සහ push “phishing-resistant විදිහට සලකන්න බැහැ”, මොකද “impostor verifier කෙනෙක්ට authenticator output එකක් relay කරන්න පුළුවන්”.",
          ],
          [
            "Passkey එකක් origin එකට බැඳිලා",
            "fake site එකේ address එක වෙනස්, ඒ නිසා authenticator එක ඒකට sign කරන්නේ නැහැ (MDN, NIST §3.2.5.2).",
          ],
          [
            "Address එක මිනිස්සු අඳුනගනී කියලා විශ්වාස කරන්න එපා",
            "NIST phishing resistance අර්ථ දක්වන්නේ “claimant ගේ අවධානය මත රඳා නොපවතින” දෙයක් විදිහට.",
          ],
          ["Number matching මෙතනට උදව් වෙන්නේ නැහැ", "එකම fake page එකට ඇත්ත push අංකය පෙන්නන්න පුළුවන්."],
        ),
      ],
      example: [code("text", "Code එකට එරෙහිව passkey", exampleCode.theRelay)],
    },
  ),

  // ----- Scenario: approve, approve, approve --------------------------------------------------------
  "buzz-at-night": step(
    "රෑ 2 ට buzz",
    "Stranger ළඟ Kai ගේ password එක තියෙනවා (“Kai ගේ password leak”). Number matching එන්න කලින් Staff Login ඇහුවේ “Approve?” කියලා විතරයි. රෑ 2 ට Kai ගේ phone එක ආයෙ ආයෙත් buzz කරනවා (“approve? ×6”). බාගෙට නින්දෙන් ඉන්න එයා නවත්තන්න කියලා Approve ඔබනවා (“Kai විදිහට sign in”). Number matching එක්ක phone එක sign in page එකේ පෙන්නන අංකය ඉල්ලනවා (“පේන අංකය type කරන්න”), ඒක දකින්න පුළුවන් stranger ට විතරයි. Kai “මේ මම නෙවෙයි” ඔබනවා (“මම නෙවෙයි: report කළා”), Staff Login prompts නවත්තලා password එක lock කරනවා (“prompts නැහැ · lock කළා”).",
    {
      body: [
        p(
          "Password එක ඇහුණු කෙනෙක් මැදියමේ දිගටම Kai ගේ badge එකට call කරනවා. Buzz, buzz, buzz! Kai ට හරි නිදිමතයි, ඉතින් එයා ඒක නවත්තන්න විතරක් ඔව් ඔබනවා. දැන් badge එක දොරේ ලියලා තියෙන අංකයක් ඉල්ලනවා, Kai දොර ළඟ නැහැ. ඉතින් එයා “ඒ මම නෙවෙයි!” ඔබනවා.",
        ),
      ],
      example: [p("ඔයා දොර අරිනකම් නවත්තන්නේ නැතුව නාද වෙන doorbell එකක්.")],
    },
    {
      body: [
        list(
          [
            "MFA fatigue",
            "requests ගොඩක් යවලා, එකක් “කරදරේ නවත්තන්න” approve වෙයි කියලා බලාපොරොත්තු වෙන attackers ගැන NIST විස්තර කරනවා, සාමාන්‍ය approval තවදුරටත් පිළිගන්නේ නැහැ.",
          ],
          ["Number matching", "channels අතර secret එකක් ගෙනියනවා, නිදිමත tap එකකට ඒක කරන්න බැහැ."],
          ["Pushes සීමා කරන්න", "අන්තිම සාර්ථක sign in එකේ ඉඳන් ගණන් කරලා සීමාවකදී නවත්තන්න (NIST)."],
          [
            "“මේ මම නෙවෙයි”",
            "උත්සාහය ඉවර කරලා, password එක lock කරලා, security ට කියන්න ඕනේ, මොකද password එක දන්නවා කියලා පැහැදිලියි. OWASP: fail වුණු දෙවෙනි factors ගැන ඒ කෙනාට කියන්න.",
          ],
        ),
      ],
      example: [code("text", "එක රෑක prompts", exampleCode.buzzAtNight)],
    },
  ),
};
