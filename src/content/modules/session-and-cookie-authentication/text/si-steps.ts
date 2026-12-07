import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { compared, exampleCode, story, twoPlaces } from "./shared";

/**
 * Session and Cookie Authentication module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/session-and-cookie-authentication.md (approved 2026-12-07).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: ඔයාව මතක තියාගන්නවා -----------------------------------------------------------
  forgets: step(
    "HTTP ට අමතක වෙනවා",
    "Ana ගේ browser එක cart එක ඉල්ලනවා, හැබැයි ඉල්ලන්නේ කවුද කියලා Shop server A දන්නේ නැහැ (“ඔයා කවුද?”). ටිකකින් ආයෙත් ඉල්ලනවා. මුකුත් මතක නැහැ (“ආයෙත්, ඔයා කවුද?”).",
    {
      body: [
        p(
          "Desk එකේ ඉන්න aunty ට මූණු මතක තියාගන්න බැරි play centre එකක් හිතන්න. ඔයා එතනට යන හැම පාරම එයා අහනවා: “Hello! ඔයා කවුද?” විනාඩියකට කලින් ආවත් එහෙමයි.",
        ),
      ],
      example: [p("Help line එකකට call කරලා, හැම පාරම අලුත් කෙනෙක්ට මුල ඉඳන් ඔක්කොම කියනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "HTTP කියන්නේ stateless",
            "හැම request එකක්ම තනියම තේරුමක් තියෙන එකක්, දෙකක් එකම කෙනාගෙන් ආවා කියලා protocol එකේ කොහෙවත් කියන්නේ නැහැ.",
          ],
          [
            "ඒ නිසා හැම request එකක්ම තමන් කාගෙන්ද කියලා කියන්න ඕනේ",
            "browser එකට හැම පාරම password එක යවන්න පුළුවන්, හැබැයි එතකොට ඒක තියාගන්න වෙනවා. NIST SP 800-63B §5 කියන්නේ password එක ආයෙ ආයෙ පෙන්නනවට වඩා session එකක් හොඳයි කියලා.",
          ],
          [
            "සාමාන්‍ය උත්තර දෙකක් තියෙනවා",
            "server එක විස්තර තියාගන්න session id එකක් (මේ module එක), නැත්නම් විස්තර තමන්ම අරන් යන token එකක් (JWT module එක).",
          ],
        ),
      ],
      example: [code("http", "Session එකක් නැහැ, cart එකකුත් නැහැ", exampleCode.forgets)],
    },
  ),

  "signing-in": step(
    "Sign in වෙනවා",
    "Ana password එක යවනවා, Shop server A ඒක Users DB එකෙන් check කරනවා (“password ✓”). ඊට පස්සේ random අංකයක් හදලා session store එකේ ලියනවා (“8f3a → Ana”). ඒ අංකය cookie එකක දාලා ආපහු යවනවා, browser එක ඒක තියාගන්නවා (“cookie: 8f3a”).",
    {
      body: [
        p(
          "ඔයා aunty ට නමයි රහස් වචනෙයි එක පාරක් කියනවා. එයා පොතේ ලියනවා: “Sticker අංක 8 කියන්නේ Ana”. ඊට පස්සේ අංක 8 තියෙන sticker එකක් ඔයාගේ අතේ අලවනවා. දැන් ආයෙ රහස් වචනේ කියන්න ඕනේ නැහැ.",
        ),
      ],
      example: [p("බෑග් තියන counter එකක් වගේ: එක පාරක් බෑග් එක දුන්නාම, ඊට පස්සේ අංකය ඇති.")],
    },
    {
      body: [
        list(
          [
            "Password එක පාවිච්චි කරන්නේ එක පාරයි",
            "ඒක store කරපු hash එකක් එක්ක බලනවා, browser එකේ තියාගන්නේ නැහැ.",
          ],
          [
            "Session එක කියන්නේ server එකේ record එකක්",
            "මොන user ද, කවද්ද ඉඳන්ද, ඕන වෙන දේවල්. Cookie එකේ තියෙන්නේ ඒකේ id එක විතරයි.",
          ],
          [
            "Id එක අනුමාන කරන්න බැරි වෙන්න ඕනේ",
            "අඩුම තරමේ entropy bits 64 ක්, තමන්ම හදනවා නම් 128 ක්, cryptographically secure generator එකකින් (OWASP). ඊටත් හොඳයි framework එකේ එක පාවිච්චි කරන එක.",
          ],
          [
            "ඒකටම තේරුමක් තියෙන්න හොඳ නැහැ",
            "cookie එකක තේරුමක් නැති (opaque) අකුරු පේළියක් විතරක් තියෙන්න ඕනේ (SHOULD), පෞද්ගලික තොරතුරු කියවන්න පුළුවන් විදිහට තියෙන්නම බැහැ (SHALL NOT) (NIST SP 800-63B §5.1).",
          ],
          ["ඒකේ settings", "Secure, HttpOnly සහ SameSite වලට ඊළඟට වෙනම module එකක් තියෙනවා."],
        ),
      ],
      example: [code("http", "Password එක යනවා, cookie එක එනවා", exampleCode.signingIn)],
    },
  ),

  "comes-along": step(
    "Cookie එකත් එක්ක යනවා",
    "Ana තමන්ගේ orders බලනවා. කවුරුත් කියන්නේ නැතුව browser එක cookie එක එකතු කරනවා (“ඉබේම යනවා”). Shop server A ඒ අංකය session store එකෙන් හොයලා, ඒ Ana කියලා දැනගෙන (“8f3a = Ana ✓”), orders යවනවා.",
    {
      body: [
        p(
          "දැන් ඔයා desk එකට යන හැම පාරම sticker එක අතේම තියෙනවා. Aunty අංකය බලනවා, පොත බලනවා, කියනවා: “ආ, hello Ana!”",
        ),
      ],
      example: [p("Hospital එකේ අතේ දාන band එක වගේ: nurses අංකය කියවලා ඔයා කවුද කියලා බලනවා.")],
    },
    {
      body: [
        list(
          [
            "ඒක කරන්නේ browser එක",
            "cookie එක තියාගෙන, ඒ site එකට යන ගැළපෙන හැම request එකකම යවනවා. JavaScript මුකුත් ඕනේ නැහැ, HttpOnly දැම්මොත් JavaScript වලට ඒක කියවන්නවත් බැහැ.",
          ],
          [
            "Server එක හැම request එකකදීම ඒක හොයනවා",
            "session එකක වියදම ඒකයි, ශක්තියත් ඒකයි. Record එක මැකුවොත් session එක එවෙලේම ඉවරයි (පියවර 8).",
          ],
          [
            "fetch එක්ක",
            'තමන්ගේම origin එකට cookies ඉබේම යනවා. වෙන origin එකකට නම් credentials: "include" ඕනේ, ඒ server එකත් ඒකට ඉඩ දෙන්න ඕනේ (CORS).',
          ],
          [
            "“ඉබේම” යන එකේ අනතුරක් තියෙනවා",
            "වෙන site එකක් request එක යැව්වත් browser එක cookie එක යවන්න පුළුවන්. RFC 6265 §8.2 මේකට ambient authority කියනවා; ඒකෙන් ආරක්ෂා වෙන හැටි CSRF module එකේ.",
          ],
        ),
      ],
      example: [code("http", "හැම request එකකම cookie එක", exampleCode.comesAlong)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Sessions තියෙන තැන -----------------------------------------------------------
  "one-store": step(
    "Servers දෙකක්, store එකයි",
    "මුලින්ම, Shop server A session එක තමන්ගේම memory එකේ තියාගන්නවා (“8f3a: මෙතන විතරයි”). Ana ගේ ඊළඟ request එක යන්නේ server B ට, ඒක මේ අංකය ගැන අහලවත් නැහැ (“8f3a? දන්නේ නැහැ”), ඒ නිසා Ana sign out වෙලා වගේ පේනවා. ඊට පස්සේ servers දෙකම එක store එකක් share කරනවා, server B එතනින් එයාව හොයාගන්නවා (“8f3a = Ana ✓”).",
    {
      body: [
        p(
          "Play centre එකට දෙවෙනි desk එකක් එනවා. හැබැයි පොත තියෙන්නේ පළවෙනි desk එකේ, ඒ නිසා sticker 8 කවුද කියලා දෙවෙනි aunty දන්නේ නැහැ. එයාලා දෙන්නටම බලන්න පුළුවන් විදිහට එක පොතක් මැද තියලා ඒක හදාගන්නවා.",
        ),
      ],
      example: [p("එකම clinic එකේ doctors ලා දෙන්නෙක් එකම patient files ටික share කරනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Server එකේ copies කීපයක් traffic එක බෙදාගන්නවා",
            "request එකක් ඒ ඕනම එකකට යන්න පුළුවන්. එක copy එකක memory එකේ තියෙන session එකක් අනිත් ඒවායේ නැහැ, ඒ copy එක restart වුණොත් සම්පූර්ණයෙන්ම නැති වෙනවා (REST APIs module එක).",
          ],
          [
            "සාමාන්‍ය උත්තරය share කරන store එකක්",
            "ගොඩක් වෙලාවට Redis: ඉක්මන් lookups, ඉබේම expire වෙන records.",
          ],
          [
            "ගෙවන මිල",
            "ඒක තව එක system එකක්, ඒක වැටුණොත් කවුරුත් sign in වෙලා නැහැ. ඒ නිසා copies කීපයක් run කරන්න.",
          ],
          [
            "Sticky sessions",
            "මේවායින් user කෙනෙක්ව හැම පාරම එකම server එකට යවනවා. ඒකෙන් වෙන්නේ ප්‍රශ්නේ හැංගෙන එක, විසඳෙන එක නෙවෙයි.",
          ],
          [
            "කොච්චර ලොකු වෙන්න පුළුවන්ද?",
            "RFC 10017 §6.1.2.3 server-side sessions නිර්දේශ කරන්නේ පොඩි BFFs වලට විතරයි. ලොකු sites වලටත් share කරන stores වැඩ, හැබැයි ප්‍රමාණය හරියට හදලා බලාගන්න ඕනේ.",
          ],
        ),
      ],
      example: [code("text", "Redis එකේ session එකක්", exampleCode.redis)],
    },
  ),

  "inside-cookie": step(
    "Cookie එක ඇතුළේ",
    "තව විදිහක්: Shop server A විස්තර cookie එකේම ලියලා sign කරනවා (“sign කළා: user 7”). Ana ගේ ඊළඟ request එක යන්නේ server B ට, ඒක signature එක check කරනවා, store එකක් ඕනේ නැහැ (“signature ✓ · lookup නැහැ”). හැබැයි server එකේ මකන්න දෙයක් නැහැ (“cancel කරන්න දෙයක් නැහැ”).",
    {
      body: [
        p(
          "අංකයක් වෙනුවට aunty ඔයාගේ sticker එකේ “Ana” කියලා ලියලා seal එකක් ගහනවා. දැන් පොතක් නැතුව ඕනම desk එකකට ඒක කියවන්න පුළුවන්. හැබැයි එයාට ඔයාව ගෙදර යවන්න ඕන වුණොත්, කපලා දාන්න දෙයක් නැහැ.",
        ),
      ],
      example: [p("Concert එකක කොළ ticket එකක් වගේ: ඕනම දොරකදී බලන්න ලේසියි, ආපහු ගන්න අමාරුයි.")],
    },
    {
      body: [
        list(
          [
            "Client-side session එකක්",
            "data තියෙන්නේ sign කරපු, ගොඩක් වෙලාවට encrypt කරපු cookie එකක. Server එක මුකුත් තියාගන්නේ නැහැ.",
          ],
          [
            "JWT එකක් වගේමයි",
            "lookup එකක් නැහැ, හැබැයි දැනටමත් දීපු sessions පාලනය කරන්න අමාරුයි (RFC 10017 §6.1.2.3). ඒවා කෙටි කරන්න, නැත්නම් cancel කරපු ඒවායේ list එකක් තියාගන්න, ඒකත් ආයෙ lookup එකක්.",
          ],
          [
            "පෞද්ගලික දෙයක් තියෙනවා නම් encrypt කරන්න",
            "signature එකකින් නවත්තන්නේ වෙනස් කරන එක, කියවන එක නෙවෙයි.",
          ],
          [
            "ඉඩ සීමිතයි",
            "browsers එක cookie එකකට අඩුම තරමේ bytes 4,096 ක් දෙනවා (RFC 6265 §6.1), ගොඩක් වෙලාවට ඊට වඩා වැඩි නැහැ, හැම request එකකම ඒක යනවා.",
          ],
          ["උදාහරණ", "iron-session, Rails වල cookie store එක, JWT sessions එක්ක Auth.js."],
        ),
      ],
      example: [
        code(
          "text",
          "විස්තර තියෙන තැන",
          twoPlaces({
            server: "server-side session",
            client: "client-side session",
            store: "store",
            user: "user 7",
            signature: "signature",
            nothing: "(මුකුත් නැහැ)",
          }),
        ),
      ],
    },
  ),

  "session-or-token": step(
    "Session එකක්ද, token එකක්ද?",
    "එකම request එක, විදි දෙකකට. Session එකක් එක්ක, Shop server A ඒක store එකෙන් හොයනවා (“session: හොයලා බැලුවා”), shop එකට ඕනම වෙලාවක ඒක ඉවර කරන්න පුළුවන් (“එවෙලේම cancel කරන්න පුළුවන්”). Token එකක් එක්ක, server B තනියම check කරනවා (“token: මෙතනම බැලුවා”).",
    {
      body: [
        p(
          "Play centre එකක් විතරක් තියෙනවා නම් sticker අංකයක් හොඳයි: aunty ට ඕනම වෙලාවක පොතෙන් ඔයාව කපන්න පුළුවන්. තැන් ගොඩකට, එකිනෙකාට call කරන්නේ නැතුව ඔයාව ගන්න ඕන නම්, seal එක ගහපු ticket එකක් හොඳයි.",
        ),
      ],
      example: [p("එක hotel එකකට key card එකක්; රටවල් ගොඩකට passport එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "එක website එකකුයි ඒකේම backend එකයිද? Session cookie එකක්",
            "සරලයි, එවෙලේම cancel කරන්න පුළුවන්, JavaScript වලට අහුවෙන දෙයක් නැහැ. මේ වගේ apps වලට OAuth ඕනෙම නැති වෙන්නත් පුළුවන් කියලා RFC 10017 §7.1 කියනවා.",
          ],
          [
            "APIs ගොඩක්, mobile apps, වෙන companies වල apps ද? Tokens",
            "හැම service එකකටම තනියම check කරන්න පුළුවන්, cookies නම් sites අතරේ යන්නේ නැහැ.",
          ],
          [
            "ඒ APIs ඕන කරන front end එකක්ද? දෙකම",
            "BFF එකක් browser එකට session cookie එකක් දීලා tokens පිටිපස්සේ තියාගන්නවා (OAuth 2.0 module එක).",
          ],
          [
            "Tokens තෝරන්න හේතුවක් නොවෙන දේවල්",
            "“sessions ලොකු කරන්න බැහැ” (share කරන store එකක් එක්ක පුළුවන්), නැත්නම් “JWTs තමයි අලුත්”.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Session එකයි token එකයි",
          compared({
            sessionName: "session cookie",
            session: [
              "check: lookup එකකින්",
              "cancel: එවෙලේම",
              "වෙන sites: බැහැ",
              "JavaScript ට අහුවෙනවද: නැහැ",
            ],
            tokenName: "token",
            token: [
              "check: signature එකකින්",
              "cancel: expire වුණාම",
              "වෙන sites: පුළුවන්",
              "JavaScript ට අහුවෙනවද: ගොඩක් වෙලාවට",
            ],
          }),
        ),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 3: Sessions ආරක්ෂා කරනවා --------------------------------------------------------
  "new-number": step(
    "Sign in වෙද්දී අලුත් අංකයක්",
    "Sign in වෙන්න කලිනුත් Ana ට cart එකට session එකක් තියෙනවා (“guest: 2c71”). එයා sign in වෙනවා. Shop server A පරණ අංකය විසි කරලා අලුත් එකක් හදනවා (“2c71 මැකුවා · 8f3a = Ana”), cart එකත් ඒකට මාරු වෙනවා. Browser එකට අලුත් cookie එක ලැබෙනවා (“cookie: 8f3a”).",
    {
      body: [
        p(
          "ඔයාට අංක 2 තියෙන guest sticker එකක් තිබුණා. ඔයා කවුද කියලා කිව්වම aunty ඒක ගලවලා අලුත්ම එකක් දෙනවා, අංක 8. ඒ නිසා කවුරුහරි පරණ අංකය දැකලා තිබුණත්, දැන් ඒකෙන් වැඩක් නැහැ.",
        ),
      ],
      example: [p("අලුත් ගෙදරකට යද්දී දොරේ lock මාරු කරනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "ඇයි?",
            "කවුරුහරි දැනටමත් පරණ id එක දන්නවා වෙන්න පුළුවන්. ඒකම “Ana” වුණොත් එයත් Ana වෙනවා. මේකට session fixation කියනවා (RFC 6265 §8.4, සහ scenario “හොරෙන් දීපු session id එක”).",
          ],
          [
            "නීතිය",
            "අයිතිවාසිකම් වෙනස් වෙන හැම වෙලාවෙම, විශේෂයෙන්ම sign in වෙද්දී, session id එක අලුත් කරන්න (OWASP). Session secret එක හදන්නම ඕනේ (SHALL) sign in වුණ එකේ කෙළින්ම ප්‍රතිඵලයක් විදිහට කියලා NIST කියනවා.",
          ],
          ["පරණ එක මකන්න", "ඉතුරු වෙන්න ඕන දේ විතරක් copy කරන්න, cart එක වගේ."],
          ["තමන් හදපු නැති id එකක් කවදාවත් ගන්න එපා", "නොදන්න එකක් ආවොත්, ඒක අත ඇරලා අලුත් එකක් හදන්න."],
          [
            "Frameworks මේක කරනවා, හැබැයි හැමවෙලේම ඉබේම නෙවෙයි",
            "req.session.regenerate(), session_regenerate_id(true) නැත්නම් changeSessionId() හොයන්න.",
          ],
        ),
      ],
      example: [code("text", "Express වල session එක අලුත් කරනවා", exampleCode.regenerate)],
    },
  ),

  ending: step(
    "ඉවර කරනවා",
    "හැම session එකකටම සීමා තියෙනවා (“නිකන් මි. 30 · උපරිම පැ. 24”). Ana sign out වෙනවා. Shop server A session එක store එකෙන් මකලා (“8f3a මැකුවා”), cookie එක අමතක කරන්න කියලා browser එකට කියනවා (“sign out වුණා”). පරණ අංකය ආයෙත් ආවත්, ඒකට තේරුමක් නැහැ (“8f3a? දන්නේ නැහැ”).",
    {
      body: [
        p(
          "ඔයා ගෙදර යද්දී aunty ඔයාගේ අංකය පොතෙන් කපලා, sticker එක ගලවනවා. ඔයා ball pit එකේ නිදාගත්තත්, ටික වෙලාවකින් එයා ඒක කපනවා.",
        ),
      ],
      example: [p("Buttons ඔබන එක නැවැත්තුවොත් card එක ආපහු දීලා වැඩේ ඉවර කරන ATM එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "සීමා දෙකක්, දෙකම server එකේ (OWASP, NIST SP 800-63B §5.2)",
            "අන්තිම request එකේ ඉඳන් idle timeout එකක්, sign in වුණ වෙලාවේ ඉඳන් overall timeout එකක්. සාමාන්‍ය sites වලට OWASP කියන්නේ idle විනාඩි 15–30 ක්; level 2 වලට NIST නිර්දේශ කරන්නේ උපරිම idle පැයක්, overall පැය 24 ක්.",
          ],
          [
            "Cookie එකේ expiry එකවත් (NIST), browser එක වහන එකවත් විශ්වාස කරන්න එපා",
            "“continue where you left off” එක්ක session cookies ආයෙත් එන්න පුළුවන් (MDN).",
          ],
          [
            "Sign out වෙනවා කියන්නේ server එකේ session එක මකන එක",
            "cookie එක මකන එක හොඳ පුරුද්දක් විතරයි (scenario “මැකුවේ cookie එක විතරයි”).",
          ],
          [
            "හැම තැනින්ම sign out",
            "sessions කියන්නේ records නිසා, user කෙනෙක්ගේ devices ඔක්කොම බලලා මකන්න පුළුවන්, උදාහරණයක් විදිහට password එක මාරු කළාම. Tokens එක්ක ඒක අමාරුයි.",
          ],
        ),
      ],
      example: [code("http", "Sign out වෙනවා", exampleCode.logout)],
    },
  ),

  // ----- Scenario: හොරෙන් දීපු session id එක -------------------------------------------------------
  "attackers-number": step(
    "Attacker ගේම අංකය",
    "Attacker shop එකට ගිහින් guest අංකයක් ගන්නවා (“guest: 2c71”). ඒක තියෙන link එකක් Ana ට යවනවා. Shop එකේ මේ version එක links වලින් එන ids පිළිගන්නවා, Ana sign in වුණත් ඒකම තියාගන්නවා (“2c71 → Ana”). මුල ඉඳන්ම ඒක දන්න attacker දැන් Ana වෙලා (“2c71 = Ana · 200 OK”).",
    {
      body: [
        p(
          "ඔයා desk එකට යන්න කලින් කවුරුහරි එයාගේම sticker එක ඔයාට දුන්නා. Aunty ඒ අංකය ළඟ “Ana” කියලා ලිව්වා, අනිත් කෙනාටත් තියෙන්නේ ඒ අංකයමයි.",
        ),
      ],
      example: [p("හොරෙක් ඔයාට padlock එකක් තෑගි දීලා, වැඩිපුර යතුර එයා තියාගන්නවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Session fixation, පියවර තුනකින් (RFC 6265 §8.4)",
            "id එකක් දෙනවා, ඒකෙන් sign in වෙනකම් ඉන්නවා, ඊට පස්සේ පාවිච්චි කරනවා.",
          ],
          [
            "මේකට වැරදි දෙකක් ඕනේ, එකක් හැදුවත් නවතිනවා",
            "server එක මේ browser එකට දීපු නැති id එකක් පිළිගන්න එක (URL එකකින්, නැත්නම් තව subdomain එකක් දාපු), සහ sign in වෙද්දී ඒක අලුත් නොකරන එක.",
          ],
          [
            "__Host- කියන prefix එක උදව් වෙනවා",
            "නම ඒකෙන් පටන් ගන්න cookie එකක් subdomain එකකින් දාන්න බැහැ.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "කළේ මෙහෙමයි",
          story([
            "attacker 2c71… ගන්නවා",
            "Ana /?id=2c71… open කරනවා",
            "Ana sign in: 2c71… = Ana",
            "attacker 2c71… පාවිච්චි කරනවා",
          ]),
        ),
      ],
    },
  ),

  // ----- Scenario: මැකුවේ cookie එක විතරයි --------------------------------------------------------
  "browser-only": step(
    "Browser එකෙන් විතරක් මැකුණා",
    "කවුරුහරි share කරන computer එකකදී Ana ගේ cookie එක copy කළා (“copy කළා: 8f3a”). Ana sign out වෙනවා, හැබැයි shop එකේ මේ version එක මකන්නේ එයාගේ browser එකේ එක විතරයි (“sign out වුණා”). Session එක තාම store එකේ (“8f3a → තාම Ana”). Attacker copy එක පාවිච්චි කරනවා, ඒක වැඩ (“8f3a = Ana · 200 OK”).",
    {
      body: [
        p(
          "ඔයා sticker එක ගැලෙව්වා, හැබැයි aunty ට පොතෙන් ඒක කපන්න අමතක වුණා. ඔයාගේ sticker එකේ copy එකක් තියෙන කෙනෙක්ට තාම ඔයා වෙන්න පුළුවන්.",
        ),
      ],
      example: [p("Lock එක මාරු කරන්නේ නැතුව, තමන් ළඟ තියෙන යතුර විසි කරනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Cookie එකක් මැකුවට ඒකේ copy එකක් cancel වෙන්නේ නැහැ (OWASP)",
            "server එක session එකයි, ඒකට අයිති හැම id එකයි මකන්න ඕනේ.",
          ],
          [
            "Client-side sessions වල මේ ප්‍රශ්නේ හැදිලාම තියෙන්නේ",
            "server එකේ මකන්න දෙයක් නැහැ (පියවර 5).",
          ],
          [
            "අන්තිම ආරක්ෂාව overall timeout එක",
            "copy එක දිගටම පාවිච්චි කරන attacker කෙනෙක් idle timeout එකට අහුවෙන්නේ නැහැ.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "බාගෙට කරපු sign out එකක්",
          story([
            "cookie එක copy වුණා: 8f3a…",
            "Ana sign out: cookie එක මැකුණා",
            "store එකේ තාම 8f3a…",
            "attacker 8f3a… පාවිච්චි කරනවා",
          ]),
        ),
      ],
    },
  ),
};
