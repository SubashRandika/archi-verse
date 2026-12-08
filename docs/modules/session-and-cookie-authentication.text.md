# Session and Cookie Authentication module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/session-and-cookie-authentication/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [session-and-cookie-authentication.md](session-and-cookie-authentication.md).

---

## Main path

## Remembering you · ඔයාව මතක තියාගන්නවා

### 1. HTTP forgets · HTTP ට අමතක වෙනවා

**Watch:** Ana’s browser asks for her cart, and Shop server A doesn’t know who’s asking (“who are you?”). It asks once more, a moment later. Nothing was remembered (“who are you, again?”).

**බලන්න:** Ana ගේ browser එක cart එක ඉල්ලනවා, හැබැයි ඉල්ලන්නේ කවුද කියලා Shop server A දන්නේ නැහැ (“ඔයා කවුද?”). ටිකකින් ආයෙත් ඉල්ලනවා. මුකුත් මතක නැහැ (“ආයෙත්, ඔයා කවුද?”).

#### Beginner

**In simple words**

Imagine a play centre where the lady at the desk can’t remember faces. Every time you walk up, she says: “Hello! Who are you?” Even if you were there a minute ago.

**Like in real life**

Phoning a help line and having to explain everything again to a new person.

**සරලව කිව්වොත්**

Desk එකේ ඉන්න aunty ට මූණු මතක තියාගන්න බැරි play centre එකක් හිතන්න. ඔයා එතනට යන හැම පාරම එයා අහනවා: “Hello! ඔයා කවුද?” විනාඩියකට කලින් ආවත් එහෙමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Help line එකකට call කරලා, හැම පාරම අලුත් කෙනෙක්ට මුල ඉඳන් ඔක්කොම කියනවා වගේ.

#### Advanced

**How it works**

- **HTTP is stateless:** each request stands on its own, and nothing in the protocol says that two of them come from the same person.
- **So each request must say who it’s from:** the browser could send the password every time, but then it would have to keep it. NIST SP 800-63B §5 prefers a session to presenting credentials again and again.
- **Two answers are common:** a session id, where the server keeps the facts (this module), or a token that carries the facts itself (the JWT module).

**Example**

_No session, no cart_

```http
GET /cart HTTP/1.1
Host: shop.example

HTTP/1.1 302 Found
Location: /login
```

**මෙය වැඩ කරන හැටි**

- **HTTP කියන්නේ stateless:** හැම request එකක්ම තනියම තේරුමක් තියෙන එකක්, දෙකක් එකම කෙනාගෙන් ආවා කියලා protocol එකේ කොහෙවත් කියන්නේ නැහැ.
- **ඒ නිසා හැම request එකක්ම තමන් කාගෙන්ද කියලා කියන්න ඕනේ:** browser එකට හැම පාරම password එක යවන්න පුළුවන්, හැබැයි එතකොට ඒක තියාගන්න වෙනවා. NIST SP 800-63B §5 කියන්නේ password එක ආයෙ ආයෙ පෙන්නනවට වඩා session එකක් හොඳයි කියලා.
- **සාමාන්‍ය උත්තර දෙකක් තියෙනවා:** server එක විස්තර තියාගන්න session id එකක් (මේ module එක), නැත්නම් විස්තර තමන්ම අරන් යන token එකක් (JWT module එක).

**උදාහරණය**

_Session එකක් නැහැ, cart එකකුත් නැහැ_

```http
GET /cart HTTP/1.1
Host: shop.example

HTTP/1.1 302 Found
Location: /login
```

_Words to know:_ Stateless · _Message:_ GET /cart, with no cookie

---

### 2. Signing in · Sign in වෙනවා

**Watch:** Ana sends her password, and Shop server A checks it in the Users DB (“password ✓”). It makes up a random number and writes it down in the session store (“8f3a → Ana”). It sends the number back in a cookie, and the browser keeps it (“cookie: 8f3a”).

**බලන්න:** Ana password එක යවනවා, Shop server A ඒක Users DB එකෙන් check කරනවා (“password ✓”). ඊට පස්සේ random අංකයක් හදලා session store එකේ ලියනවා (“8f3a → Ana”). ඒ අංකය cookie එකක දාලා ආපහු යවනවා, browser එක ඒක තියාගන්නවා (“cookie: 8f3a”).

#### Beginner

**In simple words**

You tell the lady your name and the secret word, once. She writes in her notebook: “Sticker 8 is Ana”. Then she puts a sticker with the number 8 on your hand. Now you don’t have to say the secret word any more.

**Like in real life**

A coat check: you hand over your coat once, and from then on your number is enough.

**සරලව කිව්වොත්**

ඔයා aunty ට නමයි රහස් වචනෙයි එක පාරක් කියනවා. එයා පොතේ ලියනවා: “Sticker අංක 8 කියන්නේ Ana”. ඊට පස්සේ අංක 8 තියෙන sticker එකක් ඔයාගේ අතේ අලවනවා. දැන් ආයෙ රහස් වචනේ කියන්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බෑග් තියන counter එකක් වගේ: එක පාරක් බෑග් එක දුන්නාම, ඊට පස්සේ අංකය ඇති.

#### Advanced

**How it works**

- **The password is used once:** it’s compared with a stored hash, and not kept in the browser.
- **The session is a record on the server:** which user, since when, and whatever else is needed. The cookie holds only its id.
- **The id must be unguessable:** at least 64 bits of entropy, or 128 if you generate it yourself, from a cryptographically secure generator (OWASP). Better still, use your framework’s.
- **It should mean nothing by itself:** a cookie SHOULD contain only an opaque string, and SHALL NOT contain personal information in clear text (NIST SP 800-63B §5.1).
- **Its settings:** Secure, HttpOnly and SameSite have a module of their own, next.

**Example**

_Password in, cookie out_

```http
POST /login HTTP/1.1
Host: shop.example

email=ana%40example.com&password=…

HTTP/1.1 303 See Other
Location: /cart
Set-Cookie: __Host-id=8f3a…;
  Secure; HttpOnly; SameSite=Lax;
  Path=/
```

**මෙය වැඩ කරන හැටි**

- **Password එක පාවිච්චි කරන්නේ එක පාරයි:** ඒක store කරපු hash එකක් එක්ක බලනවා, browser එකේ තියාගන්නේ නැහැ.
- **Session එක කියන්නේ server එකේ record එකක්:** මොන user ද, කවද්ද ඉඳන්ද, ඕන වෙන දේවල්. Cookie එකේ තියෙන්නේ ඒකේ id එක විතරයි.
- **Id එක අනුමාන කරන්න බැරි වෙන්න ඕනේ:** අඩුම තරමේ entropy bits 64 ක්, තමන්ම හදනවා නම් 128 ක්, cryptographically secure generator එකකින් (OWASP). ඊටත් හොඳයි framework එකේ එක පාවිච්චි කරන එක.
- **ඒකටම තේරුමක් තියෙන්න හොඳ නැහැ:** cookie එකක තේරුමක් නැති (opaque) අකුරු පේළියක් විතරක් තියෙන්න ඕනේ (SHOULD), පෞද්ගලික තොරතුරු කියවන්න පුළුවන් විදිහට තියෙන්නම බැහැ (SHALL NOT) (NIST SP 800-63B §5.1).
- **ඒකේ settings:** Secure, HttpOnly සහ SameSite වලට ඊළඟට වෙනම module එකක් තියෙනවා.

**උදාහරණය**

_Password එක යනවා, cookie එක එනවා_

```http
POST /login HTTP/1.1
Host: shop.example

email=ana%40example.com&password=…

HTTP/1.1 303 See Other
Location: /cart
Set-Cookie: __Host-id=8f3a…;
  Secure; HttpOnly; SameSite=Lax;
  Path=/
```

_Words to know:_ Session, Session ID, Cookie · _Message:_ Signed in, with the cookie 8f3a

---

### 3. The cookie comes along · Cookie එකත් එක්ක යනවා

**Watch:** Ana opens her orders. The browser adds the cookie without being asked (“sent by itself”). Shop server A looks the number up in the session store, finds Ana (“8f3a = Ana ✓”), and sends her orders.

**බලන්න:** Ana තමන්ගේ orders බලනවා. කවුරුත් කියන්නේ නැතුව browser එක cookie එක එකතු කරනවා (“ඉබේම යනවා”). Shop server A ඒ අංකය session store එකෙන් හොයලා, ඒ Ana කියලා දැනගෙන (“8f3a = Ana ✓”), orders යවනවා.

#### Beginner

**In simple words**

Now, whenever you walk up to the desk, the sticker is simply there on your hand. The lady looks at the number, looks in her notebook, and says: “Ah, hello Ana!”

**Like in real life**

A hospital wristband: nurses read the number and look up who you are.

**සරලව කිව්වොත්**

දැන් ඔයා desk එකට යන හැම පාරම sticker එක අතේම තියෙනවා. Aunty අංකය බලනවා, පොත බලනවා, කියනවා: “ආ, hello Ana!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Hospital එකේ අතේ දාන band එක වගේ: nurses අංකය කියවලා ඔයා කවුද කියලා බලනවා.

#### Advanced

**How it works**

- **The browser does it:** it stores the cookie and sends it with every matching request to that site. No JavaScript is involved, and with HttpOnly none can even read it.
- **The server looks it up on each request:** that’s the cost of a session, and also its strength. Delete the record and the session is over at once (step 8).
- **With fetch:** cookies go along to your own origin by default. For another origin you need credentials: "include", and that server must allow it (CORS).
- **“By itself” has a danger:** the browser may also send the cookie when another site causes the request. RFC 6265 §8.2 calls this ambient authority; defending against it is the CSRF module.

**Example**

_The cookie, on every request_

```http
GET /orders HTTP/1.1
Host: shop.example
Cookie: __Host-id=8f3a…
```

**මෙය වැඩ කරන හැටි**

- **ඒක කරන්නේ browser එක:** cookie එක තියාගෙන, ඒ site එකට යන ගැළපෙන හැම request එකකම යවනවා. JavaScript මුකුත් ඕනේ නැහැ, HttpOnly දැම්මොත් JavaScript වලට ඒක කියවන්නවත් බැහැ.
- **Server එක හැම request එකකදීම ඒක හොයනවා:** session එකක වියදම ඒකයි, ශක්තියත් ඒකයි. Record එක මැකුවොත් session එක එවෙලේම ඉවරයි (පියවර 8).
- **fetch එක්ක:** තමන්ගේම origin එකට cookies ඉබේම යනවා. වෙන origin එකකට නම් credentials: "include" ඕනේ, ඒ server එකත් ඒකට ඉඩ දෙන්න ඕනේ (CORS).
- **“ඉබේම” යන එකේ අනතුරක් තියෙනවා:** වෙන site එකක් request එක යැව්වත් browser එක cookie එක යවන්න පුළුවන්. RFC 6265 §8.2 මේකට ambient authority කියනවා; ඒකෙන් ආරක්ෂා වෙන හැටි CSRF module එකේ.

**උදාහරණය**

_හැම request එකකම cookie එක_

```http
GET /orders HTTP/1.1
Host: shop.example
Cookie: __Host-id=8f3a…
```

_Words to know:_ Session lookup, Ambient authority · _Message:_ GET /orders, with the cookie 8f3a

---

## Where sessions live · Sessions තියෙන තැන

### 4. Two servers, one store · Servers දෙකක්, store එකයි

**Watch:** First, Shop server A keeps the session in its own memory (“8f3a: only here”). Ana’s next request happens to reach server B, which has never heard of it (“8f3a? don’t know”), so she looks signed out. Then both servers use the shared store, and server B finds her there (“8f3a = Ana ✓”).

**බලන්න:** මුලින්ම, Shop server A session එක තමන්ගේම memory එකේ තියාගන්නවා (“8f3a: මෙතන විතරයි”). Ana ගේ ඊළඟ request එක යන්නේ server B ට, ඒක මේ අංකය ගැන අහලවත් නැහැ (“8f3a? දන්නේ නැහැ”), ඒ නිසා Ana sign out වෙලා වගේ පේනවා. ඊට පස්සේ servers දෙකම එක store එකක් share කරනවා, server B එතනින් එයාව හොයාගන්නවා (“8f3a = Ana ✓”).

#### Beginner

**In simple words**

The play centre gets a second desk. But the notebook is at the first desk, so the second lady doesn’t know who sticker 8 is. They fix it by putting one notebook in the middle, where both can look.

**Like in real life**

Two doctors at the same surgery, sharing one set of patient files.

**සරලව කිව්වොත්**

Play centre එකට දෙවෙනි desk එකක් එනවා. හැබැයි පොත තියෙන්නේ පළවෙනි desk එකේ, ඒ නිසා sticker 8 කවුද කියලා දෙවෙනි aunty දන්නේ නැහැ. එයාලා දෙන්නටම බලන්න පුළුවන් විදිහට එක පොතක් මැද තියලා ඒක හදාගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම clinic එකේ doctors ලා දෙන්නෙක් එකම patient files ටික share කරනවා වගේ.

#### Advanced

**How it works**

- **Several copies of a server share the traffic:** a request may reach any of them. A session in one copy’s memory is missing from the others, and lost altogether when that copy restarts (the REST APIs module).
- **A shared store is the usual answer:** it’s often Redis, with fast lookups and records that expire by themselves.
- **The price:** it’s one more system, and if it’s down nobody is signed in. Run it redundantly.
- **Sticky sessions:** these send each user to the same server every time. That hides the problem rather than solving it.
- **How far does it scale?** RFC 10017 §6.1.2.3 recommends server-side sessions only for small-scale BFFs. Shared stores serve large sites too, but they do have to be sized and run with care.

**Example**

_A session in Redis_

```
SET session:8f3a… \
  '{"user": 7}' EX 1800

GET session:8f3a…
→ {"user": 7}
EXPIRE session:8f3a… 1800
```

**මෙය වැඩ කරන හැටි**

- **Server එකේ copies කීපයක් traffic එක බෙදාගන්නවා:** request එකක් ඒ ඕනම එකකට යන්න පුළුවන්. එක copy එකක memory එකේ තියෙන session එකක් අනිත් ඒවායේ නැහැ, ඒ copy එක restart වුණොත් සම්පූර්ණයෙන්ම නැති වෙනවා (REST APIs module එක).
- **සාමාන්‍ය උත්තරය share කරන store එකක්:** ගොඩක් වෙලාවට Redis: ඉක්මන් lookups, ඉබේම expire වෙන records.
- **ගෙවන මිල:** ඒක තව එක system එකක්, ඒක වැටුණොත් කවුරුත් sign in වෙලා නැහැ. ඒ නිසා copies කීපයක් run කරන්න.
- **Sticky sessions:** මේවායින් user කෙනෙක්ව හැම පාරම එකම server එකට යවනවා. ඒකෙන් වෙන්නේ ප්‍රශ්නේ හැංගෙන එක, විසඳෙන එක නෙවෙයි.
- **කොච්චර ලොකු වෙන්න පුළුවන්ද?** RFC 10017 §6.1.2.3 server-side sessions නිර්දේශ කරන්නේ පොඩි BFFs වලට විතරයි. ලොකු sites වලටත් share කරන stores වැඩ, හැබැයි ප්‍රමාණය හරියට හදලා බලාගන්න ඕනේ.

**උදාහරණය**

_Redis එකේ session එකක්_

```
SET session:8f3a… \
  '{"user": 7}' EX 1800

GET session:8f3a…
→ {"user": 7}
EXPIRE session:8f3a… 1800
```

_Words to know:_ Session store, Sticky session · _Message:_ Whose session is 8f3a?

---

### 5. Inside the cookie · Cookie එක ඇතුළේ

**Watch:** A different way: Shop server A writes the facts into the cookie itself and signs it (“signed: user 7”). Ana’s next request reaches server B, which checks the signature and needs no store (“signature ✓ · no lookup”). But there’s nothing on the server to delete (“nothing to cancel”).

**බලන්න:** තව විදිහක්: Shop server A විස්තර cookie එකේම ලියලා sign කරනවා (“sign කළා: user 7”). Ana ගේ ඊළඟ request එක යන්නේ server B ට, ඒක signature එක check කරනවා, store එකක් ඕනේ නැහැ (“signature ✓ · lookup නැහැ”). හැබැයි server එකේ මකන්න දෙයක් නැහැ (“cancel කරන්න දෙයක් නැහැ”).

#### Beginner

**In simple words**

Instead of a number, the lady writes “Ana” on your sticker and stamps it. Now any desk can read it, with no notebook. But if she wants to send you home, there’s nothing to cross out.

**Like in real life**

A paper concert ticket: easy to check at any door, hard to take back.

**සරලව කිව්වොත්**

අංකයක් වෙනුවට aunty ඔයාගේ sticker එකේ “Ana” කියලා ලියලා seal එකක් ගහනවා. දැන් පොතක් නැතුව ඕනම desk එකකට ඒක කියවන්න පුළුවන්. හැබැයි එයාට ඔයාව ගෙදර යවන්න ඕන වුණොත්, කපලා දාන්න දෙයක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Concert එකක කොළ ticket එකක් වගේ: ඕනම දොරකදී බලන්න ලේසියි, ආපහු ගන්න අමාරුයි.

#### Advanced

**How it works**

- **A client-side session:** the data is in a signed, and often encrypted, cookie. The server stores nothing.
- **It’s the same trade as a JWT:** no lookup, but little control over sessions that are already out there (RFC 10017 §6.1.2.3). Keep them short, or keep a list of cancelled ones, which is a lookup again.
- **Encrypt it if it holds anything private:** a signature stops changes, not reading.
- **Space is limited:** browsers support at least 4,096 bytes per cookie (RFC 6265 §6.1), often not much more, and it’s sent with every request.
- **Examples:** iron-session, Rails’ cookie store, Auth.js with JWT sessions.

**Example**

_Where the facts are_

```
server-side session
  cookie: 8f3a…
  store: 8f3a… → user 7

client-side session
  cookie: {user 7} + signature
  store: (nothing)
```

**මෙය වැඩ කරන හැටි**

- **Client-side session එකක්:** data තියෙන්නේ sign කරපු, ගොඩක් වෙලාවට encrypt කරපු cookie එකක. Server එක මුකුත් තියාගන්නේ නැහැ.
- **JWT එකක් වගේමයි:** lookup එකක් නැහැ, හැබැයි දැනටමත් දීපු sessions පාලනය කරන්න අමාරුයි (RFC 10017 §6.1.2.3). ඒවා කෙටි කරන්න, නැත්නම් cancel කරපු ඒවායේ list එකක් තියාගන්න, ඒකත් ආයෙ lookup එකක්.
- **පෞද්ගලික දෙයක් තියෙනවා නම් encrypt කරන්න:** signature එකකින් නවත්තන්නේ වෙනස් කරන එක, කියවන එක නෙවෙයි.
- **ඉඩ සීමිතයි:** browsers එක cookie එකකට අඩුම තරමේ bytes 4,096 ක් දෙනවා (RFC 6265 §6.1), ගොඩක් වෙලාවට ඊට වඩා වැඩි නැහැ, හැම request එකකම ඒක යනවා.
- **උදාහරණ:** iron-session, Rails වල cookie store එක, JWT sessions එක්ක Auth.js.

**උදාහරණය**

_විස්තර තියෙන තැන_

```
server-side session
  cookie: 8f3a…
  store: 8f3a… → user 7

client-side session
  cookie: {user 7} + signature
  store: (මුකුත් නැහැ)
```

_Words to know:_ Server-side session, Client-side session · _Message:_ Signed in, with a signed cookie

---

### 6. Session or token? · Session එකක්ද, token එකක්ද?

**Watch:** The same request, both ways. With a session, Shop server A looks it up in the store (“session: looked up”), and the shop could end it at any moment (“can cancel at once”). With a token, server B checks it alone (“token: checked here”).

**බලන්න:** එකම request එක, විදි දෙකකට. Session එකක් එක්ක, Shop server A ඒක store එකෙන් හොයනවා (“session: හොයලා බැලුවා”), shop එකට ඕනම වෙලාවක ඒක ඉවර කරන්න පුළුවන් (“එවෙලේම cancel කරන්න පුළුවන්”). Token එකක් එක්ක, server B තනියම check කරනවා (“token: මෙතනම බැලුවා”).

#### Beginner

**In simple words**

A sticker number is best when there’s one play centre: the lady can cross you out of the notebook any time. A stamped ticket is best when there are lots of different places that should all let you in without phoning each other.

**Like in real life**

A hotel key card for one hotel; a passport for many countries.

**සරලව කිව්වොත්**

Play centre එකක් විතරක් තියෙනවා නම් sticker අංකයක් හොඳයි: aunty ට ඕනම වෙලාවක පොතෙන් ඔයාව කපන්න පුළුවන්. තැන් ගොඩකට, එකිනෙකාට call කරන්නේ නැතුව ඔයාව ගන්න ඕන නම්, seal එක ගහපු ticket එකක් හොඳයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක hotel එකකට key card එකක්; රටවල් ගොඩකට passport එකක් වගේ.

#### Advanced

**How it works**

- **One website and its own backend? Use a session cookie:** it’s simpler, can be cancelled at once, and puts nothing in JavaScript’s reach. RFC 10017 §7.1 says such apps may not need OAuth at all.
- **Many APIs, mobile apps or other companies’ apps? Use tokens:** each service can check them alone, and cookies don’t travel between sites.
- **A front end that needs those APIs? Use both:** a BFF gives the browser a session cookie and keeps the tokens behind it (the OAuth 2.0 module).
- **Not a reason to choose tokens:** “sessions don’t scale” (a shared store does), or “JWTs are more modern”.

**Example**

_Session and token, compared_

```
session cookie
  checked with: a lookup
  cancelled: at once
  other sites: no
  in JavaScript’s reach: no

token
  checked with: a signature
  cancelled: when it expires
  other sites: yes
  in JavaScript’s reach: often
```

**මෙය වැඩ කරන හැටි**

- **එක website එකකුයි ඒකේම backend එකයිද? Session cookie එකක්:** සරලයි, එවෙලේම cancel කරන්න පුළුවන්, JavaScript වලට අහුවෙන දෙයක් නැහැ. මේ වගේ apps වලට OAuth ඕනෙම නැති වෙන්නත් පුළුවන් කියලා RFC 10017 §7.1 කියනවා.
- **APIs ගොඩක්, mobile apps, වෙන companies වල apps ද? Tokens:** හැම service එකකටම තනියම check කරන්න පුළුවන්, cookies නම් sites අතරේ යන්නේ නැහැ.
- **ඒ APIs ඕන කරන front end එකක්ද? දෙකම:** BFF එකක් browser එකට session cookie එකක් දීලා tokens පිටිපස්සේ තියාගන්නවා (OAuth 2.0 module එක).
- **Tokens තෝරන්න හේතුවක් නොවෙන දේවල්:** “sessions ලොකු කරන්න බැහැ” (share කරන store එකක් එක්ක පුළුවන්), නැත්නම් “JWTs තමයි අලුත්”.

**උදාහරණය**

_Session එකයි token එකයි_

```
session cookie
  check: lookup එකකින්
  cancel: එවෙලේම
  වෙන sites: බැහැ
  JavaScript ට අහුවෙනවද: නැහැ

token
  check: signature එකකින්
  cancel: expire වුණාම
  වෙන sites: පුළුවන්
  JavaScript ට අහුවෙනවද: ගොඩක් වෙලාවට
```

_Words to know:_ Session lookup · _Message:_ GET /orders, with a token

---

## Keeping sessions safe · Sessions ආරක්ෂා කරනවා

### 7. A new number at sign-in · Sign in වෙද්දී අලුත් අංකයක්

**Watch:** Before signing in, Ana already has a session for her cart (“guest: 2c71”). She signs in. Shop server A throws the old number away and makes a new one (“2c71 deleted · 8f3a = Ana”), and her cart moves along. The browser gets the new cookie (“cookie: 8f3a”).

**බලන්න:** Sign in වෙන්න කලිනුත් Ana ට cart එකට session එකක් තියෙනවා (“guest: 2c71”). එයා sign in වෙනවා. Shop server A පරණ අංකය විසි කරලා අලුත් එකක් හදනවා (“2c71 මැකුවා · 8f3a = Ana”), cart එකත් ඒකට මාරු වෙනවා. Browser එකට අලුත් cookie එක ලැබෙනවා (“cookie: 8f3a”).

#### Beginner

**In simple words**

You had a guest sticker, number 2. When you tell the lady who you are, she peels it off and gives you a brand-new one, number 8. So if anyone had seen your old number, it’s no use to them now.

**Like in real life**

Changing the locks when you move into a new flat.

**සරලව කිව්වොත්**

ඔයාට අංක 2 තියෙන guest sticker එකක් තිබුණා. ඔයා කවුද කියලා කිව්වම aunty ඒක ගලවලා අලුත්ම එකක් දෙනවා, අංක 8. ඒ නිසා කවුරුහරි පරණ අංකය දැකලා තිබුණත්, දැන් ඒකෙන් වැඩක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් ගෙදරකට යද්දී දොරේ lock මාරු කරනවා වගේ.

#### Advanced

**How it works**

- **Why?** Someone may already know the old id. If it simply becomes “Ana”, they become Ana too. That’s session fixation (RFC 6265 §8.4, and the scenario “The planted session id”).
- **The rule:** renew the session id after any change of privilege, above all at sign-in (OWASP). NIST says the session secret SHALL be generated in direct response to the authentication.
- **Delete the old one:** copy over only what should survive, such as the cart.
- **Never accept an id you didn’t create:** if an unknown one arrives, ignore it and make a new one.
- **Frameworks do it, but not always by default:** look for req.session.regenerate(), session_regenerate_id(true) or changeSessionId().

**Example**

_Renewing the session in Express_

```
const { cart } = req.session;
req.session.regenerate((err) => {
  if (err) return next(err);
  req.session.userId = user.id;
  req.session.cart = cart;
  res.redirect(303, "/cart");
});
```

**මෙය වැඩ කරන හැටි**

- **ඇයි?** කවුරුහරි දැනටමත් පරණ id එක දන්නවා වෙන්න පුළුවන්. ඒකම “Ana” වුණොත් එයත් Ana වෙනවා. මේකට session fixation කියනවා (RFC 6265 §8.4, සහ scenario “හොරෙන් දීපු session id එක”).
- **නීතිය:** අයිතිවාසිකම් වෙනස් වෙන හැම වෙලාවෙම, විශේෂයෙන්ම sign in වෙද්දී, session id එක අලුත් කරන්න (OWASP). Session secret එක හදන්නම ඕනේ (SHALL) sign in වුණ එකේ කෙළින්ම ප්‍රතිඵලයක් විදිහට කියලා NIST කියනවා.
- **පරණ එක මකන්න:** ඉතුරු වෙන්න ඕන දේ විතරක් copy කරන්න, cart එක වගේ.
- **තමන් හදපු නැති id එකක් කවදාවත් ගන්න එපා:** නොදන්න එකක් ආවොත්, ඒක අත ඇරලා අලුත් එකක් හදන්න.
- **Frameworks මේක කරනවා, හැබැයි හැමවෙලේම ඉබේම නෙවෙයි:** req.session.regenerate(), session_regenerate_id(true) නැත්නම් changeSessionId() හොයන්න.

**උදාහරණය**

_Express වල session එක අලුත් කරනවා_

```
const { cart } = req.session;
req.session.regenerate((err) => {
  if (err) return next(err);
  req.session.userId = user.id;
  req.session.cart = cart;
  res.redirect(303, "/cart");
});
```

_Words to know:_ Session fixation, Session renewal · _Message:_ Delete 2c71, save 8f3a

---

### 8. Ending it · ඉවර කරනවා

**Watch:** Every session has limits (“30 min idle · 24 h at most”). Ana signs out. Shop server A deletes the session from the store (“8f3a deleted”) and tells the browser to forget the cookie (“signed out”). If the old number ever comes back, it means nothing (“8f3a? don’t know”).

**බලන්න:** හැම session එකකටම සීමා තියෙනවා (“නිකන් මි. 30 · උපරිම පැ. 24”). Ana sign out වෙනවා. Shop server A session එක store එකෙන් මකලා (“8f3a මැකුවා”), cookie එක අමතක කරන්න කියලා browser එකට කියනවා (“sign out වුණා”). පරණ අංකය ආයෙත් ආවත්, ඒකට තේරුමක් නැහැ (“8f3a? දන්නේ නැහැ”).

#### Beginner

**In simple words**

When you go home, the lady crosses your number out of the notebook and takes off your sticker. And if you fall asleep in the ball pit, she crosses it out anyway after a while.

**Like in real life**

A cash machine that gives your card back and ends the visit if you stop pressing buttons.

**සරලව කිව්වොත්**

ඔයා ගෙදර යද්දී aunty ඔයාගේ අංකය පොතෙන් කපලා, sticker එක ගලවනවා. ඔයා ball pit එකේ නිදාගත්තත්, ටික වෙලාවකින් එයා ඒක කපනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Buttons ඔබන එක නැවැත්තුවොත් card එක ආපහු දීලා වැඩේ ඉවර කරන ATM එකක් වගේ.

#### Advanced

**How it works**

- **Two limits, both on the server (OWASP, NIST SP 800-63B §5.2):** an idle timeout since the last request, and an overall one since signing in. For ordinary sites OWASP suggests 15–30 minutes idle; at level 2, NIST recommends at most 1 hour idle and 24 hours overall.
- **Don’t rely on the cookie’s expiry (NIST), or on the browser being closed:** with “continue where you left off”, session cookies can come back (MDN).
- **Signing out means deleting the session on the server:** clearing the cookie is only good manners (scenario “Only the cookie was deleted”).
- **Sign out everywhere:** because sessions are records, you can list a user’s devices and delete them all, for example after a password change. That’s hard to do with tokens.

**Example**

_Signing out_

```http
POST /logout HTTP/1.1
Host: shop.example
Cookie: __Host-id=8f3a…

HTTP/1.1 303 See Other
Location: /
Set-Cookie: __Host-id=; Max-Age=0;
  Secure; HttpOnly; SameSite=Lax;
  Path=/
```

**මෙය වැඩ කරන හැටි**

- **සීමා දෙකක්, දෙකම server එකේ (OWASP, NIST SP 800-63B §5.2):** අන්තිම request එකේ ඉඳන් idle timeout එකක්, sign in වුණ වෙලාවේ ඉඳන් overall timeout එකක්. සාමාන්‍ය sites වලට OWASP කියන්නේ idle විනාඩි 15–30 ක්; level 2 වලට NIST නිර්දේශ කරන්නේ උපරිම idle පැයක්, overall පැය 24 ක්.
- **Cookie එකේ expiry එකවත් (NIST), browser එක වහන එකවත් විශ්වාස කරන්න එපා:** “continue where you left off” එක්ක session cookies ආයෙත් එන්න පුළුවන් (MDN).
- **Sign out වෙනවා කියන්නේ server එකේ session එක මකන එක:** cookie එක මකන එක හොඳ පුරුද්දක් විතරයි (scenario “මැකුවේ cookie එක විතරයි”).
- **හැම තැනින්ම sign out:** sessions කියන්නේ records නිසා, user කෙනෙක්ගේ devices ඔක්කොම බලලා මකන්න පුළුවන්, උදාහරණයක් විදිහට password එක මාරු කළාම. Tokens එක්ක ඒක අමාරුයි.

**උදාහරණය**

_Sign out වෙනවා_

```http
POST /logout HTTP/1.1
Host: shop.example
Cookie: __Host-id=8f3a…

HTTP/1.1 303 See Other
Location: /
Set-Cookie: __Host-id=; Max-Age=0;
  Secure; HttpOnly; SameSite=Lax;
  Path=/
```

_Words to know:_ Idle timeout, Overall timeout · _Message:_ Signed out: forget the cookie

---

## Scenarios

## Scenario: The planted session id · හොරෙන් දීපු session id එක

An attacker gets Ana to sign in with a session id they already know. The shop keeps that id, so they’re signed in as Ana too.

Attacker තමන් දැනටමත් දන්න session id එකකින් Ana ව sign in කරවනවා. Shop එක ඒ id එකම තියාගන්නවා, ඒ නිසා attacker ත් Ana විදිහට sign in වෙලා.

### 1. The attacker’s own number · Attacker ගේම අංකය

**Watch:** The attacker visits the shop and gets a guest number (“guest: 2c71”). They send Ana a link that carries it. This version of the shop accepts ids from links, and keeps the same one when she signs in (“2c71 → Ana”). Now the attacker, who knew it all along, is Ana too (“2c71 = Ana · 200 OK”).

**බලන්න:** Attacker shop එකට ගිහින් guest අංකයක් ගන්නවා (“guest: 2c71”). ඒක තියෙන link එකක් Ana ට යවනවා. Shop එකේ මේ version එක links වලින් එන ids පිළිගන්නවා, Ana sign in වුණත් ඒකම තියාගන්නවා (“2c71 → Ana”). මුල ඉඳන්ම ඒක දන්න attacker දැන් Ana වෙලා (“2c71 = Ana · 200 OK”).

#### Beginner

**In simple words**

Someone gave you their own sticker before you reached the desk. The lady wrote “Ana” next to that number, and the other person has the same number.

**Like in real life**

A burglar gives you a padlock as a present, and keeps the spare key.

**සරලව කිව්වොත්**

ඔයා desk එකට යන්න කලින් කවුරුහරි එයාගේම sticker එක ඔයාට දුන්නා. Aunty ඒ අංකය ළඟ “Ana” කියලා ලිව්වා, අනිත් කෙනාටත් තියෙන්නේ ඒ අංකයමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හොරෙක් ඔයාට padlock එකක් තෑගි දීලා, වැඩිපුර යතුර එයා තියාගන්නවා වගේ.

#### Advanced

**How it works**

- **Session fixation, in three steps (RFC 6265 §8.4):** plant an id, wait for the victim to sign in with it, use it.
- **It needs two mistakes, and fixing either stops it:** accepting an id the server didn’t hand to this browser (from a URL, or set by a sibling subdomain), and not renewing it at sign-in.
- **The \_\_Host- prefix helps:** a cookie whose name starts with it can’t be set from a subdomain.

**Example**

_How it was done_

```
1. the attacker gets id 2c71…
2. Ana opens /?id=2c71…
3. Ana signs in: 2c71… = Ana
4. the attacker uses 2c71…
```

**මෙය වැඩ කරන හැටි**

- **Session fixation, පියවර තුනකින් (RFC 6265 §8.4):** id එකක් දෙනවා, ඒකෙන් sign in වෙනකම් ඉන්නවා, ඊට පස්සේ පාවිච්චි කරනවා.
- **මේකට වැරදි දෙකක් ඕනේ, එකක් හැදුවත් නවතිනවා:** server එක මේ browser එකට දීපු නැති id එකක් පිළිගන්න එක (URL එකකින්, නැත්නම් තව subdomain එකක් දාපු), සහ sign in වෙද්දී ඒක අලුත් නොකරන එක.
- **\_\_Host- කියන prefix එක උදව් වෙනවා:** නම ඒකෙන් පටන් ගන්න cookie එකක් subdomain එකකින් දාන්න බැහැ.

**උදාහරණය**

_කළේ මෙහෙමයි_

```
1. attacker 2c71… ගන්නවා
2. Ana /?id=2c71… open කරනවා
3. Ana sign in: 2c71… = Ana
4. attacker 2c71… පාවිච්චි කරනවා
```

_Words to know:_ Session fixation, Session renewal · _Message:_ A link with the attacker’s session id

---

## Scenario: Only the cookie was deleted · මැකුවේ cookie එක විතරයි

Ana signs out, but the shop only clears her browser. The session still exists, and a copy of the cookie still works.

Ana sign out වෙනවා, හැබැයි shop එක මකන්නේ එයාගේ browser එකේ එක විතරයි. Session එක තාම තියෙනවා, cookie එකේ copy එකක් තාම වැඩ.

### 1. Gone from the browser only · Browser එකෙන් විතරක් මැකුණා

**Watch:** Someone copied Ana’s cookie on a shared computer (“copied: 8f3a”). Ana signs out, but this version of the shop only clears her browser (“signed out”). The session is still in the store (“8f3a → still Ana”). The attacker uses the copy, and it works (“8f3a = Ana · 200 OK”).

**බලන්න:** කවුරුහරි share කරන computer එකකදී Ana ගේ cookie එක copy කළා (“copy කළා: 8f3a”). Ana sign out වෙනවා, හැබැයි shop එකේ මේ version එක මකන්නේ එයාගේ browser එකේ එක විතරයි (“sign out වුණා”). Session එක තාම store එකේ (“8f3a → තාම Ana”). Attacker copy එක පාවිච්චි කරනවා, ඒක වැඩ (“8f3a = Ana · 200 OK”).

#### Beginner

**In simple words**

You took your sticker off, but the lady forgot to cross it out of the notebook. Someone with a copy of your sticker can still be you.

**Like in real life**

Throwing away your copy of a key instead of changing the lock.

**සරලව කිව්වොත්**

ඔයා sticker එක ගැලෙව්වා, හැබැයි aunty ට පොතෙන් ඒක කපන්න අමතක වුණා. ඔයාගේ sticker එකේ copy එකක් තියෙන කෙනෙක්ට තාම ඔයා වෙන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lock එක මාරු කරන්නේ නැතුව, තමන් ළඟ තියෙන යතුර විසි කරනවා වගේ.

#### Advanced

**How it works**

- **Deleting a cookie doesn’t cancel a copy of it (OWASP):** the server must delete the session, and every id that belongs to it.
- **Client-side sessions have this problem by design:** there’s nothing on the server to delete (step 5).
- **The overall timeout is the safety net:** an attacker who keeps using the copy never reaches the idle one.

**Example**

_Signing out, half done_

```
1. the cookie is copied: 8f3a…
2. Ana signs out: cookie cleared
3. the store still has 8f3a…
4. the attacker uses 8f3a…
```

**මෙය වැඩ කරන හැටි**

- **Cookie එකක් මැකුවට ඒකේ copy එකක් cancel වෙන්නේ නැහැ (OWASP):** server එක session එකයි, ඒකට අයිති හැම id එකයි මකන්න ඕනේ.
- **Client-side sessions වල මේ ප්‍රශ්නේ හැදිලාම තියෙන්නේ:** server එකේ මකන්න දෙයක් නැහැ (පියවර 5).
- **අන්තිම ආරක්ෂාව overall timeout එක:** copy එක දිගටම පාවිච්චි කරන attacker කෙනෙක් idle timeout එකට අහුවෙන්නේ නැහැ.

**උදාහරණය**

_බාගෙට කරපු sign out එකක්_

```
1. cookie එක copy වුණා: 8f3a…
2. Ana sign out: cookie එක මැකුණා
3. store එකේ තාම 8f3a…
4. attacker 8f3a… පාවිච්චි කරනවා
```

_Words to know:_ Session ID, Overall timeout · _Message:_ GET /orders, from the attacker, with the copy

---

## Parts of the scene

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                                                       | Browser                                                                                                                                                                                                     |
| Simple summary    | Where Ana looks at the shop; it wears the sticker.                                                                                                                                                            | Ana shop එක බලන තැන; sticker එක තියෙන්නේ මෙතන.                                                                                                                                                                |
| Like in real life | Like a hand with a numbered sticker on it.                                                                                                                                                                    | අංකයක් තියෙන sticker එකක් අලවපු අතක් වගේ.                                                                                                                                                                        |
| What it does      | Keeps the sticker safe; Shows it every time it goes to the desk                                                                                                                                               | Sticker එක පරිස්සම් කරනවා; Desk එකට යන හැම පාරම ඒක පෙන්නනවා                                                                                                                                                     |
| Talks to          | Shop server A; Shop server B                                                                                                                                                                                  | Shop server A; Shop server B                                                                                                                                                                                |
| Technical summary | Stores the session cookie and attaches it to every request to the shop.                                                                                                                                       | Session cookie එක තියාගෙන, shop එකට යන හැම request එකකටම ඒක එකතු කරනවා.                                                                                                                                       |
| How it works      | When a response has a Set-Cookie header, the browser stores the cookie with its rules: which site, which paths, how long. On each request it adds the cookies that match. The page’s own code isn’t involved. | Response එකක Set-Cookie header එකක් තිබුණොත්, browser එක cookie එක ඒකේ නීති එක්ක තියාගන්නවා: මොන site එකටද, මොන paths වලටද, කොච්චර කල්ද. හැම request එකකටම ගැළපෙන cookies එකතු කරනවා. Page එකේ code එකට මේකේ වැඩක් නැහැ. |
| Responsibilities  | Store the cookie; Send it only where its rules allow; Forget it when told to, or when it expires                                                                                                              | Cookie එක තියාගන්නවා; නීති ඉඩ දෙන තැන්වලට විතරක් යවනවා; කිව්වම, නැත්නම් expire වුණාම අමතක කරනවා                                                                                                                         |
| Inputs            | Set-Cookie headers; Pages                                                                                                                                                                                     | Set-Cookie headers; Pages                                                                                                                                                                                   |
| Outputs           | Requests with a Cookie header                                                                                                                                                                                 | Cookie header එකක් එක්ක requests                                                                                                                                                                              |
| Examples          | cookie: 8f3a; sent by itself                                                                                                                                                                                  | cookie: 8f3a; ඉබේම යනවා                                                                                                                                                                                     |
| Advantages        | Nothing to write: it works without JavaScript                                                                                                                                                                 | ලියන්න දෙයක් නැහැ: JavaScript නැතුව වැඩ                                                                                                                                                                         |
| Limitations       | May send the cookie for requests that another site caused                                                                                                                                                     | වෙන site එකක් නිසා යන requests වලටත් cookie එක යවන්න පුළුවන්                                                                                                                                                       |
| Technologies      | Any browser                                                                                                                                                                                                   |                                                                                                                                                                                                             |

### Shop server A (server-a)

|                   | English                                                                                                                                                                                                                                                                 | සිංහල                                                                                                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Web server                                                                                                                                                                                                                                                              | Web server                                                                                                                                                                                                                                       |
| Simple summary    | The first desk, where you’re served.                                                                                                                                                                                                                                    | ඔයාට උදව් කරන පළවෙනි desk එක.                                                                                                                                                                                                                      |
| Like in real life | Like two desks at the same play centre.                                                                                                                                                                                                                                 | එකම play centre එකේ desks දෙකක් වගේ.                                                                                                                                                                                                              |
| What it does      | Looks at the number on your sticker; Looks up who you are, and helps you                                                                                                                                                                                                | ඔයාගේ sticker එකේ අංකය බලනවා; ඔයා කවුද කියලා හොයලා උදව් කරනවා                                                                                                                                                                                       |
| Talks to          | Ana’s browser; Session store; Users DB                                                                                                                                                                                                                                  | Ana’s browser; Session store; Users DB                                                                                                                                                                                                           |
| Technical summary | One of two copies of the same web server. Each reads the cookie, looks the session up and answers.                                                                                                                                                                      | එකම web server එකේ copies දෙකෙන් එකක්. දෙකම cookie එක කියවලා, session එක හොයලා, උත්තර දෙනවා.                                                                                                                                                         |
| How it works      | It takes the session id from the Cookie header and asks the session store for that record. If there is one, the request belongs to that user; if not, the visitor has to sign in. Because neither copy keeps sessions in its own memory, either can answer any request. | ඒක Cookie header එකෙන් session id එක අරගෙන, ඒ record එක session store එකෙන් ඉල්ලනවා. එකක් තියෙනවා නම් request එක ඒ user ගේ; නැත්නම් sign in වෙන්න වෙනවා. Copies දෙකම sessions තමන්ගේ memory එකේ තියාගන්නේ නැති නිසා, ඕනම එකකට ඕනම request එකකට උත්තර දෙන්න පුළුවන්. |
| Responsibilities  | Check the password once, at sign-in; Create, renew and delete sessions; Look up the session on each request                                                                                                                                                             | Sign in වෙද්දී එක පාරක් password එක check කරනවා; Sessions හදනවා, අලුත් කරනවා, මකනවා; හැම request එකකදීම session එක හොයනවා                                                                                                                              |
| Inputs            | Requests, with or without a cookie; Session records                                                                                                                                                                                                                     | Cookie එකක් එක්ක හෝ නැතුව එන requests; Session records                                                                                                                                                                                              |
| Outputs           | Pages; Set-Cookie headers; Redirects to the sign-in page                                                                                                                                                                                                                | Pages; Set-Cookie headers; Sign-in page එකට redirects                                                                                                                                                                                            |
| Examples          | password ✓; 8f3a = Ana ✓                                                                                                                                                                                                                                                | password ✓; 8f3a = Ana ✓                                                                                                                                                                                                                         |
| Advantages        | Any copy can be added, restarted or removed                                                                                                                                                                                                                             | ඕනම copy එකක් එකතු කරන්න, restart කරන්න, අයින් කරන්න පුළුවන්                                                                                                                                                                                               |
| Limitations       | Needs a lookup on every request                                                                                                                                                                                                                                         | හැම request එකකටම lookup එකක් ඕනේ                                                                                                                                                                                                                 |
| Technologies      | Express with express-session, Spring Session, Django, Rails, ASP.NET Core                                                                                                                                                                                               |                                                                                                                                                                                                                                                  |

### Shop server B (server-b)

|                   | English                                                                                                                                                                                                                                                                 | සිංහල                                                                                                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Web server                                                                                                                                                                                                                                                              | Web server                                                                                                                                                                                                                                       |
| Simple summary    | The second desk, for when it gets busy.                                                                                                                                                                                                                                 | සෙනඟ වැඩි වෙලාවට දෙවෙනි desk එක.                                                                                                                                                                                                                   |
| Like in real life | Like two desks at the same play centre.                                                                                                                                                                                                                                 | එකම play centre එකේ desks දෙකක් වගේ.                                                                                                                                                                                                              |
| What it does      | Looks at the number on your sticker; Looks up who you are, and helps you                                                                                                                                                                                                | ඔයාගේ sticker එකේ අංකය බලනවා; ඔයා කවුද කියලා හොයලා උදව් කරනවා                                                                                                                                                                                       |
| Talks to          | Ana’s browser; Session store                                                                                                                                                                                                                                            | Ana’s browser; Session store                                                                                                                                                                                                                     |
| Technical summary | One of two copies of the same web server. Each reads the cookie, looks the session up and answers.                                                                                                                                                                      | එකම web server එකේ copies දෙකෙන් එකක්. දෙකම cookie එක කියවලා, session එක හොයලා, උත්තර දෙනවා.                                                                                                                                                         |
| How it works      | It takes the session id from the Cookie header and asks the session store for that record. If there is one, the request belongs to that user; if not, the visitor has to sign in. Because neither copy keeps sessions in its own memory, either can answer any request. | ඒක Cookie header එකෙන් session id එක අරගෙන, ඒ record එක session store එකෙන් ඉල්ලනවා. එකක් තියෙනවා නම් request එක ඒ user ගේ; නැත්නම් sign in වෙන්න වෙනවා. Copies දෙකම sessions තමන්ගේ memory එකේ තියාගන්නේ නැති නිසා, ඕනම එකකට ඕනම request එකකට උත්තර දෙන්න පුළුවන්. |
| Responsibilities  | Check the password once, at sign-in; Create, renew and delete sessions; Look up the session on each request                                                                                                                                                             | Sign in වෙද්දී එක පාරක් password එක check කරනවා; Sessions හදනවා, අලුත් කරනවා, මකනවා; හැම request එකකදීම session එක හොයනවා                                                                                                                              |
| Inputs            | Requests, with or without a cookie; Session records                                                                                                                                                                                                                     | Cookie එකක් එක්ක හෝ නැතුව එන requests; Session records                                                                                                                                                                                              |
| Outputs           | Pages; Set-Cookie headers; Redirects to the sign-in page                                                                                                                                                                                                                | Pages; Set-Cookie headers; Sign-in page එකට redirects                                                                                                                                                                                            |
| Examples          | password ✓; 8f3a = Ana ✓                                                                                                                                                                                                                                                | password ✓; 8f3a = Ana ✓                                                                                                                                                                                                                         |
| Advantages        | Any copy can be added, restarted or removed                                                                                                                                                                                                                             | ඕනම copy එකක් එකතු කරන්න, restart කරන්න, අයින් කරන්න පුළුවන්                                                                                                                                                                                               |
| Limitations       | Needs a lookup on every request                                                                                                                                                                                                                                         | හැම request එකකටම lookup එකක් ඕනේ                                                                                                                                                                                                                 |
| Technologies      | Express with express-session, Spring Session, Django, Rails, ASP.NET Core                                                                                                                                                                                               |                                                                                                                                                                                                                                                  |

### Session store (store)

|                   | English                                                                                                                                                                                                                   | සිංහල                                                                                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache                                                                                                                                                                                                                     | Cache                                                                                                                                                                                                            |
| Simple summary    | The notebook that says whose sticker is whose.                                                                                                                                                                            | කොයි sticker එක කාගේද කියලා තියෙන පොත.                                                                                                                                                                              |
| Like in real life | Like the list at a coat check, with a name next to each number.                                                                                                                                                           | හැම අංකයක් ළඟම නමක් තියෙන, බෑග් counter එකේ list එක වගේ.                                                                                                                                                             |
| What it does      | Remembers which number is who; Crosses numbers out when people go home                                                                                                                                                    | කොයි අංකය කවුද කියලා මතක තියාගන්නවා; ගෙදර යද්දී අංකය කපනවා                                                                                                                                                              |
| Talks to          | Shop server A; Shop server B                                                                                                                                                                                              | Shop server A; Shop server B                                                                                                                                                                                     |
| Technical summary | A shared, fast store of sessions, keyed by id, with an expiry on each.                                                                                                                                                    | Id එකෙන් හොයන, හැම එකකටම expiry එකක් තියෙන, share කරන ඉක්මන් session store එකක්.                                                                                                                                       |
| How it works      | Each session is one record: the id is the key, and the value says which user it is and since when. Every use pushes the idle expiry back; a record that expires or is deleted ends that session at once, on every server. | හැම session එකක්ම එක record එකක්: key එක id එක, value එකේ user කවුද, කවද්ද ඉඳන්ද කියලා තියෙනවා. පාවිච්චි කරන හැම පාරම idle expiry එක පස්සට යනවා; record එකක් expire වුණොත් හෝ මැකුවොත් ඒ session එක හැම server එකකම එවෙලේම ඉවරයි. |
| Responsibilities  | Find a session quickly; Expire idle sessions; Delete sessions on request                                                                                                                                                  | Session එකක් ඉක්මනට හොයනවා; පාවිච්චි නොකරන sessions expire කරනවා; කිව්වම sessions මකනවා                                                                                                                                 |
| Inputs            | Session ids; New and updated sessions                                                                                                                                                                                     | Session ids; අලුත් සහ update කරපු sessions                                                                                                                                                                          |
| Outputs           | The session’s data, or nothing                                                                                                                                                                                            | Session එකේ data, නැත්නම් මුකුත් නැහැ                                                                                                                                                                                 |
| Examples          | 8f3a → Ana; 8f3a deleted                                                                                                                                                                                                  | 8f3a → Ana; 8f3a මැකුවා                                                                                                                                                                                           |
| Advantages        | One delete signs someone out everywhere                                                                                                                                                                                   | එක පාරක් මැකුවම හැම server එකකින්ම sign out                                                                                                                                                                          |
| Limitations       | If it’s down, nobody is signed in                                                                                                                                                                                         | ඒක වැටුණොත් කවුරුත් sign in වෙලා නැහැ                                                                                                                                                                                 |
| Technologies      | Redis, Memcached, A database table                                                                                                                                                                                        |                                                                                                                                                                                                                  |

### Users DB (users)

|                   | English                                                                                                                                                                  | සිංහල                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                                 | Database                                                                                                                                                       |
| Simple summary    | The list of people and their secret words.                                                                                                                               | අයගේ නමුයි රහස් වචනයි තියෙන list එක.                                                                                                                                |
| Like in real life | Like a club’s membership book.                                                                                                                                           | Club එකක සාමාජික පොත වගේ.                                                                                                                                       |
| What it does      | Knows everyone who has joined; Helps check the secret word                                                                                                               | බැඳුණ හැමෝම දන්නවා; රහස් වචනේ check කරන්න උදව් කරනවා                                                                                                                |
| Talks to          | Shop server A                                                                                                                                                            | Shop server A                                                                                                                                                  |
| Technical summary | Accounts and password hashes; only needed at sign-in.                                                                                                                    | Accounts සහ password hashes; ඕන වෙන්නේ sign in වෙද්දී විතරයි.                                                                                                       |
| How it works      | The server finds the account by email and checks the password against the stored hash. After that, the session says who the user is, so the password isn’t needed again. | Server එක email එකෙන් account එක හොයලා, password එක store කරපු hash එකත් එක්ක check කරනවා. ඊට පස්සේ user කවුද කියලා session එක කියනවා, ඒ නිසා password එක ආයෙ ඕනේ නැහැ. |
| Responsibilities  | Keep the accounts; Keep a hash of each password, never the password                                                                                                      | Accounts තියාගන්නවා; Password එක නෙවෙයි, හැම password එකකම hash එකක් තියාගන්නවා                                                                                      |
| Inputs            | An email address                                                                                                                                                         | Email address එකක්                                                                                                                                              |
| Outputs           | The account and its password hash                                                                                                                                        | Account එකයි ඒකේ password hash එකයි                                                                                                                              |
| Examples          | user 7                                                                                                                                                                   | user 7                                                                                                                                                         |
| Advantages        | Not needed to recognise a signed-in user                                                                                                                                 | Sign in වුණ user කෙනෙක්ව අඳුනගන්න ඕනේ නැහැ                                                                                                                         |
| Limitations       | Slow hashes are good for safety, but too slow for every request                                                                                                          | හෙමින් යන hashes ආරක්ෂාවට හොඳයි, හැබැයි හැම request එකකටම කරන්න හෙමින් වැඩියි                                                                                            |
| Technologies      | PostgreSQL, MySQL, Argon2 or bcrypt for the hashes                                                                                                                       |                                                                                                                                                                |

### Attacker (attacker)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Attacker                                                                                                                                                                        | Attacker                                                                                                                                          |
| Simple summary    | Someone who wants to pretend to be you.                                                                                                                                         | ඔයා වගේ රඟපාන්න හදන කෙනෙක්.                                                                                                                         |
| Like in real life | Like a person wearing a copy of your sticker.                                                                                                                                   | ඔයාගේ sticker එකේ copy එකක් අලවගත්තු කෙනෙක් වගේ.                                                                                                      |
| What it does      | Tries to find out your number; Shows it at the desk, as if it were theirs                                                                                                       | ඔයාගේ අංකය හොයාගන්න හදනවා; තමන්ගේ එකක් වගේ desk එකට පෙන්නනවා                                                                                          |
| Talks to          | Ana’s browser; Shop server B                                                                                                                                                    | Ana’s browser; Shop server B                                                                                                                      |
| Technical summary | Tries to know a valid session id, by planting it or copying it.                                                                                                                 | හොරෙන් දීලා හෝ copy කරලා, වැඩ කරන session id එකක් දැනගන්න හදනවා.                                                                                      |
| How it works      | A session id works for whoever sends it. So the attacker doesn’t need the password: it’s enough to know an id that the server links to Ana, for as long as the server keeps it. | Session id එකක් යවන ඕනම කෙනෙක්ට ඒක වැඩ. ඒ නිසා attacker ට password එක ඕනේ නැහැ: server එක Ana ට සම්බන්ධ කරන id එකක් දන්නවා නම්, server එක ඒක තියාගන්නකම් ඇති. |
| Responsibilities  | Get hold of a session id; Use it before it ends                                                                                                                                 | Session id එකක් හොයාගන්නවා; ඒක ඉවර වෙන්න කලින් පාවිච්චි කරනවා                                                                                             |
| Inputs            | A planted or copied session id                                                                                                                                                  | හොරෙන් දීපු හෝ copy කරපු session id එකක්                                                                                                               |
| Outputs           | Requests that look like Ana’s                                                                                                                                                   | Ana ගේ වගේ පේන requests                                                                                                                           |
| Examples          | copied: 8f3a; 2c71 = Ana · 200 OK                                                                                                                                               | copy කළා: 8f3a; 2c71 = Ana · 200 OK                                                                                                               |
| Advantages        | None: it’s here to show what the protections stop                                                                                                                               | කිසිවක් නැහැ: ආරක්ෂාවන් නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ                                                                                                     |
| Limitations       | Gets nothing once the id is renewed or deleted on the server                                                                                                                    | Server එකේ id එක අලුත් කළාම හෝ මැකුවම මුකුත් ලැබෙන්නේ නැහැ                                                                                               |
| Technologies      | Anything that can send HTTP requests                                                                                                                                            |                                                                                                                                                   |

## Words to know

| Term                | English                                                                         | සිංහල                                                                       |
| ------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Stateless           | Each request stands on its own: nothing is remembered from the one before.      | හැම request එකක්ම තනියම තියෙන එකක්: කලින් එකෙන් මුකුත් මතක නැහැ.                     |
| Session             | What a website remembers about you from one request to the next.                | එක request එකක ඉඳන් ඊළඟ එකට website එකක් ඔයා ගැන මතක තියාගන්න දේ.              |
| Session ID          | A long random number that stands for one session.                               | එක session එකක් වෙනුවෙන් තියෙන දිග random අංකයක්.                                |
| Cookie              | A small piece of text a site gives the browser, which sends it back each time.  | Site එකක් browser එකට දෙන පොඩි text කෑල්ලක්; browser එක හැම පාරම ඒක ආපහු යවනවා. |
| Session lookup      | Finding out whose session an id belongs to, on each request.                    | හැම request එකකදීම id එක කාගේ session එකටද අයිති කියලා හොයන එක.                |
| Ambient authority   | Rights that go along with a request by themselves, whoever caused it.           | Request එක කවුරු යැව්වත්, ඒත් එක්ක ඉබේම යන අයිතිවාසිකම්.                             |
| Session store       | The place, shared by all servers, where sessions are kept.                      | Servers ඔක්කොම share කරන, sessions තියාගන්න තැන.                              |
| Sticky session      | Sending the same user to the same server every time.                            | එකම user ව හැම පාරම එකම server එකට යවන එක.                                 |
| Server-side session | A session whose data is kept on the server; the cookie holds only its id.       | Data server එකේ තියෙන session එකක්; cookie එකේ තියෙන්නේ id එක විතරයි.            |
| Client-side session | A session whose data is inside the cookie, signed so it can’t be changed.       | Data cookie එක ඇතුළේම තියෙන session එකක්; වෙනස් කරන්න බැරි වෙන්න sign කරලා.       |
| Session fixation    | An attack: making someone sign in with a session id the attacker already knows. | Attacker දැනටමත් දන්න session id එකකින් කෙනෙක්ව sign in කරවන attack එකක්.        |
| Session renewal     | Replacing the session id with a new one, above all at sign-in.                  | Session id එක අලුත් එකකට මාරු කරන එක, විශේෂයෙන්ම sign in වෙද්දී.                  |
| Idle timeout        | Ending a session when it hasn’t been used for a while.                          | ටික වෙලාවක් පාවිච්චි නොකළොත් session එකක් ඉවර කරන එක.                             |
| Overall timeout     | Ending a session a set time after signing in, however much it’s used.           | කොච්චර පාවිච්චි කළත්, sign in වෙලා නියමිත කාලයකට පස්සේ session එක ඉවර කරන එක.      |

## Message captions

| Message        | English                                       | සිංහල                                     |
| -------------- | --------------------------------------------- | ---------------------------------------- |
| cart-request   | GET /cart, with no cookie                     | GET /cart, cookie එකක් නැතුව               |
| please-sign-in | 302: please sign in                           | 302: sign in වෙන්න                        |
| login          | POST /login, with the password                | POST /login, password එක එක්ක             |
| find-user      | Find Ana’s account                            | Ana ගේ account එක හොයනවා                 |
| user-row       | Found: user 7 and the password hash           | හම්බවුණා: user 7 සහ password hash එක       |
| save-session   | Save the session: 8f3a is user 7              | Session එක save කරනවා: 8f3a කියන්නේ user 7 |
| login-ok       | Signed in, with the cookie 8f3a               | Sign in වුණා, cookie 8f3a එක්ක             |
| orders-cookie  | GET /orders, with the cookie 8f3a             | GET /orders, cookie 8f3a එක්ක             |
| find-session   | Whose session is 8f3a?                        | 8f3a කාගේ session එකද?                   |
| session-row    | Found: user 7                                 | හම්බවුණා: user 7                           |
| orders-200     | The orders page                               | Orders page එක                           |
| signed-cookie  | Signed in, with a signed cookie               | Sign in වුණා, sign කරපු cookie එකක් එක්ක     |
| orders-signed  | GET /orders, with the signed cookie           | GET /orders, sign කරපු cookie එක එක්ක      |
| orders-token   | GET /orders, with a token                     | GET /orders, token එකක් එක්ක               |
| login-guest    | POST /login, with the guest cookie 2c71       | POST /login, guest cookie 2c71 එක්ක       |
| renew-session  | Delete 2c71, save 8f3a                        | 2c71 මකනවා, 8f3a save කරනවා              |
| logout         | POST /logout                                  | POST /logout                             |
| delete-session | Delete the session 8f3a                       | Session 8f3a මකනවා                       |
| logout-ok      | Signed out: forget the cookie                 | Sign out වුණා: cookie එක අමතක කරන්න        |
| orders-old     | GET /orders, with the old cookie put back     | GET /orders, ආයෙත් දාපු පරණ cookie එක එක්ක  |
| no-session     | Nothing found                                 | මුකුත් හම්බවුණේ නැහැ                          |
| home-request   | GET /, from the attacker                      | GET /, attacker ගෙන්                      |
| guest-cookie   | A guest session: 2c71                         | Guest session එකක්: 2c71                  |
| planted-link   | A link with the attacker’s session id         | Attacker ගේ session id එක තියෙන link එකක්  |
| login-planted  | POST /login, with the planted id 2c71         | POST /login, හොරෙන් දීපු 2c71 එක්ක           |
| keep-id        | Keep 2c71: it’s user 7 now                    | 2c71 ම තියාගන්නවා: දැන් ඒක user 7           |
| login-kept     | Signed in, still as 2c71                      | Sign in වුණා, තාම 2c71                    |
| orders-planted | GET /orders, from the attacker, with 2c71     | GET /orders, attacker ගෙන්, 2c71 එක්ක      |
| find-planted   | Whose session is 2c71?                        | 2c71 කාගේ session එකද?                   |
| copied         | A copy of the cookie                          | Cookie එකේ copy එකක්                      |
| orders-copied  | GET /orders, from the attacker, with the copy | GET /orders, attacker ගෙන්, copy එක එක්ක   |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                    | සිංහල                      |
| ------------- | -------------------------- | ------------------------- |
| who           | who are you?               | ඔයා කවුද?                  |
| who-again     | who are you, again?        | ආයෙත්, ඔයා කවුද?            |
| password      | password ✓                 | password ✓                |
| saved         | 8f3a → Ana                 | 8f3a → Ana                |
| cookie        | cookie: 8f3a               | cookie: 8f3a              |
| by-itself     | sent by itself             | ඉබේම යනවා                 |
| found         | 8f3a = Ana ✓               | 8f3a = Ana ✓              |
| only-here     | 8f3a: only here            | 8f3a: මෙතන විතරයි           |
| unknown       | 8f3a? don’t know           | 8f3a? දන්නේ නැහැ           |
| signed        | signed: user 7             | sign කළා: user 7          |
| signature     | signature ✓ · no lookup    | signature ✓ · lookup නැහැ |
| nothing       | nothing to cancel          | cancel කරන්න දෙයක් නැහැ     |
| looked-up     | session: looked up         | session: හොයලා බැලුවා      |
| can-cancel    | can cancel at once         | එවෙලේම cancel කරන්න පුළුවන්   |
| token         | token: checked here        | token: මෙතනම බැලුවා        |
| guest         | guest: 2c71                | guest: 2c71               |
| renewed       | 2c71 deleted · 8f3a = Ana  | 2c71 මැකුවා · 8f3a = Ana   |
| limits        | 30 min idle · 24 h at most | නිකන් මි. 30 · උපරිම පැ. 24   |
| deleted       | 8f3a deleted               | 8f3a මැකුවා                |
| signed-out    | signed out                 | sign out වුණා              |
| became-ana    | 2c71 → Ana                 | 2c71 → Ana                |
| planted-works | 2c71 = Ana · 200 OK        | 2c71 = Ana · 200 OK       |
| copied        | copied: 8f3a               | copy කළා: 8f3a            |
| still-ana     | 8f3a → still Ana           | 8f3a → තාම Ana            |
| copy-works    | 8f3a = Ana · 200 OK        | 8f3a = Ana · 200 OK       |
