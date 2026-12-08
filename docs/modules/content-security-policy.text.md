# Content Security Policy (CSP) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/content-security-policy/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [content-security-policy.md](content-security-policy.md).

---

## Main path

## The guest list · Guest list එක

### 1. Everyone gets in · හැමෝම ඇතුළට එනවා

**Watch:** Ana opens the lamp’s page. The browser fetches the chat box from the helper site (“chat: runs”), and then the bad script from the attacker’s site (“bad script ran!”). To the browser, they’re all the same.

**බලන්න:** Ana lamp එකේ page එක open කරනවා. Browser එක helper site එකෙන් chat box එක ගේනවා (“chat: run වෙනවා”), ඊට පස්සේ attacker ගේ site එකෙන් නරක script එකත් ගේනවා (“නරක script එක run වුණා!”). Browser එකට ඒ ඔක්කොම එක වගේ.

#### Beginner

**In simple words**

It’s Ana’s birthday party, and the door is wide open. Her friends come in. The magician comes in. And a naughty child, who nobody invited, comes in too and eats the cake. The doorman doesn’t know who’s who.

**Like in real life**

A school without a gate.

**සරලව කිව්වොත්**

Ana ගේ birthday party එක, දොර හොඳටම ඇරලා. එයාගේ යාළුවෝ එනවා. Magician එනවා. කවුරුත් invite නොකරපු දඟ ළමයෙකුත් ඇවිත් cake එක කනවා. දොර ළඟ ඉන්න මාමා කවුද කවුද කියලා දන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Gate එකක් නැති school එකක් වගේ.

#### Advanced

**How it works**

- **A browser runs every script it finds in a page:** it can’t know which ones the shop meant to put there.
- **The bad one got in through a bug:** text that wasn’t escaped (the XSS module). It now has the rights of the shop’s own code.
- **What a Content Security Policy (CSP) does:** it tells the browser the difference.
- **It’s a second lock:** it doesn’t remove the bug, but makes it much harder to use (OWASP). Escaping still comes first.

**Example**

_Three scripts in one page_

```
<script src="/app.js"></script>
<script src=
  "https://helper.example/chat.js">
</script>

<!-- from a "review" -->
<script src=
  "https://bad.example/x.js">
</script>
```

**මෙය වැඩ කරන හැටි**

- **Page එකක තියෙන හැම script එකක්ම browser එක run කරනවා:** shop එක දාන්න හිතපු ඒවා මොනවද කියලා ඒකට දැනගන්න බැහැ.
- **නරක එක ඇතුළට ආවේ bug එකකින්:** escape නොකරපු text එකකින් (XSS module එක). දැන් ඒකට shop එකේම code එකට තියෙන අයිති තියෙනවා.
- **Content Security Policy (CSP) එකක් කරන දේ:** browser එකට වෙනස කියනවා.
- **ඒක දෙවෙනි lock එකක්:** bug එක නැති වෙන්නේ නැහැ, හැබැයි පාවිච්චි කරන එක ගොඩක් අමාරු වෙනවා (OWASP). මුලින්ම escape කරන්න.

**උදාහරණය**

_එක page එකක scripts තුනක්_

```
<script src="/app.js"></script>
<script src=
  "https://helper.example/chat.js">
</script>

<!-- from a "review" -->
<script src=
  "https://bad.example/x.js">
</script>
```

_Words to know:_ Content Security Policy (CSP), Injected script · _Message:_ The page, without a policy

---

### 2. The list · List එක

**Watch:** Now the shop sends a list along with the page (“list: shop + helper”). The shop’s script and the chat box run (“chat: runs”). For the bad script, the browser doesn’t even go to fetch it (“not on the list”).

**බලන්න:** දැන් shop එක page එකත් එක්ක list එකක් යවනවා (“list: shop + helper”). Shop එකේ script එකයි chat box එකයි run වෙනවා (“chat: run වෙනවා”). නරක script එක ගේන්න browser එක යන්නෙවත් නැහැ (“list එකේ නැහැ”).

#### Beginner

**In simple words**

Ana’s mum writes a guest list and gives it to the doorman. “Ana’s friends and the magician. Nobody else!” The naughty child comes to the door. The doorman looks at his list: “Sorry, you’re not on it.”

**Like in real life**

The list of people who may pick you up from kindergarten.

**සරලව කිව්වොත්**

Ana ගේ අම්මා guest list එකක් ලියලා දොර ළඟ මාමාට දෙනවා. “Ana ගේ යාළුවෝ, magician. වෙන කවුරුත් නැහැ!” දඟ ළමයා දොර ළඟට එනවා. මාමා list එක බලනවා: “Sorry, ඔයා මේකේ නැහැනේ.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Montessori එකෙන් ඔයාව ගන්න එන්න පුළුවන් අයගේ list එක වගේ.

#### Advanced

**How it works**

- **It’s a response header:** each rule (directive) names a kind of thing, and where it may come from.
- **script-src 'self' https://helper.example:** this allows scripts from the shop’s own origin and from the helper.
- **Inline code is out, too:** with a script-src, the browser also refuses code inside the page itself, onclick and onerror code, javascript: links and eval(). That matters most, because it’s one of the most common ways in (MDN).
- **Send it with every response:** not only with the home page (OWASP, MDN).

**Example**

_Scripts from two places_

```http
Content-Security-Policy:
  script-src 'self'
    https://helper.example
```

**මෙය වැඩ කරන හැටි**

- **ඒක response header එකක්:** හැම නීතියක්ම (directive) මොන වගේ දෙයක්ද, කොහෙන් එන්න පුළුවන්ද කියලා කියනවා.
- **script-src 'self' https://helper.example:** මේකෙන් shop එකේම origin එකෙනුයි helper ගෙනුයි එන scripts වලට ඉඩ දෙනවා.
- **Inline code ත් බැහැ:** script-src එකක් තියෙනවා නම්, page එක ඇතුළේම තියෙන code, onclick සහ onerror code, javascript: links, eval() browser එක ගන්නේ නැහැ. වැදගත්ම දේ ඒක, මොකද නරක code නිතරම එන පාරවල් වලින් එකක් (MDN).
- **හැම response එකක් එක්කම යවන්න:** home page එකත් එක්ක විතරක් නෙවෙයි (OWASP, MDN).

**උදාහරණය**

_තැන් දෙකකින් scripts_

```http
Content-Security-Policy:
  script-src 'self'
    https://helper.example
```

_Words to know:_ Directive, Inline script · _Message:_ The page, with a list of addresses

---

### 3. More than scripts · Scripts විතරක් නෙවෙයි

**Watch:** Suppose a bad script runs after all (“one got in”). It wants to send what it read to the attacker’s site. The browser stops it (“may not send there”). A picture from the helper site is fine (“picture: allowed”).

**බලන්න:** නරක script එකක් කොහොමහරි run වුණා කියමු (“එකක් ඇතුළට ආවා”). ඒක කියවපු දේ attacker ගේ site එකට යවන්න හදනවා. Browser එක ඒක නවත්තනවා (“එතනට යවන්න බැහැ”). Helper site එකෙන් පින්තූරයක් ගේන එක හරි (“පින්තූරේ: පුළුවන්”).

#### Beginner

**In simple words**

The list also says what may go out of the house. Friends may carry a balloon home. But the presents stay here! And the doorman checks every bag.

**Like in real life**

A library. You’re welcome to come in, but the books beep at the door.

**සරලව කිව්වොත්**

ගෙදරින් එළියට ගෙනියන්න පුළුවන් මොනවද කියලත් list එකේ තියෙනවා. යාළුවන්ට balloon එකක් ගෙනියන්න පුළුවන්. හැබැයි තෑගි මෙතනම! දොර ළඟ මාමා හැම bag එකක්ම බලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Library එකක් වගේ. ඇතුළට එන්න පුළුවන්, පොතක් ගෙනිච්චොත් දොර ළඟදී beep ගානවා.

#### Advanced

**How it works**

- **There’s a directive for each kind:** img-src (pictures), style-src, font-src, frame-src, and connect-src for where fetch() may send things.
- **default-src covers those you leave out:** but not all of them: base-uri, form-action and frame-ancestors need a line of their own.
- **Three lines that cost nothing:** object-src 'none' (no plug-ins), base-uri 'none' (nobody changes where your scripts load from), form-action 'self' (forms go home).
- **Don’t count on it to keep data in:** a script that runs can find another way out. Stopping it from running matters more.
- **frame-ancestors:** this says who may show your page in a frame (the Clickjacking module).

**Example**

_A longer list_

```http
Content-Security-Policy:
  default-src 'self';
  img-src 'self'
    https://helper.example;
  connect-src 'self';
  object-src 'none';
  base-uri 'none'
```

**මෙය වැඩ කරන හැටි**

- **හැම වර්ගයකටම directive එකක්:** img-src (පින්තූර), style-src, font-src, frame-src, fetch() වලට යවන්න පුළුවන් තැන් වලට connect-src.
- **ඔයා නොදාන ඒවාට default-src:** හැබැයි ඔක්කොටම නෙවෙයි: base-uri, form-action, frame-ancestors වලට වෙනම පේළියක් ඕනේ.
- **වියදමක් නැති පේළි තුනක්:** object-src 'none' (plug-ins නැහැ), base-uri 'none' (scripts එන තැන කාටවත් මාරු කරන්න බැහැ), form-action 'self' (forms යන්නේ ගෙදරට).
- **Data ඇතුළේ තියාගන්න මේක විතරක් විශ්වාස කරන්න එපා:** run වෙන script එකකට වෙන පාරක් හොයාගන්න පුළුවන්. වඩා වැදගත් run වෙන්න නොදෙන එක.
- **frame-ancestors:** ඔයාගේ page එක frame එකක පෙන්නන්න පුළුවන් කාටද කියනවා (Clickjacking module එක).

**උදාහරණය**

_ටිකක් දිග list එකක්_

```http
Content-Security-Policy:
  default-src 'self';
  img-src 'self'
    https://helper.example;
  connect-src 'self';
  object-src 'none';
  base-uri 'none'
```

_Words to know:_ Fetch directive · _Message:_ The script wants to send what it read

---

## Who’s on the list? · List එකේ ඉන්නේ කවුද?

### 4. Addresses aren’t enough · Addresses මදි

**Watch:** The list is the same as before (“list: shop + helper”). But this time, the attacker’s review points to a script on the helper site, which anyone may upload to. The address is allowed (“address: on the list”), so the browser fetches it and it runs (“bad script ran!”).

**බලන්න:** List එක කලින් එකමයි (“list: shop + helper”). හැබැයි මේ පාර attacker ගේ review එක පෙන්නන්නේ helper site එකේ script එකක්, එතනට ඕනම කෙනෙක්ට upload කරන්න පුළුවන්. Address එකට ඉඩ තියෙනවා (“address එක list එකේ”), ඒ නිසා browser එක ඒක ගේනවා, ඒක run වෙනවා (“නරක script එක run වුණා!”).

#### Beginner

**In simple words**

The list says: “Everyone from Hill Street may come in.” Ana’s friend lives there, so that’s nice. But the naughty child lives there too! The doorman only looks at the street.

**Like in real life**

Letting in everyone who comes by the school bus.

**සරලව කිව්වොත්**

List එකේ තියෙනවා: “කන්ද පාරේ ඉන්න හැමෝටම එන්න පුළුවන්.” Ana ගේ යාළුවා ඉන්නේ එහෙ, ඒ නිසා හොඳයි. හැබැයි දඟ ළමයා ඉන්නෙත් එහෙ! දොර ළඟ මාමා බලන්නේ පාරේ නම විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

School bus එකෙන් එන හැමෝටම ඇතුළට එන්න දෙනවා වගේ.

#### Advanced

**How it works**

- **An address says where a script is, not what it does:** if anyone can upload to that server, as with a public library of scripts, then so can an attacker.
- **Such lists grow:** MDN quotes a case where one analytics service alone needed 187 addresses.
- **Most can be got around (web.dev):** that’s why MDN, OWASP and web.dev all recommend a strict CSP instead: mark the script itself, not the address.
- **Addresses are still fine for pictures and fonts:** they can’t run anything.

**Example**

_What this list lets in_

```
script-src 'self'
  https://helper.example

✓ helper.example/chat.js
✓ helper.example/uploads/x.js
✗ bad.example/x.js
```

**මෙය වැඩ කරන හැටි**

- **Address එකෙන් කියන්නේ script එක තියෙන තැන, කරන දේ නෙවෙයි:** public script library එකක් වගේ, ඒ server එකට ඕනම කෙනෙක්ට upload කරන්න පුළුවන් නම්, attacker ටත් පුළුවන්.
- **මේ lists ලොකු වෙනවා:** එක analytics service එකකට විතරක් addresses 187ක් ඕන වුණා කියලා MDN කියනවා.
- **ගොඩක් ඒවා මඟ අරින්න පුළුවන් (web.dev):** ඒ නිසා MDN, OWASP, web.dev තුනම කියන්නේ strict CSP එකක් දාන්න කියලා: address එක නෙවෙයි, script එකම ලකුණු කරන්න.
- **පින්තූර සහ fonts වලට addresses හොඳයි:** ඒවාට මුකුත් run කරන්න බැහැ.

**උදාහරණය**

_මේ list එකෙන් ඇතුළට එන දේ_

```
script-src 'self'
  https://helper.example

✓ helper.example/chat.js
✓ helper.example/uploads/x.js
✗ bad.example/x.js
```

_Words to know:_ Allowlist, Strict CSP · _Message:_ The page, with a bad script on an allowed address

---

### 5. A new wristband every time · හැම පාරම අලුත් wristband එකක්

**Watch:** The shop makes up a secret word, puts it on its own scripts, and tells the browser (“wristband: 4Xb2”). The marked scripts run (“chat: runs”). The bad script has no mark, so it stays out (“no wristband”). Ana opens the page again, and the word is a new one (“wristband: 9Km7”).

**බලන්න:** Shop එක රහස් වචනයක් හදලා, තමන්ගේ scripts වලට දාලා, browser එකට කියනවා (“wristband: 4Xb2”). ලකුණු කරපු scripts run වෙනවා (“chat: run වෙනවා”). නරක script එකට ලකුණක් නැහැ, ඒ නිසා එළියේ (“wristband නැහැ”). Ana page එක ආයෙත් open කරනවා, වචනේ අලුත් එකක් (“wristband: 9Km7”).

#### Beginner

**In simple words**

No more list. Now every guest gets a wristband from Ana’s mum, and the doorman checks the colour. Today it’s blue. Tomorrow it’s green, so nobody can use an old one. The naughty child hasn’t got one.

**Like in real life**

A wristband at a swimming pool. It’s a different colour each day.

**සරලව කිව්වොත්**

දැන් list එකක් නැහැ. හැම guest කෙනෙක්ටම Ana ගේ අම්මා wristband එකක් දෙනවා, දොර ළඟ මාමා ඒකේ පාට බලනවා. අද නිල්. හෙට කොළ, ඒ නිසා පරණ එකක් පාවිච්චි කරන්න බැහැ. දඟ ළමයාට එකක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Swimming pool එකක දෙන wristband එක වගේ. හැමදාම වෙනස් පාටක්.

#### Advanced

**How it works**

- **A nonce is a random word:** it’s new for every response. It’s in the header, and on each script that the shop’s own template writes. If they match, the script runs.
- **The attacker can’t guess it:** the review was written before the word existed. Use at least 128 random bits (web.dev).
- **It works for your own inline scripts too:** but not for onclick code: use addEventListener.
- **Let the template add it:** a program that adds the word to every script tag also adds it to the attacker’s (OWASP).
- **It needs a page that’s built for each visit:** for ready-made pages there’s a hash (step 8).

**Example**

_The same word, twice_

```http
HTTP/1.1 200 OK
Content-Security-Policy:
  script-src 'nonce-4Xb2…';
  object-src 'none';
  base-uri 'none'

<script nonce="4Xb2…"
  src="/app.js"></script>
```

**මෙය වැඩ කරන හැටි**

- **Nonce එකක් කියන්නේ random වචනයක්:** හැම response එකකටම අලුත්. ඒක header එකේ තියෙනවා, shop එකේම template එක ලියන හැම script එකකම තියෙනවා. දෙක ගැළපෙනවා නම් script එක run වෙනවා.
- **Attacker ට ඒක අනුමාන කරන්න බැහැ:** review එක ලිව්වේ වචනේ හැදෙන්න කලින්. අඩුම random bits 128ක් පාවිච්චි කරන්න (web.dev).
- **ඔයාගේම inline scripts වලටත් වැඩ:** හැබැයි onclick code වලට නැහැ: addEventListener පාවිච්චි කරන්න.
- **Template එකට දාන්න දෙන්න:** හැම script tag එකකටම වචනේ දාන program එකක්, attacker ගේ එකටත් ඒක දානවා (OWASP).
- **හැම visit එකකටම හදන page එකක් ඕනේ:** කලින් හදපු pages වලට hash එකක් තියෙනවා (පියවර 8).

**උදාහරණය**

_එකම වචනේ දෙපාරක්_

```http
HTTP/1.1 200 OK
Content-Security-Policy:
  script-src 'nonce-4Xb2…';
  object-src 'none';
  base-uri 'none'

<script nonce="4Xb2…"
  src="/app.js"></script>
```

_Words to know:_ Nonce · _Message:_ The page, with the nonce 4Xb2

---

### 6. Guests who bring guests · Guests ගේන guests

**Watch:** The chat box runs, and wants to load a second script. That one has no wristband (“2nd script: stopped”), so the chat doesn’t work. The shop adds one word to the policy (“guests may bring guests”). Now the second script runs (“chat: works ✓”), and the bad one still doesn’t (“no wristband”).

**බලන්න:** Chat box එක run වෙලා, දෙවෙනි script එකක් ගේන්න හදනවා. ඒකට wristband එකක් නැහැ (“2වෙනි script: නැවැත්තුවා”), ඒ නිසා chat එක වැඩ නැහැ. Shop එක policy එකට එක වචනයක් දානවා (“guests ලට guests ගේන්න පුළුවන්”). දැන් දෙවෙනි script එක run වෙනවා (“chat: වැඩ ✓”), නරක එක තාම නැහැ (“wristband නැහැ”).

#### Beginner

**In simple words**

The magician has a wristband. But his rabbit hasn’t! The doorman stops the rabbit, and there’s no magic show. So Ana’s mum says: “Whoever has a wristband may bring their own helpers.” The rabbit is in. The naughty child, who nobody brings, is still out.

**Like in real life**

A plumber with a key card, who lets in a colleague.

**සරලව කිව්වොත්**

Magician ට wristband එකක් තියෙනවා. හැබැයි එයාගේ හාවාට නැහැ! දොර ළඟ මාමා හාවා නවත්තනවා, magic show එක නැහැ. ඒ නිසා Ana ගේ අම්මා කියනවා: “Wristband එකක් තියෙන අයට තමන්ගේ උදව්කාරයෝ ගේන්න පුළුවන්.” හාවා ඇතුළේ. කවුරුත් ගේන්නේ නැති දඟ ළමයා තාම එළියේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තව කෙනෙක්ව ඇතුළට ගන්න, key card එකක් තියෙන plumber කෙනෙක් වගේ.

#### Advanced

**How it works**

- **'strict-dynamic' passes the trust on:** a script with the right nonce may load others.
- **It switches address lists off:** 'self', hosts and 'unsafe-inline' are then ignored in script-src (MDN).
- **It’s a trade-off (MDN):** if a trusted script builds script addresses out of other people’s text, the attacker is in. So invite only scripts that you trust.
- **Browser support:** all modern browsers know it (web.dev).

**Example**

_A strict policy_

```http
Content-Security-Policy:
  script-src 'nonce-4Xb2…'
    'strict-dynamic';
  object-src 'none';
  base-uri 'none'
```

**මෙය වැඩ කරන හැටි**

- **'strict-dynamic' විශ්වාසය ඉස්සරහට දෙනවා:** හරි nonce එක තියෙන script එකකට තව scripts ගේන්න පුළුවන්.
- **Address lists off වෙනවා:** 'self', hosts, 'unsafe-inline' එතකොට script-src එකේ ගණන් ගන්නේ නැහැ (MDN).
- **වාසියක් සහ අවාසියක් (MDN):** විශ්වාස කරන script එකක් අනිත් අයගේ text වලින් script addresses හදනවා නම්, attacker ඇතුළේ. ඒ නිසා විශ්වාස scripts විතරක් invite කරන්න.
- **Browser support:** අලුත් browsers ඔක්කොම ඒක දන්නවා (web.dev).

**උදාහරණය**

_Strict policy එකක්_

```http
Content-Security-Policy:
  script-src 'nonce-4Xb2…'
    'strict-dynamic';
  object-src 'none';
  base-uri 'none'
```

_Words to know:_ strict-dynamic · _Message:_ The page, with a nonce and strict-dynamic

---

## In a real app · ඇත්ත app එකක

### 7. Try it first · මුලින් try කරලා බලන්න

**Watch:** The shop sends its new policy as a test (“test: stops nobody”). Everything still runs, and the browser writes to the shop what it would have stopped (“would stop: chat”). The shop had forgotten the chat box. It fixes the policy and switches it on (“for real ✓”). The chat box runs, and the bad script doesn’t (“no wristband”).

**බලන්න:** Shop එක අලුත් policy එක test එකක් විදිහට යවනවා (“test: නවත්තන්නේ නැහැ”). ඔක්කොම තාම run වෙනවා, නවත්තන්න තිබුණ දේ browser එක shop එකට ලියලා යවනවා (“නවත්තනවා: chat”). Shop එකට chat box එක අමතක වෙලා. Policy එක හදලා on කරනවා (“දැන් ඇත්තටම ✓”). Chat box එක run වෙනවා, නරක script එක නැහැ (“wristband නැහැ”).

#### Beginner

**In simple words**

Before the party, they practise. The doorman stops nobody. He only writes down whom he would have stopped. Ana’s mum reads his notes: “Oh dear, Grandma! I forgot Grandma.” She gives her a wristband. Now the party can start.

**Like in real life**

A fire drill. There’s no fire, but you find out which door is stuck.

**සරලව කිව්වොත්**

Party එකට කලින් practice කරනවා. දොර ළඟ මාමා කාවවත් නවත්තන්නේ නැහැ. නවත්තන්න තිබුණ අය ලියාගන්නවා විතරයි. Ana ගේ අම්මා ඒක කියවනවා: “අනේ, ආච්චි! මට ආච්චිව අමතක වුණානේ.” ආච්චිට wristband එකක් දෙනවා. දැන් party එක පටන් ගන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fire drill එකක් වගේ. ගින්නක් නැහැ, හැබැයි හිරවෙන දොර මොකක්ද කියලා හොයාගන්නවා.

#### Advanced

**How it works**

- **Content-Security-Policy-Report-Only:** this header reports and blocks nothing. So it doesn’t protect you either: the bad script still runs during the test.
- **Where do the reports go?** Name an address with report-to, and add the older report-uri for browsers that don’t know it yet.
- **Expect noise:** browser extensions cause reports as well (web.dev).
- **You can send both headers:** a loose policy that’s on, and a stricter one that’s being tested (OWASP).
- **Check the result:** use CSP Evaluator or Lighthouse.

**Example**

_A policy on trial_

```http
Reporting-Endpoints: csp="/reports"
Content-Security-Policy-Report-Only:
  script-src 'nonce-4Xb2…';
  report-to csp;
  report-uri /reports
```

**මෙය වැඩ කරන හැටි**

- **Content-Security-Policy-Report-Only:** මේ header එක report කරනවා විතරයි, මුකුත් block කරන්නේ නැහැ. ඒ නිසා ආරක්ෂාවකුත් නැහැ: test එක අතරේ නරක script එක තාම run වෙනවා.
- **Reports යන්නේ කොහෙටද?** report-to එකෙන් address එකක් දෙන්න, ඒක තාම දන්නේ නැති browsers වලට පරණ report-uri එකත් දාන්න.
- **අනවශ්‍ය reports ත් එනවා:** browser extensions නිසාත් reports එනවා (web.dev).
- **Headers දෙකම යවන්න පුළුවන්:** on වෙලා තියෙන ලිහිල් policy එකක්, test කරන තද policy එකක් (OWASP).
- **අන්තිමට check කරන්න:** CSP Evaluator හෝ Lighthouse වලින්.

**උදාහරණය**

_Test කරන policy එකක්_

```http
Reporting-Endpoints: csp="/reports"
Content-Security-Policy-Report-Only:
  script-src 'nonce-4Xb2…';
  report-to csp;
  report-uri /reports
```

_Words to know:_ Report-only mode, Violation report · _Message:_ The page, with a policy on trial

---

### 8. In a Next.js app · Next.js app එකකදී

**Watch:** First, a page that’s built for each visit. The shop makes a new nonce (“built now: nonce”), and it fits (“nonce matches ✓”). Then a ready-made page, the same for everybody. It can’t have a new nonce, so the shop sends fingerprints instead (“ready-made: hash”), and they fit (“hash matches ✓”). The bad script’s fingerprint isn’t there (“no match”).

**බලන්න:** මුලින් හැම visit එකකටම හදන page එකක්. Shop එක අලුත් nonce එකක් හදනවා (“දැන් හැදුවා: nonce”), ඒක ගැළපෙනවා (“nonce හරි ✓”). ඊට පස්සේ හැමෝටම එකම, කලින් හදපු page එකක්. ඒකට අලුත් nonce එකක් දාන්න බැහැ, ඒ නිසා shop එක fingerprints යවනවා (“කලින් හදපු: hash”), ඒවා ගැළපෙනවා (“hash හරි ✓”). නරක script එකේ fingerprint එක නැහැ (“ගැළපෙන්නේ නැහැ”).

#### Beginner

**In simple words**

At a small party, Ana’s mum ties a wristband on every guest. At a very big one, there’s no time. So she gives the doorman photos of all her guests. He looks at each face: “Yes, I know you. Come in!”

**Like in real life**

A ticket with your name on it, or a guard who knows your face.

**සරලව කිව්වොත්**

පොඩි party එකකදී Ana ගේ අම්මා හැම guest කෙනෙක්ටම wristband එකක් බඳිනවා. ලොකු party එකකදී ඒකට වෙලාවක් නැහැ. ඒ නිසා guests ලාගේ photos දොර ළඟ මාමාට දෙනවා. එයා හැම මූණක්ම බලනවා: “ඔව්, ඔයාව දන්නවා. එන්න!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ නම තියෙන ticket එකක්, නැත්නම් ඔයාගේ මූණ දන්න guard කෙනෙක් වගේ.

#### Advanced

**How it works**

- **Nonce:** create it in proxy.ts. Next.js reads it from the header and puts it on its own scripts. The price: every page has to be rendered per visit, so no static pages, no ISR and, by default, no CDN cache.
- **Hash:** a fingerprint of the script’s content. It stays the same, so it fits static pages. But if one letter of the script changes, so does the hash.
- **Next.js can write fingerprints:** that’s experimental.sri, and, as the name says, still experimental.
- **Read the examples carefully:** the one “without nonces” in the Next.js guide allows 'unsafe-inline'. It’s a start, but it doesn’t stop injected inline code.
- **This app is an example:** archi-verse is static and has inline scripts, so it would need hashes.

**Example**

_Which mark for which page?_

```
built for each visit → nonce
ready-made, cached → hash

script-src 'sha256-V9k1…'
  'strict-dynamic'
```

**මෙය වැඩ කරන හැටි**

- **Nonce:** proxy.ts එකේ හදන්න. Next.js ඒක header එකෙන් කියවලා තමන්ගේ scripts වලට දානවා. මිල: හැම page එකක්ම visit එකක් ගානේ render කරන්න ඕනේ, ඒ නිසා static pages නැහැ, ISR නැහැ, සාමාන්‍යයෙන් CDN cache එකකුත් නැහැ.
- **Hash:** script එකේ ඇතුළේ තියෙන දේ fingerprint එකක්. වෙනස් වෙන්නේ නැති නිසා static pages වලට හොඳයි. හැබැයි script එකේ එක අකුරක් මාරු වුණොත් hash එකත් මාරු වෙනවා.
- **Next.js එකට fingerprints ලියන්න පුළුවන්:** experimental.sri එකෙන්, හැබැයි නමේ තියෙනවා වගේ ඒක තාම experimental.
- **Examples පරිස්සමට කියවන්න:** Next.js guide එකේ nonces නැති example එක 'unsafe-inline' වලට ඉඩ දෙනවා. ඒක පටන් ගැන්මක්, හැබැයි inject කරපු inline code නවත්තන්නේ නැහැ.
- **මේ app එකත් උදාහරණයක්:** archi-verse static, inline scripts ත් තියෙනවා, ඒ නිසා hashes ඕනේ.

**උදාහරණය**

_කොයි page එකටද කොයි ලකුණද?_

```
හැම visit එකකටම හදන → nonce
කලින් හදපු, cache කරපු → hash

script-src 'sha256-V9k1…'
  'strict-dynamic'
```

_Words to know:_ Hash, Subresource Integrity (SRI) · _Message:_ A ready-made page, with a hash

---

## Scenarios

## Scenario: The quick fix · ඉක්මන් විසඳුම

The chat box breaks, so someone adds 'unsafe-inline'. It works again, and so does the attacker’s code.

Chat box එක කැඩෙනවා, ඒ නිසා කවුරුහරි 'unsafe-inline' දානවා. ඒක ආයෙත් වැඩ, attacker ගේ code එකත් වැඩ.

### 1. Just make it work · කොහොමහරි වැඩ කළොත් ඇති

**Watch:** The chat box has a bit of inline code, which the list doesn’t allow (“chat: broken”). Someone looks it up and adds 'unsafe-inline' (“inline: all allowed”). The chat works (“chat: works ✓”). And so does a bad review’s inline code (“bad code ran!”).

**බලන්න:** Chat box එකේ පොඩි inline code එකක් තියෙනවා, list එක ඒකට ඉඩ දෙන්නේ නැහැ (“chat: කැඩිලා”). කවුරුහරි හොයලා බලලා 'unsafe-inline' දානවා (“inline: ඔක්කොම පුළුවන්”). Chat එක වැඩ (“chat: වැඩ ✓”). නරක review එකක inline code එකත් වැඩ (“නරක code එක run වුණා!”).

#### Beginner

**In simple words**

The clown was stopped at the door. “He’s in a costume, that’s fine,” says Dad. “Just let in everyone with a costume!” Guess what the naughty child is wearing.

**Like in real life**

Taking the battery out of the smoke alarm, because it beeps when you cook.

**සරලව කිව්වොත්**

Clown කෙනෙක්ව දොර ළඟදී නැවැත්තුවා. “එයා costume එකක් ඇඳගෙනනේ, කමක් නැහැ,” තාත්තා කියනවා. “Costume එකක් ඇඳපු හැමෝටම එන්න දෙන්න!” දඟ ළමයා ඇඳගෙන ඉන්නේ මොකක්ද කියලා හිතන්නකෝ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

උයද්දී beep ගානවා කියලා smoke alarm එකේ battery එක ගලවනවා වගේ.

#### Advanced

**How it works**

- **'unsafe-inline' allows both:** the browser can’t tell the chat’s inline code from the attacker’s. MDN says it defeats much of the purpose of having a CSP.
- **The fix:** give that one script a nonce or a hash, or move it into a file.
- **If there’s a nonce or a hash as well:** modern browsers ignore 'unsafe-inline', so it can stay for very old ones.
- **'unsafe-eval' is different:** that one still counts (MDN).

**Example**

_Mark the one script instead_

```
✗ script-src 'self' 'unsafe-inline'

✓ script-src 'nonce-4Xb2…'
  <script nonce="4Xb2…">
    startChat()
  </script>
```

**මෙය වැඩ කරන හැටි**

- **'unsafe-inline' දෙකටම ඉඩ දෙනවා:** chat එකේ inline code එකයි attacker ගේ එකයි වෙන් කරගන්න browser එකට බැහැ. CSP එකක් තියෙන එකේ තේරුම ගොඩක් දුරට නැති වෙනවා කියලා MDN කියනවා.
- **විසඳුම:** ඒ script එකට විතරක් nonce එකක් හෝ hash එකක් දෙන්න, නැත්නම් file එකකට දාන්න.
- **Nonce එකකුත් හෝ hash එකකුත් තියෙනවා නම්:** අලුත් browsers 'unsafe-inline' ගණන් ගන්නේ නැහැ, ඒ නිසා ගොඩක් පරණ ඒවාට තියන්න පුළුවන්.
- **'unsafe-eval' වෙනස්:** ඒක තාම වැඩ කරනවා (MDN).

**උදාහරණය**

_ඒ script එක විතරක් ලකුණු කරන්න_

```
✗ script-src 'self' 'unsafe-inline'

✓ script-src 'nonce-4Xb2…'
  <script nonce="4Xb2…">
    startChat()
  </script>
```

_Words to know:_ Inline script, Nonce · _Message:_ The page, with 'unsafe-inline'

---

## Scenario: The wristband that never changed · කවදාවත් මාරු නොවුණ wristband එක

The shop uses the same nonce every day, so that it can cache its pages. The attacker simply copies it.

Pages cache කරන්න ඕන නිසා shop එක හැමදාම එකම nonce එක දානවා. Attacker ඒක copy කරනවා.

### 1. The same word every day · හැමදාම එකම වචනේ

**Watch:** A new word for each visit means that pages can’t be cached. So the shop uses the same word for everybody (“always: 4Xb2”). The attacker opens the page, looks at its source, and copies the word into a review (“copied: 4Xb2”). Now the bad script has the right mark (“wristband: 4Xb2?”), and runs (“bad script ran!”).

**බලන්න:** හැම visit එකකටම අලුත් වචනයක් නම් pages cache කරන්න බැහැ. ඒ නිසා shop එක හැමෝටම එකම වචනේ දෙනවා (“හැමදාම: 4Xb2”). Attacker page එක open කරලා, source එක බලලා, වචනේ review එකකට copy කරනවා (“copy කළා: 4Xb2”). දැන් නරක script එකටත් හරි ලකුණ තියෙනවා (“wristband: 4Xb2?”), ඒක run වෙනවා (“නරක script එක run වුණා!”).

#### Beginner

**In simple words**

The wristbands are always blue, because Mum bought a big bag of them. The naughty child sees that, goes to the shop, and buys a blue wristband.

**Like in real life**

A secret knock that the whole street knows.

**සරලව කිව්වොත්**

අම්මා wristbands ලොකු bag එකක් ගත්ත නිසා ඒවා හැමදාම නිල්. දඟ ළමයා ඒක දැකලා, කඩේට ගිහින් නිල් wristband එකක් ගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පාරේ හැමෝම දන්න, දොරට තට්ටු කරන රහස් විදිහක් වගේ.

#### Advanced

**How it works**

- **A nonce only works if nobody knows it:** if it’s in the settings, in a cached page, or calculated from the date, then anyone can read it.
- **The fix:** create it for each response, and don’t let a cache keep the page.
- **If you need the cache, use hashes:** they’re no secret, so it doesn’t matter who reads them.

**Example**

_A new one for each response_

```
✗ const nonce = "4Xb2…";

✓ const nonce = crypto
    .randomBytes(16)
    .toString("base64");
```

**මෙය වැඩ කරන හැටි**

- **Nonce එකක් වැඩ කරන්නේ කවුරුත් දන්නේ නැත්නම් විතරයි:** ඒක settings වල, cache කරපු page එකක තියෙනවා නම්, නැත්නම් දවසෙන් හදනවා නම්, ඕනම කෙනෙක්ට කියවන්න පුළුවන්.
- **විසඳුම:** හැම response එකකටම අලුතෙන් හදන්න, page එක cache එකක තියාගන්න දෙන්න එපා.
- **Cache එක ඕනෙම නම් hashes පාවිච්චි කරන්න:** ඒවා රහසක් නෙවෙයි, ඒ නිසා කවුරු කියෙව්වත් කමක් නැහැ.

**උදාහරණය**

_හැම response එකකටම අලුත් එකක්_

```
✗ const nonce = "4Xb2…";

✓ const nonce = crypto
    .randomBytes(16)
    .toString("base64");
```

_Words to know:_ Nonce, Hash · _Message:_ The page, with a copied nonce in a review

---

## Parts of the scene

### Shop (shop)

|                   | English                                                                                                                                                                                             | සිංහල                                                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (shop.example)                                                                                                                                                                           | Web server (shop.example)                                                                                                                                            |
| Simple summary    | Ana’s mum. She decides who’s invited.                                                                                                                                                               | Ana ගේ අම්මා. කාටද invite කරන්නේ කියලා තීරණය කරන්නේ එයා.                                                                                                                  |
| Like in real life | Like a teacher who makes the list for the school trip.                                                                                                                                              | School trip එකට list එක හදන teacher කෙනෙක් වගේ.                                                                                                                       |
| What it does      | Writes the list; Hands out the wristbands                                                                                                                                                           | List එක ලියනවා; Wristbands දෙනවා                                                                                                                                      |
| Talks to          | Ana’s browser                                                                                                                                                                                       | Ana’s browser                                                                                                                                                        |
| Technical summary | Sends the policy with every response, and marks its own scripts.                                                                                                                                    | හැම response එකක් එක්කම policy එක යවනවා, තමන්ගේ scripts ලකුණු කරනවා.                                                                                                      |
| How it works      | For each page it creates a nonce, puts it into the Content-Security-Policy header, and into the script tags of its own template. Ready-made pages get hashes instead. It also receives the reports. | හැම page එකකටම nonce එකක් හදලා, Content-Security-Policy header එකටයි තමන්ගේ template එකේ script tags වලටයි දානවා. කලින් හදපු pages වලට ඒ වෙනුවට hashes. Reports එන්නෙත් මෙතනට. |
| Responsibilities  | Send a policy with every response; Create a new nonce each time; Read the reports                                                                                                                   | හැම response එකක් එක්කම policy එකක් යවනවා; හැම පාරම අලුත් nonce එකක් හදනවා; Reports කියවනවා                                                                                 |
| Inputs            | Requests for pages; Violation reports                                                                                                                                                               | Pages ඉල්ලන requests; Violation reports                                                                                                                               |
| Outputs           | Pages with a policy                                                                                                                                                                                 | Policy එකක් තියෙන pages                                                                                                                                                |
| Examples          | built now: nonce; would stop: chat                                                                                                                                                                  | දැන් හැදුවා: nonce; නවත්තනවා: chat                                                                                                                                      |
| Advantages        | One header protects the whole page                                                                                                                                                                  | එක header එකකින් මුළු page එකම ආරක්ෂා වෙනවා                                                                                                                               |
| Limitations       | Doesn’t remove the bug that let the script in                                                                                                                                                       | Script එක ඇතුළට ආපු bug එක නැති වෙන්නේ නැහැ                                                                                                                              |
| Technologies      | Next.js (proxy.ts), Express with Helmet, nginx, A CDN                                                                                                                                               |                                                                                                                                                                      |

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                                                                | සිංහල                                                                                                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                                                                                                | Browser                                                                                                                                                                                                                          |
| Simple summary    | The doorman, who follows the list.                                                                                                                                                                                                                     | List එක පිළිපදින, දොර ළඟ ඉන්න මාමා.                                                                                                                                                                                                  |
| Like in real life | Like a doorman who can’t be talked round.                                                                                                                                                                                                              | කතා කරලා රවට්ටන්න බැරි, දොර ළඟ ඉන්න කෙනෙක් වගේ.                                                                                                                                                                                       |
| What it does      | Checks everyone at the door; Writes down whom he stopped                                                                                                                                                                                               | දොර ළඟදී හැමෝම check කරනවා; නවත්තපු අය ලියාගන්නවා                                                                                                                                                                                     |
| Talks to          | Shop; Product page; Helper site; Attacker’s site                                                                                                                                                                                                       | Shop; Product page; Helper site; Attacker’s site                                                                                                                                                                                 |
| Technical summary | Reads the policy, and checks every script, picture and connection against it.                                                                                                                                                                          | Policy එක කියවලා, හැම script එකක්ම, පින්තූරයක්ම, connection එකක්ම ඒකත් එක්ක බලනවා.                                                                                                                                                        |
| How it works      | Before it fetches or runs anything, it looks for the matching directive, or default-src. A script passes if its nonce or hash is listed, or, in an allowlist, its address. Whatever doesn’t pass is blocked, and reported if the policy says where to. | මොනවාහරි ගේන්න, run කරන්න කලින් ගැළපෙන directive එක, නැත්නම් default-src බලනවා. Script එකක nonce එක හෝ hash එක, allowlist එකක නම් address එක, තියෙනවා නම් ඒක ඇතුළට ගන්නවා. නැති ඒවා block කරනවා, policy එකේ තැනක් කියලා තියෙනවා නම් report කරනවා. |
| Responsibilities  | Enforce the policy; Refuse inline code without a mark; Send reports                                                                                                                                                                                    | Policy එක බලාත්මක කරනවා; ලකුණක් නැති inline code ගන්නේ නැහැ; Reports යවනවා                                                                                                                                                            |
| Inputs            | A page and its policy                                                                                                                                                                                                                                  | Page එකකුයි ඒකේ policy එකයි                                                                                                                                                                                                         |
| Outputs           | Only what’s allowed; Violation reports                                                                                                                                                                                                                 | ඉඩ තියෙන දේ විතරයි; Violation reports                                                                                                                                                                                               |
| Examples          | list: shop + helper; nonce matches ✓                                                                                                                                                                                                                   | list: shop + helper; nonce හරි ✓                                                                                                                                                                                                  |
| Advantages        | Works even if the page’s own code is careless                                                                                                                                                                                                          | Page එකේ code එක නොසැලකිලිමත් වුණත් වැඩ කරනවා                                                                                                                                                                                         |
| Limitations       | Only as good as the policy it gets                                                                                                                                                                                                                     | හොඳ වෙන්නේ ලැබෙන policy එක හොඳ තරමට විතරයි                                                                                                                                                                                          |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                                                                                          |                                                                                                                                                                                                                                  |

### Product page (page)

|                   | English                                                                                                                                                                                      | සිංහල                                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Document                                                                                                                                                                                     | Document                                                                                                                                                                                  |
| Simple summary    | The party.                                                                                                                                                                                   | Party එක තියෙන තැන.                                                                                                                                                                        |
| Like in real life | Like a living room full of guests.                                                                                                                                                           | Guests ලා පිරුණු සාලයක් වගේ.                                                                                                                                                                  |
| What it does      | Is where the fun happens; Suffers if the wrong guest comes in                                                                                                                                | විනෝදේ තියෙන්නේ මෙතන; වැරදි guest කෙනෙක් ආවොත් නරක් වෙනවා                                                                                                                                        |
| Talks to          | Ana’s browser                                                                                                                                                                                | Ana’s browser                                                                                                                                                                             |
| Technical summary | The document that the policy protects. Scripts that pass run here, with all the shop’s rights.                                                                                               | Policy එක ආරක්ෂා කරන document එක. ඇතුළට ආපු scripts මෙතන run වෙනවා, shop එකේ අයිති ඔක්කොම එක්ක.                                                                                                  |
| How it works      | It’s made from the shop’s HTML, which may also contain text from others. Every script in it has the same rights, so the policy decides at the door: a script runs completely, or not at all. | හැදෙන්නේ shop එකේ HTML වලින්, ඒකේ අනිත් අයගේ text ත් තියෙන්න පුළුවන්. ඇතුළේ තියෙන හැම script එකකටම එකම අයිති, ඒ නිසා policy එක දොර ළඟදී තීරණය කරනවා: script එකක් සම්පූර්ණයෙන්ම run වෙනවා, නැත්නම් run වෙන්නෙම නැහැ. |
| Responsibilities  | Run the allowed scripts                                                                                                                                                                      | ඉඩ තියෙන scripts run කරනවා                                                                                                                                                                 |
| Inputs            | HTML from the shop; Scripts that passed                                                                                                                                                      | Shop එකෙන් එන HTML; ඇතුළට ආපු scripts                                                                                                                                                        |
| Outputs           | What Ana sees and clicks                                                                                                                                                                     | Ana ට පේන, click කරන දේ                                                                                                                                                                   |
| Examples          | chat: runs; bad script ran!                                                                                                                                                                  | chat: run වෙනවා; නරක script එක run වුණා!                                                                                                                                                   |
| Advantages        | Needs few changes for a strict policy                                                                                                                                                        | Strict policy එකකට වෙනස් කරන්න වෙන්නේ ටිකයි                                                                                                                                                    |
| Limitations       | onclick code and javascript: links have to go                                                                                                                                                | onclick code සහ javascript: links අයින් කරන්න වෙනවා                                                                                                                                          |
| Technologies      | HTML, JavaScript, React                                                                                                                                                                      |                                                                                                                                                                                           |

### Helper site (helper)

|                   | English                                                                                                                                                                                             | සිංහල                                                                                                                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Third party (helper.example)                                                                                                                                                                        | Third party (helper.example)                                                                                                                                                                     |
| Simple summary    | The magician, whom Ana’s mum invited.                                                                                                                                                               | Ana ගේ අම්මා invite කරපු magician.                                                                                                                                                                 |
| Like in real life | Like a clown you book for a party: a guest, but not family.                                                                                                                                         | Party එකකට ගෙන්නන clown කෙනෙක් වගේ: guest කෙනෙක්, හැබැයි පවුලේ නෙවෙයි.                                                                                                                                 |
| What it does      | Does a useful trick; Brings a rabbit                                                                                                                                                                | වැඩක් ඇති දෙයක් කරනවා; හාවෙක් ගේනවා                                                                                                                                                                  |
| Talks to          | Ana’s browser                                                                                                                                                                                       | Ana’s browser                                                                                                                                                                                    |
| Technical summary | A third party whose script the shop wants: chat, analytics, payment. It may load more scripts.                                                                                                      | Shop එකට ඕන script එකක් දෙන third party එකක්: chat, analytics, payment. තව scripts ගේන්නත් පුළුවන්.                                                                                                     |
| How it works      | Its script runs in the shop’s page with the shop’s rights, so inviting it is a matter of trust. With a nonce, the shop invites this one script. strict-dynamic also lets in what that script loads. | ඒකේ script එක run වෙන්නේ shop එකේ page එකේ, shop එකේ අයිති එක්ක, ඒ නිසා invite කරන එක විශ්වාසය ගැන දෙයක්. Nonce එකකින් shop එක invite කරන්නේ ඒ script එක විතරයි. strict-dynamic නම් ඒ script එක ගේන ඒවාත් එනවා. |
| Responsibilities  | Deliver the script it promised, and nothing else                                                                                                                                                    | පොරොන්දු වුණ script එක විතරක් දෙනවා                                                                                                                                                                   |
| Inputs            | Requests from the browser                                                                                                                                                                           | Browser එකෙන් එන requests                                                                                                                                                                         |
| Outputs           | Scripts; Pictures                                                                                                                                                                                   | Scripts; පින්තූර                                                                                                                                                                                    |
| Examples          | 2nd script: stopped; address: on the list                                                                                                                                                           | 2වෙනි script: නැවැත්තුවා; address එක list එකේ                                                                                                                                                       |
| Advantages        | Saves the shop a lot of work                                                                                                                                                                        | Shop එකට වැඩ ගොඩක් අඩු වෙනවා                                                                                                                                                                       |
| Limitations       | If it’s hacked, so is the shop’s page                                                                                                                                                               | ඒක hack වුණොත් shop එකේ page එකත් hack වෙනවා                                                                                                                                                        |
| Technologies      | Chat widgets, Analytics, Tag managers, Public script CDNs                                                                                                                                           |                                                                                                                                                                                                  |

### Attacker’s site (attacker)

|                   | English                                                                                                                                                                                      | සිංහල                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (bad.example)                                                                                                                                                                     | Web server (bad.example)                                                                                                                                                  |
| Simple summary    | The naughty child, whom nobody invited.                                                                                                                                                      | කවුරුත් invite නොකරපු දඟ ළමයා.                                                                                                                                                |
| Like in real life | Like someone who tries every door in the street.                                                                                                                                             | පාරේ හැම දොරක්ම ඇරෙනවද කියලා බලන කෙනෙක් වගේ.                                                                                                                                 |
| What it does      | Tries to get in; Eats the cake if it can                                                                                                                                                     | ඇතුළට එන්න හදනවා; පුළුවන් නම් cake එක කනවා                                                                                                                                      |
| Talks to          | Ana’s browser                                                                                                                                                                                | Ana’s browser                                                                                                                                                             |
| Technical summary | Hosts the script that an injected tag points to. With a good policy, the browser never goes there.                                                                                           | Inject කරපු tag එකක් පෙන්නන script එක තියෙන තැන. හොඳ policy එකක් තියෙනවා නම් browser එක එතනට යන්නෙම නැහැ.                                                                         |
| How it works      | The attacker gets a script tag into the shop’s page, for example in a review, and waits. Without a policy the browser fetches the script and runs it. With one, it stops before the request. | Attacker, review එකකින් වගේ, shop එකේ page එකට script tag එකක් දාලා බලාගෙන ඉන්නවා. Policy එකක් නැත්නම් browser එක script එක ගෙනල්ලා run කරනවා. තියෙනවා නම් request එකට කලින්ම නවතිනවා. |
| Responsibilities  | None: it doesn’t belong to the shop                                                                                                                                                          | මුකුත් නැහැ: මේක shop එකේ නෙවෙයි                                                                                                                                              |
| Inputs            | Requests that an injected tag causes                                                                                                                                                         | Inject කරපු tag එකක් නිසා එන requests                                                                                                                                        |
| Outputs           | A script that the shop doesn’t want                                                                                                                                                          | Shop එකට ඕන නැති script එකක්                                                                                                                                                |
| Examples          | not on the list; no wristband                                                                                                                                                                | list එකේ නැහැ; wristband නැහැ                                                                                                                                             |
| Advantages        | One page without a policy is enough                                                                                                                                                          | Policy එකක් නැති එක page එකක් ඇති                                                                                                                                             |
| Limitations       | Can’t know a nonce that’s new each time                                                                                                                                                      | හැම පාරම අලුත් වෙන nonce එකක් දැනගන්න බැහැ                                                                                                                                    |
| Technologies      | Any web server                                                                                                                                                                               |                                                                                                                                                                           |

## Words to know

| Term                          | English                                                                   | සිංහල                                                                        |
| ----------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Content Security Policy (CSP) | A header that tells the browser what a page may load and run.             | Page එකකට ගේන්න, run කරන්න පුළුවන් මොනවද කියලා browser එකට කියන header එකක්.        |
| Injected script               | An attacker’s code that gets into a site’s own page (XSS).                | Site එකක තමන්ගේම page එකට ඇතුළු වෙන attacker කෙනෙක්ගේ code එකක් (XSS).           |
| Directive                     | One rule of a policy, such as script-src for scripts.                     | Policy එකක එක නීතියක්, scripts වලට script-src වගේ.                             |
| Inline script                 | Code that’s written in the page itself, not in a file of its own.         | වෙනම file එකක නෙවෙයි, page එක ඇතුළේම ලියපු code.                                |
| Fetch directive               | A rule about where one kind of thing may be loaded from, such as img-src. | එක වර්ගයක දේවල් එන්න පුළුවන් කොහෙන්ද කියන නීතියක්, img-src වගේ.                        |
| Allowlist                     | A list of what’s allowed. In a CSP: the addresses scripts may come from.  | ඉඩ තියෙන දේවල් list එකක්. CSP එකක නම්: scripts එන්න පුළුවන් addresses.              |
| Strict CSP                    | A policy that marks each trusted script with a nonce or a hash.           | විශ්වාස කරන හැම script එකක්ම nonce එකකින් හෝ hash එකකින් ලකුණු කරන policy එකක්.       |
| Nonce                         | A random word, new for each response, that marks the site’s own scripts.  | Site එකේම scripts ලකුණු කරන, හැම response එකකටම අලුත් වෙන random වචනයක්.         |
| strict-dynamic                | A word in a policy: a trusted script may load other scripts.              | Policy එකක වචනයක්: විශ්වාස කරන script එකකට තව scripts ගේන්න පුළුවන්.               |
| Report-only mode              | A test: the browser reports what it would block, and blocks nothing.      | Test එකක්: block වෙන්න තියෙන දේ browser එක report කරනවා, block කරන්නේ නැහැ.     |
| Violation report              | The browser’s message to the site that something broke the policy.        | මොනවාහරි policy එක කැඩුවා කියලා browser එක site එකට යවන පණිවිඩයක්.                |
| Hash                          | A fingerprint of a script’s content. Change one letter, and it’s another. | Script එකක ඇතුළේ තියෙන දේ fingerprint එක. එක අකුරක් මාරු වුණොත් ඒකත් මාරුයි.          |
| Subresource Integrity (SRI)   | A hash in the script tag, so the browser runs the file only if it fits.   | Script tag එකේ තියෙන hash එකක්, ගැළපෙනවා නම් විතරක් browser එක file එක run කරන්න. |

## Message captions

| Message          | English                                           | සිංහල                                            |
| ---------------- | ------------------------------------------------- | ----------------------------------------------- |
| page-request     | GET the lamp’s page                               | Lamp එකේ page එක GET කරනවා                      |
| chat-request     | GET the chat box’s script                         | Chat box එකේ script එක GET කරනවා                |
| chat-script      | The chat box’s script                             | Chat box එකේ script එක                          |
| bad-request      | GET the bad script                                | නරක script එක GET කරනවා                         |
| bad-script       | The bad script                                    | නරක script එක                                   |
| page-open        | The page, without a policy                        | Policy එකක් නැති page එක                          |
| page-list        | The page, with a list of addresses                | Addresses list එකක් තියෙන page එක                 |
| stolen-data      | The script wants to send what it read             | Script එක කියවපු දේ යවන්න හදනවා                    |
| picture-request  | GET a picture from the helper site                | Helper site එකෙන් පින්තූරයක් GET කරනවා               |
| picture          | The picture                                       | පින්තූරේ                                           |
| page-upload      | The page, with a bad script on an allowed address | ඉඩ තියෙන address එකක නරක script එකක් තියෙන page එක |
| upload-request   | GET a script that someone uploaded                | කවුරුහරි upload කරපු script එකක් GET කරනවා           |
| upload-script    | The uploaded script                               | Upload කරපු script එක                            |
| page-nonce       | The page, with the nonce 4Xb2                     | Nonce එක 4Xb2 වෙන page එක                       |
| page-nonce-next  | The page, with a new nonce: 9Km7                  | අලුත් nonce එකක් තියෙන page එක: 9Km7                |
| wants-more       | The chat box wants to load a second script        | Chat box එක දෙවෙනි script එකක් ගේන්න හදනවා         |
| page-dynamic     | The page, with a nonce and strict-dynamic         | Nonce එකකුයි strict-dynamic එකයි තියෙන page එක      |
| more-request     | GET the second script                             | දෙවෙනි script එක GET කරනවා                       |
| more-script      | The chat box’s second script                      | Chat box එකේ දෙවෙනි script එක                    |
| page-report      | The page, with a policy on trial                  | Test කරන policy එකක් තියෙන page එක                |
| report           | A report: this would have been blocked            | Report එකක්: මේක block වෙන්න තිබුණා                 |
| page-hash        | A ready-made page, with a hash                    | Hash එකක් තියෙන, කලින් හදපු page එකක්                 |
| page-inline-chat | The page, with inline code for the chat           | Chat එකට inline code තියෙන page එක               |
| page-unsafe      | The page, with 'unsafe-inline'                    | 'unsafe-inline' තියෙන page එක                    |
| page-copied      | The page, with a copied nonce in a review         | Review එකක copy කරපු nonce එකක් තියෙන page එක      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                 | සිංහල                       |
| -------------- | ----------------------- | -------------------------- |
| chat-runs      | chat: runs              | chat: run වෙනවා            |
| bad-ran        | bad script ran!         | නරක script එක run වුණා!     |
| list           | list: shop + helper     | list: shop + helper        |
| not-on-list    | not on the list         | list එකේ නැහැ              |
| one-in         | one got in              | එකක් ඇතුළට ආවා               |
| may-not-send   | may not send there      | එතනට යවන්න බැහැ             |
| picture-ok     | picture: allowed        | පින්තූරේ: පුළුවන්                |
| address-ok     | address: on the list    | address එක list එකේ        |
| band-one       | wristband: 4Xb2         | wristband: 4Xb2            |
| band-two       | wristband: 9Km7         | wristband: 9Km7            |
| no-band        | no wristband            | wristband නැහැ             |
| second-stopped | 2nd script: stopped     | 2වෙනි script: නැවැත්තුවා      |
| may-bring      | guests may bring guests | guests ලට guests ගේන්න පුළුවන් |
| chat-works     | chat: works ✓           | chat: වැඩ ✓                |
| test           | test: stops nobody      | test: නවත්තන්නේ නැහැ         |
| would-stop     | would stop: chat        | නවත්තනවා: chat              |
| for-real       | for real ✓              | දැන් ඇත්තටම ✓                |
| built-now      | built now: nonce        | දැන් හැදුවා: nonce           |
| nonce-ok       | nonce matches ✓         | nonce හරි ✓                 |
| ready-made     | ready-made: hash        | කලින් හදපු: hash              |
| hash-ok        | hash matches ✓          | hash හරි ✓                  |
| no-match       | no match                | ගැළපෙන්නේ නැහැ              |
| chat-broken    | chat: broken            | chat: කැඩිලා                |
| inline-all     | inline: all allowed     | inline: ඔක්කොම පුළුවන්         |
| bad-code-ran   | bad code ran!           | නරක code එක run වුණා!       |
| always         | always: 4Xb2            | හැමදාම: 4Xb2               |
| copied         | copied: 4Xb2            | copy කළා: 4Xb2             |
| band-copied    | wristband: 4Xb2?        | wristband: 4Xb2?           |
