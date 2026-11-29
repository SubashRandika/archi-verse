import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Rate Limiting module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Limit එකක් ඕනේ ඇයි ---------------------------------------------------
  "no-limit": step(
    "Limit එකක් නැහැ",
    "Scraper bot request එකට පස්සේ request එක යවනවා, gateway එක හැම එකක්ම Products ට යවනවා, ඒක හෙමින් වෙනවා (“400 req/s · හෙමින්”). Shopper ගේ එක request එකත් පරක්කු වෙලා එනවා (“හෙමින් · 2.4 s”).",
    {
      body: [
        p(
          "Playground එකේ තියෙන්නේ එක slide එකයි, ළමයි ගොඩයි. එක ලොකු ළමයෙක් දුවගෙන ගිහින් ආයෙත්, ආයෙත්, ආයෙත් slide කරනවා. අනිත් හැමෝම බලාගෙන ඉන්නවා.",
        ),
      ],
      example: [p("Buffet එකේ එක්කෙනෙක් plates දහයක් පුරවනකොට පිටිපස්සේ queue එක නැවතිලා.")],
    },
    {
      body: [
        p(
          "Service එකකට තියෙන්නේ ස්ථාවර capacity එකක්: threads, database connections, CPU. Limit එකක් නැත්නම්, ඕනෑම එක caller කෙනෙක්ට ඒ ඔක්කොම පාවිච්චි කරන්න පුළුවන්, අහම්බෙන් (loop එකක bug එකක්) හරි හිතාමතාම (scraping, credential stuffing, denial-of-service attack එකක්) හරි.",
        ),
        p("අනිත් හැමෝගෙම latency එකත් එක්කම වැඩි වෙනවා, requests time out වෙන්නත් පටන් ගන්නවා."),
      ],
      example: [
        p("Products තත්පරයකට requests 200 ක් විතර පහසුවෙන් බලාගන්නවා. Bot තනියම 400 ක් යවනවා."),
        code("text", "Bot run වෙනකොට latency", exampleCode.latency),
      ],
    },
  ),

  "per-caller": step(
    "Caller කෙනෙක්ට limit එකක්",
    "දැන් gateway එකේ Rate limit station එක හැම request එකක්ම check කරනවා. Bot ගේ පළවෙනි පහ යනවා (“bot: 5 න් 5”); ඉතුරු ඒවා 429 විදිහට කෙළින්ම ආපහු එනවා, Products ට යන්නේම නැහැ. Shopper ගේ request එක යනවා, Products සන්සුන්.",
    {
      body: [
        p(
          "දැන් ලොකු කෙනෙක් slide එක ළඟ ඉඳන් ගණන් කරනවා: “එක්කෙනෙක්ට වාර පහයි, ඊට පස්සේ ඉන්න.” ලොකු ළමයාට ඉන්න වෙනවා, අනිත් හැමෝටම වාරයක් ලැබෙනවා.",
        ),
      ],
      example: [p("Concert ticket sale එකක “එක්කෙනෙක්ට උපරිම tickets දෙකයි”.")],
    },
    {
      body: [
        p(
          "Rate limiter එකක් caller කෙනෙක්ට requests ගණන් කරලා limit එකට වඩා ඒවා reject කරනවා. Edge එකේදී, gateway එකේදී reject කරන එක ලාභයි: Products ට වැඩක් නැහැ, database query එකක් නැහැ.",
        ),
        p("“Caller” කවුද කියන එක තමයි මුලින්ම. හැම විකල්පයකටම අවුලක් තියෙනවා:"),
        list(
          [
            "API key",
            "partners සහ apps වලට හොඳම පැහැදිලියි, ඒත් leak වුණු key එකක් ඕනෑම කෙනෙක්ට වැඩ කරනවා.",
          ],
          ["User ID", "එක මිනිහෙක්ට සාධාරණයි, ඒත් authentication එකෙන් පස්සේ විතරයි."],
          [
            "IP address",
            "anonymous traffic වලට වැඩ කරනවා, ඒත් ගොඩක් අයට එක address එකක් share වෙන්න පුළුවන් (office එකක්, mobile carrier කෙනෙක්), attackers ලට addresses මාරු කරන්නත් පුළුවන්.",
          ],
        ),
        p(
          "ඇත්ත systems මේවා එකතු කරනවා: login වෙන්න කලින් IP එකකට ලිහිල් limit එකක්, ඊට පස්සේ user හරි key එකකට limit එකක්, service එකම ආරක්ෂා කරන global ceiling එකක්.",
        ),
      ],
      example: [code("text", "API key එකකට එක limit එකක්", exampleCode.perKey)],
    },
  ),

  // ----- පරිච්ඡේදය 2: ගණන් කරන හැටි --------------------------------------------------------
  "fixed-window": step(
    "Fixed window",
    "Bot requests පහක් යවනවා, gateway එකේ ගාණ “මේ window එකේ bot: 5 න් 5” දක්වා යනවා; හයවෙනි එකට 429. ඊට පස්සේ තත්පර 10 ක අලුත් window එකක් බිංදුවෙන් පටන් ගන්නවා, bot ගේ ඊළඟ request එක යනවා.",
    {
      body: [
        p(
          "ලොකු කෙනා ළඟ වැලි ඔරලෝසුවක් තියෙනවා. වැලි ඉවර වෙනකම් හැම ළමයෙක්ටම වාර පහයි. ඊට පස්සේ ඔරලෝසුව පෙරළනවා, හැමෝම ආයෙත් බිංදුවෙන් පටන් ගන්නවා.",
        ),
      ],
      example: [p("ඔයාගේ phone plan එකේ මාසෙට 5 GB, 1 වෙනිදා ආයෙත් පටන් ගන්නවා.")],
    },
    {
      body: [
        p(
          "Fixed-window counter එකක් caller කෙනෙක්ට window එකකට එක අංකයක් තියාගන්නවා. Window එක පටන් ගත්ත වෙලාව key එකේ කොටසක්, ඒ නිසා හැම අලුත් window එකක්ම තනියම බිංදුවෙන් පටන් ගන්නවා, පරණ keys expire වෙනවා. Redis මේක එයාලගේ rate-limiter pattern එක විදිහට document කරනවා: එකම MULTI/EXEC එකක INCR සහ EXPIRE.",
        ),
        p(
          "සරලයි, ලාභයි: request එකකට එක අංකයක් සහ එක round trip එකක්. Window එක ඉවර වෙන්නේ කවද්ද කියලා 429 එකට හරියටම කියන්න පුළුවන් (Retry-After: 7).",
        ),
      ],
      example: [code("text", "Redis එකේ fixed window එකක්", exampleCode.fixedWindow)],
    },
  ),

  "window-edge": step(
    "Window එකේ කෙළවරේ burst එක",
    "Bot window එකක අන්තිම තත්පරයේදී requests පහක් යවනවා, ඊළඟ එක පටන් ගන්නකොට තව පහක්. දහයම යනවා: Products ට “1 s න් 10 · limit එක 2×”.",
    {
      body: [
        p(
          "ලොකු ළමයා වැලි ඉවර වෙන්න ටිකකට කලින් වෙනකම් ඉඳලා ඉක්මනට වාර පහක් ගන්නවා. ඔරලෝසුව පෙරළනවා, එයා කෙළින්ම තව පහක් ගන්නවා. එක දිගට වාර දහයක්!",
        ),
      ],
      example: [p("මාසෙම data ටික 31 වෙනිදා පාවිච්චි කරලා, 1 වෙනිදා ආයෙත් මාසෙකට ඇති ටිකක් පාවිච්චි කරනවා.")],
    },
    {
      body: [
        p(
          "Fixed window එකක් සීමා කරන්නේ හැම window එකක්ම, හැම තත්පර 10 ක කාලයක්ම නෙවෙයි. Caller කෙනෙක්ට එක window එකක අගදී මුළු limit එකම, ඊළඟ එකේ මුලදී ආයෙත් මුළු limit එකම යවන්න පුළුවන්: මොහොතකින් limit එක දෙගුණයක්.",
        ),
        p("Sliding windows මේක හදනවා:"),
        list(
          [
            "Sliding window log",
            "හැම request එකකම වෙලාව තියාගෙන අන්තිම තත්පර 10 ඇතුළත ඒවා ගණන් කරනවා. නිවැරදියි, ඒත් request එකකට එක entry එකක් තියාගන්නවා.",
          ],
          [
            "Sliding window counter",
            "දැන් සහ කලින් windows වල ගාණ තියාගෙන, කලින් එකට තවමත් overlap වෙන ප්‍රමාණයට බර දෙනවා. අංක දෙකකින්, ගොඩක් දුරට නිවැරදියි. Cloudflare මේ ක්‍රමය පාවිච්චි කරන හැටි විස්තර කරනවා.",
          ],
        ),
      ],
      example: [code("text", "10:00:12 ට sliding window counter එකක්", exampleCode.slidingWindow)],
    },
  ),

  "token-bucket": step(
    "Token bucket",
    "App එකේ bucket එක පිරිලා පටන් ගන්නවා (“app: tokens × 5”). Screen එකක් එක පාර requests හතරක් යවනවා: හැම එකක්ම token එකක් අරන් යනවා. එක token එකක් ආපහු එනවා. ඊළඟ screen එකේ දෙකක් යනවා; අනිත් දෙකට 429 (“app: හිස්”).",
    {
      body: [
        p(
          "දැන් හැම ළමයෙක්ටම tickets පහක් දාන්න පුළුවන් භාජනයක් තියෙනවා, එක slide එකකට එක ticket එකයි. ලොකු කෙනෙක් විනාඩි දෙකකට සැරයක් අලුත් ticket එකක් දානවා, ඒත් භාජනේ පහට වඩා කවදාවත් පිරෙන්නේ නැහැ.",
        ),
        p("Tickets ඉතුරු කරලා තියෙනවා නම් එක දිගට slide කීපයක් යන්න පුළුවන්, ඒත් දවස පුරාම බැහැ."),
      ],
      example: [p("Coffee loyalty card එකක්: stamps ඉතුරු කරන්න පුළුවන්, ඒත් card එකේ තියෙන්නේ සීමිත ඉඩක්.")],
    },
    {
      body: [
        p("Token bucket එකකට අංක දෙකක් තියෙනවා:"),
        list(
          ["Capacity b", "කොච්චර ලොකු burst එකකට ඉඩ දෙනවද (එක පාර requests 5)."],
          ["Refill rate r", "දිගුකාලීන rate එක (තත්පර 2 කට එක token එකක්, තත්පර 10 කට 5)."],
        ),
        p(
          "b දක්වා bursts යනවා, ඒ නිසා එක පාර දේවල් හතරක් load කරන screen එකකට දඬුවම් නැහැ, ඒත් සාමාන්‍යය කවදාවත් r ට වඩා යන්නේ නැහැ. පිටිපස්සේ කිසිම දෙයක් tick වෙන්නේ නැහැ: bucket එක එයාගේ token ගාණයි අන්තිමට update කරපු වෙලාවයි තියාගෙන, ඊළඟ request එක එනකොට refill එක හදනවා.",
        ),
        p(
          "AWS API Gateway throttle කරන්නේ token bucket එකකින් (“rate” එකක් සහ “burst” එකක්). NGINX ගේ limit_req ඒ වෙනුවට leaky bucket එකක්: requests queue එකකට වැටිලා ස්ථාවර වේගයකින් යනවා, ඒකෙන් bursts වලට ඉඩ දෙනවා වෙනුවට service එකට traffic සමතලා කරනවා.",
        ),
      ],
      example: [code("text", "Token එකක් ගන්න හැටි", exampleCode.tokenBucket)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත ලෝකයේදී --------------------------------------------------------
  "telling-the-client": step(
    "Client ට කියන එක",
    "Bot ගේ bucket එක හිස්, ඒ නිසා එයාගේ request එක 429 විදිහට ආපහු එනවා (“429 · Retry-After: 2”). Pause කරලා packet එක click කරලා මුළු උත්තරේම කියවන්න.",
    {
      body: [
        p(
          "ලොකු කෙනා “බැහැ!” කියලා විතරක් කියන්නේ නැහැ. “දැන් tickets නැහැ. විනාඩි දෙකකින් එන්න” කියනවා. දැන් ලොකු ළමයා දන්නවා ආයෙත් try කරන්න ඕනේ හරියටම කවද්ද කියලා.",
        ),
      ],
      example: [p("වහපු දොරක් විතරක් නෙවෙයි, “විනාඩි 10 කින් එනවා” කියන කඩේ board එකක්.")],
    },
    {
      body: [
        p("හොඳ rejection එකක් client ට ඊළඟට කරන්න ඕනේ දේ කියනවා:"),
        list(
          [
            "429 Too Many Requests",
            "caller ගොඩක් යැව්වා (RFC 6585). 503 වගේ නෙවෙයි, මේක මේ caller ගැන, server එකේ සෞඛ්‍යය ගැන නෙවෙයි.",
          ],
          ["Retry-After", "කොච්චර ඉන්න ඕනෙද, තත්පර වලින් හරි HTTP date එකක් විදිහට හරි (RFC 9110)."],
          [
            "Allowance එක",
            "ඉතුරු කොච්චරද කියලා, ඒ නිසා clients limit එකට වදින්න කලින් වේගය අඩු කරනවා. ගොඩක් APIs එයාලගේම headers පාවිච්චි කරනවා, GitHub ගේ x-ratelimit-remaining වගේ; IETF එකේ RateLimit සහ RateLimit-Policy headers තවමත් draft එකක්.",
          ],
        ),
        p(
          "Problem-details body එකක් (application/problem+json) මිනිහෙක්ට කියවන්න පුළුවන් වාක්‍යයක් එකතු කරනවා.",
        ),
      ],
      example: [
        code("http", "429 එක", [
          "HTTP/1.1 429 Too Many Requests",
          "Retry-After: 2",
          'RateLimit-Policy: "per-key";q=5;w=10',
          'RateLimit: "per-key";a=0;w=2',
          "Content-Type: application/problem+json",
        ]),
      ],
    },
  ),

  "many-copies": step(
    "Gateway copies ගොඩක්",
    "Bot ගේ requests gateway copies දෙක අතරේ මාරුවෙන් මාරුවට යනවා. දෙකම Counter store එකෙන් එකම bucket එකේ token එකක් ඉල්ලනවා, ඒ නිසා bot ට මුළු ගාණම පහයි (“bot ගෙන් × 5”), එකකට පහ ගානේ නෙවෙයි.",
    {
      body: [
        p(
          "දැන් slide එකේ කෙළවරවල් දෙකේ ලොකු දෙන්නෙක් ඉන්නවා. දෙන්නම තමන්ගේම list එකක් තියාගත්තොත්, ලොකු ළමයාට එක්කෙනෙක්ගෙන් පහ ගානේ ගන්න පුළුවන්! ඒ නිසා දෙන්නම මැද තියෙන board එකක එකම list එකක ලියනවා.",
        ),
      ],
      example: [p("Cashiers දෙන්නෙක් එකම “එක්කෙනෙක්ට එකයි” list එක check කරනවා.")],
    },
    {
      body: [
        p(
          "Gateways load balancer එකක් පිටිපස්සේ copies කීපයක් විදිහට run වෙනවා. හැම copy එකකම memory එකේ තියාගන්න limit එකක් ඇත්තටම limit එක copies ගාණෙන් ගුණ කළාම (scenario එක මේක පෙන්නනවා). හැම copy එකකටම එක limit එකකට, buckets තියෙන්නේ Redis වගේ shared store එකක.",
        ),
        p(
          "Update එක atomic වෙන්නම ඕනේ. INCR තනියම atomic; token bucket එකක refill, check සහ take Redis server එකේ එක Lua script එකක් විදිහට run වෙනවා, ඒ නිසා මැද්දෙන් කිසිම දෙයක් වෙන්න බැහැ.",
        ),
        list(
          [
            "අමතර round trip එකක්",
            "හැම request එකකටම, එක data centre එකක් ඇතුළේ millisecond එකකටත් වඩා ගොඩක් අඩුයි.",
          ],
          [
            "Store එක down වුණාම",
            "fail open (හැමදේටම යන්න දෙනවා, availability ආරක්ෂා කරනවා) හරි fail closed (හැමදේම reject කරනවා, service එක ආරක්ෂා කරනවා). ගොඩක් අය open තෝරනවා, backstop එකක් විදිහට local limit එකකුත් එක්ක.",
          ],
          [
            "මුලින්ම local",
            "සමහර systems හැම copy එකකම local limit එකකුයි මධ්‍යම service එකක global එකකුයි check කරනවා, Envoy ගේ local සහ global rate limiting වගේ.",
          ],
        ),
      ],
      example: [code("text", "Atomic update එකක් නැතුව", exampleCode.race)],
    },
  ),

  "front-end": step(
    "Front end එකේ පැත්ත",
    "App එකේ bucket එක හිස්. එයාගේ “load more” එකට Retry-After: 2 එක්ක 429 එකක් එනවා, ඒ නිසා සන්සුන් notice එකක් පෙන්නනවා (“Busy, තත්පර 2 කින් ආයෙත්”), ඉන්න ගමන් මුකුත් යවන්නේ නැහැ, ඊට පස්සේ එක පාරක් try කරලා data ගන්නවා.",
    {
      body: [
        p(
          "ඔයාට “විනාඩි දෙකකින් එන්න” කිව්වා, ඒ නිසා ඔයා swing එකේ සෙල්ලම් කරලා, වෙලාව ඉවර වුණාම එනවා. එතකොට කෙළින්ම වාරය ලැබෙනවා.",
        ),
      ],
      example: [
        p(
          "“2 ට එන්න” කියන parking machine එකක්, ඒ නිසා button එක ආයෙ ආයෙත් ඔබනවා වෙනුවට ඔයා ඇවිදින්න යනවා.",
        ),
      ],
    },
    {
      body: [
        p("Limit එකක් user ට දැනෙන්නේ කොහොමද කියලා තීරණය කරන්නේ front end එක:"),
        list(
          [
            "Retry-After අහන්න",
            "අවම ඉන්න වෙලාව විදිහට, clients ගොඩක් එකම මොහොතේ ආපහු නොඑන්න පොඩි random jitter එකකුත් එක්ක (Retry and Exponential Backoff බලන්න).",
          ],
          [
            "429 එකක් කවදාවත් tight loop එකක retry කරන්න එපා",
            "හැම උත්සාහයකටම round trip එකකුයි battery එකකුයි යනවා. Rate limit වෙලා ඉන්නකොට දිගටම requests යැව්වොත් integration එක ban වෙන්න පුළුවන් කියලා GitHub අනතුරු අඟවනවා.",
          ],
          [
            "තමන්ගේම bursts හදන්න එපා",
            "requests batch කරන්න, උත්තර cache කරන්න, search boxes debounce කරන්න, එක පාර run වෙන requests ගාණ සීමා කරන්න.",
          ],
          [
            "User ට සන්සුන්ව කියන්න",
            "“Busy right now, trying again in 2 s”, ඉන්න ගමන් button එක disable කරලා, රතු error එකක් නෙවෙයි.",
          ],
        ),
      ],
      example: [code("text", "කියපු විදිහට ඉන්න එක", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: client එක 429 ගණන් ගන්නේ නැහැ -------------------------------------------
  "retry-at-once": step(
    "කෙළින්ම ආයෙත් try කරන එක",
    "හැම 429 එකක්ම ආපු ගමන් app එක ආයෙත් try කරනවා. උත්තර දිගටම 429 විදිහට එනවා (“429 × 6”), gateway එක නිකම් check කරනවා, token එකක් ආපහු ඇවිත් අන්තිමට එක request එකක් යනකම්.",
    {
      body: [
        p(
          "ඔයා “දැන් යන්න පුළුවන්ද? දැන් යන්න පුළුවන්ද? දැන් යන්න පුළුවන්ද?” කියලා අහනවා. උත්තරේ තවමත් “තාම නැහැ”, දැන් ලොකු කෙනාටත් මහන්සියි.",
        ),
      ],
      example: [p("Lift button එක ආයෙ ආයෙත් ඔබනවා: lift එක ඉක්මනට එන්නේ නැහැ.")],
    },
    {
      body: [
        p(
          "Token bucket එකක reject වුණු request එකක් token එකක් ගන්නේ නැහැ, ඒ නිසා ගහන එකෙන් තනියම ඉන්න වෙලාව දිග වෙන්නේ නැහැ. ඒත් client ගේ battery එකයි data එකයි, gateway එකේ වැඩයි නාස්ති වෙනවා.",
        ),
        p(
          "Check එකට කලින් counter එක වැඩි වෙන fixed window එකක (step 3), reject වුණු හැම උත්සාහයක්ම ගණන් වෙනවා. සමහර APIs ඊටත් වඩා යනවා: rate limit වෙලා ඉන්නකොට දිගටම requests යැව්වොත් integration එක ban වෙන්න පුළුවන් කියලා GitHub අනතුරු අඟවනවා.",
        ),
      ],
      example: [code("text", "මුකුත් නැතුව requests හයක්", exampleCode.retryLoop)],
    },
  ),

  "wait-as-told": step(
    "කියපු විදිහට ඉන්න එක",
    "එකම 429 එක, ඒත් app එක Retry-After: 2 කියවලා, notice එකක් පෙන්නලා ඉන්නවා. ආයෙත් try කරනකොට token එකක් තියෙනවා, එක request එකකින් වැඩේ ඉවරයි.",
    {
      body: [
        p(
          "ලොකු කෙනාගේ timer එක ඉවර වෙනකම් ඔයා ඉන්නවා, ඊට පස්සේ කෙළින්ම වාරය ලැබෙනවා. ප්‍රශ්න දොළහක් වෙනුවට එකයි.",
        ),
      ],
      example: [p("කඩේ board එකේ ඇරෙනවා කියපු වෙලාවට ආපහු එනවා.")],
    },
    {
      body: [
        p(
          "ඉන්න කාලය ඇතුළත දොළහක් වෙනුවට, ඉඳලා පස්සේ එක request එකයි. Clients ගොඩක් ඉන්නකොට, jitter එකෙන් ආපහු ඒම් විසුරුවනවා, ඒ නිසා tokens ආපහු එන මොහොතේම හැමෝම එන්නේ නැහැ.",
        ),
      ],
      example: [code("text", "ඉඳලා පස්සේ එක request එකක්", exampleCode.waited)],
    },
  ),

  // ----- Scenario: හැම copy එකක්ම තනියම ගණන් කරනවා -------------------------------------------
  "twice-the-limit": step(
    "Limit එක දෙගුණයක්",
    "Shared store එකක් නැහැ: හැම gateway copy එකක්ම තමන්ගේම memory එකේ ගණන් කරනවා. Bot ගේ requests ඒ දෙක අතරේ මාරුවෙන් මාරුවට යනවා, හැම copy එකක්ම පහක් යන්න දෙනවා (“යන්න දුන්නා × 5”), Products ට දහයක් එනවා (“bot ගෙන් × 10”).",
    {
      body: [
        p(
          "ලොකු දෙන්නම තමන්ගේම list එකක් තියාගන්නවා. ලොකු ළමයාට එක්කෙනෙක්ගෙන් පහයි අනිත් කෙනාගෙන් පහයි: වාර දහයක්!",
        ),
      ],
      example: [
        p("වෙන වෙනම “එක්කෙනෙක්ට එකයි” lists තියෙන cashiers දෙන්නෙක්: ඔයා till එකකින් එක ගානේ ගන්නවා."),
      ],
    },
    {
      body: [
        p(
          "Copy එකකට limit එකක් copies ගාණෙන් ගුණ වෙනවා, gateway එක scale up හරි down හරි වෙන හැම වෙලාවකම වෙනස් වෙනවා. Limit එක copies ගාණෙන් බෙදන එක වැඩ කරන්නේ load balancer එක හැම caller කෙනෙක්වම සමානව බෙදනවා නම් විතරයි.",
        ),
        p("ඒ නිසා තමයි වැදගත් limits (billing, abuse) shared store එකක තියෙන්නේ."),
      ],
      example: [code("text", "Copies දෙකයි, ගාණන් දෙකයි", exampleCode.perCopy)],
    },
  ),
};
