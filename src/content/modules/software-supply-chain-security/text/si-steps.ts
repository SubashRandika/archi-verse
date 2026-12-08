import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { cooldown, exampleCode, jobs, label, rangeDays } from "./shared";

/**
 * Software Supply Chain Security module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/software-supply-chain-security.md (approved 2026-12-08).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Cake එකේ තියෙන්නේ මොනවද? -------------------------------------------------------
  "many-cooks": step(
    "එක cake එකයි, cooks ලා ගොඩයි",
    "Laptop එක registry එකෙන් package එකක් ඉල්ලනවා (“1ක් ඉල්ලනවා”). එකින් එක තුනක් එනවා (“3ක් ආවා”). Laptop එක recipe එක ඉස්සරහට දෙනවා. Build server එකත් ඒ තුනම අරන් shop එක හදනවා, ඒක Ana ට එනවා (“shop එක ✓”).",
    {
      body: [
        p(
          "Mia ට cake එකක් හදන්න ඕනේ. එයා market එකෙන් icing ගන්නවා. හැබැයි icing හදන්නේ cream වලින්, cream හදන්නේ සීනි වලින්! Mia ට ඕන වුණේ එක දෙයයි, දැන් එයාගේ cake එකට cooks ලා තුන් දෙනෙක් අත ගහලා. එයාලා එක්කෙනෙක්වත් Mia දැකලා නැහැ.",
        ),
      ],
      example: [p("ඔයා birthday එකට යාළුවෙක්ට කතා කරනවා, එයා එයාගේ යාළුවොත් එක්කන් එනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Packages ටිකක් තෝරන්නේ ඔයා, අනිත් ඒවා තෝරන්නේ ඒ packages",
            "ඒවාට කියන්නේ transitive dependencies. මේ app එකේම project එකේ packages 40යි, lockfile එකේ entries 835යි (2026 දෙසැම්බර්).",
          ],
          [
            "ඒවා අතර බිත්ති නැහැ",
            "සාමාන්‍යයෙන් app එකට පුළුවන් හැමදේම ඒවාටත් පුළුවන් (OWASP): laptop එකේ, build server එකේ, Ana ගේ browser එකේ.",
          ],
          [
            "Supply chain කියන්නේ මඟ තියෙන ඔක්කොම",
            "packages, ඒවා ලියන අය, registry එක, build tools, build server එක. OWASP Top 10 (2025) එකේ අංක 3.",
          ],
          [
            "හැම package එකක්ම කියන්නේ කෙනෙක්ව විශ්වාස කරනවා කියන එක",
            "ඒක බලාගන්න කෙනෙක් ඉන්නවද? ඒක තව මොනවද ගේන්නේ? තමන්ම පේළි දහයක් ලිව්වොත් මදිද?",
          ],
          ["මේක ගෙනාවේ කවුද?", "npm explain, npm ls වලින් බලන්න පුළුවන්."],
        ),
      ],
      example: [code("text", "demo-sugar ආවේ කොහෙන්ද?", exampleCode.manyCooks)],
    },
  ),

  "bad-ingredient": step(
    "නරක එක දෙයක්",
    "Attacker author ගේ account එක අල්ලගන්නවා (“account එක ගියා!”). Author ගේ නමින් අලුත් version එකක් publish කරනවා (“අලුත්: 1.4.3”). Build server එක ගැළපෙන අලුත්ම එක ගන්නවා (“1.4.3 ගන්නවා”). Shop එක හදලා, Ana ට එනවා (“ඇතුළේ නරක code”).",
    {
      body: [
        p(
          "හොරෙක් icing හදන cook ගේ apron එකයි තොප්පියයි ගන්නවා. එයා market එකේ රාක්කෙට අලුත් බෝතලයක් තියනවා: “Fresh icing!” පේන්නේ හැමදාම වගේමයි. අලුත්ම එක නිසා Mia ගේ kitchen එක ඒක ගන්නවා. දැන් මුළු cake එකම නරකයි, Ana ත් කටක් කාලා.",
        ),
      ],
      example: [p("තැපැල් ඇඳුමක් ඇඳගත්ත කෙනෙක් වගේ. ඔයා හිතන්නෙවත් නැතුව දොර අරිනවා.")],
    },
    {
      body: [
        list(
          [
            "^1.4.0 කියන්නේ",
            "1.4.0 හෝ ඊට අලුත් ඕනම එකක්, 2.0.0 ට අඩු. ඒ නිසා ඔයාට එන දේ තීරණය කරන්නේ author, නැත්නම් එයාගේ account එක තියෙන කෙනා.",
          ],
          [
            "Lockfile එකක් නැත්නම් npm එක 1.4.3 එකපාරටම ගන්නවා",
            "shop team එකේ කවුරුත් පේළියක්වත් වෙනස් කරන්න ඕනේ නැහැ.",
          ],
          [
            "Browser එකේදී මේක XSS වගේ (ඒ module එක)",
            "code එක run වෙන්නේ shop එක විදිහට, ඒ නිසා Ana type කරන දේ කියවන්න පුළුවන්.",
          ],
          [
            "Content Security Policy එකකින් ඒක run වෙන එක නවතින්නේ නැහැ",
            "ඒක shop එකේම files වල කොටසක්. Data යවන තැන් සීමා කරන්න විතරයි පුළුවන්.",
          ],
          [
            "axios එකට මේක වුණා",
            "2026 මාර්තු වල, maintainer කෙනෙක්ගේ account එකකින් නරක versions දෙකක් publish කළා. පැය තුනක් විතර online තිබ්බා.",
          ],
          [
            "ඔයා packages publish කරනවා නම්",
            "security key එකකුත් එක්ක sign in වෙන්න. බොරු sign-in page එකකට ඒක මඟහරින්න හරිම අමාරුයි (npm).",
          ],
        ),
      ],
      example: [code("text", "ගැළපෙන අලුත්ම එක", rangeDays("ඊයේ", "අද"))],
    },
  ),

  "look-alike-jar": step(
    "එක වගේ බෝතලේ",
    "Attacker නම හරියටම වගේ package එකක් publish කරනවා (“අලුත්: demo-icng”). Developer වැරදිලා type කරනවා (“npm i demo-icng”), වැරදි එක එනවා (“වැරදි package එක!”). දෙවෙනි පාර: developer නම author ගේ page එකෙන් copy කරනවා (“නම බැලුවා ✓”), හරි එක එනවා.",
    {
      body: [
        p(
          "හොඳ icing බෝතලේ ළඟින්, හොරා label එක එක වගේම බෝතලයක් තියනවා. එක පොඩි අකුරක් අඩුයි! Mia හදිසියේ වැරදි එක ගන්නවා. දැන් ඉතින් එයා හැම label එකක්ම හිමින් කියවනවා, අකුරෙන් අකුර.",
        ),
      ],
      example: [p("ලුණුයි සීනියි පේන්නේ එක වගේ. පෙට්ටියේ ලියලා තියෙන දේ කියවන එක හොඳයි.")],
    },
    {
      body: [
        list(
          ["Typosquatting", "ඇඟිල්ල ටිකක් ලිස්සුවොත් type වෙන නමක්. npm එක මේ වගේ නම් block කරන්න බලනවා."],
          [
            "Slopsquatting",
            "AI assistant කෙනෙක් නැති package එකක් කියනවා, attacker කෙනෙක් ඒ නම register කරනවා (OWASP).",
          ],
          [
            "Dependency confusion",
            "ඔයාලගේ company එකේ recipes කියලා private package එකක් තියෙනවා. කවුරුහරි public recipes එකක් ලොකු version එකකින් publish කරනවා, npm එක ඒක ගන්න පුළුවන් (OWASP).",
          ],
          [
            "Private packages වලට scope එකක් දෙන්න, scope එකට registry එකක් දෙන්න",
            "එතකොට npm එක ඒවා public registry එකෙන් අහන්නෙම නැහැ.",
          ],
          ["අලුත් නම් lockfile එකේ පේනවා", "ඒ නිසා හැම pull request එකකම ඒකේ වෙනස්කම් බලන්න."],
        ),
      ],
      example: [code("text", "@shop packages එන තැන", exampleCode.lookAlikeJar)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Kitchen දොර ළඟ -----------------------------------------------------------------
  "sealed-list": step(
    "Seal කරපු බඩු list එක",
    "Laptop එක ගත්ත දේ හරියටම ලියලා, list එක ඉස්සරහට දෙනවා (“list: 1.4.2 + seal”). Attacker ආයෙත් නරක version එකක් publish කරනවා (“අලුත්: 1.4.3”). Build server එක තාම ගන්නේ 1.4.2 (“seal එක හරි ✓”), Ana ට හොඳ shop එකක් එනවා (“shop එක ✓”). ඊළඟ පාර, මාරු කරපු file එකක් 1.4.2 විදිහට එනවා. Build server එක බලලා නවතිනවා (“seal කැඩිලා: බැහැ”).",
    {
      body: [
        p(
          "Mia හරිම හරියට list එකක් ලියනවා: “Icing, බෝතල් අංක 142, රතු seal එකත් එක්ක.” දැන් kitchen එක ගන්නේ ඒ බෝතලේ විතරයි. අලුත් එකක්? List එකේ නැහැ! Seal එක කැඩුණ 142? ඒකත් කෙලින්ම ආපහු.",
        ),
      ],
      example: [p("අරිද්දී “ටොක්” ගාන jam බෝතල් මූඩිය වගේ. “ටොක්” ගෑවේ නැද්ද? එහෙනම් කවුරුහරි ඇරලා.")],
    },
    {
      body: [
        list(
          [
            "Lockfile එක (package-lock.json)",
            "හැම package එකකම හරියටම version එකයි hash එකයි, ඔයා තෝරපු නැති ඒවාත් එක්ක. ඒක commit කරන්න.",
          ],
          [
            "Build server එකේ npm ci පාවිච්චි කරන්න",
            "ඒ දේම install කරනවා, මුකුත් වෙනස් කරන්නේ නැහැ, package.json එකේ වෙන දෙයක් තිබ්බොත් නවතිනවා.",
          ],
          ["එක byte එකක් මාරු වුණත් නවතිනවා", "error එකට කියන්නේ EINTEGRITY."],
          [
            "npm install එකත් lockfile එක අහනවා",
            "හැබැයි npm update, නැත්නම් npm install demo-icing කළොත්, ගැළපෙන අලුත්ම version එක ගන්නවා.",
          ],
          [
            "ඒකෙන් කියන්නේ “කලින් වගේමයි” කියලා, “හොඳයි” කියලා නෙවෙයි",
            "පළවෙනි බෝතලේ නරක නම්, හැමදාම එන්නේ ඒ නරක බෝතලේමයි.",
          ],
          ["Package එකක තියෙන lockfile එක ගණන් ගන්නේ නැහැ", "ඔයාගේ එක විතරයි."],
        ),
      ],
      example: [code("json", "Lockfile එකේ එක entry එකක්", exampleCode.sealedList)],
    },
  ),

  "keys-in-kitchen": step(
    "Kitchen එකේ යතුරු",
    "මේ පාර නරක version එක list එකට ඇවිල්ලා. Install වෙද්දීම ඒක program එකක් run කරනවා (“script එක run වෙනවා”). ඒක shop එකේ key එක හොයාගෙන එළියට යවනවා (“key එක ගත්තා!”). Team එක key එකයි පුරුදු දෙකකුයි මාරු කරනවා (“scripts, keys නැහැ”). ඒ package එකම ආයෙත් එනවා, පරණ key එකෙන් වැඩක් නැහැ (“මුකුත් නැහැ”).",
    {
      body: [
        p(
          "Icing ගේන මාමා කෙලින්ම kitchen එක ඇතුළට එනවා. තාම කවුරුත් බෝතලේ ඇරලවත් නැහැ! හැබැයි කොක්කේ shop එකේ යතුර එල්ලලා තිබ්බා, අයියෝ, දැන් නැහැ. ඒ නිසා Mia අලුත් lock එකක් දාලා නීති දෙකක් හදනවා: ගේන බඩු දොර ළඟින් තියන්න. කොක්කේ යතුරු එල්ලන්න එපා.",
        ),
      ],
      example: [p("Pipe හදන මාමා එද්දී, ඔයාගේ කැටේ sink එක උඩ තියන්නේ නැහැ වගේ.")],
    },
    {
      body: [
        list(
          [
            "Install වෙද්දීම packages වලට programs run කරන්න පුළුවන්",
            "preinstall, install, postinstall. npm 10 නිකන්ම ඉඩ දෙනවා, ඒවාට හැම environment variable එකක්ම කියවන්න පුළුවන්.",
          ],
          [
            "npm 12 ඒවා block කරනවා",
            "ඔයා npm approve-scripts වලින් package එකකට ඉඩ දෙනකම්. පරණ versions වල ignore-scripts=true දාන්න. ඒවා ඕන packages ටිකයි: මේ app එකේ project එකේ 835න් 1යි.",
          ],
          ["ඒක විතරක් මදි", "build එක, tests, package එක පාවිච්චි කරද්දීත් ඒකේ code එක run වෙනවා."],
          [
            "ඒ නිසා රහස් ඈතින් තියන්න",
            "install, build, test කරන්නේ ඒවා නැතුව. Deploy කරන අන්තිම job එකට විතරක් key එකක්: ටික වෙලාවකට, ටික දෙයක් කරන්න විතරක්.",
          ],
          ["Laptops ත් එහෙමයි", "ඒවායේ sign-ins, SSH keys, .env files තියෙනවා."],
          [
            "Shai-Hulud (2025 සැප්තැම්බර්) කියන්නේ worm එකක්",
            "install script එකකින් sign-ins හොරකම් කරලා, ඒවායින් ඊළඟ packages වලටත් ගියා: 500කට වඩා (CISA).",
          ],
          ["Run වුණා නම්", "එතන තිබ්බ හැම රහසක්ම එළියට ගිහින් කියලා හිතන්න. ඔක්කොම මාරු කරන්න."],
        ),
      ],
      example: [code("text", "Scripts නැහැ, රහස් වෙනම", jobs("රහස් නැහැ", "එක key එකයි"))],
    },
  ),

  "not-too-new": step(
    "අලුත් වැඩියි, පරණ වැඩියි",
    "අලුත් version එකක් එනවා (“1.4.3: පැයක් පරණයි”). Team එක තාම ගන්නේ නැහැ (“දවස් 3ක් ඉන්නවා”). ඒ අතරේ අනිත් අය ඒක නරකයි කියලා දැනගන්නවා (“1.4.3: අයින් කළා”). ඊට පස්සේ තව ආරංචියක්: දැනටමත් පාවිච්චි කරන cream එකේ hole එකක් (“hole: demo-cream”). දැන් එයාලා ඉන්නේ නැහැ. හදපු cream එක build server එකටයි Ana ටයි යනවා (“හැදුවා ✓”).",
    {
      body: [
        p(
          "Market එකේ අලුත් icing! Mia දවස් කීපයක් ඉන්නවා. කාගෙහරි බඩ රිදුණොත් එයාට ආරංචි වෙනවා. හැබැයි කවුරුහරි call කරලා “ඔයාගේ පරණ cream එක නරක් වෙලා!” කිව්වොත්? එතකොට ඉන්නේ නැහැ. එවෙලේම මාරු කරනවා.",
        ),
      ],
      example: [p("Soup එක රස්නෙද කියලා මුලින් තාත්තා බලනවා වගේ. හැබැයි ගිය මාසේ yoghurt එක කන්න එපා.")],
    },
    {
      body: [
        list(
          [
            "Cooldown එකක්",
            "දවස් කීපයක් පරණ versions විතරක් ගන්න. ඒ වෙද්දී ගොඩක් වෙලාවට අනිත් අය දැනගෙන. නරක axios එක (පියවර 2) පැය තුනකින් අයින් කළා.",
          ],
          [
            "npm 12 වල ඒකට setting එකක් තියෙනවා",
            "min-release-age=3, දවස් වලින්. npm 10 වල දිනයක් එක්ක --before තියෙනවා.",
          ],
          [
            "Setting එක වැඩද කියලා බලන්න",
            "npm 10 මුකුත් නොකියා අලුත් එක ගණන් ගන්නේ නැහැ, නරක version එකත් install කරනවා.",
          ],
          [
            "Security fixes වලට පෝලිමක් නැහැ",
            "වැඩිය හිටියොත් ඒකත් risk එකක්, දන්න holes හැමෝටම try කරන නිසා. npm 12 වල min-release-age-exclude වලින් ඉඩ දෙන්න පුළුවන්.",
          ],
          [
            "npm audit",
            "ඔයාගේ packages වල නම්, versions registry එකට යවලා, දන්න holes පෙන්නනවා. කවුරුත් තාම දන්නේ නැති නරක එකක් ඒකටත් පේන්නේ නැහැ, පෙන්නන හැම hole එකක්ම ඔයාට බලපාන්නෙත් නැහැ.",
          ],
          [
            "Updates කියන්න bot කෙනෙක්ට දෙන්න",
            "Dependabot, Renovate වගේ. Tests run වෙනවා, මනුස්සයෙක් බලනවා.",
          ],
        ),
      ],
      example: [code("text", "අඩුම දවස් 3ක් පරණ ඒවා විතරයි", cooldown("පැය 1", "අවුරුදු 1"))],
    },
  ),

  // ----- පරිච්ඡේදය 3: Kitchen එකෙන් එළියට -------------------------------------------------------------
  "who-made-this": step(
    "මේක හැදුවේ කවුද?",
    "Author දැන් publish කරන්නේ වෙන විදිහකට: අතින් නෙවෙයි, එයාගෙම build server එකකින් (“මගේම CI එකෙන්”). Package එක එන්නේ label එකක් එක්ක (“1.5.0 + label”). Shop එකේ build server එක ඒක බලනවා (“label එක හරි ✓”). ඊට පස්සේ attacker හොරකම් කරපු token එකකින් try කරනවා, registry එක බැහැ කියනවා (“හොර token: බැහැ”).",
    {
      body: [
        p(
          "Icing හදන cook ට අදහසක් එනවා. හැම බෝතලේටම copy කරන්න බැරි label එකක්: “මගේ kitchen එකේ, මේ recipe එකෙන් හැදුවා.” ඕනම කෙනෙක්ට හොරකම් කරන්න පුළුවන් වුණ පරණ market passes? දැන් ඒවා වලංගු නැහැ. හොරා එකක් අරන් එනවා. “සමාවෙන්න, බැහැ.”",
        ),
      ],
      example: [p("බිත්තරේ මුද්‍රාවෙන් ඒක ආවේ කොයි farm එකෙන්ද කියලා දැනගන්නවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Provenance කියන්නේ sign කරපු ප්‍රකාශයක්",
            "මේ source code එකෙන්, මේ commit එකෙන්, මේ build system එකෙන් හැදුවා කියලා. ඒක public log එකකත් ලියනවා (npm).",
          ],
          [
            "Trusted publishing",
            "author ගේ CI එක තමන් කවුද කියලා පෙන්නන්නේ ටික වෙලාවක token එකකින් (OpenID Connect module එක බලන්න). ඒ නිසා හොරකම් කරන්න දිගුකාලීන token එකක් නැහැ. Author පරණ tokens තහනම් කරන්නත් ඕනේ (npm).",
          ],
          ["Staged publishing", "හැම version එකක්ම public වෙන්න කලින් මනුස්සයෙක් approve කරන්න ඕනේ (npm)."],
          ["බලන්න", "npm audit signatures වලින් registry එකේ signatures, provenance දෙකම බලනවා."],
          [
            "ඒකෙන් කියන්නේ කොහෙන්ද කියලා, හොඳද කියලා නෙවෙයි (npm)",
            "author ගේ source code එකට, CI එකට කවුරුහරි පැන්නොත්, නරක package එකටත් ඇත්ත label එකක් එනවා.",
          ],
          [
            "මේ labels වලට SLSA එකේ levels තියෙනවා",
            "1: label එකක් තියෙනවා, බොරුවට හදන්න ලේසියි. 2: sign කරලා. 3: build එකත් ආරක්ෂා කරලා.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Label එකේ තියෙන දේ",
          label({
            source: "source",
            commit: "commit",
            built: "author ගේ CI එක හැදුවා",
            signed: "sign කරලා",
          }),
        ),
      ],
    },
  ),

  "list-on-box": step(
    "පෙට්ටියේ තියෙන list එක",
    "Build server එක shop එක හදලා, ඒකේ තියෙන ඔක්කොම ලියනවා (“list: packages 3ක්”). Ana ට shop එක එනවා. සති කීපයකට පස්සේ ආරංචියක් (“hole: demo-sugar”). Team එක එයාලගේ apps ඔක්කොගෙම lists බලනවා (“apps 20න් 2ක”). යන්න ඕන තැන දන්නවා, හදපු shop එක Ana ට එනවා (“හැදුවා ✓”).",
    {
      body: [
        p(
          "හැම cake පෙට්ටියකම Mia ඇතුළේ තියෙන දේ ලියනවා: icing, cream, සීනි. දවසක් කවුරුහරි call කරනවා: “සීනි නරකයි!” Mia cakes විස්සක් හදලා. ඔක්කොම කාලා බලන්න ඕනද? නැහැ! පෙට්ටි කියවනවා: දෙකක විතරයි.",
        ),
      ],
      example: [p("Biscuit packet එකේ ලියලා තියෙන දේවල් වගේ. රටකජු කන්න බැරි කෙනෙක් මුලින්ම බලන්නේ එතන.")],
    },
    {
      body: [
        list(
          [
            "SBOM (software bill of materials) කියන්නේ machines වලට ලියපු ඒ list එක",
            "හැම package එකක්ම version එකත් එක්ක. ගොඩක් පාවිච්චි කරන formats දෙක CycloneDX, SPDX.",
          ],
          ["npm එකට ඒක ලියන්න පුළුවන්", "command එක npm sbom."],
          [
            "හැම release එකකටම එකක් හදලා තියාගන්න",
            "ඔයා අහන වෙලාව වෙද්දී repository එකේ lockfile එක මාරු වෙලා.",
          ],
          [
            "“අපිටත් බලපානවද?” කියන එකට උත්තරේ",
            "2021 Log4j වල hole එකක් (Log4Shell) හම්බවුණාම, හැමෝටම මුලින්ම දැනගන්න ඕන වුණේ ඒක.",
          ],
          ["ඒකේ නැති දේ", "කවුරුහරි අතින් copy කරපු code, page එක වෙන sites වලින් ගේන scripts."],
          [
            "List එකකින් මුකුත් හැදෙන්නේ නැහැ",
            "ඒක බලාගන්න කෙනෙක් ඕනේ, හදිසි release එකක් ඉක්මනට යවන්නත් පුළුවන් වෙන්න ඕනේ.",
          ],
        ),
      ],
      example: [code("json", "SBOM එකක කොටසක්", exampleCode.listOnTheBox)],
    },
  ),

  // ----- Scenario: වෙන කෙනෙක්ගේ script එකක් ----------------------------------------------------------
  "seal-in-page": step(
    "Page එකේ seal එක",
    "Shop එකේ page එක පොඩි script එකක් කෙලින්ම වෙන site එකකින් ගේනවා. දැන් ඒ site එක attacker ගේ (“අලුත් අයිතිකාරයා”). එයා script එක මාරු කරනවා, Ana ගේ browser එක ඒක run කරනවා (“මාරු කරපු script එක”). Lockfile එක ඒක දැක්කෙම නැහැ. ඊට පස්සේ build server එක page එකට seal එකක් දානවා (“seal එකක් දානවා”). මාරු කරපු script එක ආයෙත් එනවා, browser එක බැහැ කියනවා (“seal කැඩිලා: block”).",
    {
      body: [
        p(
          "Cake එක kitchen එකෙන් යනවා, හරිම හොඳට. හැබැයි Ana ගේ මේසෙදී නාඳුනන කෙනෙක් උඩින් මොනවදෝ ඉහිනවා! එයා ආවේ kitchen එක හරහා නෙවෙයි, ඒ නිසා කවුරුත් බැලුවේ නැහැ. දැන් Ana ළඟ පොඩි card එකක් තියෙනවා: “මේ seal එක තියෙන sprinkles විතරයි.”",
        ),
      ],
      example: [p("Pizza පෙට්ටියේ sticker එක වගේ. ඉරිලා නම්, කවුරුහරි ඇරලා බලලා.")],
    },
    {
      body: [
        list(
          ["Lockfile එක මදි", "ඒකෙන් බලන්නේ npm install කරන දේ විතරයි."],
          [
            "Subresource Integrity (SRI)",
            "hash එක script tag එකේ. File එක ගැළපෙන්නේ නැත්නම් browser එක run කරන්නේ නැහැ.",
          ],
          [
            "ඒකට crossorigin ඕනේ",
            "ඒකට ඉඩ දෙන server එකකුත් ඕනේ (CORS). ඒ attribute එක නැත්නම්, වෙන site එකක හරි file එකත් block වෙනවා.",
          ],
          ["කවදාවත් මාරු නොවෙන files වලට විතරයි", "හැම update එකකටම අලුත් hash එකක් ඕනේ."],
          ["ලේසිම විදිහ", "file එක ඔයාම serve කරන්න."],
          [
            "polyfill.io එකට මේක වුණා",
            "2024 site එක වික්කා, ඒකේ script එකෙන් එන අයව වෙන sites වලට යවන්න ගත්තා (Cloudflare).",
          ],
        ),
      ],
      example: [code("text", "Seal එකක් තියෙන script tag එකක්", exampleCode.sealInThePage)],
    },
  ),

  // ----- Scenario: ඉල්ලගත්ත tool එක ------------------------------------------------------------------
  "yesterdays-tool": step(
    "ඊයේ tool එක",
    "Build server එක වෙන කෙනෙක්ගේ tool එකක් “v4” කියන නමින් පාවිච්චි කරනවා (“tool: v4”). Attacker එතනට පැනලා, “v4” කියන නම එයාගෙම tool එකකට දානවා. ඊළඟ build එක ඒක run කරනවා (“වෙන tool එකක්”), key එක එළියට යනවා (“key එක ගත්තා!”). Team එක key එක මාරු කරලා, tool එක fingerprint එකෙන් කියනවා (“tool: 3f9c විතරයි”). Attacker ගේ tool එකට ඇතුළට එන්න බැහැ (“මුකුත් නැහැ”).",
    {
      body: [
        p(
          "හැමදාම Mia “4” sticker එක තියෙන mixer එක ඉල්ලගන්නවා. රෑට හොරා sticker එක ගලවලා එයාගේ mixer එකේ අලවනවා. ඒ නිසා Mia දැන් බලන්නේ යකඩේ කොටලා තියෙන අංකේ. ඒක ගලවන්න බැහැ.",
        ),
      ],
      example: [
        p("Bags තියන තැනකින් ඔයාගේ bag එක දෙන්නේ “නිල් පාට එක” කියලා නෙවෙයි, ticket එකේ අංකෙන් වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "Tag එකක් මාරු කරන්න පුළුවන්",
            "GitHub Actions වල example/tool@v4 කියන්නේ tag එකක්. ඒ repository එකට පනින කෙනෙක්ට ඒක වෙන code එකකට හරවන්න පුළුවන් (GitHub).",
          ],
          ["සම්පූර්ණ commit hash එකක් බැහැ", "ඒකෙන් හැමදාම කියන්නේ එකම code එක."],
          [
            "ඊටත් හොඳයි, workflows වලට lockfile එකක්",
            "GitHub එකේ දැන් ඒක තියෙනවා. ඔයාගේ tools පාවිච්චි කරන tools ත් ඒකට අහු වෙනවා (GitHub).",
          ],
          ["අවසර ටිකයි", "job එකේ token එකට ඕන දේ විතරක් දෙන්න: contents: read වගේ."],
          ["සම්පූර්ණ විසඳුම නෙවෙයි", "ඒ tool එකම අලුත් දෙයක් download කරනවා නම් hash එකෙන් වැඩක් නැහැ."],
          [
            "tj-actions/changed-files එකට මේක වුණා",
            "2025 මාර්තු වල, ගොඩක් අය පාවිච්චි කරන මේ action එක මාරු කරලා රහස් එළියට ගියා (CISA).",
          ],
        ),
      ],
      example: [code("text", "Workflow file එකේ", exampleCode.yesterdaysTool)],
    },
  ),
};
