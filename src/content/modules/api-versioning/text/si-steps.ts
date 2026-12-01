import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * API Versioning module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Client එකක් කඩන දේ ----------------------------------------------------------
  clients: step(
    "Clients ගොඩක්, versions ගොඩක්",
    "Clients තුනම order 1042 ඉල්ලනවා, තුන්දෙනාටම එකම උත්තරේ ලැබෙනවා. Web app එක අලුත්ම එක (“අද deploy කළා”); Mobile app 1.0 පරණයි (“1.0 · app traffic 12%”).",
    {
      body: [
        p(
          "ගොඩක් අය ළඟ කඩේ app එක තියෙනවා. සමහරුන්ට අලුත්ම එක තියෙනවා, සමහරුන් ළඟ තාම පෙරේදා අවුරුද්දේ පරණ එකක් තියෙනවා. කඩේට තමන්ගේ website එක ඕනේ වෙලාවක වෙනස් කරන්න පුළුවන්, ඒත් හැමෝගෙම phone ඇතුළට අත දාලා app එක වෙනස් කරන්න බැහැ.",
        ),
      ],
      example: [
        p(
          "Print කරපු menus වගේ: restaurant එකේ menu එක වෙනස් කරන්න පුළුවන්, ඒත් අය ගෙදර අරන් ගිය පරණ ඒවා එහෙමමයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "සමහර clients ඔයාගේ අතේ, සමහර ඒවා නැහැ",
            "web app එකක් API එකත් එක්කම ආයෙත් deploy වෙනවා; mobile app එකක් update වෙන්නේ users අලුත් release එක install කළොත් විතරයි, සමහරු කවදාවත් කරන්නේ නැහැ.",
          ],
          ["Third-party integrations", "තව හෙමින්: ඒවායේ code වෙනස් වෙන්නේ එයාලගේ වෙලාවට."],
        ),
        p(
          "ඒ නිසා API එක යවන හැම response එකක්ම තාම run වෙන හැම client එකක් එක්කම contract එකක්, “වෙනස් කරලා redeploy කරනවා” වැඩ කරන්නේ ඔයාම deploy කරන clients වලට විතරයි.",
        ),
      ],
      example: [code("http", "හැම client එකකටම එකම order එක", ["GET /orders/1042 HTTP/1.1"])],
    },
  ),

  additive: step(
    "එකතු කරන එක safe",
    "Orders estimatedDelivery එකතු කරනවා. Clients තුනටම ඒක ලැබෙනවා. අලුත් ඒවා ඒක පෙන්නනවා; Mobile app 1.0 ඒක දන්නේ නැහැ, ඒ නිසා අතාරිනවා (“අලුත් field අතාරිනවා · හරි”).",
    {
      body: [
        p(
          "කඩේ හැම order slip එකකම delivery දවස ලියන්න පටන් ගන්නවා. අලුත් apps ඒක පෙන්නනවා. පරණ app එක ඒ මොකක්ද කියලා දන්නේ නැහැ, ඒ නිසා පැනලා යනවා, ඔක්කොම තාමත් වැඩ.",
        ),
      ],
      example: [p("අමතර P.S. එකක් තියෙන ලියුමක්: P.S. එක කියවන්නේ නැතුවත් ලියුම හොඳට තේරෙනවා.")],
    },
    {
      body: [
        p(
          "Tolerant විදිහට කියවන client එකක් additive changes වලින් කැඩෙන්නේ නැහැ: අලුත් response field එකක්, අලුත් optional parameter එකක්, අලුත් endpoint එකක්, අලුත් optional header එකක් (GitHub ගේ list එක).",
        ),
        list(
          [
            "Tolerant reader",
            "(Fowler): ඔයාට ඕනේ fields විතරක් කියවන්න, අනිත් ඒවා අතාරින්න, කියවන code එක එක තැනක තියාගන්න.",
          ],
          [
            "අලුත් enum values",
            "මේවත් additive (GitHub, Stripe ගේ “open enums”), ඒ නිසා client එකට නොදන්න status එකකට fallback එකක් ඕනේ.",
          ],
        ),
      ],
      example: [code("json", "පරණ app එක අතාරින අලුත් field එකක්", exampleCode.added)],
    },
  ),

  breaking: step(
    "වෙනස් කරනකොට කැඩෙනවා",
    "Orders price එක object එකකට වෙනස් කරනවා. Web app එකයි Mobile app 2.0 යි ඒකට update කරලා තිබ්බ නිසා $89.00 පෙන්නනවා (“$89.00 · හරි”). Mobile app 1.0 තාම number එකක් බලාපොරොත්තු වෙනවා, $NaN පෙන්නනවා (“price: NaN”).",
    {
      body: [
        p(
          "දැන් කඩේ මිල ලියන්නේ අලුත් විදිහකට: “ශත 8900 යි, ඩොලර් වලින්”. අලුත් apps වලට තේරෙනවා. පරණ app එක බලාපොරොත්තු වුණේ සරල number එකක්, ඒකට පැටලිලා විකාර පෙන්නනවා.",
        ),
      ],
      example: [p("කවුරුහරි plug එකේ හැඩය වෙනස් කරනවා: පරණ sockets ඔක්කොම වැඩ නැති වෙනවා.")],
    },
    {
      body: [
        p(
          "Breaking changes (GitHub ගේ list එක): field එකක් හෝ parameter එකක් අයින් කරන එක හෝ නම වෙනස් කරන එක, field එකක type එක වෙනස් කරන එක, required parameter එකක් එකතු කරන එක, optional එකක් required කරන එක, enum value එකක් අයින් කරන එක, validation එකතු කරන එක, authentication වෙනස් කරන එක.",
        ),
        p(
          "පරණ app එක object එකක් සල්ලි විදිහට format කරලා NaN ගන්නවා. Server එකේ මුකුත් fail වුණේ නැති නිසා alert එකක් එන්නේ නැහැ; දකින්නේ users විතරයි.",
        ),
      ],
      example: [code("text", "එක field එකක්, හැඩ දෙකක්", exampleCode.breaking)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Version කරන විදි --------------------------------------------------------------
  url: step(
    "URL එකේ version එකක්",
    "Mobile app 1.0 /v1/orders/1042 call කරනවා; Mobile app 2.0 /v2/orders/1042 call කරනවා. Gateway එකේ Route station එක v1 Orders v1 වලටත් v2 Orders වලටත් යවනවා. Apps දෙකම හරි, ඒත් දැන් deployments දෙකක් තියෙනවා (“run කරන්න deployments 2”).",
    {
      body: [
        p(
          "කඩේ counters දෙකක් තියාගන්නවා: එකක් මිල පරණ විදිහට ලියනවා, අනික අලුත් විදිහට. පරණ apps පරණ counter එකට, අලුත් ඒවා අලුත් එකට. හැමෝම සතුටින්, ඒත් කඩේට counters දෙකකට මිනිස්සු තියන්න වෙනවා.",
        ),
      ],
      example: [p("පරණ පාලමකුයි ඒ ළඟම අලුත් පාලමකුයි තියෙන පාරක්, දෙකම ඇරලා.")],
    },
    {
      body: [
        list(
          [
            "කොහොමද",
            "major version එක path එකේ පළවෙනි කොටස (Google AIP-185: v1, කවදාවත් v1.1 නෙවෙයි). බලන්න, route කරන්න, cache කරන්න, browser එකේ try කරන්න ලේසියි.",
          ],
          [
            "වියදම",
            "හැම major version එකක්ම run කරන්න, patch කරන්න, monitor කරන්න ඕනේ deployment එකක් (හෝ code path එකක්), එකම order එකට හැම version එකකම වෙනස් URL එකක්.",
          ],
          ["කවුද", "Google APIs සහ ගොඩක් public REST APIs."],
        ),
      ],
      example: [code("text", "Versions දෙකක්, deployments දෙකක්", exampleCode.url)],
    },
  ),

  header: step(
    "Header එකක version එකක්",
    "Apps දෙකම එකම URL එකට call කරනවා, /orders/1042, Api-Version header එකක් එක්ක. Gateway එකේ Version station එක ඒක කියවනවා, Route deployment එක තෝරනවා (“එකම URL · Vary: Api-Version”).",
    {
      body: [
        p(
          "දැන් තියෙන්නේ එක දොරයි, ඔයා කියනවා උත්තරේ ලියන්න ඕනේ කොහොමද කියලා: “පරණ විදිහට” නැත්නම් “අලුත් විදිහට”. කඩේ ඔයාගේ note එක බලලා ඒ විදිහට උත්තර දෙනවා.",
        ),
      ],
      example: [p("ඉංග්‍රීසි නම් 1, සිංහල නම් 2 ඔබන්න කියන එකම help line එකක්.")],
    },
    {
      body: [
        list(
          [
            "කොහොමද",
            "request header එකක version එක යනවා, ගොඩක් වෙලාවට release දවසක්: GitHub X-GitHub-Api-Version: 2026-03-10 පාවිච්චි කරනවා, Stripe Stripe-Version. Azure ඒ වෙනුවට query parameter එකක් පාවිච්චි කරනවා, ?api-version=2021-06-04, හැම call එකකටම අනිවාර්යයි.",
          ],
          [
            "Defaults වැදගත්",
            "header එකක් නැති request එකක් GitHub සලකන්නේ 2022-11-28 විදිහට; Stripe පාවිච්චි කරන්නේ account එකේ පළවෙනි request එකේදී pin කරපු version එක.",
          ],
          [
            "Caches",
            "URL එකෙන් තවදුරටත් උත්තරේ හඳුනගන්න බැහැ, ඒ නිසා responses වලට Vary: Api-Version ඕනේ (RFC 9110), නැත්නම් shared cache එකක් v2 උත්තරයක් v1 client කෙනෙකුට දෙන්න පුළුවන්.",
          ],
        ),
      ],
      example: [code("http", "Header එකක version එක", exampleCode.header)],
    },
  ),

  transform: step(
    "එක core එකක්, edge එකේදී පරිවර්තනය කරනවා",
    "Orders v1 off කරනවා. Mobile app 1.0 ගේ request එකත් අනිත් හැමෝගෙම වගේ Orders වලට යනවා. ආපහු එනකොට gateway එකේ Transform station එක v2 උත්තරේ v1 හැඩයට හරවනවා (price ආයෙත් number එකක්), පරණ app එක හරි (“deployment 1 · transforms × 1”).",
    {
      body: [
        p(
          "කඩේ තියාගන්නේ අලුත් counter එක විතරයි. පරණ app එකක් ඇහුවම, දොර ළඟ ඉන්න උදව්කාරයෙක් අලුත් උත්තරේ පරණ විදිහට ආයෙත් ලියලා දෙනවා. එක counter එකයි, හැමෝටම තාමත් තේරෙනවා.",
        ),
      ],
      example: [
        p("පරිවර්තකයෙක් වගේ: කතා කරන කෙනා දන්නේ එක භාෂාවයි, පරිවර්තකයා අනිත් හැමෝටම තේරෙන්න සලස්සනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "කොහොමද (Stripe)",
            "API එක හැම response එකක්ම මුලින් හදන්නේ current version එකට, ඊට පස්සේ “version change modules” හරහා ආපස්සට යනවා, හැම එකක්ම එක breaking change එකක් undo කරනවා, caller ගේ version එකට එනකම්. පරණ versions තියෙන්නේ පරණ code paths වල නෙවෙයි, පොඩි transforms වල.",
          ],
          [
            "වියදම",
            "core එක වෙනස් වෙනකොට හැම transform එකක්ම හරියට තියාගන්න ඕනේ, සමහර changes (side effects, අයින් කරපු features) transform එකකින් කියන්න බැහැ.",
          ],
        ),
        p("Stripe මේක කරන්නේ API layer එකේ; මෙතන gateway එකෙන් පෙන්නන්නේ API එකේ edge එක."),
      ],
      example: [code("text", "උත්තරයක් ආපහු v1 වලට", exampleCode.transform)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Version එකක් retire කරන හැටි ---------------------------------------------------
  deprecate: step(
    "Deprecate කරලා, ඊට පස්සේ sunset",
    "දැන් හැම v1 උත්තරයක්ම Deprecation සහ Sunset headers එක්ක එනවා. Gateway එක තාම v1 call කරන්නේ කවුද කියලා ගණන් කරනවා (“v1 traffic 12% · sunset Jun 30”).",
    {
      body: [
        p(
          "කඩේ හැම පරණ විදිහේ උත්තරයකම note එකක් දානවා: “ලබන අවුරුද්දේ ජූනි 30 ඉඳන් අපි මේ විදිහට ලියන්නේ නැහැ”. තාම පරණ විදිහට අහන්නේ කී දෙනාද කියලත් ගණන් කරනවා, නවත්තන්න safe වෙන්නේ කවද්ද කියලා දැනගන්න.",
        ),
      ],
      example: [p("කඩේ window එකේ board එකක්: “ජූනි 30 වහනවා, අපේ අලුත් කඩේට එන්න”.")],
    },
    {
      body: [
        list(
          [
            "Deprecation",
            "(RFC 9745): මේ version එක deprecate කරලා, නැත්නම් කරනවා; ඒක වැඩ කරන විදිහ මුකුත් වෙනස් වෙන්නේ නැහැ. ඒකේ value එක structured date එකක් (@ සහ Unix time එකක්).",
          ],
          [
            "Sunset",
            "(RFC 8594): ඒක උත්තර දෙන එක නවත්තයි කියලා බලාපොරොත්තු වෙන වෙලාව; ඒක deprecation date එකට කලින් වෙන්න බැහැ. rel=“deprecation” හෝ rel=“sunset” තියෙන Link එකකින් migration guide එකට point කරන්න පුළුවන්.",
          ],
          [
            "මැනලා, ඊට පස්සේ තීරණය කරන්න",
            "හැම request එකකම version එක log කරන්න, තාම ඒකේ ඉන්න clients ලට කියන්න. GitHub අලුත් version එකක් ආවට පස්සේ පරණ එකට මාස 24 ක් support කරනවා.",
          ],
        ),
      ],
      example: [code("http", "Deprecate කරපු උත්තරයක්", exampleCode.deprecation)],
    },
  ),

  "front-end": step(
    "Front end එකේ පැත්ත",
    "Web app එකට තාම නොදන්න status එකක් තියෙන order එකක් එනවා (out_for_delivery), crash වෙනවා වෙනුවට සාමාන්‍ය label එකක් පෙන්නනවා (“නොදන්න status → fallback”). Mobile app 2.0 තමන්ගේ version එක යවලා minimum supported version එක ආපහු ගන්නවා (“2.0 ≥ minimum 1.5 · හරි”).",
    {
      body: [
        p(
          "හොඳ app එකක් පුදුම දේවල් වලට ලෑස්තියි: කඩේ අලුත් දෙයක් කිව්වොත් app එක වැටෙනවා වෙනුවට “එනගමන්” කියනවා. ඇරෙන හැම වෙලාවකම app එක කඩෙන් අහනවා: “මම තාම ඇති තරම් අලුත්ද?”.",
        ),
      ],
      example: [p("කිරි බොන්න කලින් ඒකේ දිනය බලනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Tolerant විදිහට කියවන්න",
            "පාවිච්චි කරන දේ විතරක් parse කරන්න, boundary එකේදී validate කරන්න, හැම enum එකකටම default branch එකක් තියාගන්න.",
          ],
          [
            "ඔයාගේ version එක යවන්න",
            "(App-Version: 2.0) එතකොට API එකට පරණ clients මනින්නයි ඉලක්ක කරන්නයි පුළුවන්.",
          ],
          [
            "Minimum version එකක් check කරන්න",
            "start-up එකේදී, කැඩෙනවා වෙනුවට “Please update” පෙන්නන්න. ඒක උදව් වෙන්නේ පරණ app එක ඒ check එකත් එක්ක ship කරලා තිබ්බොත් විතරයි.",
          ],
          [
            "Typed clients සහ contract tests",
            "API spec එකකින් (OpenAPI) types හදන්න, ඔයා කියවන fields ඒකට එරෙහිව CI එකේ test කරන්න.",
          ],
          [
            "GraphQL",
            "ගොඩක් වෙලාවට versions නැතුවම යනවා: fields එකතු කරනවා, පරණ ඒවා @deprecated(reason: …) කරනවා, කිසිම client කෙනෙක් ඉල්ලන්නේ නැති වුණාම අයින් කරනවා.",
          ],
        ),
      ],
      example: [code("text", "Fallback එකක් සහ version check එකක්", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: v2 ට විතරක් ගිය fix එක ----------------------------------------------------------
  "two-copies": step(
    "Copies දෙකක්, fix කළේ එකක්",
    "Order totals වල rounding bug එකක් Orders වල fix කරනවා (“fix ship කළා”). Mobile app 2.0 ට හරි total එක ලැබෙනවා (“total $96.12”); Mobile app 1.0 ගේ request එක Orders v1 වලට යනවා, ඒකේ bug එක තාම තියෙනවා (“total $96.11 · bug එක තාම තියෙනවා”).",
    {
      body: [
        p(
          "කඩේ අලුත් counter එකේ වැරැද්දක් හැදුවා, ඒත් පරණ එක අමතක වුණා. පරණ counter එකේ අයට තාමත් ඉතුරු සල්ලි වැරදියට ලැබෙනවා.",
        ),
      ],
      example: [p("කුස්සියේ කාන්දුව හැදුවා, නාන කාමරේ එක නැහැ: ගේ තාමත් තෙත් වෙනවා.")],
    },
    {
      body: [
        p(
          "තමන්ගේම code run කරන හැම version එකකටම හැම fix එකක්ම ඕනේ: security patches, bug fixes, dependency updates. ජීවත් කරලා තියන හැම version එකකින්ම ඒ වියදම වැඩි වෙනවා, ඒ නිසා teams පරණ versions sunset කරනවා, නැත්නම් transforms වලට මාරු වෙනවා (පියවර 6).",
        ),
      ],
      example: [code("text", "එකම order එක, totals දෙකක්", exampleCode.twoCopies)],
    },
  ),

  // ----- Scenario: Sunset දවස -----------------------------------------------------------------------
  "no-check": step(
    "Check නොකරන app එකක්",
    "ජූනි 30 න් පස්සේ gateway එක v1 requests වලට 410 Gone දෙනවා (“Jun 30 න් පස්සේ · v1 → 410”). Mobile app 1.0 ට ඒකේ තේරුම කොහෙත්ම නොදන්න නිසා හිස් screen එකක් පෙන්නනවා (“410 Gone · හිස් screen”).",
    {
      body: [
        p("පරණ counter එක වහලා. පරණ app එක තට්ටු කරනවා, කවුරුත් උත්තර දෙන්නේ නැහැ, ඒක පැටලිලා එතනම ඉන්නවා."),
      ],
      example: [p("දොරේ board එකක්වත් නැතුව තැන මාරු කරපු කඩේකට යනවා වගේ.")],
    },
    {
      body: [
        p(
          "Sunset දවසින් පස්සේ server එකට 410 Gone (GitHub එහෙම කරනවා) හෝ වෙන error එකක් (Azure support නොකරන version එකකට 400 දෙනවා) දෙන්න පුළුවන්. හැම error එකක්ම “පස්සේ ආයෙ try කරන්න” කියලා සලකන app එකක් හැමදාටම කැඩිච්ච page එකක් පෙන්නනවා.",
        ),
      ],
      example: [code("http", "Retire කරපු version එකක්", exampleCode.gone)],
    },
  ),

  "min-version": step(
    "Minimum version එක check කරන app එකක්",
    "එදාමයි, ඒත් මේ Mobile app 1.0 start-up එකේදී /app-config check කරනවා, minimum එක 1.5 කියලා දැකලා store link එකක් එක්ක “Please update” පෙන්නනවා (“minimum එකට අඩුයි · update කරන්න”).",
    {
      body: [
        p(
          "මේ පරණ app එක දොරේ තියෙන board එක කියවනවා: “කරුණාකරලා අලුත් app එක ගන්න”, ඒක ඔයාට ලස්සනට කියනවා.",
        ),
      ],
      example: [p("තැන මාරු කරපු කඩේක, දොරේ අලුත් ලිපිනය එක්ක board එකක් තියෙනවා.")],
    },
    {
      body: [
        p(
          "Sunset දවසේදී උදව් වෙන්න නම් check එක version 1.0 එකේම ship වෙන්න ඕනේ: පළවෙනි release එකටම ඒක දාන්න. Cut-off දවස මාස ගාණකට කලින් දැනගන්න පුළුවන් වෙන්න Deprecation සහ Sunset headers එක්ක ඒක පාවිච්චි කරන්න.",
        ),
      ],
      example: [code("text", "Minimum-version check එක", exampleCode.minimum)],
    },
  ),
};
