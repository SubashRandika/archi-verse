import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * REST APIs module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/rest-apis.md (approved 2026-12-01).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Actions නෙවෙයි, resources -------------------------------------------------
  addresses: step(
    "Address එකක් තියෙන දේවල්",
    "මුලින්ම action style එක: Shop web app එක හදාගත්ත endpoints තුනකට call කරනවා, එකින් එකට වෙනම නීති (“endpoints 3 · නීති 3ක්”). ඊට පස්සේ ඒ call තුනම resources විදිහට: GET /orders/1042, GET /orders/1042/items, PATCH /orders/1042 (“order 1 · address 1”).",
    {
      body: [
        p(
          "“මගේ order එක ගේන්න”, “මගේ order එකේ items ගේන්න”, “මගේ order එකේ note එක වෙනස් කරන්න” වගේ වැඩ list එකක් වෙනුවට, කඩේ හැම දේකටම ගෙදර number එකක් වගේ address එකක් දෙනවා. Order 1042 ඉන්නේ /orders/1042 එකේ. ඔයා ඒ address එකට ගිහින් එතන කරන්න ඕන දේ කියනවා.",
        ),
      ],
      example: [
        p(
          "හැම පොතකටම රාක්ක number එකක් තියෙන library එකක් වගේ. “හොයන්න”, “ගන්න”, “ආපහු දෙන්න” කියන එකින් එකට වෙනම librarian කෙනෙක් ඕනේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Resource එකක්",
            "කියන්නේ නමක් දෙන්න වටින ඕනම දෙයක්: order එකක්, ඒකේ items, customer කෙනෙක්, search එකක්. ඒක හඳුනගන්නේ ඒකේ URL එකෙන් (Fielding: “identification of resources”).",
          ],
          [
            "URL එකේ නාම පද, verb එක method එකේ.",
            "Collections බහුවචනෙන් (/orders), එක item එකකට id එකක් (/orders/1042), අයිතිය පෙන්නන්න nesting (/orders/1042/items), ඒත් එක level එකකට විතරයි. Client ට ids තේරෙන්න ඕනේ නැහැ (opaque).",
          ],
          [
            "Maturity:",
            "මේක Richardson Maturity Model එකේ level 1 (resources); හැම call එකක්ම එක URL එකකට යවන action style එක level 0.",
          ],
        ),
      ],
      example: [code("text", "එකම call තුන, styles දෙකකින්", exampleCode.addresses)],
    },
  ),

  uniform: step(
    "හැම තැනම එකම වචන ටික",
    "Staff app එක order එකක් හදනවා: POST /orders එකට 201 Created එක්ක Location: /orders/1043 ලැබෙනවා (“201 · Location /orders/1043”). ඒක ආපහු කියවනවා (200), ඊට පස්සේ DELETE එකකින් item එකක් අයින් කරනවා (204).",
    {
      body: [
        p(
          "හැම address එකකටම තේරෙනවා එකම වචන ටික: “පෙන්නන්න”, “එකතු කරන්න”, “මාරු කරන්න”, “ටිකක් වෙනස් කරන්න”, “අයින් කරන්න”. එක පාරක් ඉගෙනගත්තම කඩේ ඕනම address එකක් පාවිච්චි කරන්න පුළුවන්.",
        ),
      ],
      example: [p("හැම දොර handle එකක්ම වැඩ කරන්නේ එකම විදිහට. හැම දොරකටම වෙනම උපදෙස් ඕනේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "Uniform interface",
            "(Fielding): හැම resource එකකම එකම methods වල තේරුම එකයි, ඒ නිසා generic software වලට හැම call එකක්ම තේරෙනවා: caches, proxies, logs, retry logic, browser එක. Trade-off එක: standard හැඩයක් හැම job එකකටම හදපු එකකට වඩා අඩු efficient.",
          ],
          [
            "Collections සහ items:",
            "Collection එකකට POST කළොත් අලුත් member කෙනෙක් හැදිලා 201 Created එක්ක Location header එකක් එනවා (RFC 9110). PUT එකෙන් client දන්න URL එකක හදනවා හරි මාරු කරනවා හරි (හැදුවොත් 201, මාරු කළොත් 200 හරි 204 හරි). DELETE එකට 204, නැත්නම් body එකක් එක්ක 200.",
          ],
          [
            "සම්බන්ධ modules:",
            "කොයි methods safe ද idempotent ද කියන එක HTTP Protocol එකේ (step 2); POST එකක් safe විදිහට retry කරන එක Idempotency module එකේ.",
          ],
        ),
      ],
      example: [code("text", "Methods පහක්, URL වර්ග දෙකක්", exampleCode.uniform)],
    },
  ),

  representation: step(
    "ලැබෙන්නේ representation එකක්",
    "Shop web app එක ship කරපු orders ඉල්ලනවා, අලුත්ම ඒවා මුලින්, id සහ total විතරක්. Orders API එක සම්පූර්ණ rows කියවනවා (“rows · columns 14”) සහ පොඩි list එකක් ආපහු යවනවා (“orders 3 · fields 2 බැගින්”).",
    {
      body: [
        p(
          "කඩේ ඔයාට එයාලගේ මුළු පොතම දෙන්නේ නැහැ. ඔයා ඉල්ලපු දේ විතරක් ලස්සනට note එකක ලියලා දෙනවා: යවපු orders විතරයි, අලුත්ම ඒවා මුලින්, number එකයි total එකයි විතරයි.",
        ),
      ],
      example: [
        p("Waiter ගෙන් මුළු menu එකම නෙවෙයි, “එළවළු කෑම විතරක්, අඩුම ගාණේ ඒවා මුලින්” කියලා ඉල්ලනවා වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "Representation එකක්",
            "කියන්නේ ඒ මොහොතේ resource එකේ state එක, format එකක (Fielding: “manipulation of resources through representations”). Accept කියන්නේ client ට ඕන දේ, Content-Type කියන්නේ ලැබුණු දේ.",
          ],
          [
            "ඒක database row එක නෙවෙයි:",
            "column නම්, internal flags, join tables එළියට දාන්න එපා. එතකොට database එක වෙනස් වුණත් API හැඩය එහෙමම තියාගන්න පුළුවන්.",
          ],
          [
            "Query parameters වලින් filter, sort, fields තෝරන එක.",
            "Conventions වෙනස් (JSON:API එක sort=-created සහ fields[articles]=title,body පාවිච්චි කරනවා); එකක් තෝරලා හැම තැනම ඒක පාවිච්චි කරන්න. දිග lists වලට pages ඕනේ: Pagination බලන්න.",
          ],
          [
            "එකම විදිහේ හැඩ:",
            "එක naming style එකක්, ISO 8601 dates, සල්ලි integer amount එකක් සහ currency එකක් විදිහට.",
          ],
        ),
      ],
      example: [code("http", "Filter කරලා, sort කරලා, fields දෙකයි", exampleCode.representation)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Stateless, වෙනස් කරන්නත් safe ------------------------------------------------
  stateless: step(
    "හැම request එකක්ම තනියම",
    "Shop web app එක requests තුනක් යවනවා, හැම එකකම තමන්ගේ token එක. Load balancer එක ඒවා Orders API එකට, copy එකට, ආයෙත් Orders API එකට යවනවා, හැම උත්තරයක්ම හරි (“ඕනම copy එකකට පුළුවන්”).",
    {
      body: [
        p(
          "ඔයා අහන හැම පාරම ඔයාගේ ticket එක අරන් එනවා. ඒ නිසා ඔයාට ලැබෙන්නේ කොයි helper ද කියන එක වැදගත් නැහැ: ඕන කෙනෙක්ට ඔයාගේ ticket එක කියවලා උදව් කරන්න පුළුවන්.",
        ),
      ],
      example: [
        p(
          "Cinema ticket එකක් වගේ. ඕනම usher කෙනෙක්ට ඒක check කරන්න පුළුවන්; ඔයාට ඒක විකුණපු කෙනාම ඕනේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Stateless",
            "(Fielding 5.1.3): හැම request එකකම ඒක තේරුම් ගන්න ඕන හැම දෙයක්ම තියෙනවා; සංවාදයේ state එක (ඔයා කවුද, flow එකේ කොතනද) තියෙන්නේ client ළඟ.",
          ],
          [
            "Resource state එක ප්‍රශ්නයක් නෙවෙයි:",
            "orders තියෙන්නේ database එකේ. Stateless කියන්නේ client ගේ session එක එක server එකක memory එකේ තියාගන්නේ නැති එකට.",
          ],
          [
            "ලැබෙන වාසිය:",
            "ඕනම copy එකකට ඕනම request එකකට උත්තර දෙන්න පුළුවන්, ඒ නිසා copies එකතු කරලා scale කරන්න, කාවවත් logout නොකර deploy සහ restart කරන්න පුළුවන්, sticky sessions ඕනේ නැහැ. Proxies සහ caches වලට හැම request එකක්ම තනියම තේරෙනවා.",
          ],
          ["ගෙවන මිල", "(Fielding): එකම data (tokens, headers) හැම request එකකම යනවා."],
        ),
      ],
      example: [code("http", "ඕනම copy එකකට උත්තර දෙන්න පුළුවන්", exampleCode.stateless)],
    },
  ),

  "if-match": step(
    "Data safe විදිහට වෙනස් කරන හැටි: PUT, PATCH සහ If-Match",
    "Clients දෙන්නම order 1042 version v3 එකේදී කියවනවා. Staff app එක If-Match: v3 එක්ක address එක හදනවා (“v3 → v4”). Shop web app එක If-Match: v3 එක්ක note එක යවලා 412 ගන්නවා (“412 · reload කරලා ආයෙත්”). ඒක order එක ආයෙත් කියවලා, If-Match: v4 එක්ක note එක යවනවා, save වෙනවා (“note save වුණා · v5”).",
    {
      body: [
        p(
          "දෙන්නෙක් එකම form එක පුරවනවා. කඩේ ඒකේ version number එකක් ලියනවා. ඔයා ඒක ආපහු දෙනකොට කඩේ check කරනවා: “ඔයා බැලුවේ version 3, ඒත් දැන් ඒක version 4: ඔයා බැලුවට පස්සේ කවුරුහරි වෙනස් කළා”. ඒ නිසා අනිත් කෙනාගේ වෙනස විසි කරනවා වෙනුවට, ආයෙත් බලන්න කියලා ඔයාගෙන් ඉල්ලනවා.",
        ),
      ],
      example: [
        p("“ඔයා open කළාට පස්සේ මේ file එක වෙනස් වුණා, reload කරන්නද?” කියන shared document එකක් වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "PUT යවන්නේ මුළු අලුත් state එකම",
            "(RFC 9110): ඔයා අත අරින fields නැති වෙනවා, ඒ නිසා client කියවපු හැම දෙයක්ම ආපහු යවන්න ඕනේ. ආයෙත් යැව්වත් ප්‍රතිඵලය එකයි.",
          ],
          [
            "PATCH යවන්නේ වෙනසක්",
            "(RFC 5789), ඔක්කොම නැත්නම් කිසිම දෙයක් නැහැ කියන විදිහට apply වෙනවා. JSON Merge Patch (RFC 7396, application/merge-patch+json) එකෙන් වෙනස් කරන්න ඕන fields විතරක් යවනවා, null එකකින් field එකක් අයින් වෙනවා. JSON Patch (RFC 6902) කියන්නේ operations list එකක්, arrays වලට හොඳයි. PATCH සාමාන්‍යයෙන් idempotent නැහැ.",
          ],
          [
            "If-Match lost update එක නවත්තනවා",
            "(RFC 9110): server එක client ගේ ETag එක දැන් තියෙන එකත් එක්ක සසඳනවා, වෙනස් නම් change එක apply නොකර 412 දෙනවා. ඒකට strong ETag එකක් ඕනේ (W/ නැති). Server එකකට 428 Precondition Required (RFC 6585) එකෙන් ඒක අනිවාර්ය කරන්නත් පුළුවන්.",
          ],
        ),
      ],
      example: [code("http", "පරණ version එකක් මත හදපු වෙනසක්", exampleCode.ifMatch)],
    },
  ),

  errors: step(
    "Client ට වැඩ කරන්න පුළුවන් errors",
    "Shop web app එක quantity 0 සහ ඉලක්කම් හතරේ postcode එකක් එක්ක order එකක් යවනවා. API එක Problem Details එක්ක 422 දෙනවා (“422 · field errors 2”), app එක හැම message එකක්ම ඒකේ field එකට යටින් පෙන්නනවා (“fields 2 ළඟ පෙන්නුවා”).",
    {
      body: [
        p(
          "ඔයා form එක වැරදියට පුරවලා දුන්නම, හොඳ කඩේකින් “බැහැ” කියලා විතරක් කියන්නේ නැහැ. “අඩුම තරමේ mug එකක් ඕනේ, postcode එකට ඉලක්කම් 5ක් ඕනේ” කියලා හරියටම box දෙක පෙන්නනවා.",
        ),
      ],
      example: [
        p("Homework එකේ උඩින් “වැරදියි” කියලා ලියනවා වෙනුවට හරියටම වැරදි ටික රවුම් කරන teacher කෙනෙක් වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "Status code එක generic software වලට",
            "(caches, retries, logs, monitoring): 400 හැඩය වැරදියි, 401/403 ඔයා කවුද සහ මොනවා කරන්න පුළුවන්ද, 404, 409 දැන් තියෙන state එකත් එක්ක ගැටෙනවා, 412 precondition එක fail, 422 හැඩය හරි ඒත් අගයන් වැරදියි (RFC 9110). Validation ගැන APIs එකඟ නැහැ: GitHub 422 “Validation Failed” දෙනවා; Stripe 400 එකක් field එක කියන param එකත් එක්ක දෙනවා. එක නීතියක් තෝරලා document කරන්න.",
          ],
          [
            "Body එක client ට:",
            "Problem Details (RFC 9457, RFC 7807 වෙනුවට), application/problem+json, type (URI එකක්, problem එකේ id එක), title, status (ඇත්ත code එකට ගැලපෙන්න ඕනේ), detail, instance, ඒ වගේම ඔයාගේම members. පහළ errors list එක එහෙම member කෙනෙක්, RFC එකේම උදාහරණයෙන් ගත්තේ.",
          ],
          [
            "Error එකක් ඇතුළේ තියෙන 200 කවදාවත් එපා:",
            "හැම generic tool එකක්ම ඒක success එකක් විදිහට ගණන් ගන්නවා.",
          ],
          ["Client එකේ:", "type එක අනුව තීරණය කරන්න, detail එක මිනිස්සුන්ට පෙන්නන්න."],
        ),
      ],
      example: [code("http", "JSON Pointers එක්ක field errors දෙකක්", exampleCode.problem)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Create, read, update, delete වලින් එහාට --------------------------------------
  "long-jobs": step(
    "Actions සහ දිග jobs",
    "Staff app එක order 1043 cancel කරනවා (“cancel කළා · refund පටන් ගත්තා”). ඊට පස්සේ Shop web app එක හැම order එකකම CSV එකක් ඉල්ලලා /exports/7 එකේ job එකක් එක්ක 202 Accepted ගන්නවා (“202 · job 7 යනවා”). App එක කොහොමද යන්නේ කියලා අහද්දී Export worker එක ඒක හදනවා, file එක ready වෙනකම් (“ඉවරයි · file එක ready”).",
    {
      body: [
        p(
          "සමහර වැඩ “බලන්න” හරි “වෙනස් කරන්න” හරි විතරක් නෙවෙයි. Order එකක් cancel කරනකොට සල්ලි ආපහු දෙනවා, email එකක් යවනවා, ඒ නිසා ඒකට වෙනම button එකක්. සමහර වැඩ ගොඩක් වෙලා යනවා, හැම order එකක්ම පිටපත් කරනවා වගේ. කඩේ කියනවා: “හරි, පටන් ගත්තා. මෙන්න ticket number 7; ආපහු ඇවිත් කොහොමද යන්නේ කියලා අහන්න.”",
        ),
      ],
      example: [p("Coat එකක් clean කරන්න දෙනවා වගේ: ticket එකක් අරන් පස්සේ ඇවිත් ගන්නවා.")],
    },
    {
      body: [
        list(
          [
            "Actions:",
            "field එකක් වෙනස් කරනවා විතරක් නම් PATCH කරන්න. නීති සහ side effects (refund, email, stock) තියෙනවා නම් ගොඩක් APIs ඒකට වෙනම URL එකක් දීලා POST පාවිච්චි කරනවා: Stripe එකේ POST /v1/payment_intents/{id}/cancel තියෙනවා. සමහරු ඒකට නාම පදයක් දෙනවා (POST /orders/1043/cancellation). Ship කරපු order එකක් cancel කළොත් 409 Conflict.",
          ],
          [
            "දිග jobs:",
            "202 Accepted කියන්නේ භාර ගත්තා, ඉවර නැහැ; RFC 9110 ඒකට කියන්නේ “intentionally noncommittal”. උත්තරයේ status එක කියලා status monitor එකකට pointer එකක් දෙන්න ඕනේ: client අහන job resource එකක් (Location, නැත්නම් Azure ගේ Operation-Location), polling වේගය පාලනය කරන්න Retry-After එක්ක. ඉවර වුණාම job එකේ result එකට link එකක් තියෙනවා.",
          ],
          ["Polling වෙනුවට,", "server එකට progress push කරන්න පුළුවන්: Server-Sent Events බලන්න."],
        ),
      ],
      example: [code("http", "Job එකක්, ඊට පස්සේ ඒකේ result එක", exampleCode.longJob)],
    },
  ),

  links: step(
    "Links, සහ front end එකේ පැත්ත",
    "Shop web app එක දැන් ship කරපු order 1042 කියවනවා. උත්තරේ items වලට link එකක් තියෙනවා ඒත් cancel link එකක් නැහැ, ඒ නිසා app එක Cancel button එක හංගනවා (“cancel link නැහැ · button නැහැ”). Shopper note එක වෙනස් කළාට පස්සේ app එක order එකයි list එකයි refresh කරනවා (“refetch ['orders']”).",
    {
      body: [
        p(
          "කඩේ note එකේ ඊළඟට යන්න පුළුවන් තැනුත් ලියනවා: “මේ order එකේ items අතන”, තාම පුළුවන් නම් “cancel කරන්න මෙතන”. Cancel line එක නැත්නම් app එක Cancel button එක හංගනවා. ඔයා මොනවා හරි වෙනස් කළාම app එක පරණ පිටපත විසි කරලා ආයෙත් අහනවා.",
        ),
      ],
      example: [p("කට පාඩම් කරන්න ඕන map එකක් වෙනුවට, building එකක ඊළඟ කාමරේට පෙන්නන signs වගේ.")],
    },
    {
      body: [
        list(
          [
            "Hypermedia",
            "(HATEOAS, Fielding ගේ හතරවෙනි uniform-interface constraint එක, Richardson model එකේ level 3): උත්තරවල සම්බන්ධ resources වලට සහ දැන් කරන්න පුළුවන් actions වලට links තියෙනවා. Fielding ඒක REST එකට අනිවාර්ය කියලා සලකනවා; ගොඩක් public “REST” APIs level 2 න් නවතිනවා. GitHub *_url fields දාලා, URLs හදනවා වෙනුවට ඒවා පාවිච්චි කරන්න කියලා clients ගෙන් ඉල්ලනවා.",
          ],
          [
            "වටින තැන පාවිච්චි කරන්න:",
            "Action එකක් කරන්න පුළුවන් වෙලාවට විතරක් තියෙන link එකකින් නීතිය (“මේ order එක cancel කරන්න පුළුවන්ද?”) server එකේම තියාගන්න පුළුවන්.",
          ],
          [
            "Requests වලට එක තැනක්:",
            "Base URL එකයි token එකයි දාන, JSON සහ Problem Details එක error type එකකට parse කරන, 409 සහ 412 “reload” messages කරන පොඩි client එකක්.",
          ],
          [
            "Resource අනුව cache කරන්න:",
            "URL එකේ කොටස් query keys විදිහට පාවිච්චි කරන්න (['orders', 1042]); වෙනසකට පස්සේ prefix එකෙන් invalidate කරන්න. TanStack Query ගේ invalidateQueries එක ['orders'] key එකත් එක්ක list එකයි detail එකයි stale කරලා screen එකේ තියෙන ඒවා ආයෙත් fetch කරනවා.",
          ],
          ["Typed clients:", "API එකේ විස්තරයෙන් (OpenAPI, පස්සේ එන concept එකක්) types generate කරන්න."],
        ),
      ],
      example: [
        code("text", "Button එකක් තීරණය කරන link එකක්, ඊට පස්සේ refetch", exampleCode.frontEnd),
      ],
    },
  ),

  // ----- Scenario: Server එකට ඔයාව මතකයි ----------------------------------------------------------
  "other-copy": step(
    "අනිත් copy එක ඔයාව දන්නේ නැහැ",
    "මේ පාර Orders API එක shopper ගේ session එක තමන්ගේ memory එකේ තියාගන්නවා (“session එක memory එකේ”). ඊළඟ request එක යන්නේ ඒක කවදාවත් දැකලා නැති copy එකට, 401 ලැබෙනවා (“ඔයා කවුද? · logout වුණා”).",
    {
      body: [
        p(
          "පළවෙනි helper ඔයාව ඔලුවේ මතක තියාගත්තා. දෙවෙනි helper ඔයාව කවදාවත් දැකලා නැහැ, ඒ නිසා මුල ඉඳන් පටන් ගන්න කියලා යවනවා.",
        ),
      ],
      example: [p("එක waiter කෙනෙක්ට order එක කියලා, වෙන waiter කෙනෙක්ගෙන් කෑම කෝ කියලා අහනවා වගේ.")],
    },
    {
      body: [
        p(
          "එක process එකක memory එකේ තියෙන session state එක client ව ඒ process එකට බැඳලා තියනවා. අනිත් හැම copy එකකටම, restart එකකට පස්සේ ඒ copy එකටමත්, පේන්නේ නාඳුනන කෙනෙක්.",
        ),
      ],
      example: [code("text", "එක copy එකකට මතකයි, අනිත් එකට නැහැ", exampleCode.otherCopy)],
    },
  ),

  sticky: step(
    "Sticky sessions, ඊට පස්සේ restart එකක්",
    "Load balancer එක දැන් shopper ව Orders API එකට බැඳලා තියනවා (“sticky · හැමවෙලේම copy 1”). Deploy එකකින් ඒ copy එක restart වෙනකම් ඒක වැඩ (“restart වෙනවා · deploy”); session එක නැති වෙලා shopper ආයෙත් logout වෙනවා (“restart · session එක නැති වුණා”).",
    {
      body: [
        p(
          "දැන් ඔයා හැමවෙලේම යන්නේ එකම helper ළඟට. ඊට පස්සේ ඒ helper ගෙදර යනවා, වෙන කවුරුවත් ඔයාව දන්නේ නැහැ.",
        ),
      ],
      example: [p("ඔයාව දන්න එකම bank clerk ට විතරයි උදව් කරන්න පුළුවන්, අද එයා ලෙඩ නිසා නිවාඩු.")],
    },
    {
      body: [
        p(
          "Sticky sessions ප්‍රශ්නය හංගනවා විතරයි: load එක අසමානව බෙදෙනවා, restart එකක්, crash එකක්, scale down එකක් වුණොත් තාමත් sessions නැති වෙනවා. Session එක client ළඟ (token එකක්) හරි shared store එකක හරි තියාගන්න, එතකොට ඕනම copy එකකට උත්තර දෙන්න පුළුවන් (step 4).",
        ),
      ],
      example: [code("text", "බැඳලා, ඊට පස්සේ restart කළා", exampleCode.sticky)],
    },
  ),

  // ----- Scenario: If-Match නැතුව -------------------------------------------------------------------
  "last-write": step(
    "අන්තිමට ලියපු එක දිනනවා",
    "Clients දෙන්නම order 1042 කියවනවා. Staff app එක address එක හදනවා (“address එක හැදුවා · 14 Lake Rd”). විනාඩියකට පස්සේ Shop web app එක අලුත් note එකක් එක්ක මුළු order එකම PUT එකකින්, If-Match නැතුව ආපහු යවනවා, ඒ නිසා ඒකේ පරණ address එක තියෙනවා (“200 · save වුණා”). හදපු එක නැති වෙනවා (“address fix එක නැති වුණා”, “පරණ address එක ආයෙත්”).",
    {
      body: [
        p(
          "දෙන්නෙක් එකම form එක copy කරගෙන, එක එක්කෙනා එක box එකක් වෙනස් කරලා, තමන්ගේ මුළු copy එකම භාර දෙනවා. අන්තිමට දුන්න එක දිනනවා, පළවෙනි කෙනාගේ වෙනස නිශ්ශබ්දව නැති වෙනවා.",
        ),
      ],
      example: [
        p(
          "එකම list එකේ printouts දෙකක් edit කරන දෙන්නෙක්: අන්තිමට type කරන කෙනා අනිත් කෙනාගේ වැඩේ undo කරනවා.",
        ),
      ],
    },
    {
      body: [
        p(
          "මේක lost update එක (RFC 9110, RFC 6585). Error එකක් නැහැ, alert එකක් නැහැ: දවස් කීපෙකට පස්සේ parcel එක පරණ address එකට යනකොට තමයි පේන්නේ. ඔයා කියවපු ETag එක එක්ක If-Match යවන්න (step 5), server එකෙන් 428 Precondition Required එකෙන් ඒක අනිවාර්ය කරන්න. Note එක විතරක් PATCH කළා නම් මේ ගැටීම නවතිනවා, ඒත් එකම field එකේ edits දෙකක් නවතින්නේ නැහැ.",
        ),
      ],
      example: [code("text", "දෙන්නටම success පෙන්නුවා", exampleCode.lastWrite)],
    },
  ),
};
