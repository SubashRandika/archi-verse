import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * OpenAPI Specification module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/openapi-specification.md (approved 2026-12-04).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: එක description එකක් -------------------------------------------------------
  "one-file": step(
    "API එක විස්තර කරන එක file එකක්",
    "openapi.yaml එක පත්තු වෙනවා (“path 1 · GET · 200, 404”). Shop web app එක API gateway එක හරහා order 1042 ඉල්ලනවා, Orders API එක file එකේ තියෙන විදිහටම උත්තර දෙනවා (“200 · file එකේ විදිහටම”).",
    {
      body: [
        p(
          "ඔයාට ඉල්ලන්න පුළුවන් හැම දෙයක්ම, ආපහු ලැබෙන දේත් එක්ක, කඩේ එක තැනක ලියලා තියනවා: “order එකක් ඒකේ number එකෙන් ඉල්ලන්න, ඔයාට order එක ලැබෙනවා, නැත්නම් ‘හම්බුනේ නැහැ’ කියලා”. ඒක මිනිස්සුන්ටත් කියවන්න පුළුවන්, computers වලටත් පුළුවන්.",
        ),
      ],
      example: [
        p(
          "හැම කෑමක්ම, ඒකේ මොනවද තියෙන්නේ, කීයද කියලා තියෙන restaurant menu එකක් වගේ. ඒ නිසා දැනගන්න කාටවත් කුස්සියට යන්න ඕනේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "මේ මොකක්ද",
            "(OpenAPI 3.1.1): “a standard, programming language-agnostic interface description for HTTP APIs”. Source code එක නැතුවම මිනිස්සුන්ටයි machines වලටයි කියවන්න පුළුවන්.",
          ],
          [
            "ප්‍රධාන කොටස්:",
            "info (title, version), servers, එක method එකකට එක operation එක බැගින් paths (operationId, parameters, requestBody, responses), components (ආයෙ ආයෙ පාවිච්චි කරන schemas, responses, parameters, security schemes) සහ security. YAML හරි JSON හරි.",
          ],
          [
            "Versions:",
            "2.0 එකට කිව්වේ Swagger කියලා; 3.0 එකෙන් නම OpenAPI කළා; 3.1 එකෙන් schemas JSON Schema 2020-12 එක්ක එකට ගැළපුවා; 3.2 (2025) එකෙන් streaming (“sequential”) media types, Server-Sent Events එක්කම, සහ querystring parameter එකක් එකතු කළා. Tools පස්සෙන් එන්නේ: ඔයාගේ tools කොයි versions වලට support කරනවද බලන්න.",
          ],
        ),
      ],
      example: [code("yaml", "openapi.yaml එකේ operation එකක්", exampleCode.oneFile)],
    },
  ),

  schemas: step(
    "Schemas සහ $ref",
    "Order schema එක openapi.yaml එකේ විස්තර කරලා තියෙන්නේ එක පාරයි. Calls තුනක් ඒක පාවිච්චි කරනවා: GET උත්තරය, PATCH එකේ උත්තරය, list එකේ හැම item එකක්ම. හැම එකකටම ගාණ එකකින් වැඩි වෙනවා (“Order · පාවිච්චි × 3”).",
    {
      body: [
        p(
          "Order එකක් කොහොමද පේන්නේ කියලා කඩේ විස්තර කරන්නේ එක පාරයි: number එකක්, status එකක්, total එකක්, සමහර විට note එකකුත්. අනිත් හැම තැනම කියන්නේ “අර විස්තර කරලා තියෙන විදිහේ order එකක්” කියලා විතරයි.",
        ),
      ],
      example: [p("Dictionary එකක් වගේ: වචනයක් පැහැදිලි කරන්නේ එක පාරයි, අනිත් පිටු ඒකට point කරනවා විතරයි.")],
    },
    {
      body: [
        list(
          [
            "components/schemas",
            'එකේ ආයෙ ආයෙ පාවිච්චි කරන හැඩ තියෙනවා; $ref: "#/components/schemas/Order" එකෙන් එකකට point කරනවා. එක තැනක වෙනස් කළාම, ඒක පාවිච්චි කරන හැම operation එකක්ම වෙනස් වෙනවා.',
          ],
          [
            "Schemas කියන්නේ JSON Schema 2020-12",
            "(3.1 ඉඳන්): type, required, enum, format, minimum, discriminator එකක් එක්ක oneOf, තව ගොඩක්.",
          ],
          [
            "වැදගත් 3.0 → 3.1 වෙනස්කම් දෙකක්:",
            'nullable: true වෙනුවට type array එකක් (type: [string, "null"]), schema එකක example වෙනුවට examples (list එකක්).',
          ],
        ),
      ],
      example: [code("yaml", "Order schema එක, එක පාරයි ලියලා", exampleCode.schema)],
    },
  ),

  docs: step(
    "Description එකෙන් හදපු docs",
    "openapi.yaml එකේ ඉඳන් API docs එකට pulse එකක් යනවා (“render කළා · operations 12”). Docs page එකේ ඉඳන් “Try it” request එකක් API gateway එක හරහා Orders API එකට ගිහින් ආපහු එනවා.",
    {
      body: [
        p(
          "කඩේ list එකෙන් computer එකක් හැමෝටම ලස්සන පොතක් හදනවා: ඔයාට අහන්න පුළුවන් හැම ප්‍රශ්නයක්ම, examples එක්ක, try කරලා බලන්න button එකකුත් එක්ක.",
        ),
      ],
      example: [
        p("Cookbook එකෙන්ම කෙලින්ම print කරපු recipe card එකක් වගේ, ඒ නිසා ඒක හැමවෙලේම පොතට ගැළපෙනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "Renderers",
            "document එක කියවලා reference docs අඳිනවා: Swagger UI, ReDoc, තව ඒවා. ගොඩක් frameworks ඔයා වෙනුවෙන් ඒවා serve කරනවා (FastAPI දෙකම serve කරනවා, /docs සහ /redoc වල).",
          ],
          [
            "“Try it”",
            "browser එකේ ඉඳන් ඇත්ත requests යවනවා, ඒ නිසා docs page එකටත් අනිත් ඕනම client කෙනෙක්ට වගේ CORS සහ auth හදන්න ඕනේ.",
          ],
          [
            "ඒකට හදන්න බැරි දේ:",
            "docs file එකෙන් ඈත් වෙන්න බැහැ, ඒත් file එක code එකෙන් ඈත් වෙන්න පුළුවන් (පරිච්ඡේදය 3).",
          ],
        ),
      ],
      example: [code("text", "File එකේ ඉඳන් docs site එකකට", exampleCode.docs)],
    },
  ),

  // ----- පරිච්ඡේදය 2: එක file එකක්, tools ගොඩක් ----------------------------------------------------
  "typed-client": step(
    "Typed client එකක්",
    "openapi.yaml එකේ ඉඳන් Shop web app එකට pulse එකක් යනවා (“types generate කළා · 18”), app එක typed call එකකින් order 1042 ඉල්ලනවා. ඊට පස්සේ file එකේ total එක amount කියලා නම වෙනස් කරනවා (“total → amount”), types ආයෙත් generate වෙනවා, app එක total කියවන තැනින් build එක fail වෙනවා (“build fail · total නම වෙනස්”), කිසිම user කෙනෙක් දකින්න කලින්.",
    {
      body: [
        p(
          "App එක හදන්න කලින්ම කඩේ list එක කටපාඩම් කරගන්නවා. කඩේ list එකේ වචනයක් වෙනස් කළොත්, app එක ඒක වහාම දකිනවා, හදන ගමන්මයි, customer කෙනෙක් පාවිච්චි කරනකොට නෙවෙයි.",
        ),
      ],
      example: [
        p(
          "Type කරන ගමන්ම වැරදි වචනයක් යටින් ඉරක් අඳින spell-checker එකක් වගේ, සතියකට පස්සේ teacher හොයාගන්නවා වෙනුවට.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "අතින් ලියන්නේ නැතුව generate කරන්න:",
            "openapi-typescript එකෙන් 3.0 හරි 3.1 හරි document එකක් runtime code නැති TypeScript types බවට හරවනවා; openapi-fetch (6 kB විතර) කියන්නේ ඒ types වලින් type කරපු fetch client එකක්. සම්පූර්ණ SDK generators (OpenAPI Generator, Orval, තව ඒවා) calls පවා ලියනවා.",
          ],
          [
            "File එකේ වෙනසක් compile error එකක් වෙනවා",
            "පරණ field එක කියවන හැම තැනකම, ඒක වෙනස් කරන pull request එකේමයි.",
          ],
          [
            "Types check කරන්නේ build time එකේ විතරයි:",
            "server එකට තාමත් වෙන දෙයක් එවන්න පුළුවන්. ඉවසීමෙන් කියවන්න (API Versioning), ඇත්ත API එක test කරන්න (step 8).",
          ],
        ),
      ],
      example: [code("text", "Generate කරපු types නම වෙනස අල්ලගන්නවා", exampleCode.typedClient)],
    },
  ),

  mock: step(
    "Backend එක හදන්න කලින් mock එකක්",
    "Orders API එක තාම හදලා නැහැ (“තාම හදලා නැහැ”). openapi.yaml එකේ ඉඳන් Mock server එකට pulse එකක් යනවා. Shop web app එක Mock server එකෙන් order 1042 ඉල්ලලා file එකේ example එක ගන්නවා (“mock එකට හැදුවා”).",
    {
      body: [
        p(
          "කුස්සිය තාම ලෑස්ති නැහැ, ඒත් menu එක ලෑස්තියි. Helper කෙනෙක් menu එක කියවලා ඇත්ත ඒවා වගේමයි පේන බොරු පිඟන් දෙනවා, waiters ලට පුහුණු වෙන්න.",
        ),
      ],
      example: [
        p("කාඩ්බෝඩ් වලින් හදපු ගෙදරක model එකක් වගේ: බාස්ලා වැඩ පටන් ගන්න කලින් කාමර try කරලා බලන්න පුළුවන්."),
      ],
    },
    {
      body: [
        list(
          [
            "Mock server එකක්",
            "document එකෙන් උත්තර දෙනවා: ඒකේ examples, නැත්නම් schemas වලින් generate කරපු data. Prism දෙකම කරනවා (prism mock openapi.yaml), ඇත්ත API එක ඉස්සරහා validation proxy එකක් විදිහටත් run කරන්න පුළුවන්.",
          ],
          [
            "Front end එකයි back end එකයි එකටම වැඩ කරනවා",
            "එකඟ වුණු file එකට අනුව, front end එකේ tests වලටත් එම examples පාවිච්චි කරන්න පුළුවන් (උදාහරණයක් විදිහට Mock Service Worker handler එකක).",
          ],
          [
            "සීමා:",
            "mock එක දන්නේ හැඩය, හැසිරීම නෙවෙයි: business rules නැහැ, state නැහැ, examples පෙන්නන cases විතරයි (scenario “Mocks පෙන්නන්නේ හොඳ පැත්ත විතරයි”).",
          ],
        ),
      ],
      example: [code("text", "File එකෙන් mock එකක්", exampleCode.mock)],
    },
  ),

  validation: step(
    "දොරකඩදීම validation",
    "openapi.yaml එකේ ඉඳන් API gateway එකට pulse එකක් යනවා. Shop web app එක status “lost” එක්ක PATCH /orders/1042 යවනවා. Gateway එකේ Validate station එක ඒක reject කරනවා (“422 · status enum එකේ නැහැ”), Orders API එක ඒක දකින්නෙවත් නැහැ. ඊට පස්සේ හරි request එකක් Validate සහ Route පහු කරලා Orders API එකට යනවා (“200 · හරි එක ගියා”).",
    {
      body: [
        p(
          "දොරකඩ ඉන්න helper කෙනෙක් හැම request එකක්ම කඩේ list එකත් එක්ක check කරනවා. “Lost” කියන්නේ කඩේ දන්න status එකක් නෙවෙයි, ඒ නිසා helper ඒ request එක වහාම ආපහු යවනවා, කුස්සියට කරදරයක් නැහැ.",
        ),
      ],
      example: [p("ගමන අතරමැද නෙවෙයි, නගින්න කලින්ම ticket එක check කරන ticket inspector කෙනෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "ගොඩක් gateways සහ frameworks OpenAPI document එකක් import කරලා",
            "requests ඒකට එරෙහිව validate කරනවා (path, query, headers, body), ඔයාගේ code එක run වෙන්න කලින් 400 හරි 422 හරි උත්තර දෙනවා.",
          ],
          [
            "නීති වලට එකම source එකක්:",
            "docs, types, මේ check එක කියන තුනටම එකම enum, required, maxLength, ඒ නිසා ඒවා එකිනෙකට වෙනස් වෙන්න බැහැ.",
          ],
          [
            "Responses කරන්නේ tests වල:",
            "production එකේ responses validate කරන එක හැම call එකකටම කාලය ගන්නවා; ගොඩක් teams ඒවා contract tests වල check කරනවා (step 8).",
          ],
        ),
      ],
      example: [code("http", "Description එක ඉඩ නොදෙන request එකක්", exampleCode.validation)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඒක ඇත්තක් විදිහට තියාගන්න ---------------------------------------------------
  "design-or-code": step(
    "Design-first ද code-first ද",
    "මුලින් design-first: code එකක් ලියන්න කලින් openapi.yaml එක review කරනවා (“pull request එකක review කළා”), CI checks ඒක lint කරනවා (“lint · errors 0”). ඊට පස්සේ code-first: message එකක් අනිත් පැත්තට යනවා, Orders API එකේ ඉඳන් openapi.yaml එකට (“code එකෙන් generate කළා”).",
    {
      body: [
        p(
          "List එක හදන්න විදි දෙකක් තියෙනවා. එක්කෝ කඩේ මුලින්ම list එක ලියනවා, හැමෝම ඒකට එකඟ වෙනවා, ඊට පස්සේ කුස්සිය ඒකට ගැළපෙන්න උයනවා. නැත්නම් කුස්සිය මුලින් උයනවා, helper කෙනෙක් හදපු දේ ලියාගන්නවා.",
        ),
      ],
      example: [p("ගෙයක් හදන්න කලින් plan එක අඳිනවා, නැත්නම් දැනටමත් හදපු ගෙයක් මනිනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Design-first:",
            "මුලින්ම document එක ලියලා review කරනවා (pull request එකක), ඔයාගේ style rules වලට lint කරනවා (Spectral rulesets), ඊට පස්සේ mocks සහ types generate කරනවා, teams එකටම පටන් ගන්න. අවදානම: මොකක් හරි check කරන්නේ නැත්නම් code එක file එකෙන් ඈත් වෙනවා (step 8).",
          ],
          [
            "Code-first:",
            "framework එක routes සහ types වලින් document එක generate කරනවා (FastAPI, NestJS, springdoc, තව ඒවා). ඒක හැමවෙලේම routes වලට ගැළපෙනවා, ඒත් API එකේ design එක review කරන්නේ හැදුවට පස්සේ, details (examples, error responses) අතඇරෙන්න ලේසියි.",
          ],
          [
            "ගොඩක් teams දෙකම මිශ්‍ර කරනවා:",
            "අලුත් endpoints මුලින් design කරනවා, ඊට පස්සේ generate කරලා diff කරනවා.",
          ],
        ),
      ],
      example: [code("text", "ඊතල යන්නේ කොයි පැත්තටද", exampleCode.designOrCode)],
    },
  ),

  "contract-ci": step(
    "CI එකේ contract checks",
    "CI checks එක openapi.yaml කියවලා, අමුතු values එක්කම, generate කරපු requests Orders API එකට යවනවා; හැම උත්තරයක්ම ගැළපෙනවා (“requests 120 · වෙනස්කම් 0”). ඊට පස්සේ pull request එකක් file එකෙන් note field එක මකනවා (“pull request · note අයින් කළා”), diff check එක build එක fail කරනවා (“breaking: note අයින් කළා”).",
    {
      body: [
        p(
          "අලුත් දෙයක් එළියට යන්න කලින්, robot කෙනෙක් ඇත්ත කඩෙන් ගොඩක් ප්‍රශ්න අහලා හැම උත්තරයක්ම list එකත් එක්ක check කරනවා. කවුරුහරි මිනිස්සු තාම පාවිච්චි කරන දෙයක් list එකෙන් අයින් කරන්න හැදුවොත්, robot “නවත්තන්න” කියනවා.",
        ),
      ],
      example: [
        p(
          "කවුරුහරි පදිංචියට එන්න කලින් ගොඩනැගිල්ල plan එකට ගැළපෙනවද කියලා check කරන safety inspector කෙනෙක් වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Contract tests",
            "ඇත්ත API එක document එකත් එක්ක check කරනවා. Schemathesis schemas වලින් requests generate කරලා (අමුතු values එක්කම) හැම උත්තරයක්ම check කරනවා; Prism ගේ validation proxy එක ඇත්ත traffic check කරනවා.",
          ],
          [
            "Breaking-change diff:",
            "oasdiff pull request එකේ document එක main එකත් එක්ක සසඳලා (oasdiff breaking) build එක fail කරන්න පුළුවන්; oasdiff changelog release notes වලට හැම වෙනසක්ම list කරනවා. Breaking කියන්නේ මොනවද කියන එක API Versioning එකේ list එක.",
          ],
          ["එකට", "ඒවා file එක, code එක, clients තුනම එකට ගැළපෙන්න තියාගන්නවා."],
        ),
      ],
      example: [
        code("text", "Breaking change එකක්, pull request එකේදීම අල්ලගත්තා", exampleCode.contract),
      ],
    },
  ),

  // ----- Scenario: mocks පෙන්නන්නේ හොඳ පැත්ත විතරයි ---------------------------------------------------
  "first-real-order": step(
    "පළවෙනි ඇත්ත order එක",
    "Shop web app එක හැදුවේ Mock server එකට, ඒකේ example order එකට හැමවෙලේම note එකක් තියෙනවා (“example: note එක පුරවලා”). දැන් app එක ඇත්ත Orders API එකත් එක්ක කතා කරනවා, order 1043 එකේ note: null. App එක note.trim() call කරලා crash වෙනවා (“crash: note එක null”).",
    {
      body: [
        p(
          "බොරු පිඟන් වල හැමවෙලේම උඩින් garnish එකක් තිබුණා. පළවෙනි ඇත්ත පිඟානේ ඒක නැහැ, garnish නැති එකක් කවදාවත් දැකලා නැති waiter ඒක බිම දාගන්නවා.",
        ),
      ],
      example: [p("සින්දුවක ලේසි කොටස විතරක් පුහුණු වෙලා, stage එකේදී අමාරු කොටස එනකොට හිරවෙනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Example එකක් කියන්නේ එක point එකක් විතරයි",
            'schema එක ඉඩ දෙන හැම value එකක් අතරින්ම. Schema එක කිව්වේ type: [string, "null"]; generate කරපු types ඒක string | null කරනවා, app එක ඒවා පාවිච්චි කළා නම් compiler එක note.trim() ගැන කියනවා.',
          ],
          [
            "විසඳුම:",
            "හිස් සහ null cases වලටත් examples දාන්න, නැත්නම් mock එකට schema එකෙන් data generate කරන්න දෙන්න (Prism ගේ dynamic mode).",
          ],
        ),
      ],
      example: [code("text", "Example එකයි schema එකයි", exampleCode.happyPath)],
    },
  ),

  // ----- Scenario: docs API එකෙන් ඈත් වෙනවා ----------------------------------------------------------
  "code-changed": step(
    "Code එක වෙනස් වුණා, file එක නෙවෙයි",
    "Developer කෙනෙක් Orders API එකේ code එකේ total එක grandTotal කියලා නම වෙනස් කරනවා, ඒත් අතින් ලියපු openapi.yaml එකේ නෙවෙයි (“grandTotal එවනවා”). API docs තාමත් කියන්නේ total (“docs: total”), file එකෙන් types එන Shop web app එක $NaN පෙන්නනවා (“total: undefined”).",
    {
      body: [
        p(
          "කුස්සිය කෑමක නම වෙනස් කළා, ඒත් කවුරුත් menu එක update කළේ නැහැ. මිනිස්සු menu එකෙන් order කරලා අවුල් වෙනවා.",
        ),
      ],
      example: [
        p("කඩයක් අලුත් පාරකට ගියාට website එකේ තාම පරණ address එක: customers වැරදි තැනකට යනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "Checks නැති design-first",
            "එකෙන් code එක ඈත් වෙන්න ඉඩ දෙනවා. මුකුත් fail වෙන්නේ නැහැ: build එක කොළ පාටයි, docs හොඳට පේනවා, users ලා විතරයි දකින්නේ.",
          ],
          [
            "Generate කරපු types මෙතනදී උදව් කරන්නේ නැහැ:",
            "ඒවා එන්නේ file එකෙන්, දැන් file එක වැරදියි, ඒ නිසා compiler එක වැරදි හැඩය විශ්වාස කරනවා.",
          ],
        ),
      ],
      example: [code("text", "කොටස් තුනක්, ඇත්ත දෙකක්", exampleCode.codeChanged)],
    },
  ),

  "contract-catches": step(
    "Contract test එකක් ඒක අල්ලගන්නවා",
    "එම වෙනසම, CI checks run වෙනකොට: generate කරපු request එකකට required total එක නැති උත්තරයක් එනවා, build එක නවතිනවා (“response ≠ file · build නැවැත්තුවා”).",
    {
      body: [
        p(
          "මේ පාර robot අලුත් කෑම රස බලලා, ඒක menu එකට ගැළපෙන්නේ නැහැ කියලා දැකලා, ඕනම මේසයකට යන්න කලින් නවත්තනවා.",
        ),
      ],
      example: [
        p("Restaurant එක open කරන්න කලින් menu එක කුස්සියත් එක්ක check කරන proofreader කෙනෙක් වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "CI එකේ responses document එකත් එක්ක check කරන එක",
            "(step 8) ඈත් වීම fail වෙන build එකක් බවට හරවනවා.",
          ],
          [
            "Code-first මේ වගේ ඈත් වීම වළක්වනවා,",
            "ඒත් breaking change එක නෙවෙයි: ඒක නවත්තන්න තාමත් diff check එක ඕනේ.",
          ],
        ),
      ],
      example: [code("text", "Contract test එක build එක fail කරනවා", exampleCode.contractCatches)],
    },
  ),
};
