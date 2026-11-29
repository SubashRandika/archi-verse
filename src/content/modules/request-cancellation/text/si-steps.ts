import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Request Cancellation module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: කාටවත් ඕනේ නැති requests -------------------------------------------
  "one-per-keystroke": step(
    "Keystroke එකකට එක request එකක්",
    "Shopper “kettle” කියලා type කරනවා. අකුරකට එක ගානේ searches හයක් Search box එකෙන් යනවා, හැම එකක්ම API එක හරහා Shop DB එකටයි Pricing ටයි යනවා. උත්තර හයක් Results ට එනවා; වැදගත් වෙන්නේ අන්තිම එක විතරයි.",
    {
      body: [
        p(
          "ඔයා යාළුවෙක්ගෙන් “k… ke… ket… kettle” කියලා එක ශබ්දයක් ගානේ ඉල්ලනවා. යාළුවා හැම ශබ්දෙකටම එක පාරක් ගානේ හය පාරක් කඩේට දුවනවා, ඒත් ඔයාට ඕනේ වුණේ kettle එකක් විතරයි.",
        ),
      ],
      example: [
        p("Waiter කෙනෙක්ට order එක එක වචනයක් ගානේ කියනවා, එයා හැම වචනයකටම පස්සේ මොකක් හරි ගේනවා."),
      ],
    },
    {
      body: [
        p(
          "Search-as-you-type box එකක් සාමාන්‍යයෙන් හැම වෙනසකටම request එකක් යවනවා. “kettle” type කළාම searches හයක් යනවා; ඒවගෙන් පහක් කවුරුත් තවදුරටත් අහන්නේ නැති ප්‍රශ්න වලට උත්තර දෙනවා.",
        ),
        p(
          "ඒ හැම එකකටම තවමත් database search එකක්, downstream call එකක්, connection එකක් සහ bandwidth වැය වෙනවා.",
        ),
      ],
      example: [code("text", "“kettle” type කළාට පස්සේ network panel එක", exampleCode.networkPanel)],
    },
  ),

  "the-race": step(
    "Race එක",
    "එකම typing එක, ඒත් “kett” search එක හෙමින්. “kettle” උත්තරේ මුලින්ම Results ට එනවා (“පෙන්නනවා: kettle ✓”); ඊට පස්සේ හෙමින් ආපු “kett” උත්තරේ ඇවිත් ඒක replace කරනවා (“පෙන්නනවා: kett ✗”).",
    {
      body: [
        p(
          "උත්තර දෙකක් එන ගමන්. “kett” ගේ උත්තරේ හෙමින්, ඒ නිසා ඒක අන්තිමට එනවා, ඔයා “kettle” type කරලා ඉවර වුණත් list එක ඒක පෙන්නනවා.",
        ),
        p("අලුත්ම ප්‍රශ්නෙට අන්තිම වචනය ලැබුණේ නැහැ."),
      ],
      example: [
        p(
          "ඔයා coffee order එක වෙනස් කරනවා, ඒත් waiter පළවෙනි order එක දෙවෙනි එකට පස්සේ ගේනවා, ඔයාගේ මේසේ ඉතුරු වෙන්නේ ඒක.",
        ),
      ],
    },
    {
      body: [
        p(
          "Requests වලට උත්තර එන්නේ ඒවා යවපු පිළිවෙළට නෙවෙයි, ඒවා ඉවර වෙන පිළිවෙළට. Code එක “අන්තිමට ආපු උත්තරේ” පෙන්නනවා නම්, හෙමින් එන පරණ උත්තරයක් ඉක්මන් අලුත් එකක් උඩින් ලියවෙනවා.",
        ),
        p(
          "මේක race condition එකක්. ඉක්මන් network එකක ඒක පේන්නේ නැහැ, හෙමින් එකක ඒක නිතර වෙනවා; මෙතනදී “kett” search එකට database එකේ cold cache එකක් හම්බුණා.",
        ),
      ],
      example: [code("text", "Timeline එක", exampleCode.raceTimeline)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Browser එකේදී cancel කරන එක ------------------------------------------
  "abort-controller": step(
    "AbortController",
    "හැම අලුත් keystroke එකක්ම කලින් search එක abort කරනවා (ඒකේ wire එකේ රතු pulse එකක්). පරණ උත්තර අතරමගදී නැති වෙනවා, Search box එක “abort කළා × 5” ගණන් කරනවා, Results ට එන්නේ “kettle” විතරයි.",
    {
      body: [
        p(
          "දැන්, ඔයා අලුත් ශබ්දයක් කියන හැම පාරම “කලින් එක අමතක කරන්න!” කියලත් කියනවා. ආපහු එන්නේ “kettle” විතරයි.",
        ),
      ],
      example: [p("“ඇත්තටම, ඒ coffee එක cancel කරන්න, මට tea එකක් ඕනේ.”")],
    },
    {
      body: [
        p(
          "AbortController එකක් fetch එකක් cancel කරනවා: controller.signal එක fetch එකට දෙන්න, controller.abort() එකෙන් fetch එක AbortError එකකින් (නැත්නම් abort() එකට දුන්න reason එකෙන්) reject වෙනවා. Browser එක බලාගෙන ඉන්න එක නවත්වලා, connection එක වහනවා නැත්නම් reset කරනවා, තවම එන දේවල් විසි කරනවා. Request එකකට එක controller එකක් පාවිච්චි කරන්න; abort කරපු signal එකක් ආයෙත් පාවිච්චි කරන්න බැහැ.",
        ),
        p(
          "React වල, effect එකේ cleanup එකේදී abort කරන්න, ඒක ඊළඟ query එකට effect එක ආයෙත් run වෙන්න කලින් run වෙනවා. AbortError එක පෙන්නන්න ඕනේ error එකක් විදිහට නෙවෙයි, “කරන්න දෙයක් නැහැ” විදිහට සලකන්න.",
        ),
        p(
          "queryFn එකට ලැබෙන signal එක ඒක fetch එකට දුන්නොත් TanStack Query ඔයා වෙනුවෙන් මේක කරනවා: query key එක වෙනස් වුණාම, පරණ query එක පාවිච්චි නොවෙන එකක් වෙලා cancel වෙනවා.",
        ),
        p(
          "Debouncing (typing එක, උදාහරණයක් විදිහට 300 ms ක් නවතිනකම් ඉන්න එක) මුලින්ම යවන requests ගාණ අඩු කරනවා. ඒක වෙනම concept එකක්, “Debouncing and Throttling”; cancel කරන එකත් එක්කම ඒක පාවිච්චි කරන්න, මොකද නැවතීමකින් පස්සෙත් හෙමින් යන request එකක් ඉතුරු වෙන්න පුළුවන්.",
        ),
      ],
      example: [
        code("text", "අතින් ලියපු effect එකක්", exampleCode.abortEffect),
        code("text", "TanStack Query", exampleCode.tanstack),
      ],
    },
  ),

  "leaving-the-page": step(
    "Page එකෙන් යන එක",
    "“kettle” search එකක් යන ගමන්. Shopper වෙන page එකකට යනවා: Results වැහෙනවා, cleanup එක request එක abort කරනවා, ඒකේ උත්තරේ අතරමගදී නැති වෙනවා.",
    {
      body: [
        p(
          "යාළුවා තවම kettle එක ගේන ගමන් ඉද්දී ඔයා කඩෙන් එළියට යනවා. හිස් කාමරයකට ඒක අරන් එන්නේ නැති වෙන්න ඔයා “කමක් නැහැ!” කියලා කෑ ගහනවා.",
        ),
      ],
      example: [p("Phone එක තියන එකෙන් අනිත් කෙනාට කතා කරන එක නවත්වන්න කියනවා.")],
    },
    {
      body: [
        p(
          "Component එකක් unmount වුණාම ඒකේ effect cleanup එක run වෙනවා, ඒ නිසා එකම abort() එකෙන් navigation එකත් cover වෙනවා. ඒක නැත්නම්, උත්තරේ තවමත් download වෙනවා, code එක තවදුරටත් නැති component එකක් update කරන්න හදනවා.",
        ),
        p(
          "Routers වලට මුළු pages වලටම මේක කරන්න පුළුවන්: අලුත් navigation එකක් බාධා කළාම React Router page එකක යන ගමන් තියෙන data requests cancel කරනවා. ඒකේ docs වල තුන්වෙනි පරිච්ඡේදය ගැන තියෙන අවවාදයත් තියෙනවා: server එක තවමත් cancel කරපු requests process කරනවා.",
        ),
      ],
      example: [code("text", "Network panel එකේ පේන දේ", exampleCode.canceled)],
    },
  ),

  timeouts: step(
    "Timeouts ත් cancellations",
    "Shop DB එක overloaded. “kettle” search එකට ගොඩක් වෙලා යනවා, ඒ නිසා තත්පර 5කට පස්සේ ඒකේ timeout එක ඒක abort කරනවා. Results “time out · retry” පෙන්නනවා; පරක්කු වෙච්ච උත්තරේ අතරමගදී නැති වෙනවා.",
    {
      body: [
        p(
          "ඔයා යාළුවාට කියනවා: “විනාඩි පහකින් ආවේ නැත්නම් අමතක කරන්න”. විනාඩි පහකට පස්සේ ඔයා බලාගෙන ඉන්න එක නවත්වලා වෙන දෙයක් try කරනවා.",
        ),
      ],
      example: [p("අත්හරින්න වෙලාව ආවම නාද වෙන kitchen timer එකක්.")],
    },
    {
      body: [
        p(
          "AbortSignal.timeout(5000) තත්පර 5කට පස්සේ තනියම abort වෙන signal එකක් දෙනවා, AbortError එකක් වෙනුවට TimeoutError එකක් එක්ක. ඒ නිසා UI එකට “user ගේ හිත වෙනස් වුණා” (මුකුත් පෙන්නන්න එපා) සහ “ගොඩක් වෙලා ගියා” (retry එකක් දෙන්න) වෙන් කරලා අඳුනගන්න පුළුවන්.",
        ),
        p(
          "දෙකම ඕනේ නම්, signals එකතු කරන්න: AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]) ඕනෑම එකක් abort වුණාම abort වෙනවා. ඒක ප්‍රධාන browsers වලට ආවේ 2023–2024 (Chrome 116, Firefox 124, Safari 17.4). fetch එකට තමන්ගේම timeout එකක් නැහැ; signal එකක් නැත්නම් network එක ඉන්නකම් ඒකත් ඉන්නවා.",
        ),
      ],
      example: [code("text", "Timeout එකකුයි user abort එකකුයි එකට", exampleCode.timeout)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Server එකේදී cancel කරන එක ------------------------------------------
  "server-keeps-working": step(
    "Server එක දිගටම වැඩ කරනවා",
    "3 වෙනි step එකේ typing එක, server එකේ ඉඳන් බලනවා. Browser එක searches පහක් abort කළා, ඒත් Shop DB එක හයම run කරනවා, Pricing ට calls හයක් එනවා. උත්තර පහක් කාටවත් නැතුව API එකෙන් ගිහින් නැති වෙනවා.",
    {
      body: [
        p(
          "ඔයා “අමතක කරන්න!” කිව්වා, ඒත් කඩේ ඉන්න උදව්කාරයන්ට ඇහුණේ නැහැ. එයාලා හැම වචනයක් ගැනම දිගටම හොයලා කාටවත් ඕනේ නැති දේවල් ගේනවා.",
        ),
      ],
      example: [p("ඔයා phone එක තියලා pizza එකක් cancel කරනවා, ඒත් කුස්සිය දැනටමත් පටන් අරන් දිගටම පුච්චනවා.")],
    },
    {
      body: [
        p(
          "Abort කරන්නේ client පැත්තෙන්. Wire එකේ, HTTP/1.1 වල browser එක connection එක වහනවා, HTTP/2 සහ HTTP/3 වල ඒ stream එක විතරක් reset කරනවා. Server එකට ඒක දැනගන්න පුළුවන් ඒක බලාගෙන ඉන්නවා නම් විතරයි.",
        ),
        p(
          "ගොඩක් handlers එහෙම බලන්නේ නැහැ: search එක ඉවර කරලා, Pricing call කරලා, JSON හදලා කවුරුත් කියවන්නේ නැති connection එකකට ලියනවා. Search box එකක් නම්, ඒක server එකේ වැඩ වලින් වැඩි කොටසම.",
        ),
      ],
      example: [code("text", "Server log එක", exampleCode.serverLog)],
    },
  ),

  "passing-it-on": step(
    "Cancellation එක ඉස්සරහට යවන එක",
    "එකම typing එක. මේ පාර API එක හැම disconnect එකක්ම දැනගෙන ඒක පටන් ගත්ත search එක cancel කරනවා: Shop DB එක “search 1 · cancel කළා 5” ගණන් කරනවා, Pricing call කරන්නේ එක පාරයි.",
    {
      body: [
        p(
          "දැන් ඔයාගේ යාළුවා ළඟ walkie-talkie එකක් තියෙනවා. ඔයා “අමතක කරන්න!” කිව්වම, එයා උදව්කාරයන්ට radio කරනවා, හැමෝම පරණ වචනය හොයන එක නවත්වනවා.",
        ),
      ],
      example: [p("Waiter කුස්සියට දුවලා “table 4 cancel” කියනවා, කෝකියා නවතිනවා.")],
    },
    {
      body: [
        p(
          "Server එක disconnect එක cancellation signal එකක් බවට හරවලා, request එක පටන් ගත්ත හැම දේකටම ඒක යවනවා:",
        ),
        list(
          [
            "Node.js",
            "response එකේ close event එකට ඇහුම්කන් දීලා res.writableFinished බලන්න; response එක ඉවර වෙලා නැත්නම් client ගියා, ඒ නිසා database query එකටයි downstream fetch එකටයි signal එක ගිය AbortController එක abort කරන්න. (Node 16 ඉඳන් request එකේම close event එක body එක කියවලා ඉවර වුණාම fire වෙනවා, ඒ නිසා ඒක බලන්න හරි event එක නෙවෙයි.)",
          ],
          [
            "Go",
            "client ගේ connection එක වැහුණාම, HTTP/2 stream එකක් cancel වුණාම, නැත්නම් handler එක return වුණාම r.Context() cancel වෙනවා. ඒක db.QueryContext එකටයි යන requests වලටයි දෙන්න. Database driver එක ඒක එක්ක කරන දේ වෙනස් වෙනවා: උදාහරණයක් විදිහට pgx default විදිහට connection එක කඩනවා, PostgreSQL ට cancel request එකක් යවන්නේ එහෙම configure කළොත් විතරයි.",
          ],
        ),
        p(
          "නීතිය timeouts සහ deadlines වලට වගේමයි: හැම call එකක්ම request එකේ cancellation signal එක ගන්නවා. එතකොට browser එකේ එක abort එකකින් මුළු දාමයම නවතිනවා.",
        ),
      ],
      example: [
        code("text", "Go", exampleCode.goContext),
        code("text", "Node.js", exampleCode.nodeClose),
      ],
    },
  ),

  writes: step(
    "Writes ආපහු ගන්න බැහැ",
    "Shopper Buy now ඔබලා, එකපාරටම Cancel ඔබනවා. Order එක කොහොමත් API එකට යනවා, Shop DB එක “order 1043 · දැම්මා” පෙන්නනවා, Results දන්නේ “cancel වුණාද?” කියලා විතරයි. එකම key එකෙන් ආයෙත් ඇහුවම order එක හම්බවෙනවා.",
    {
      body: [
        p(
          "ඔයා ලියුමක් post කරලා, ඊට පස්සේ හිත වෙනස් කරනවා. Post box එක ළඟ “cancel!” කිව්වට ලියුම ආපහු එන්නේ නැහැ; ඒක දැනටමත් යන ගමන් වෙන්න පුළුවන්. දැනගන්න තියෙන එකම විදිහ අහන එක.",
        ),
      ],
      example: [p("Popcorn පුපුරලා ඉවර වුණාට පස්සේ microwave එකේ “stop” ඔබනවා වගේ.")],
    },
    {
      body: [
        p(
          "Abort කරන එකෙන් නවතින්නේ බලාගෙන ඉන්න එක විතරයි. Server එකට ගිය write එකක් commit වෙලා තියෙන්න, බාගෙට වෙලා තියෙන්න, නැත්නම් කවදාවත් ඇවිත් නැති වෙන්න පුළුවන්, client එකට ඒ මොකක්ද කියලා කියන්න බැහැ. ඒ නිසා abort කරපු POST එකක් “cancel වුණා” නෙවෙයි, “නොදන්නා” එකක්.",
        ),
        list(
          "Writes වලට undo එකක් වගේ cancel button එකක් දෙන්න එපා; undo කරන එක order එක cancel කරනවා වගේ වෙනම ක්‍රියාවක්.",
          "Writes idempotency key එකක් එක්ක යවන්න. Abort එකකින්, timeout එකකින්, නැත්නම් නැති වෙච්ච උත්තරයකින් පස්සේ එකම key එකෙන් retry කරන්න (නැත්නම් status එක අහන්න), server එක වුණ දේ ආයෙත් කියනවා. Idempotency module එක බලන්න.",
        ),
      ],
      example: [
        code("http", "Order එක", exampleCode.order),
        code("text", "Abort එකෙන් පස්සේ", exampleCode.orderOutcome),
      ],
    },
  ),

  // ----- Scenario: පරණ උත්තරේ නොසලකා හරින්න ----------------------------------------------
  "ignore-flag": step(
    "හරි උත්තරේ, එකම traffic",
    "3 වෙනි step එකේ typing එක, ඒත් effect එක ignore flag එකක් විතරයි දාන්නේ. හැම search එකක්ම අන්තිම වෙනකම් යනවා: Shop DB එක searches 6ක්, Pricing calls 6ක් ගණන් කරනවා. Results “kettle” පෙන්නලා, හෙමින් ආපු “kett” එකත් එක්ක අනිත් උත්තර පහ නොසලකා හරිනවා.",
    {
      body: [
        p(
          "මේ පාර ඔයා “අමතක කරන්න!” කියන්නේ නැහැ; ඔයා පරණ උත්තර වලට ඇහුම්කන් දෙන්නේ නැහැ විතරයි. ඔයාට kettle එක ලැබෙනවා, ඒත් ඔයාගේ යාළුවා තවමත් හය පාරක් කඩේට දිව්වා.",
        ),
      ],
      example: [p("Call කරන එක නවත්වන්න කියනවා වෙනුවට phone එකට නාද වෙන්න ඉඩ දෙනවා වගේ.")],
    },
    {
      body: [
        p(
          "Ignore flag එක (React docs වලින්) race එක හදනවා: පරණ උත්තරයක් එනවා, ඒත් ඒක පාවිච්චි කරන්නේ නැහැ. ඒකෙන් වැඩ ඉතුරු වෙන්නේ නැහැ: හැම request එකක්ම අන්තිම වෙනකම් run වෙනවා, හැම උත්තරයක්ම download වෙනවා.",
        ),
        p(
          "Call එක cancel කරන්න බැරි වෙලාවට, signal එකක් නැති SDK function එකක් වගේ, ඒක පාවිච්චි කරන්න. නැත්නම් abort කරන්න, ඒකෙන් race එකයි නාස්තියයි දෙකම හදනවා.",
        ),
      ],
      example: [code("text", "Ignore flag එක", exampleCode.ignoreFlag)],
    },
  ),

  // ----- Scenario: Deadline එක ඉවර වෙනවා --------------------------------------------------
  "pricing-slow": step(
    "Pricing හෙමින්",
    "Pricing හෙමින්. API එක ඒකේ call එකට තත්පර 2 deadline එකක් දුන්නා: ඒක ඉවර වුණාම API එක බලාගෙන ඉන්න එක නවත්වලා prices නැතුව උත්තර දෙනවා (“prices නැහැ”). Pricing ඒක දන්නේ නැහැ, ඒ නිසා ඒක කාටවත් නැතුව ඉවර කරනවා.",
    {
      body: [
        p(
          "ඔයාගේ යාළුවා මිල බලන කෙනා එනකම් විනාඩි දෙකක් ඉඳලා, kettle එකත් අරන් ඇවිත් “තවම මිල දන්නේ නැහැ” කියනවා.",
        ),
      ],
      example: [p("Side dish එක තවම උයන අතරේ restaurant එකක main course එක දෙනවා වගේ.")],
    },
    {
      body: [
        p(
          "Deadline එකක් කියන්නේ වෙලාවෙන් තීරණය කරන cancellation එකක්. API එක හැම downstream call එකකටම budget එකක් දානවා (AbortSignal.timeout(2000), නැත්නම් Go වල context.WithTimeout), ලස්සනට අඩු කරනවා: ගොඩක් පරක්කු වෙච්ච සම්පූර්ණ උත්තරයක් වෙනුවට දැන්ම partial උත්තරයක්, BFF module එකේ වගේ.",
        ),
      ],
      example: [code("text", "Pricing call එකට deadline එකක්", exampleCode.pricingDeadline)],
    },
  ),

  "deadline-down": step(
    "Deadline එක පහළට යවන එක",
    "එකම search එක, ඒත් API එක තව කොච්චර වෙලා තියෙනවද කියලා Pricing ට කියනවා. වෙලාව ඉවර වුණාම, Pricing කාටවත් නැතුව ඉවර කරනවා වෙනුවට තමන්ගේ වැඩේ නවත්වනවා (“නැවැත්තුවා · වෙලාව ඉවරයි”).",
    {
      body: [
        p(
          "මේ පාර ඔයාගේ යාළුවා මිල බලන කෙනාට කියනවා “ඔයාට විනාඩි දෙකක් තියෙනවා”. වෙලාව ඉවර වුණාම මිල බලන කෙනාත් හොයන එක නවත්වනවා.",
        ),
      ],
      example: [
        p("“7:30 ට ඕනේ” කියලා තියෙන kitchen ticket එකක්, ඒ නිසා කෝකියා දන්නවා කවද්ද අත්හරින්න ඕනේ කියලා."),
      ],
    },
    {
      body: [
        p(
          "Deadline එකක් උදව් වෙන්නේ ඊළඟ service එක ඒක දන්නවා නම් විතරයි. gRPC ඒක හැම call එකක් එක්කම යවනවා (grpc-timeout header එක), ඒක expire වුණාම හැම server එකකම context එක ඉවර වෙනවා. HTTP හරහා, services ඉතුරු වෙලාව header එකක යවනවා (Envoy x-envoy-expected-rq-timeout-ms දානවා), ඒකෙන් තමන්ගේම timeouts හදාගන්නවා.",
        ),
      ],
      example: [code("text", "Deadline එක, පහළට යවලා", exampleCode.deadlineDown)],
    },
  ),
};
