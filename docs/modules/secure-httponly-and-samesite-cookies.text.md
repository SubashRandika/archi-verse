# Secure, HttpOnly and SameSite Cookies module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/secure-httponly-and-samesite-cookies/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [secure-httponly-and-samesite-cookies.md](secure-httponly-and-samesite-cookies.md).

---

## Main path

## Keeping it secret · රහසක් විදිහට තියාගන්නවා

### 1. A cookie with no rules · නීති නැති cookie එකක්

**Watch:** Three things go wrong, one after the other. On café Wi-Fi without HTTPS, the cookie is overheard (“overheard: 8f3a”). A bad script in the page reads it and sends it away (“read: 8f3a”). And another site makes the browser send a request, which brings the cookie along (“sent for someone else”).

**බලන්න:** වැරදි තුනක් එකක් පස්සේ එකක් වෙනවා. HTTPS නැති café Wi-Fi එකේදී cookie එක කවුරුහරි අහගන්නවා (“අහගත්තා: 8f3a”). Page එකේ නරක script එකක් ඒක කියවලා එළියට යවනවා (“කියෙව්වා: 8f3a”). තව site එකක් browser එකෙන් request එකක් යවනවා, cookie එකත් ඒත් එක්ක යනවා (“වෙන කෙනෙක් වෙනුවෙන් ආවා”).

#### Beginner

**In simple words**

Remember the sticker with your number, from the play centre? It has no rules yet. People can peek at it on the way. A naughty child can read it. And someone can push you to the desk, so that the lady does what they want, because she sees your sticker.

**Like in real life**

A house key with your address written on it.

**සරලව කිව්වොත්**

Play centre එකේ ඔයාගේ අංකය තියෙන sticker එක මතකද? ඒකට තාම නීති නැහැ. යන ගමන් අයට හොරෙන් බලන්න පුළුවන්. දඟ ළමයෙක්ට කියවන්න පුළුවන්. කවුරුහරි ඔයාව desk එකට තල්ලු කළොත්, sticker එක දැකලා aunty එයාට ඕන දේ කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර address එක ලියලා තියෙන යතුරක් වගේ.

#### Advanced

**How it works**

- **A cookie is as good as a password:** while the session lasts, whoever sends it is Ana.
- **Without rules it travels widely:** over plain HTTP too, readable by any script on the page, and, in browsers that don’t apply Lax by default, with requests that other sites cause.
- **Three attributes answer three dangers:** Secure (overheard), HttpOnly (read by a script) and SameSite (sent because of another site). They’re independent, so you need all three.

**Example**

_A cookie with nothing but a value_

```http
HTTP/1.1 303 See Other
Location: /cart
Set-Cookie: id=8f3a…
```

**මෙය වැඩ කරන හැටි**

- **Cookie එකක් password එකක් වගේමයි:** session එක තියෙනකම්, ඒක යවන ඕනම කෙනෙක් Ana.
- **නීති නැත්නම් හැමතැනම යනවා:** සාමාන්‍ය HTTP වලිනුත් යනවා, page එකේ ඕනම script එකකට කියවන්න පුළුවන්, Lax default විදිහට නොදාන browsers වල, වෙන sites නිසා යන requests එක්කත් යනවා.
- **අනතුරු තුනකට attributes තුනක්:** Secure (අහගන්න එක), HttpOnly (script එකක් කියවන එක), SameSite (වෙන site එකක් නිසා යන එක). එකින් එක වෙනස්, ඒ නිසා තුනම ඕනේ.

**උදාහරණය**

_Value එකක් විතරක් තියෙන cookie එකක්_

```http
HTTP/1.1 303 See Other
Location: /cart
Set-Cookie: id=8f3a…
```

_Words to know:_ Cookie attribute · _Message:_ GET /orders over plain HTTP, with the cookie

---

### 2. Secure · Secure

**Watch:** Ana follows an old http:// link on the café Wi-Fi. This time the browser keeps the cookie back (“http: cookie stays here”), so there’s nothing to overhear (“nothing to overhear”). The shop moves her to HTTPS. Now the cookie goes along, but the Wi-Fi can’t read it (“sees only scramble”).

**බලන්න:** Ana café Wi-Fi එකේදී පරණ http:// link එකක් click කරනවා. මේ පාර browser එක cookie එක තියාගන්නවා (“http: cookie එක මෙතනම”), ඒ නිසා අහගන්න දෙයක් නැහැ (“අහගන්න දෙයක් නැහැ”). Shop එක එයාව HTTPS වලට යවනවා. දැන් cookie එක යනවා, හැබැයි Wi-Fi එකට ඒක කියවන්න බැහැ (“පේන්නේ පටලැවිල්ලක්”).

#### Beginner

**In simple words**

Rule one: only show your sticker in the covered tunnel, where nobody can peek. If there’s no tunnel, keep your hand in your pocket.

**Like in real life**

A letter in a sealed envelope, not on a postcard.

**සරලව කිව්වොත්**

පළවෙනි නීතිය: කාටවත් හොරෙන් බලන්න බැරි, වහපු උමඟ ඇතුළේදී විතරක් sticker එක පෙන්නන්න. උමඟක් නැත්නම් අත සාක්කුවේ දාගන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Postcard එකක නෙවෙයි, අලවපු ලියුම් කවරයක යවන ලියුමක් වගේ.

#### Advanced

**How it works**

- **What it does:** the browser sends the cookie only over HTTPS (localhost usually counts as secure). That’s from 6265bis §4.1.2.5, the draft of the new cookie standard. An http: page can’t set such a cookie either.
- **An HTTPS-only site needs it too:** an attacker on the network can redirect any plain HTTP request to http://shop.example. Without Secure, the browser would add the cookie, even if your server doesn’t listen there (§8.3).
- **Add HSTS:** it tells the browser to use HTTPS for your site from the start.
- **What it doesn’t do:** it protects the cookie on its way, not in the browser. Scripts can still read it (step 3).

**Example**

_Only over HTTPS_

```
Set-Cookie: id=8f3a…; Secure

https://shop.example → sent
http://shop.example → not sent
```

**මෙය වැඩ කරන හැටි**

- **කරන දේ:** browser එක cookie එක යවන්නේ HTTPS වලින් විතරයි (localhost සාමාන්‍යයෙන් secure විදිහට ගන්නවා). මේක අලුත් cookie standard එකේ draft එක, 6265bis §4.1.2.5 වල තියෙන්නේ. http: page එකකට මේ වගේ cookie එකක් දාන්නත් බැහැ.
- **HTTPS විතරක් තියෙන site එකකටත් ඕනේ:** network එකේ ඉන්න attacker කෙනෙක්ට ඕනම සාමාන්‍ය HTTP request එකක් http://shop.example වලට හරවන්න පුළුවන්. Secure නැත්නම්, ඔයාගේ server එක එතන අහගෙන නැතත් browser එක cookie එක දානවා (§8.3).
- **HSTS ත් දාන්න:** ඒකෙන් ඔයාගේ site එකට මුල ඉඳන්ම HTTPS පාවිච්චි කරන්න කියලා browser එකට කියනවා.
- **නොකරන දේ:** cookie එක ආරක්ෂා වෙන්නේ යන ගමනේදී, browser එක ඇතුළේ නෙවෙයි. Scripts වලට තාම කියවන්න පුළුවන් (පියවර 3).

**උදාහරණය**

_HTTPS වලින් විතරයි_

```
Set-Cookie: id=8f3a…; Secure

https://shop.example → යනවා
http://shop.example → යන්නේ නැහැ
```

_Words to know:_ Secure cookie, Eavesdropper · _Message:_ GET /orders over plain HTTP, without the cookie

---

### 3. HttpOnly · HttpOnly

**Watch:** A bad script in the page tries to read the cookie, and finds nothing (“script reads: nothing”), so another site gets nothing (“got no cookie”). When Ana opens her orders, the cookie still goes along as usual (“8f3a = Ana ✓”).

**බලන්න:** Page එකේ නරක script එකක් cookie එක කියවන්න හදනවා, මුකුත් හම්බවෙන්නේ නැහැ (“script එකට පේන්නේ නැහැ”), ඒ නිසා වෙන site එකකට මුකුත් ලැබෙන්නේ නැහැ (“cookie එකක් ලැබුණේ නැහැ”). Ana orders බලද්දී cookie එක පුරුදු විදිහටම යනවා (“8f3a = Ana ✓”).

#### Beginner

**In simple words**

Rule two: your sticker goes in a sealed pocket that only the lady at the desk can open. You carry it everywhere, but you can’t look at it, and neither can a naughty child who plays with you.

**Like in real life**

The chip in a bank card: the machine can use it, but you can’t read what’s inside.

**සරලව කිව්වොත්**

දෙවෙනි නීතිය: sticker එක, desk එකේ aunty ට විතරක් අරින්න පුළුවන් වහපු සාක්කුවක දානවා. ඔයා ඒක හැමතැනම අරන් යනවා, හැබැයි ඔයාට බලන්න බැහැ, ඔයාත් එක්ක සෙල්ලම් කරන දඟ ළමයෙක්ටත් බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bank card එකේ chip එක වගේ: machine එකට පාවිච්චි කරන්න පුළුවන්, ඇතුළේ තියෙන දේ ඔයාට කියවන්න බැහැ.

#### Advanced

**How it works**

- **What it does:** the cookie is left out of document.cookie and other script APIs (6265bis §4.1.2.6). Scripts can’t read it, or overwrite it.
- **Your own code loses nothing:** the cookie still goes along with fetch() (MDN). To know who’s signed in, ask the server, for example GET /me.
- **Don’t keep the session id in localStorage:** any script on the page can read that, and there’s no HttpOnly for it (OWASP).
- **What it doesn’t do:** stop the script itself. It can still act as Ana while the page is open (scenario “The script that stayed”).

**Example**

_What a script can see_

```
// Set-Cookie: theme=dark
// Set-Cookie: id=8f3a…; HttpOnly

document.cookie
→ "theme=dark"
```

**මෙය වැඩ කරන හැටි**

- **කරන දේ:** cookie එක document.cookie එකෙනුයි අනිත් script APIs වලිනුයි අයින් කරනවා (6265bis §4.1.2.6). Scripts වලට ඒක කියවන්නවත් උඩින් ලියන්නවත් බැහැ.
- **ඔයාගේම code එකට පාඩුවක් නැහැ:** cookie එක fetch() එක්ක තාම යනවා (MDN). Sign in වෙලා ඉන්නේ කවුද කියලා දැනගන්න server එකෙන් අහන්න, උදාහරණයක් විදිහට GET /me.
- **Session id එක localStorage එකේ තියන්න එපා:** page එකේ ඕනම script එකකට ඒක කියවන්න පුළුවන්, ඒකට HttpOnly කියලා දෙයක් නැහැ (OWASP).
- **නොකරන දේ:** script එක නවත්තන එක. Page එක open වෙලා තියෙනකම් ඒකට තාම Ana විදිහට වැඩ කරන්න පුළුවන් (scenario “නැවතුණු script එක”).

**උදාහරණය**

_Script එකකට පේන දේ_

```
// Set-Cookie: theme=dark
// Set-Cookie: id=8f3a…; HttpOnly

document.cookie
→ "theme=dark"
```

_Words to know:_ HttpOnly cookie, Injected script · _Message:_ GET /orders, with the cookie

---

## When another site asks · වෙන site එකක් ඉල්ලද්දී

### 4. Same site or not? · එකම site එකද, නැද්ද?

**Watch:** The shop’s blog (“same site”) shows Ana a page with a picture from the shop. The browser fetches it, and the cookie goes along (“with the cookie”). Then another site shows the same picture (“not the same site”). This time there’s no cookie (“without the cookie”).

**බලන්න:** Shop එකේ blog එක (“එකම site එක”) shop එකේ පින්තූරයක් තියෙන page එකක් Ana ට පෙන්නනවා. Browser එක ඒක ගේනවා, cookie එකත් එක්ක යනවා (“cookie එකත් එක්ක”). ඊට පස්සේ වෙන site එකක් (“එකම site එක නෙවෙයි”) ඒ පින්තූරෙම පෙන්නනවා. මේ පාර cookie එකක් නැහැ (“cookie එක නැතුව”).

#### Beginner

**In simple words**

Rule three depends on who sent you. The shop and its blog are two rooms in the same play centre, so they count as family. The place across the road isn’t family, even if it looks nice.

**Like in real life**

Two flats in one building share a front door. The house across the road doesn’t.

**සරලව කිව්වොත්**

තුන්වෙනි නීතිය තීරණය වෙන්නේ ඔයාව එව්වේ කවුද කියන එකෙන්. Shop එකයි blog එකයි එකම play centre එකේ කාමර දෙකක්, ඒ නිසා එකම පවුලේ. පාරෙන් එහා පැත්තේ තැන, ලස්සනට පෙනුණත්, පවුලේ නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම building එකේ ගෙවල් දෙකකට එක ඉස්සරහ දොරයි. පාරෙන් එහා ගෙදරට ඒක නෙවෙයි.

#### Advanced

**How it works**

- **A site is the scheme plus the registrable domain:** https and shop.example. Subdomains and ports don’t matter; http and https are different sites here (MDN).
- **The registrable domain:** the Public Suffix List decides: it’s a suffix on that list plus one label. github.io is on it, so ana.github.io and ben.github.io are different sites.
- **Not the same as an origin:** that also includes the full host and the port. The blog is the same site as the shop, but another origin.
- **What counts is who caused the request:** the browser compares its target with the page in the address bar, and with every frame in between (6265bis §5.2).
- **SameSite doesn’t protect you from your own subdomains:** if the blog is hacked, its requests are same-site.

**Example**

_The same site as https://shop.example?_

```
✓ https://blog.shop.example
✓ https://shop.example:8443
✗ http://shop.example
✗ https://other.example
```

**මෙය වැඩ කරන හැටි**

- **Site එකක් කියන්නේ scheme එකයි registrable domain එකයි:** https සහ shop.example. Subdomains සහ ports වැදගත් නැහැ; මෙතනදී http සහ https කියන්නේ sites දෙකක් (MDN).
- **Registrable domain එක:** තීරණය කරන්නේ Public Suffix List එක: ඒ list එකේ suffix එකකුයි තව එක කෑල්ලකුයි. github.io ඒකේ තියෙනවා, ඒ නිසා ana.github.io සහ ben.github.io sites දෙකක්.
- **Origin එකක් නෙවෙයි:** ඒකට සම්පූර්ණ host එකයි port එකයිත් අයිතියි. Blog එක shop එකේම site එක, හැබැයි වෙන origin එකක්.
- **වැදගත් වෙන්නේ request එකට හේතුව කවුද කියන එක:** browser එක ඒක යන තැන, address bar එකේ page එකත් එක්කයි, අතරමැද හැම frame එකකුත් එක්කයි බලනවා (6265bis §5.2).
- **SameSite ඔයාගේම subdomains වලින් ආරක්ෂා කරන්නේ නැහැ:** blog එක hack වුණොත්, ඒකේ requests same-site.

**උදාහරණය**

*https://shop.example එක්ක එකම site එකද?*

```
✓ https://blog.shop.example
✓ https://shop.example:8443
✗ http://shop.example
✗ https://other.example
```

_Words to know:_ Site, Registrable domain, SameSite cookie · _Message:_ GET the picture, without the cookie

---

### 5. Strict · Strict

**Watch:** A friendly site has a link to Ana’s order, and she clicks it. The browser keeps the cookie back (“Strict: cookie stays here”), so the shop doesn’t know her (“who are you?”). Then she clicks something inside the shop. The cookie goes along, and she’s signed in after all (“8f3a = Ana ✓”).

**බලන්න:** හොඳ site එකක Ana ගේ order එකට link එකක් තියෙනවා, එයා ඒක click කරනවා. Browser එක cookie එක තියාගන්නවා (“Strict: cookie එක මෙතනම”), ඒ නිසා shop එක එයාව අඳුනන්නේ නැහැ (“ඔයා කවුද?”). ඊට පස්සේ shop එක ඇතුළේ දෙයක් click කරනවා. Cookie එක යනවා, එයා sign in වෙලාමයි (“8f3a = Ana ✓”).

#### Beginner

**In simple words**

The strictest rule: if anyone from outside sends you, keep your hand in your pocket. Even if it’s a nice friend who only said: “Look, over there!” So the lady asks who you are. Walk in by yourself, and it works.

**Like in real life**

A doorman who turns away everyone who was sent by someone else, even by your best friend.

**සරලව කිව්වොත්**

තදම නීතිය: එළියේ කවුරුහරි ඔයාව එව්වොත්, අත සාක්කුවෙන් ගන්න එපා. “අර බලන්න!” කියලා විතරක් කියපු හොඳ යාළුවෙක් වුණත්. ඒ නිසා aunty ඔයා කවුද කියලා අහනවා. තනියම ඇතුළට ගියාම වැඩ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වෙන කෙනෙක් එවපු හැමෝම, හොඳම යාළුවා එව්වත්, ආපහු හරවන doorman කෙනෙක් වගේ.

#### Advanced

**How it works**

- **SameSite=Strict:** the cookie is sent only with same-site requests. Links from search results, webmail and chat apps on the web arrive without it.
- **It only looks like a sign-out:** typing the address, a bookmark or the next click inside the shop brings the cookie.
- **Who recommends it?** OWASP prefers Strict for session cookies; MDN calls Lax a reasonable default. Strict suits sites that people don’t reach through links, such as banks and admin tools.
- **Or use two cookies (6265bis §8.8.2):** a Lax one to look around, and a Strict one that’s needed to change something.

**Example**

_When Strict sends the cookie_

```
SameSite=Strict

inside the shop → sent
typed or bookmarked → sent
link on another site → not sent
form on another site → not sent
```

**මෙය වැඩ කරන හැටි**

- **SameSite=Strict:** cookie එක යවන්නේ same-site requests එක්ක විතරයි. Search results, webmail, web එකේ chat apps වල links එන්නේ ඒක නැතුව.
- **ඒක sign out වුණා වගේ පේනවා විතරයි:** address එක type කළත්, bookmark එකකින් ගියත්, shop එක ඇතුළේ ඊළඟ click එකෙනුත් cookie එක එනවා.
- **නිර්දේශ කරන්නේ කවුද?** Session cookies වලට OWASP කැමති Strict වලට; MDN කියන්නේ Lax සාධාරණ default එකක් කියලා. Links වලින් අය එන්නේ නැති, banks සහ admin tools වගේ sites වලට Strict හොඳයි.
- **නැත්නම් cookies දෙකක් (6265bis §8.8.2):** වටේ බලන්න Lax එකක්, දෙයක් වෙනස් කරන්න ඕන වෙන Strict එකක්.

**උදාහරණය**

_Strict, cookie එක යවන වෙලාවල්_

```
SameSite=Strict

shop එක ඇතුළේ → යනවා
type කළා / bookmark → යනවා
වෙන site එකක link → යන්නේ නැහැ
වෙන site එකක form → යන්නේ නැහැ
```

_Words to know:_ Cross-site request · _Message:_ GET the order, without the cookie

---

### 6. Lax · Lax

**Watch:** The same friendly link again. This time the cookie goes along, and Ana sees her order (“link: with the cookie”). Then a bad site has a hidden form that tries to change her email address. The browser keeps the cookie back (“form: without the cookie”), and the shop refuses.

**බලන්න:** ආයෙත් ඒ හොඳ link එකම. මේ පාර cookie එක යනවා, Ana order එක දකිනවා (“link: cookie එකත් එක්ක”). ඊට පස්සේ නරක site එකක, එයාගේ email address එක මාරු කරන්න හදන හැංගුණු form එකක් තියෙනවා. Browser එක cookie එක තියාගන්නවා (“form: cookie එක නැතුව”), shop එක ඒක ප්‍රතික්ෂේප කරනවා.

#### Beginner

**In simple words**

A friendlier rule: if someone outside just points the way, you may show your sticker and look around. But if they give you a note to hand in, keep your hand in your pocket.

**Like in real life**

You open the door to see who’s there, but you don’t sign anything a stranger brings.

**සරලව කිව්වොත්**

ටිකක් හිතවත් නීතියක්: එළියේ කෙනෙක් පාර පෙන්නුවා විතරක් නම්, sticker එක පෙන්නලා වටේ බලන්න පුළුවන්. හැබැයි එයාලා desk එකට දෙන්න කොළයක් දුන්නොත්, අත සාක්කුවෙන් ගන්න එපා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුද ආවේ කියලා බලන්න දොර අරිනවා, හැබැයි නාඳුනන කෙනෙක් ගේන කිසිම දෙයකට අත්සන් කරන්නේ නැහැ වගේ.

#### Advanced

**How it works**

- **SameSite=Lax:** like Strict, with one exception. The cookie is also sent when Ana goes to the shop from another site (a top-level navigation) with a safe method such as GET (6265bis §5.6.7.1). Not with a POST, fetch(), an image or a frame.
- **A good everyday choice:** links work, and hidden forms don’t.
- **Write it down:** without SameSite, Chromium browsers use Lax, and others vary (MDN). And that default is weaker: for two minutes, a new cookie is also sent with a POST.
- **It isn’t all of CSRF protection:** a GET that changes something is still open, and so are your own subdomains. Keep a CSRF token (OWASP; the CSRF module).

**Example**

_When Lax sends it, from another site_

```
SameSite=Lax

<a href> → sent
<form method=get> → sent
<form method=post> → not sent
fetch(), <img> → not sent
<iframe> → not sent
```

**මෙය වැඩ කරන හැටි**

- **SameSite=Lax:** Strict වගේමයි, එක වෙනසක් එක්ක. Ana වෙන site එකක ඉඳන් shop එකට යද්දීත් (top-level navigation එකක්), GET වගේ safe method එකකින් නම්, cookie එක යවනවා (6265bis §5.6.7.1). POST, fetch(), පින්තූර, frames එක්ක නැහැ.
- **හැමදාටම හොඳ තේරීමක්:** links වැඩ, හැංගුණු forms වැඩ නැහැ.
- **ලියලාම දාන්න:** SameSite නැත්නම් Chromium browsers Lax ගන්නවා, අනිත් ඒවා වෙනස් (MDN). ඒ default එක දුර්වලයි: අලුත් cookie එකක් විනාඩි දෙකක් යනකම් POST එක්කත් යවනවා.
- **CSRF ආරක්ෂාව මේක විතරක් නෙවෙයි:** දෙයක් වෙනස් කරන GET එකක් තාම අනතුරක්, ඔයාගේම subdomains ත් එහෙමයි. CSRF token එකක් තියාගන්න (OWASP; CSRF module එක).

**උදාහරණය**

_වෙන site එකක ඉඳන්, Lax යවන වෙලාවල්_

```
SameSite=Lax

<a href> → යනවා
<form method=get> → යනවා
<form method=post> → යන්නේ නැහැ
fetch(), <img> → යන්නේ නැහැ
<iframe> → යන්නේ නැහැ
```

_Words to know:_ Top-level navigation, Safe method · _Message:_ POST /account/email, without the cookie

---

## Where it belongs · අයිති තැන

### 7. None · None

**Watch:** The shop’s page has a chat box from another site, which has a cookie of its own. With Lax, the chat doesn’t recognise Ana (“chat: who are you?”). With None, it does (“None: hello again”). But another browser blocks such cookies (“blocked here”). Partitioned asks for a separate jar, for this shop only (“Partitioned: own jar”).

**බලන්න:** Shop එකේ page එකේ වෙන site එකක chat box එකක් තියෙනවා, ඒකට තමන්ගේම cookie එකක් තියෙනවා. Lax එක්ක, chat එක Ana ව අඳුනන්නේ නැහැ (“chat: ඔයා කවුද?”). None එක්ක, අඳුනනවා (“None: ආයෙත් hello”). හැබැයි තව browser එකක් මේ වගේ cookies block කරනවා (“මෙතන block”). Partitioned එකෙන් මේ shop එකට විතරක් වෙනම jar එකක් ඉල්ලනවා (“Partitioned: තමන්ගේම jar”).

#### Beginner

**In simple words**

There’s an ice-cream van in the play centre. It belongs to someone else, and has stickers of its own. They only work inside the play centre if their rule says “show me everywhere”. Some play centres don’t allow that, because the van could follow you from place to place.

**Like in real life**

A coffee stand inside a bookshop. Its loyalty card isn’t the bookshop’s.

**සරලව කිව්වොත්**

Play centre එකේ ice cream van එකක් තියෙනවා. ඒක වෙන කෙනෙක්ගේ, ඒකට තමන්ගේම stickers තියෙනවා. Play centre එක ඇතුළේ ඒවා වැඩ කරන්නේ “මාව හැමතැනම පෙන්නන්න” කියලා නීතියක් තිබුණොත් විතරයි. සමහර play centres ඒකට ඉඩ දෙන්නේ නැහැ, මොකද van එකට ඔයා යන යන තැන පස්සෙන් එන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පොත් කඩයක් ඇතුළේ කෝපි කඩයක් වගේ. ඒකේ loyalty card එක පොත් කඩේ එක නෙවෙයි.

#### Advanced

**How it works**

- **SameSite=None; Secure:** sent with every request, whoever caused it. Without Secure, the browser ignores the cookie (6265bis §5.7).
- **It’s for embedded things:** such as chat, payment or video frames. Never for your own session.
- **You can’t count on it:** these are third-party cookies. Firefox keeps a separate jar for each site and Safari has similar protections, both by default; Chrome blocks them only in Incognito or if the user asks (MDN, June 2026).
- **Partitioned (CHIPS):** this asks for a separate jar for each site the frame is on. The chat remembers Ana at this shop, but can’t follow her to the next.
- **If the embedded part is yours:** put it on a subdomain: then it’s the same site, and Lax is enough.

**Example**

_The chat’s cookie, not the shop’s_

```http
Set-Cookie: __Host-chat=5d20…;
  Secure; HttpOnly; Path=/;
  SameSite=None; Partitioned
```

**මෙය වැඩ කරන හැටි**

- **SameSite=None; Secure:** request එකට හේතුව කවුරු වුණත්, හැම එකක් එක්කම යවනවා. Secure නැත්නම් browser එක cookie එක ගණන් ගන්නේ නැහැ (6265bis §5.7).
- **මේක embed කරන දේවල් වලට:** chat, payment, video frames වගේ. ඔයාගේම session එකට කවදාවත් එපා.
- **විශ්වාස කරන්න බැහැ:** මේවා third-party cookies. Default විදිහටම Firefox හැම site එකකටම වෙනම jar එකක් තියාගන්නවා, Safari ටත් ඒ වගේ ආරක්ෂාවන් තියෙනවා; Chrome block කරන්නේ Incognito එකේදී, නැත්නම් user කිව්වොත් විතරයි (MDN, 2026 ජූනි).
- **Partitioned (CHIPS):** මේකෙන් frame එක තියෙන හැම site එකකටම වෙනම jar එකක් ඉල්ලනවා. Chat එකට මේ shop එකේදී Ana ව මතකයි, හැබැයි ඊළඟ එකට පස්සෙන් යන්න බැහැ.
- **Embed කරන කොටස ඔයාගේම නම්:** subdomain එකක දාන්න: එතකොට එකම site එක, Lax ඇති.

**උදාහරණය**

_Shop එකේ නෙවෙයි, chat එකේ cookie එක_

```http
Set-Cookie: __Host-chat=5d20…;
  Secure; HttpOnly; Path=/;
  SameSite=None; Partitioned
```

_Words to know:_ Third-party cookie, Partitioned cookie · _Message:_ The chat box calls home, with its cookie

---

### 8. One home only · එක ගෙදරයි

**Watch:** First, the cookie has Domain=shop.example. When Ana reads the blog, the blog gets it too (“gets 8f3a too”). Then the shop gives it a \_\_Host- name. Now the blog gets nothing (“no cookie”) and the shop does (“only here ✓”). The cookie finally has all its rules (“all rules on ✓”).

**බලන්න:** මුලින්ම cookie එකේ Domain=shop.example තියෙනවා. Ana blog එක කියවද්දී, blog එකටත් ඒක ලැබෙනවා (“8f3a මෙතනටත්”). ඊට පස්සේ shop එක ඒකට \_\_Host- නමක් දෙනවා. දැන් blog එකට මුකුත් නැහැ (“cookie එකක් නැහැ”), shop එකට ලැබෙනවා (“මෙතනට විතරයි ✓”). අන්තිමට cookie එකට නීති ඔක්කොම තියෙනවා (“නීති ඔක්කොම ✓”).

#### Beginner

**In simple words**

The last rule: your sticker works at one desk only, not in every room of the building. Now it has all its rules: only in the tunnel, only in the sealed pocket, not when strangers send you, and only at this desk.

**Like in real life**

A key that opens your flat, and not the whole building.

**සරලව කිව්වොත්**

අන්තිම නීතිය: ඔයාගේ sticker එක වැඩ කරන්නේ එක desk එකක විතරයි, building එකේ හැම කාමරේම නෙවෙයි. දැන් නීති ඔක්කොම තියෙනවා: උමඟේදී විතරයි, වහපු සාක්කුවේ විතරයි, නාඳුනන අය එව්වොත් නැහැ, මේ desk එකට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුළු building එකම නෙවෙයි, ඔයාගේ ගෙදර විතරක් අරින යතුරක් වගේ.

#### Advanced

**How it works**

- **Domain makes it wider:** leave it out, and only the exact host gets the cookie. With Domain=shop.example, every subdomain gets it (6265bis §4.1.2.3).
- **Subdomains can also write:** the blog may set a cookie for shop.example, and the shop can’t tell whose it is (§8.6). That’s one way to plant a session id (the Session and Cookie Authentication module).
- **\_\_Host- in the name stops both:** the browser accepts such a cookie only with Secure, with Path=/, and without Domain (§4.1.3.2).
- **Path isn’t protection:** pages on other paths can get around it (§8.5).
- **The whole line is below:** it doesn’t replace preventing XSS, a CSRF token, or ending sessions on the server.

**Example**

_The whole recipe_

```http
Set-Cookie: __Host-id=8f3a…;
  Secure; HttpOnly;
  SameSite=Lax; Path=/
```

**මෙය වැඩ කරන හැටි**

- **Domain එකෙන් පුළුල් වෙනවා:** ඒක නොදැම්මොත් cookie එක ලැබෙන්නේ හරියටම ඒ host එකට විතරයි. Domain=shop.example දැම්මොත් හැම subdomain එකකටම ලැබෙනවා (6265bis §4.1.2.3).
- **Subdomains වලට ලියන්නත් පුළුවන්:** blog එකට shop.example වලට cookie එකක් දාන්න පුළුවන්, ඒක කාගෙද කියලා shop එකට කියන්න බැහැ (§8.6). හොරෙන් session id එකක් දෙන එක විදිහක් ඒකයි (Session and Cookie Authentication module එක).
- **නමේ \_\_Host- තිබුණාම දෙකම නවතිනවා:** Secure එක්ක, Path=/ එක්ක, Domain නැතුව නම් විතරයි browser එක මේ වගේ cookie එකක් ගන්නේ (§4.1.3.2).
- **Path කියන්නේ ආරක්ෂාවක් නෙවෙයි:** වෙන paths වල pages වලට ඒක මඟහරින්න පුළුවන් (§8.5).
- **සම්පූර්ණ පේළිය පහළ තියෙනවා:** හැබැයි XSS වළක්වන එක, CSRF token එක, server එකේ sessions ඉවර කරන එක වෙනුවට නෙවෙයි.

**උදාහරණය**

_සම්පූර්ණ recipe එක_

```http
Set-Cookie: __Host-id=8f3a…;
  Secure; HttpOnly;
  SameSite=Lax; Path=/
```

_Words to know:_ Host-only cookie, Cookie prefix · _Message:_ A \_\_Host- cookie, and the old one deleted

---

## Scenarios

## Scenario: The script that stayed · නැවතුණු script එක

A bad script can’t read the HttpOnly cookie. But while the page is open, it can still act as Ana.

නරක script එකකට HttpOnly cookie එක කියවන්න බැහැ. හැබැයි page එක open වෙලා තියෙනකම්, Ana විදිහට වැඩ කරන්න පුළුවන්.

### 1. It doesn’t need to read it · කියවන්න ඕනේ නැහැ

**Watch:** A bad script runs in the shop’s page. It can’t read the cookie (“script reads: nothing”). So it simply sends a request, and the browser adds the cookie (“email changed · 200 OK”). When Ana closes the page, the script is gone (“page closed”), and another site never got the cookie (“got no cookie”).

**බලන්න:** Shop එකේ page එකේ නරක script එකක් run වෙනවා. ඒකට cookie එක කියවන්න බැහැ (“script එකට පේන්නේ නැහැ”). ඒ නිසා නිකන්ම request එකක් යවනවා, browser එක cookie එක එකතු කරනවා (“email මාරුයි · 200 OK”). Ana page එක වැහුවාම script එක ඉවරයි (“page එක වැහුවා”), වෙන site එකට cookie එක ලැබුණෙම නැහැ (“cookie එකක් ලැබුණේ නැහැ”).

#### Beginner

**In simple words**

The naughty child can’t see your sticker. But while they hold your hand, they can pull you to the desk and order things. When you go home, it’s over.

**Like in real life**

Someone who can’t copy your house key, but is standing in your kitchen.

**සරලව කිව්වොත්**

දඟ ළමයාට ඔයාගේ sticker එක බලන්න බැහැ. හැබැයි ඔයාගේ අත අල්ලගෙන ඉන්නකම්, ඔයාව desk එකට ඇදගෙන ගිහින් දේවල් ඉල්ලන්න පුළුවන්. ඔයා ගෙදර ගියාම ඉවරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර යතුර copy කරන්න බැරි, හැබැයි කුස්සියේ හිටගෙන ඉන්න කෙනෙක් වගේ.

#### Advanced

**How it works**

- **HttpOnly only keeps the cookie secret:** the attacker can’t take it away and use it elsewhere (OWASP).
- **Other rules don’t help here:** the script runs in the shop’s own page, so its requests are same-site, and it can read a CSRF token too.
- **The real answers:** keep such scripts out (the XSS and CSP modules), and ask for the password again before important changes.
- **It’s still worth it:** HttpOnly turns a stolen session into one that usually ends with the page.

**Example**

_What HttpOnly changes_

```
read the cookie: no
use it later, elsewhere: no
use it now, in this page: yes
```

**මෙය වැඩ කරන හැටි**

- **HttpOnly කරන්නේ cookie එක රහසක් කරන එක විතරයි:** attacker ට ඒක අරගෙන ගිහින් වෙන තැනක පාවිච්චි කරන්න බැහැ (OWASP).
- **අනිත් නීති මෙතනදී උදව් වෙන්නේ නැහැ:** script එක run වෙන්නේ shop එකේම page එකේ, ඒ නිසා requests same-site, CSRF token එකකුත් කියවන්න පුළුවන්.
- **ඇත්ත විසඳුම්:** මේ වගේ scripts එන්න දෙන්න එපා (XSS සහ CSP modules), වැදගත් වෙනස්කම් වලට කලින් ආයෙත් password එක අහන්න.
- **ඒත් HttpOnly වටිනවා:** session එකක් හොරකම් කරන එක වෙනුවට, සාමාන්‍යයෙන් page එක වහද්දී ඉවර වෙන දෙයක් වෙනවා.

**උදාහරණය**

_HttpOnly එකෙන් වෙනස් වෙන දේ_

```
cookie එක කියවන්න: බැහැ
පස්සේ, වෙන තැනක: බැහැ
දැන්, මේ page එකේ: පුළුවන්
```

_Words to know:_ Injected script, HttpOnly cookie · _Message:_ POST /account/email, sent by the script, with the cookie

---

## Scenario: Signed out after paying · ගෙවලා sign out වෙනවා

The payment site sends Ana back with a form. Lax holds her cookie back, and the shop’s new one replaces it.

Payment site එක Ana ව form එකකින් ආපහු එවනවා. Lax එයාගේ cookie එක තියාගන්නවා, shop එකේ අලුත් එක ඒ වෙනුවට එනවා.

### 1. The way back without a cookie · Cookie එක නැතුව ආපහු එනවා

**Watch:** Ana pays on another site, and it sends her back to the shop with a form (a POST). Her Lax cookie stays behind (“POST: cookie stays here”). The shop doesn’t know her (“who are you?”) and starts a new guest session, and the new cookie replaces hers (“cookie: guest”). Now she really is signed out.

**බලන්න:** Ana වෙන site එකකදී ගෙවනවා, ඒක එයාව form එකකින් (POST එකකින්) shop එකට ආපහු එවනවා. එයාගේ Lax cookie එක යන්නේ නැහැ (“POST: cookie එක මෙතනම”). Shop එක එයාව අඳුනන්නේ නැහැ (“ඔයා කවුද?”), අලුත් guest session එකක් පටන් ගන්නවා, අලුත් cookie එක එයාගේ එක වෙනුවට එනවා (“cookie: guest”). දැන් එයා ඇත්තටම sign out වෙලා.

#### Beginner

**In simple words**

You went across the road to pay, and they gave you a note to hand in. So you kept your hand in your pocket. The lady didn’t recognise you, and put a new guest sticker over your old one.

**Like in real life**

The hotel gives away your room, because you came back through the side door.

**සරලව කිව්වොත්**

ඔයා පාරෙන් එහාට ගිහින් ගෙව්වා, එයාලා desk එකට දෙන්න කොළයක් දුන්නා. ඒ නිසා ඔයා අත සාක්කුවෙන් ගත්තේ නැහැ. Aunty ඔයාව අඳුනගත්තේ නැහැ, පරණ sticker එක උඩින් අලුත් guest sticker එකක් ඇලෙව්වා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා පැත්තේ දොරෙන් ආපහු ආපු නිසා hotel එක ඔයාගේ කාමරේ වෙන කෙනෙක්ට දෙනවා වගේ.

#### Advanced

**How it works**

- **Why it happens:** some payment and sign-in services return with a cross-site POST, and Lax holds the cookie back.
- **Why it sticks:** a top-level response may set any cookie (6265bis §5.7), so a new guest session can overwrite the real one.
- **Why tests miss it:** with no SameSite at all, some browsers still send a cookie that’s less than two minutes old.
- **The fix:** let /paid work without the session: check the payment’s own signature, set no cookie, and answer 303. The browser then makes a GET, and Lax sends the cookie.
- **Not the fix:** setting your session to None. If the service offers a GET return, ask for that instead.

**Example**

_A way back that works_

```
POST /paid   (no cookie)
  check the signature
  set no cookie

HTTP/1.1 303 See Other
Location: /orders/1042

GET /orders/1042
Cookie: id=8f3a…
```

**මෙය වැඩ කරන හැටි**

- **ඇයි මේක වෙන්නේ:** සමහර payment සහ sign-in services ආපහු එවන්නේ cross-site POST එකකින්, Lax cookie එක තියාගන්නවා.
- **ඇයි දිගටම එහෙම:** top-level response එකකට ඕනම cookie එකක් දාන්න පුළුවන් (6265bis §5.7), ඒ නිසා අලුත් guest session එකක් ඇත්ත එක උඩින් ලියවෙන්න පුළුවන්.
- **ඇයි tests වලට අහුවෙන්නේ නැත්තේ:** SameSite නැත්නම්, සමහර browsers විනාඩි දෙකකට වඩා අලුත් cookie එකක් තාම යවනවා.
- **විසඳුම:** /paid එක session එක නැතුව වැඩ කරන්න හදන්න: payment එකේම signature එක check කරලා, cookie එකක් දාන්නේ නැතුව, 303 කියන්න. එතකොට browser එක GET එකක් යවනවා, Lax cookie එක යවනවා.
- **විසඳුම නොවෙන දේ:** ඔයාගේ session එකට None දාන එක. Service එකට GET එකකින් ආපහු එවන්න පුළුවන් නම් ඒක ඉල්ලන්න.

**උදාහරණය**

_වැඩ කරන ආපහු පාරක්_

```
POST /paid   (no cookie)
  check the signature
  set no cookie

HTTP/1.1 303 See Other
Location: /orders/1042

GET /orders/1042
Cookie: id=8f3a…
```

_Words to know:_ Cross-site request, Safe method · _Message:_ POST /paid, without the cookie

---

## Parts of the scene

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                                                                                | සිංහල                                                                                                                                                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Browser                                                                                                                                                                                                                                                                | Browser                                                                                                                                                                                                                              |
| Simple summary    | Wears the sticker and follows the rules on it.                                                                                                                                                                                                                         | Sticker එක අලවගෙන, ඒකේ නීති පිළිපදිනවා.                                                                                                                                                                                                   |
| Like in real life | Like a child who remembers when to keep a hand in the pocket.                                                                                                                                                                                                          | අත සාක්කුවේ තියන්න ඕන වෙලාව මතක තියෙන ළමයෙක් වගේ.                                                                                                                                                                                          |
| What it does      | Keeps the sticker; Reads its rules before showing it to anyone                                                                                                                                                                                                         | Sticker එක තියාගන්නවා; කාට හරි පෙන්නන්න කලින් නීති කියවනවා                                                                                                                                                                                     |
| Talks to          | Shop; Shop blog; Another site; Café Wi-Fi                                                                                                                                                                                                                              | Shop; Shop blog; Another site; Café Wi-Fi                                                                                                                                                                                            |
| Technical summary | Stores each cookie with its attributes, and decides for every request whether to send it.                                                                                                                                                                              | හැම cookie එකක්ම ඒකේ attributes එක්ක තියාගෙන, හැම request එකකටම යවනවද නැද්ද තීරණය කරනවා.                                                                                                                                                  |
| How it works      | For each request it goes through its cookies: does the host match, and the path? Is it HTTPS, if the cookie is Secure? Is it same-site, or may SameSite let it pass? Only cookies that pass every check go along. Scripts get the same list without the HttpOnly ones. | හැම request එකකදීම cookies බලනවා: host එක ගැළපෙනවද, path එක ගැළපෙනවද? Cookie එක Secure නම්, HTTPS ද? Same-site ද, නැත්නම් SameSite එකෙන් යන්න ඉඩ දෙනවද? හැම check එකක්ම හරි cookies විතරයි යන්නේ. Scripts වලට ලැබෙන්නේ HttpOnly ඒවා නැති list එක. |
| Responsibilities  | Keep each cookie’s attributes; Check them on every request; Reject cookies that break the rules of their name                                                                                                                                                          | හැම cookie එකකම attributes තියාගන්නවා; හැම request එකකදීම ඒවා check කරනවා; තමන්ගේ නමේ නීති කඩන cookies ගන්නේ නැහැ                                                                                                                           |
| Inputs            | Set-Cookie headers; Pages from any site                                                                                                                                                                                                                                | Set-Cookie headers; ඕනම site එකක pages                                                                                                                                                                                               |
| Outputs           | Requests, with or without cookies                                                                                                                                                                                                                                      | Cookies එක්ක හෝ නැතුව requests                                                                                                                                                                                                         |
| Examples          | http: cookie stays here; Strict: cookie stays here                                                                                                                                                                                                                     | http: cookie එක මෙතනම; Strict: cookie එක මෙතනම                                                                                                                                                                                       |
| Advantages        | The rules hold, even if the page’s own code is careless                                                                                                                                                                                                                | Page එකේ code එක නොසැලකිලිමත් වුණත් නීති වැඩ කරනවා                                                                                                                                                                                          |
| Limitations       | Browsers differ in their defaults and in what they block                                                                                                                                                                                                               | Defaults සහ block කරන දේවල් browser එකෙන් එකට වෙනස්                                                                                                                                                                                     |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                                                                                                          |                                                                                                                                                                                                                                      |

### Café Wi-Fi (wifi)

|                   | English                                                                                                                                                                                                                   | සිංහල                                                                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Network                                                                                                                                                                                                                   | Network                                                                                                                                                                                                  |
| Simple summary    | The open path between you and the desk, where others can look.                                                                                                                                                            | ඔයයි desk එකයි අතරේ, අනිත් අයට බලන්න පුළුවන් පාර.                                                                                                                                                                |
| Like in real life | Like passing a note through a busy classroom.                                                                                                                                                                             | ළමයි පිරිච්ච class එකක් මැදින් කොළ කෑල්ලක් යවනවා වගේ.                                                                                                                                                             |
| What it does      | Carries your messages; Can read the ones that aren’t sealed                                                                                                                                                               | ඔයාගේ පණිවිඩ අරන් යනවා; වහලා නැති ඒවා කියවන්න පුළුවන්                                                                                                                                                             |
| Talks to          | Ana’s browser; Shop                                                                                                                                                                                                       | Ana’s browser; Shop                                                                                                                                                                                      |
| Technical summary | Any network in between. Over HTTP it can read and change everything; over HTTPS it can’t.                                                                                                                                 | අතරමැද ඕනම network එකක්. HTTP නම් ඔක්කොම කියවන්න, වෙනස් කරන්න පුළුවන්; HTTPS නම් බැහැ.                                                                                                                              |
| How it works      | Every packet passes through it. Plain HTTP is readable text, cookies included, and can even be answered with a redirect. HTTPS encrypts the whole request, so only the host’s name and the amount of data can be guessed. | හැම packet එකක්ම ඒක හරහා යනවා. සාමාන්‍ය HTTP කියන්නේ cookies එක්කම කියවන්න පුළුවන් text, redirect එකකින් උත්තර දෙන්නත් පුළුවන්. HTTPS මුළු request එකම encrypt කරනවා, ඒ නිසා අනුමාන කරන්න පුළුවන් host එකේ නමයි data ප්‍රමාණෙයි විතරයි. |
| Responsibilities  | Forward packets                                                                                                                                                                                                           | Packets ඉස්සරහට යවනවා                                                                                                                                                                                     |
| Inputs            | Packets from the browser                                                                                                                                                                                                  | Browser එකෙන් එන packets                                                                                                                                                                                  |
| Outputs           | Packets to the shop                                                                                                                                                                                                       | Shop එකට යන packets                                                                                                                                                                                      |
| Examples          | overheard: 8f3a; sees only scramble                                                                                                                                                                                       | අහගත්තා: 8f3a; පේන්නේ පටලැවිල්ලක්                                                                                                                                                                             |
| Advantages        | It’s how you get online at all                                                                                                                                                                                            | Online යන්නේ මේකෙන්                                                                                                                                                                                        |
| Limitations       | You can’t know who runs it, or who’s listening                                                                                                                                                                            | ඒක කාගෙද, කවුද අහගෙන ඉන්නේ කියලා දැනගන්න බැහැ                                                                                                                                                                |
| Technologies      | Wi-Fi hotspots, Company networks, Internet providers                                                                                                                                                                      |                                                                                                                                                                                                          |

### Shop (shop)

|                   | English                                                                                                                                                                                                                          | සිංහල                                                                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (shop.example)                                                                                                                                                                                                        | Web server (shop.example)                                                                                                                                                                                |
| Simple summary    | The desk that gave you the sticker, and wrote the rules on it.                                                                                                                                                                   | Sticker එක දීලා, ඒකේ නීති ලියපු desk එක.                                                                                                                                                                      |
| Like in real life | Like the lady at the play centre’s desk.                                                                                                                                                                                         | Play centre එකේ desk එකේ aunty වගේ.                                                                                                                                                                      |
| What it does      | Writes the rules on the sticker; Recognises you by its number                                                                                                                                                                    | Sticker එකේ නීති ලියනවා; අංකෙන් ඔයාව අඳුනගන්නවා                                                                                                                                                                |
| Talks to          | Ana’s browser                                                                                                                                                                                                                    | Ana’s browser                                                                                                                                                                                            |
| Technical summary | Sets the session cookie and its attributes, and reads it on each request.                                                                                                                                                        | Session cookie එකයි ඒකේ attributes ටයි දාලා, හැම request එකකදීම ඒක කියවනවා.                                                                                                                                  |
| How it works      | The attributes travel once, in Set-Cookie. After that the browser sends only the name and the value, so the shop can’t see how a cookie was set. A \_\_Host- name is the exception: the browser wouldn’t have kept it otherwise. | Attributes යන්නේ එක පාරයි, Set-Cookie එකේ. ඊට පස්සේ browser එක යවන්නේ නමයි value එකයි විතරයි, ඒ නිසා cookie එකක් දැම්මේ කොහොමද කියලා shop එකට පේන්නේ නැහැ. \_\_Host- නමක් වෙනස්: එහෙම නැත්නම් browser එක ඒක තියාගන්නේ නැහැ. |
| Responsibilities  | Set Secure, HttpOnly and SameSite on every session cookie; Leave Domain out; Check each request that changes something                                                                                                           | හැම session cookie එකකටම Secure, HttpOnly, SameSite දානවා; Domain දාන්නේ නැහැ; දෙයක් වෙනස් කරන හැම request එකක්ම check කරනවා                                                                                 |
| Inputs            | Requests, with or without the cookie                                                                                                                                                                                             | Cookie එක එක්ක හෝ නැතුව requests                                                                                                                                                                           |
| Outputs           | Pages; Set-Cookie headers                                                                                                                                                                                                        | Pages; Set-Cookie headers                                                                                                                                                                                |
| Examples          | 8f3a = Ana ✓; form: without the cookie                                                                                                                                                                                           | 8f3a = Ana ✓; form: cookie එක නැතුව                                                                                                                                                                       |
| Advantages        | One line of configuration protects every request                                                                                                                                                                                 | එක config පේළියකින් හැම request එකක්ම ආරක්ෂා වෙනවා                                                                                                                                                            |
| Limitations       | Relies on the browser to follow the rules                                                                                                                                                                                        | Browser එක නීති පිළිපදිනවා කියලා විශ්වාස කරන්න වෙනවා                                                                                                                                                              |
| Technologies      | Any web server or framework                                                                                                                                                                                                      |                                                                                                                                                                                                          |

### Shop blog (blog)

|                   | English                                                                                                                                                                                | සිංහල                                                                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (blog.shop.example)                                                                                                                                                         | Web server (blog.shop.example)                                                                                                                                             |
| Simple summary    | Another room in the same play centre.                                                                                                                                                  | එකම play centre එකේ තව කාමරයක්.                                                                                                                                             |
| Like in real life | Like the reading corner next to the ball pit.                                                                                                                                          | Ball pit එක ළඟ තියෙන පොත් කියවන තැන වගේ.                                                                                                                                      |
| What it does      | Tells stories about the shop; Counts as family                                                                                                                                         | Shop එක ගැන කතා කියනවා; එකම පවුලේ කෙනෙක්                                                                                                                                      |
| Talks to          | Ana’s browser                                                                                                                                                                          | Ana’s browser                                                                                                                                                              |
| Technical summary | A subdomain: the same site as the shop, but another origin.                                                                                                                            | Subdomain එකක්: shop එකේම site එක, හැබැයි වෙන origin එකක්.                                                                                                                    |
| How it works      | Its pages can cause same-site requests to the shop, so SameSite doesn’t stop them. Whether it also receives the shop’s cookies depends on Domain: without it, they stay with the shop. | ඒකේ pages වලට shop එකට same-site requests යවන්න පුළුවන්, ඒ නිසා SameSite ඒවා නවත්තන්නේ නැහැ. Shop එකේ cookies ඒකටත් ලැබෙනවද කියන එක Domain මත තීරණය වෙනවා: ඒක නැත්නම් shop එකේම ඉන්නවා. |
| Responsibilities  | Serve the blog; Be as safe as the shop, or be kept apart from it                                                                                                                       | Blog එක පෙන්නනවා; Shop එක තරම්ම ආරක්ෂිත වෙනවා, නැත්නම් වෙන් කරලා තියනවා                                                                                                            |
| Inputs            | Requests for pages                                                                                                                                                                     | Pages ඉල්ලන requests                                                                                                                                                        |
| Outputs           | Pages, with pictures and links to the shop                                                                                                                                             | Shop එකේ පින්තූර සහ links තියෙන pages                                                                                                                                          |
| Examples          | same site; gets 8f3a too                                                                                                                                                               | එකම site එක; 8f3a මෙතනටත්                                                                                                                                                   |
| Advantages        | Works with the shop without special cookies                                                                                                                                            | විශේෂ cookies නැතුව shop එක එක්ක වැඩ                                                                                                                                          |
| Limitations       | If it’s hacked, SameSite is no protection                                                                                                                                              | ඒක hack වුණොත් SameSite ආරක්ෂාවක් නෙවෙයි                                                                                                                                        |
| Technologies      | WordPress, Any other web server                                                                                                                                                        |                                                                                                                                                                            |

### Another site (other)

|                   | English                                                                                                                                                                                                                                             | සිංහල                                                                                                                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (other.example)                                                                                                                                                                                                                          | Web server (other.example)                                                                                                                                                                                                                      |
| Simple summary    | Any other place. It may be friendly or not, and your sticker can’t tell.                                                                                                                                                                            | වෙන ඕනම තැනක්. හොඳද නරකද කියලා ඔයාගේ sticker එකට කියන්න බැහැ.                                                                                                                                                                                       |
| Like in real life | Like a house across the road.                                                                                                                                                                                                                       | පාරෙන් එහා පැත්තේ ගෙදරක් වගේ.                                                                                                                                                                                                                      |
| What it does      | Shows you its own pages; May point you to the shop, or try to trick you                                                                                                                                                                             | තමන්ගේම pages පෙන්නනවා; Shop එකට පාර පෙන්නනවා, නැත්නම් රවට්ටන්න හදනවා                                                                                                                                                                                  |
| Talks to          | Ana’s browser                                                                                                                                                                                                                                       | Ana’s browser                                                                                                                                                                                                                                   |
| Technical summary | A different registrable domain. Links, forms, frames and scripts from it cause cross-site requests.                                                                                                                                                 | වෙන registrable domain එකක්. ඒකේ links, forms, frames, scripts නිසා cross-site requests යනවා.                                                                                                                                                     |
| How it works      | It never talks to the shop itself. Its page runs in Ana’s browser and makes that send requests, and the browser would add Ana’s cookies. SameSite decides whether it may. The rule is the same for a search engine, a payment page and an attacker. | ඒක කවදාවත් shop එකට කෙළින්ම කතා කරන්නේ නැහැ. ඒකේ page එක Ana ගේ browser එකේ run වෙලා requests යවනවා, browser එක Ana ගේ cookies එකතු කරනවා. ඒකට ඉඩ දෙනවද කියන එක SameSite තීරණය කරනවා. Search engine එකකට, payment page එකකට, attacker කෙනෙක්ට එකම නීතියයි. |
| Responsibilities  | Serve its own pages                                                                                                                                                                                                                                 | තමන්ගේම pages පෙන්නනවා                                                                                                                                                                                                                            |
| Inputs            | Visits from Ana                                                                                                                                                                                                                                     | Ana ගේ visits                                                                                                                                                                                                                                   |
| Outputs           | Pages with links, forms, pictures and frames                                                                                                                                                                                                        | Links, forms, පින්තූර, frames තියෙන pages                                                                                                                                                                                                           |
| Examples          | not the same site; chat: who are you?                                                                                                                                                                                                               | එකම site එක නෙවෙයි; chat: ඔයා කවුද?                                                                                                                                                                                                               |
| Advantages        | The web lives from links between sites                                                                                                                                                                                                              | Web එක ජීවත් වෙන්නේ sites අතර links වලින්                                                                                                                                                                                                            |
| Limitations       | The browser can’t tell good intentions from bad ones                                                                                                                                                                                                | හොඳ අදහසක් නරක එකකින් වෙන් කරගන්න browser එකට බැහැ                                                                                                                                                                                                   |
| Technologies      | Any website                                                                                                                                                                                                                                         |                                                                                                                                                                                                                                                 |

## Words to know

| Term                 | English                                                                               | සිංහල                                                                 |
| -------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Cookie attribute     | A rule the server adds to a cookie, which the browser follows.                        | Server එක cookie එකකට දාන, browser එක පිළිපදින නීතියක්.                    |
| Secure cookie        | A cookie the browser sends only over HTTPS.                                           | Browser එක HTTPS වලින් විතරක් යවන cookie එකක්.                            |
| Eavesdropper         | Someone on the network who listens to what passes by.                                 | Network එකේ යන දේවල් අහගෙන ඉන්න කෙනෙක්.                                 |
| HttpOnly cookie      | A cookie that scripts in the page can’t read.                                         | Page එකේ scripts වලට කියවන්න බැරි cookie එකක්.                           |
| Injected script      | An attacker’s code that runs in a site’s own page (XSS).                              | Site එකක තමන්ගේම page එකේ run වෙන attacker කෙනෙක්ගේ code එකක් (XSS).    |
| Site                 | The scheme and the registrable domain, such as https and shop.example.                | Scheme එකයි registrable domain එකයි, https සහ shop.example වගේ.        |
| Registrable domain   | The part of a name that one owner registers: shop.example, shop.co.uk.                | එක අයිතිකාරයෙක් register කරන නමේ කොටස: shop.example, shop.co.uk.        |
| SameSite cookie      | A cookie whose SameSite rule says if it’s sent when another site asks.                | වෙන site එකක් ඉල්ලද්දී යවනවද නැද්ද කියලා SameSite නීතියක් තියෙන cookie එකක්.    |
| Cross-site request   | A request to one site that a page of another site caused.                             | වෙන site එකක page එකක් නිසා site එකකට යන request එකක්.                  |
| Top-level navigation | Going to a new page, so the address bar changes.                                      | Address bar එක වෙනස් වෙන විදිහට අලුත් page එකකට යන එක.                    |
| Safe method          | An HTTP method that should only read, not change anything, such as GET.               | GET වගේ, කියවනවා විතරක් මිසක් මුකුත් වෙනස් නොකළ යුතු HTTP method එකක්.           |
| Third-party cookie   | A cookie of another site than the one in the address bar.                             | Address bar එකේ තියෙන site එකේ නෙවෙයි, වෙන site එකක cookie එකක්.        |
| Partitioned cookie   | A third-party cookie kept in a separate jar for each site it’s used on.               | පාවිච්චි කරන හැම site එකකටම වෙනම jar එකක තියාගන්න third-party cookie එකක්. |
| Host-only cookie     | A cookie without Domain: only the exact host that set it gets it back.                | Domain නැති cookie එකක්: ආපහු ලැබෙන්නේ ඒක දාපු host එකටම විතරයි.            |
| Cookie prefix        | The start of a cookie’s name, such as \_\_Host-, that makes browsers insist on rules. | Browsers නීති බලාත්මක කරන, cookie නමක මුල් කොටස, \_\_Host- වගේ.           |

## Message captions

| Message            | English                                                      | සිංහල                                                        |
| ------------------ | ------------------------------------------------------------ | ----------------------------------------------------------- |
| http-cookie        | GET /orders over plain HTTP, with the cookie                 | සාමාන්‍ය HTTP වලින් GET /orders, cookie එකත් එක්ක                |
| stolen-cookie      | The cookie, read by a script                                 | Script එකක් කියවපු cookie එක                                   |
| bad-page           | A page that causes a request                                 | Request එකක් යවන්න හදන page එකක්                               |
| forced-request     | POST /account/email, caused by another site, with the cookie | වෙන site එකක් නිසා POST /account/email, cookie එකත් එක්ක        |
| http-no-cookie     | GET /orders over plain HTTP, without the cookie              | සාමාන්‍ය HTTP වලින් GET /orders, cookie එක නැතුව                |
| to-https           | 301: use HTTPS                                               | 301: HTTPS පාවිච්චි කරන්න                                       |
| https-cookie       | GET /orders over HTTPS, with the cookie                      | HTTPS වලින් GET /orders, cookie එකත් එක්ක                       |
| orders-200         | The orders page                                              | Orders page එක                                              |
| empty-copy         | What the script could read: nothing                          | Script එකට කියවන්න පුළුවන් වුණ දේ: මුකුත් නැහැ                       |
| orders-cookie      | GET /orders, with the cookie                                 | GET /orders, cookie එකත් එක්ක                                 |
| blog-request       | GET the blog, without the shop’s cookie                      | Blog එක GET කරනවා, shop එකේ cookie එක නැතුව                  |
| blog-page          | The blog’s page, with a picture from the shop                | Shop එකේ පින්තූරයක් තියෙන blog page එක                           |
| picture-cookie     | GET the picture, with the cookie                             | පින්තූරේ GET කරනවා, cookie එකත් එක්ක                             |
| picture            | The picture                                                  | පින්තූරේ                                                       |
| other-request      | GET another site’s page                                      | වෙන site එකක page එකක් GET කරනවා                             |
| other-page         | Another site’s page, with a picture from the shop            | Shop එකේ පින්තූරයක් තියෙන, වෙන site එකක page එක                  |
| picture-no-cookie  | GET the picture, without the cookie                          | පින්තූරේ GET කරනවා, cookie එක නැතුව                             |
| link-page          | A page with a link to Ana’s order                            | Ana ගේ order එකට link එකක් තියෙන page එකක්                     |
| order-no-cookie    | GET the order, without the cookie                            | Order එක GET කරනවා, cookie එක නැතුව                          |
| sign-in-page       | Please sign in                                               | කරුණාකරලා sign in වෙන්න                                       |
| order-cookie       | GET the order, with the cookie                               | Order එක GET කරනවා, cookie එකත් එක්ක                          |
| order-200          | Ana’s order                                                  | Ana ගේ order එක                                             |
| form-page          | A page with a hidden form                                    | හැංගුණු form එකක් තියෙන page එකක්                                |
| form-no-cookie     | POST /account/email, without the cookie                      | POST /account/email, cookie එක නැතුව                         |
| refused            | 401: refused                                                 | 401: ප්‍රතික්ෂේප කළා                                           |
| page-request       | GET the shop’s home page                                     | Shop එකේ මුල් page එක GET කරනවා                               |
| page-with-chat     | The shop’s page, with a chat box from another site           | වෙන site එකක chat box එකක් තියෙන shop page එක                 |
| chat-no-cookie     | The chat box calls home, without its cookie                  | Chat box එක තමන්ගේ site එකට call කරනවා, cookie එක නැතුව       |
| chat-cookie        | The chat box calls home, with its cookie                     | Chat box එක තමන්ගේ site එකට call කරනවා, cookie එකත් එක්ක       |
| chat-partitioned   | The chat box calls home, with this shop’s own copy           | Chat box එක call කරනවා, මේ shop එකට විතරක් තියෙන cookie එක එක්ක |
| chat-answer        | The chat box                                                 | Chat box එක                                                 |
| set-domain         | A cookie for shop.example and all its subdomains             | shop.example සහ ඒකේ හැම subdomain එකකටම cookie එකක්          |
| blog-with-cookie   | GET the blog, with the shop’s cookie                         | Blog එක GET කරනවා, shop එකේ cookie එකත් එක්ක                  |
| set-host           | A \_\_Host- cookie, and the old one deleted                  | \_\_Host- cookie එකක්, පරණ එක මකලා                           |
| orders-host-cookie | GET /orders, with the \_\_Host- cookie                       | GET /orders, \_\_Host- cookie එක එක්ක                        |
| email-change       | POST /account/email, sent by the script, with the cookie     | Script එක යවපු POST /account/email, cookie එකත් එක්ක           |
| email-200          | 200: the email address is changed                            | 200: email address එක මාරු කළා                               |
| pay                | POST /pay: Ana pays                                          | POST /pay: Ana ගෙවනවා                                       |
| return-form        | A form that goes back to the shop                            | Shop එකට ආපහු යන form එකක්                                    |
| paid-post          | POST /paid, without the cookie                               | POST /paid, cookie එක නැතුව                                  |
| guest-cookie       | Please sign in, and a new guest cookie                       | Sign in වෙන්න, අලුත් guest cookie එකකුත්                         |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                   | සිංහල                    |
| -------------- | ------------------------- | ----------------------- |
| overheard      | overheard: 8f3a           | අහගත්තා: 8f3a            |
| read           | read: 8f3a                | කියෙව්වා: 8f3a            |
| for-someone    | sent for someone else     | වෙන කෙනෙක් වෙනුවෙන් ආවා    |
| stays-http     | http: cookie stays here   | http: cookie එක මෙතනම   |
| nothing-heard  | nothing to overhear       | අහගන්න දෙයක් නැහැ         |
| scramble       | sees only scramble        | පේන්නේ පටලැවිල්ලක්          |
| found          | 8f3a = Ana ✓              | 8f3a = Ana ✓            |
| script-nothing | script reads: nothing     | script එකට පේන්නේ නැහැ   |
| got-none       | got no cookie             | cookie එකක් ලැබුණේ නැහැ   |
| same-site      | same site                 | එකම site එක             |
| another-site   | not the same site         | එකම site එක නෙවෙයි       |
| with           | with the cookie           | cookie එකත් එක්ක          |
| without        | without the cookie        | cookie එක නැතුව          |
| strict-stays   | Strict: cookie stays here | Strict: cookie එක මෙතනම |
| who            | who are you?              | ඔයා කවුද?                |
| link-with      | link: with the cookie     | link: cookie එකත් එක්ක    |
| form-without   | form: without the cookie  | form: cookie එක නැතුව    |
| chat-who       | chat: who are you?        | chat: ඔයා කවුද?          |
| none-hello     | None: hello again         | None: ආයෙත් hello        |
| blocked        | blocked here              | මෙතන block              |
| own-jar        | Partitioned: own jar      | Partitioned: තමන්ගේම jar |
| gets-too       | gets 8f3a too             | 8f3a මෙතනටත්             |
| no-cookie      | no cookie                 | cookie එකක් නැහැ         |
| only-here      | only here ✓               | මෙතනට විතරයි ✓            |
| all-rules      | all rules on ✓            | නීති ඔක්කොම ✓              |
| email-changed  | email changed · 200 OK    | email මාරුයි · 200 OK     |
| page-closed    | page closed               | page එක වැහුවා           |
| post-stays     | POST: cookie stays here   | POST: cookie එක මෙතනම   |
| guest          | cookie: guest             | cookie: guest           |
