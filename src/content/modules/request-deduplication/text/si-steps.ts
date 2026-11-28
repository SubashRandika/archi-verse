import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Request Deduplication module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: එකම request එක, ගොඩක් පාරවල් ----------------------------------------
  "three-requests": step(
    "Components තුනක්, requests තුනක්",
    "Page එක load වෙනවා. Header, Cart badge සහ Account menu එක එකක් /me ඉල්ලනවා. Query cache එක off, ඒ නිසා requests තුනක් API එකටත්, queries තුනක් Products DB එකටත් යනවා.",
    {
      body: [
        p("ළමයි තුන්දෙනෙක්ට රෑට කන්නේ මොනවද කියලා දැනගන්න ඕනේ. එක එක්කෙනා කුස්සියට දුවලා අහනවා."),
        p("කෝකියාට එකම උත්තරේ තුන් පාරක් දෙන්න, තුන් පාරක් උයන එක නවත්වන්න වෙනවා."),
      ],
      example: [
        p(
          "එක ගෙදර ඉන්න තුන්දෙනෙක් pizza එක එන්නේ කීයටද කියලා අහන්න එකම pizza shop එකට වෙන වෙනම call කරනවා.",
        ),
      ],
    },
    {
      body: [
        p(
          "Components හදන්නේ තනියම වැඩ කරන්න: හැම එකක්ම තමන්ට ඕනේ data කියලා, ඒක තමන්ම fetch කරනවා, ගොඩක් වෙලාවට effect එකක් ඇතුළේ. ඒ නිසා ඒවා ආයෙත් පාවිච්චි කරන්න ලේසියි, ඒත් එක page එකක /me ඕනේ components තුනක් එකම වගේ requests තුනක් යවනවා.",
        ),
        p(
          "Server එක එකම වැඩේ තුන් පාරක් කරනවා. Browser එක connections සහ bandwidth වැය කරනවා, page එක තුනෙන් හෙමින්ම එන එක එනකම් ඉන්නවා.",
        ),
      ],
      example: [code("text", "Page එක load වෙද්දී network panel එක", exampleCode.networkPanel)],
    },
  ),

  "why-it-happens": step(
    "ඇයි මෙහෙම වෙන්නේ",
    "Development වල එකම page එක. StrictMode හැම effect එකක්ම දෙපාරක් run කරනවා, ඒ නිසා requests හයක් ඉක්මන් රැළි දෙකකින් යනවා, Products DB එක queries හයක් ගණන් කරනවා.",
    {
      body: [
        p(
          "ළමයි ඔයා හිතනවට වඩා වැඩිපුර අහනවා. ගෙදර check කරන අතරේ, හැම ළමයෙක්ම sure කරගන්න දෙපාරක් අහනවා.",
        ),
        p("දැන් කෝකියා හය පාරක් උත්තර දෙනවා."),
      ],
      example: [p("Group chat එකක හැමෝම “කීයටද හම්බවෙන්නේ?” කියලා අහනවා, සමහරු දෙපාරක් අහනවා.")],
    },
    {
      body: [
        p("Duplicates එන්න එදිනෙදා හේතු කීපයක් තියෙනවා:"),
        list(
          ["Co-located data fetching", "/me ඕනේ හැම component එකක්ම ඒක fetch කරනවා."],
          [
            "Development වල StrictMode",
            "React හැම component එකක්ම mount කරලා, unmount කරලා, ආයෙත් mount කරනවා, ඒ නිසා හැම effect එකක්ම දෙපාරක් run වෙනවා. Clean up නොකරන effects හොයාගන්න ඒක උදව් වෙනවා; production වල මෙහෙම වෙන්නේ නැහැ.",
          ],
          [
            "එකම component එක දෙපාරක් mount වෙන එක",
            "උදාහරණයක් විදිහට, header එකෙයි drawer එකෙයි තියෙන menu එකක්.",
          ],
          [
            "Refetch triggers",
            "Window එක focus කරනකොට, ආයෙත් connect වෙනකොට, remount වෙනකොට හැමෝම එකම මොහොතේ refetch කරනවා.",
          ],
        ),
        p(
          "Fetch එක parent කෙනෙක්ට අරන් data පහළට යැව්වොත් duplicates නැති වෙනවා, ඒත් components ඒවගේ parents එක්ක බැඳෙනවා. සාමාන්‍ය විසඳුම components තනියම තියලා, ඒවයි network එකයි අතරට shared data layer එකක් දාන එක.",
        ),
      ],
      example: [code("text", "Effect එකක් ඇතුළේ fetch කරන එක", exampleCode.effectFetch)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Browser එකේදී එකතු කරනවා --------------------------------------------
  "one-in-flight": step(
    "එක request එකයි යන්නේ",
    "Query cache එක on. මුලින්ම අහන එක request එකක් පටන් ගන්නවා; ඊළඟ දෙක ඒකට බලාගෙන ඉන්නවා (“1 in flight · 3 බලාගෙන”). එක උත්තරයක් ආපහු එනවා, components තුනටම ඒක ලැබෙනවා.",
    {
      body: [
        p("දැන් කුස්සියේ දොරේ උදව්කාරයෙක් ඉන්නවා. පළවෙනි ළමයා අහනවා, උදව්කාරයා කෝකියා ළඟට යනවා."),
        p(
          "අනිත් ළමයි දෙන්නා එනකොට උදව්කාරයා කියනවා “මම දැනටමත් අහනවා, මාත් එක්ක ඉන්න”. කෝකියා එක පාරක් උත්තර දෙනවා, උදව්කාරයා තුන්දෙනාටම කියනවා.",
        ),
      ],
      example: [p("එක කෙනෙක් pizza shop එකට call කරලා මුළු ගෙදරටම කියනවා.")],
    },
    {
      body: [
        p(
          "Data layer එක key එකෙන් in-flight requests map එකක් තියාගන්නවා. මුලින්ම call කරන කෙනා request එක හදලා ඒකේ promise එක key එක යටතේ තියනවා; එකම key එකෙන් පස්සේ එන අයට එකම promise එක ලැබෙනවා. Promise එක ඉවර වුණාම entry එක අයින් කරනවා, ඒ නිසා ඊළඟ call එක අලුත් request එකක් පටන් ගන්නවා.",
        ),
        p(
          "TanStack Query එකම queryKey එක තියෙන හැම useQuery එකකටම මේක කරනවා: එක fetch එකයි, query එක observe කරන හැම component එකක්ම ඒක ඉවර වුණාම re-render වෙනවා.",
        ),
      ],
      example: [
        code("text", "TanStack Query", exampleCode.useMe),
        code("text", "එකම අදහස අතින් ලියලා", exampleCode.dedupedFetch),
      ],
    },
  ),

  "dedup-vs-cache": step(
    "Deduplication සහ caching අතර වෙනස",
    "එක shared request එකක්, ඊට පස්සේ උත්තරේ තත්පර 30ක් fresh විදිහට තියාගන්නවා. +10 s එකේදී Account menu එක ආයෙත් ඇරෙනවා, request එකක් නැතුව උත්තරේ ලැබෙනවා. +40 s එකේදී ඒක stale, ඒ නිසා එක request එකක් යනවා.",
    {
      body: [
        p("උදව්කාරයා ප්‍රශ්නයක් අහන ගමන් ඉන්නකොට විතරයි ඒක share කරන්නේ."),
        p(
          "ඊට පස්සේ උදව්කාරයාට උත්තරේ ටික වෙලාවකට board එකක ලියන්නත් පුළුවන්: “රෑට බත්, 7ට”. පස්සේ එන ළමයි අහනවා වෙනුවට board එක කියවනවා. Board එක පරණ වුණාම උදව්කාරයා ආයෙත් අහනවා.",
        ),
      ],
      example: [p("“2ට ආපහු එනවා” කියලා කඩේ දොරේ තියෙන sign එකක්, ඒ නිසා කාටවත් call කරන්න ඕනේ නැහැ.")],
    },
    {
      body: [
        p(
          "Deduplication request එකක් share කරන්නේ ඒක in flight ඉන්නකොට විතරයි. Caching උත්තරේ ඊට පස්සෙත් තියාගන්නවා. මේ දෙක වෙනම settings:",
        ),
        list(
          [
            "TanStack Query",
            "in-flight sharing හැම වෙලාවෙම on. staleTime (default 0) උත්තරයක් කොච්චර වෙලා fresh ද කියනවා; fresh කාලේ අහන අයට cache කරපු data ලැබෙනවා, request එකක් යන්නේ නැහැ.",
          ],
          [
            "SWR",
            "dedupingInterval (default තත්පර 2) ඒ කාලය ඇතුළත fetch කරපු key එකකට අලුත් requests යවන්නෙත් නැහැ.",
          ],
          [
            "Next.js",
            "එක server render එකක් ඇතුළේ, එකම URL එකයි options ටිකයි තියෙන fetch calls යවන්නේ එක පාරයි (request memoization); React’s cache() අනිත් functions වලට ඒ දේම කරනවා. ඒක තියෙන්නේ එක render එකකට විතරයි.",
          ],
        ),
        p("Caches කියන්නේ වෙනම මාතෘකාවක්, Caching category එකේ ඒ ගැන තියෙනවා."),
      ],
      example: [code("text", "තත්පර 30ක් fresh", exampleCode.staleTime)],
    },
  ),

  "safe-to-share": step(
    "Share කරන්න පුළුවන් මොනවද",
    "Cart badge එක tea kettle එකක් දෙපාරක් එකතු කරනවා: POST requests දෙකම යනවා (“POST · share කරන්නේ නැහැ”), cart එකේ දෙකක් තියෙනවා. ඊට පස්සේ Query cache එක සම්පූර්ණ key එක පෙන්නනවා: ['me', 'en'].",
    {
      body: [
        p(
          "උදව්කාරයා share කරන්නේ “රෑට මොනවද?” වගේ ප්‍රශ්න විතරයි. “මගේ lunch box එකට ඇපල් ගෙඩියක් දාන්න” වගේ වැඩ කවදාවත් share කරන්නේ නැහැ. ළමයි දෙන්නෙක් ඇපල් ඉල්ලුවොත්, දෙන්නටම ඇපල් එක ගානේ ලැබෙනවා.",
        ),
        p(
          "උදව්කාරයා මුළු ප්‍රශ්නෙම අහගන්නවා. “රෑට මොනවද?” සහ “රෑට මොනවද, සිංහලෙන්?” කියන දෙකට වෙනස් උත්තර ඕනේ.",
        ),
      ],
      example: [p("එකම coffee එක order කරන දෙන්නෙක්ට coffee දෙකක් ලැබෙනවා.")],
    },
    {
      body: [
        p(
          "Share කරන්න reads විතරයි. GET එකක් අහන්නේ දැන් තියෙන තත්ත්වය, ඒ නිසා එක උත්තරයක් අහන හැමෝටම ඇති. POST එකක් දෙයක් හදනවා: cart එකට දෙපාරක් එකතු කළොත් items දෙකයි, ඒවා නිශ්ශබ්දව එකතු කළොත් user ගේ ක්‍රියාවක් නැති වෙනවා. නැවත නැවත එන writes ආරක්ෂිත කරන්නේ idempotency keys (Idempotency module එක බලන්න). TanStack Query කවදාවත් mutations deduplicate කරන්නේ නැහැ.",
        ),
        p("උත්තරේ වෙනස් කරන හැම දෙයක්ම key එකේ තියෙන්න ඕනේ:"),
        list(
          "URL එකයි ඒකේ parameters ටිකයි;",
          "sign in වෙලා ඉන්න user (logout වෙද්දී cache එක clear කරන්න);",
          "භාෂාව සහ currency එක;",
          "server එක vary කරන ඕනෑම header එකක්.",
        ),
        p(
          "ඕනෑවට වඩා පළල key එකක් එක caller කෙනෙක්ට තව කෙනෙක්ගේ උත්තරේ දෙනවා. ඕනෑවට වඩා පටු key එකකින් වෙන්නේ requests කීපයක් වැඩිපුර යන එක විතරයි.",
        ),
      ],
      example: [code("text", "සම්පූර්ණ key එකක්", exampleCode.fullKey)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Server එකේදී එකතු කරනවා ---------------------------------------------
  stampede: step(
    "හැමෝම එකපාරට",
    "Sale එක පටන් ගන්නවා, product 42 Product cache එකෙන් expire වෙලා. Shoppers සීය දෙනෙක් එකපාර අහනවා; හැම request එකක්ම miss වෙලා Products DB එකෙන් query කරනවා, ඒක හෙමින් යනවා.",
    {
      body: [
        p("Board එකේ “රෑට බත්” කියලා තිබ්බා, ඒත් board එක මැකුණා."),
        p(
          "හරියටම ඒ වෙලාවේ බඩගිනි ළමයි සීයක් එනවා. කාටවත් board එක කියවන්න බැහැ, ඒ නිසා සීයම කෝකියා ළඟට දුවනවා. කෝකියාට උයන්නම බැහැ.",
        ),
      ],
      example: [p("කඩයක් sale එකකට දොර අරිනවා, හැමෝම එකම රාක්කෙට දුවනවා.")],
    },
    {
      body: [
        p(
          "Cache stampede එකක් (dog-pile නැත්නම් thundering herd කියලත් කියනවා) වෙන්නේ ජනප්‍රිය cache entry එකක් expire වෙලා requests ගොඩක් එකම මොහොතේ miss වුණාම. හැම එකක්ම වියදම් වැඩි වැඩේ කරනවා: මෙතනදී, එක row එකකට එකම වගේ database queries සීයක්.",
        ),
        p(
          "Database එක හෙමින් යනවා, ඒ නිසා වැඩේට වැඩි වෙලාවක් යනවා, ඒ නිසා තවත් requests miss වෙනවා. Retry module එකේ එකට එන retries නිසා ඒ herd effect එකම පෙන්නුවා. Browser deduplication මෙතනට උදව් වෙන්නේ නැහැ: requests සීය එන්නේ වෙනස් browsers සීයකින්.",
        ),
      ],
      example: [code("text", "පළවෙනි තත්පරේ database log එක", exampleCode.dbLog)],
    },
  ),

  coalescing: step(
    "Request coalescing",
    "එකම සෙනඟ. පළවෙනි request එක product 42 load කරනවා; අනිත් අය API එකේ බලාගෙන ඉන්නවා (“query 1 · 99 බලාගෙන”). එක උත්තරයක් Product cache එක පුරවලා හැමෝටම ආපහු යනවා.",
    {
      body: [
        p(
          "මේ පාර කුස්සියේ දොරේ උදව්කාරයෙක් ඉන්නවා. පළවෙනි ළමයා ඇතුළට යනවා. අනිත් 99 දෙනාට කියනවා “මෙතන ඉන්න, දැනටමත් අහනවා”.",
        ),
        p("කෝකියා එක පාරක් උත්තර දෙනවා, උදව්කාරයා ඒක board එකේ ලියනවා, හැමෝටම එකම උත්තරේ ලැබෙනවා."),
      ],
      example: [p("Tour guide කෙනෙක් museum desk එකෙන් එක පාරක් අහලා මුළු group එකටම කියනවා.")],
    },
    {
      body: [
        p(
          "Request coalescing කියන්නේ server එකේ deduplication: එකම key එකට එකම වෙලාවේ එන requests එක in-flight load එකක් එනකම් ඉඳලා ඒකේ result එක share කරගන්නවා. Misses N එකක් query එකක් වෙනවා, බලාගෙන ඉන්න අයගේ latency එක ටිකක් වැඩි වෙන එක තමයි මිල.",
        ),
        list(
          [
            "Code එකේ",
            "Go’s golang.org/x/sync/singleflight (group.Do(key, fn)), නැත්නම් Node.js වල 3 වෙනි step එකේ වගේ promises map එකක්.",
          ],
          [
            "Proxy එකක",
            "Nginx’s proxy_cache_lock එක request එකකට cache entry එකක් පුරවන්න ඉඩ දෙනවා, අනිත් අය බලාගෙන ඉන්නවා (proxy_cache_lock_timeout එක වෙනකම්, default තත්පර 5); proxy_cache_use_stale updating අලුත් කරන අතරේ පරණ උත්තරේ දෙනවා.",
          ],
          [
            "CDN එකේ",
            "request collapsing (Fastly, Varnish, Cloudflare) object එකකට origin එකට එක request එකයි යවන්නේ.",
          ],
        ),
        p(
          "Coalescing වැඩ කරන්නේ එක process එකක් හරි එක cache node එකක් හරි ඇතුළේ. Servers ගොඩක් හරහා, distributed lock එකක් හරි early refresh එකක් හරි නැත්නම්, හැම එකක්ම තමන්ගේම query එක යවනවා.",
        ),
      ],
      example: [code("text", "Go", exampleCode.singleflight)],
    },
  ),

  "errors-cancelling": step(
    "Errors සහ cancel කරන එක",
    "මුලින්ම, share කරපු එකම query එක fail වෙනවා, shoppers සීයටම error එක ලැබෙනවා. ඊට පස්සේ browser එකේදී, /me in flight ඉන්නකොට Account menu එක වැහෙනවා: request එක අනිත් දෙන්නා වෙනුවෙන් දිගටම යනවා.",
    {
      body: [
        p(
          "හැමෝම එක උත්තරයකට බලාගෙන ඉන්නකොට, නරක ආරංචියත් හැමෝටම එකට එනවා. කෝකියා “බත් පිච්චුණා” කිව්වොත්, ළමයි සීයටම ඒක ඇහෙනවා.",
        ),
        p(
          "එක ළමයෙක් කම්මැලි වෙලා ගියොත්, උදව්කාරයා අනිත් අය වෙනුවෙන් දිගටම අහනවා. උදව්කාරයා අහන එක නවත්වන්නේ කවුරුත් බලාගෙන නැති වුණාම විතරයි.",
        ),
      ],
      example: [
        p("Train එකක් cancel වුණාම, platform එකේ බලාගෙන ඉන්න හැමෝටම එකම announcement එක ඇහෙනවා."),
      ],
    },
    {
      body: [
        p(
          "Errors ත් share වෙනවා. බලාගෙන ඉන්න හැම caller කෙනෙක්ටම failure එක ලැබෙනවා, ඒ නිසා coalesce කරපු load එකක් ඒකේ error එක ගොඩක් වෙලා cache කරන්න හොඳ නැහැ, retries ත් coalesce කරන්න ඕනේ (“Shared request එක fail වෙනවා” බලන්න). නැත්නම් retry storm එකක් එනවා.",
        ),
        p(
          "Cancel කරන එක reference counted. Shared request එකකට අයිතිකාරයෝ ගොඩක් ඉන්නවා: එක caller කෙනෙක් ගියාම request එක අනිත් අය වෙනුවෙන් දිගටම යනවා, ඒක abort කරන්නේ කවුරුත් බලාගෙන නැති වුණාම විතරයි. queryFn එක තමන්ගේ signal එක fetch එකට දුන්නොත් TanStack Query මේක කරනවා: අන්තිම observer එක unsubscribe වුණාම query එක cancel වෙනවා.",
        ),
        p(
          "Server එකේදී, share කරන වැඩේ පළවෙනි caller ගේ context එකෙන් run කරන්න එපා: ඒ caller disconnect වුණොත්, හැමෝගෙම query එක cancel වෙනවා. වෙන් කරපු context එකක් (Go 1.21+ වල context.WithoutCancel) හරි තමන්ගේම timeout එකක් හරි පාවිච්චි කරන්න.",
        ),
      ],
      example: [code("text", "කවුරුත් නැති වුණාම විතරක් cancel කරන එක", exampleCode.cancelling)],
    },
  ),

  // ----- Scenario: shared request එක fail වෙනවා -------------------------------------------
  "one-failure": step(
    "එක failure එකක්, errors තුනක්",
    "Components තුන එක request එකක් share කරනවා, API එක 503 කියලා උත්තර දෙනවා. Query cache එක error එක තුන්දෙනාටම දෙනවා.",
    {
      body: [
        p(
          "උදව්කාරයා එක පාරක් ඇහුවා, කෝකියා කිව්වා “දැන් නෙවෙයි”. ඒ නිසා ළමයි තුන්දෙනාටම එකම වෙලාවේ “දැන් නෙවෙයි” කියලා ඇහෙනවා.",
        ),
      ],
      example: [p("එක කෙනෙක් pizza shop එකට call කරනවා; ඒක වහලා, මුළු ගෙදරටම ඒක ඇහෙනවා.")],
    },
    {
      body: [
        p(
          "Shared promise එක reject වෙනවා, ඒ නිසා හැම caller ගේම await එක throw කරනවා, query එක observe කරන හැම component එකක්ම තමන්ගේ error state එක පෙන්නනවා. ඒක හරි: ඒ අය එකම ප්‍රශ්නේ ඇහුවා, එකම උත්තරේ ලැබුණා.",
        ),
      ],
      example: [code("text", "එක request එකක්, errors තුනක්", exampleCode.sharedError)],
    },
  ),

  "one-retry": step(
    "Retries තුනක් නෙවෙයි, එකයි",
    "ටික වෙලාවකට පස්සේ Query cache එක එක retry එකක් යවනවා. ඒක සාර්ථකයි, components තුනටම උත්තරේ ලැබෙනවා: මුළු requests දෙකයි, share නොකළා නම් හයක් යනවා.",
    {
      body: [
        p(
          "උදව්කාරයා ටිකක් ඉඳලා හැමෝටම වෙනුවෙන් ආයෙත් එක පාරක් අහනවා. උදව්කාරයා නැත්නම්, හැම ළමයෙක්ම තනියම ආයෙත් අහනවා.",
        ),
      ],
      example: [p("විනාඩි කීපයකට පස්සේ ආයෙත් call කරන්නේ එක කෙනෙක්, තුන්දෙනෙක් නෙවෙයි.")],
    },
    {
      body: [
        p(
          "Retry එක අයිති query එකට, components වලට නෙවෙයි, ඒ නිසා TanStack Query key එකකට එක පාරයි retry කරන්නේ (retry, exponential backoff එක්ක, Retry module එකේ වගේ). හැම component එකක්ම තමන්ගේ fetch එක retry කළොත්, failures තුනක් retries තුනක් වෙනවා, server එක අමාරුවෙන් ඉන්න වෙලාවෙම load එක වැඩි කරනවා.",
        ),
      ],
      example: [code("text", "Key එකකට එක retry එකයි", exampleCode.retryOnce)],
    },
  ),

  // ----- Scenario: ඕනෑවට වඩා පළල key එකක් --------------------------------------------------
  "wrong-language": step(
    "වැරදි භාෂාව",
    "ඉංග්‍රීසි /me එක ['me'] key එක යටතේ in flight. Page එක සිංහලට මාරු වෙනවා, Cart badge එක ආයෙත් අහනවා. Key එක එකමයි, ඒ නිසා ඒකට ඉංග්‍රීසි request එකේ උත්තරේ ලැබෙනවා: ඉංග්‍රීසි නම්.",
    {
      body: [
        p(
          "ළමයෙක් “රෑට මොනවද, සිංහලෙන්?” කියලා ඇහුවා, ඒත් උදව්කාරයාට ඇහුණේ “රෑට මොනවද?” කියලා විතරයි. ඒ නිසා ළමයාට උත්තරේ ලැබුණේ ඉංග්‍රීසියෙන්.",
        ),
      ],
      example: [
        p("ඔයා යාළුවෙක්ට නිල් එක ගේන්න කියනවා, එයාට ඇහෙන්නේ “එකක් ගේන්න” කියලා විතරයි, එයා රතු එක ගේනවා."),
      ],
    },
    {
      body: [
        p(
          "Request එක වෙනස් වුණා (Accept-Language: si), ඒත් ඒකේ key එක වෙනස් වුණේ නැහැ, ඒ නිසා data layer එක වෙනස් requests දෙකක් එකක් විදිහට සැලකුවා. Key එකෙන් user අතෑරුණොත් මේ bug එකම account එකක් මාරු කළාට පස්සේ එක shopper කෙනෙක්ගේ data තව කෙනෙක්ට පෙන්නනවා, ඒක ගොඩක් නරකයි.",
        ),
      ],
      example: [code("text", "Key එකේ භාෂාව නැහැ", exampleCode.broadKey)],
    },
  ),

  "language-in-key": step(
    "විසඳුම: භාෂාවත් key එකට",
    "දැන් keys ['me', 'en'] සහ ['me', 'si']. සිංහල request එක තනියම API එකට යනවා: requests දෙකයි, Cart badge එක සිංහල නම් පෙන්නනවා.",
    {
      body: [p("දැන් උදව්කාරයා “සිංහලෙන්” කියන එකත් එක්කම මුළු ප්‍රශ්නෙම අහගන්නවා.")],
      example: [p("ඔයාගේ යාළුවා “නිල් එක” කියලා ලියාගෙන, නිල් එක ගේනවා.")],
    },
    {
      body: [
        p(
          "queryFn එකට යන හැම input එකක්ම queryKey එකට දාන්න. ESLint rule එක @tanstack/query/exhaustive-deps ඔයා වෙනුවෙන් මේක check කරනවා.",
        ),
      ],
      example: [code("text", "Key එකේ භාෂාව", exampleCode.fixedKey)],
    },
  ),
};
