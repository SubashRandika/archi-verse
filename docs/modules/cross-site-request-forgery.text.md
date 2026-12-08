# Cross-Site Request Forgery (CSRF) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/cross-site-request-forgery/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [cross-site-request-forgery.md](cross-site-request-forgery.md).

---

## Main path

## How it happens · මේක වෙන්නේ කොහොමද

### 1. A request Ana didn’t make · Ana යවපු නැති request එකක්

**Watch:** Ana changes her address on the shop’s page, and the shop saves it (“address: Ana’s”). Then another site’s page sends the same request, without asking her. The shop obeys again (“address: changed!”).

**බලන්න:** Ana shop එකේ page එකෙන් address එක මාරු කරනවා, shop එක ඒක save කරනවා (“address: Ana ගේ”). ඊට පස්සේ වෙන site එකක page එකක් එයාගෙන් අහන්නේ නැතුව ඒ request එකම යවනවා. Shop එක ආයෙත් කීකරු වෙනවා (“address එක මාරුයි!”).

#### Beginner

**In simple words**

Ana’s dog carries her notes to the shopkeeper. He sees Ana’s name on its collar, so he does what the note says. One day a stranger slips a note into the dog’s bag: “Send Ana’s parcels to me.” The shopkeeper sees the collar, and does it.

**Like in real life**

A letter on your own paper, posted by someone else.

**සරලව කිව්වොත්**

Ana ගේ බල්ලා එයාගේ කොළ කඩේ මාමාට ගෙනියනවා. බෙල්ලේ පටියේ Ana ගේ නම තියෙන නිසා මාමා කොළේ තියෙන දේ කරනවා. දවසක් නාඳුනන කෙනෙක් බල්ලාගේ bag එකට කොළයක් දානවා: “Ana ගේ පාර්සල් මට එවන්න.” මාමා පටිය දැකලා ඒක කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ කොළයක ලියලා, වෙන කෙනෙක් post කරපු ලියුමක් වගේ.

#### Advanced

**How it works**

- **Three things make it possible (MDN):** a request changes something, only a cookie says who’s asking, and everything else in the request can be guessed.
- **Ana only has to open the page:** it can hold a hidden form that sends itself.
- **It does what Ana may do:** change an address, buy something. For an administrator, it can be far more (OWASP).
- **Here the cookie has no SameSite rule:** Chrome and Edge then treat it as Lax, but for two minutes after it’s set they still send it with a POST. Firefox and Safari don’t treat it as Lax (OWASP).

**Example**

_All that this shop looks at_

```http
POST /address HTTP/1.1
Host: shop.example
Cookie: id=8f3a…

street=…
```

**මෙය වැඩ කරන හැටි**

- **මේක වෙන්න හේතු තුනයි (MDN):** request එකකින් මොනවාහරි වෙනස් වෙනවා, අහන්නේ කවුද කියන්නේ cookie එකක් විතරයි, request එකේ අනිත් හැමදේම අනුමාන කරන්න පුළුවන්.
- **Ana page එක open කළොත් ඇති:** ඒකේ තමන්ම යන hidden form එකක් තියෙන්න පුළුවන්.
- **Ana ට පුළුවන් දේ ඒකටත් පුළුවන්:** address එකක් මාරු කරන්න, දෙයක් ගන්න. Administrator කෙනෙක් නම් ඊටත් වැඩියි (OWASP).
- **මෙතන cookie එකට SameSite නීතියක් නැහැ:** එතකොට Chrome සහ Edge ඒක Lax විදිහට ගන්නවා, හැබැයි දාලා විනාඩි දෙකක් යනකම් POST එකක් එක්කත් යවනවා. Firefox සහ Safari ඒක Lax විදිහට ගන්නේ නැහැ (OWASP).

**උදාහරණය**

_මේ shop එක බලන්නේ මෙච්චරයි_

```http
POST /address HTTP/1.1
Host: shop.example
Cookie: id=8f3a…

street=…
```

_Words to know:_ Cross-site request forgery (CSRF), State-changing request · _Message:_ POST /address, from another site’s page

---

### 2. Why the shop believes it · Shop එක විශ්වාස කරන්නේ ඇයි

**Watch:** The shop’s page sends a request, and the browser adds the cookie (“adds the cookie”). Then another site’s page sends one, and the browser adds it again (“adds it again”). To the shop, both are from Ana (“8f3a = Ana ✓”). Only the answer is kept from the other page (“can’t read the answer”).

**බලන්න:** Shop එකේ page එක request එකක් යවනවා, browser එක cookie එක දානවා (“cookie එක දානවා”). ඊට පස්සේ වෙන site එකක page එකක් යවනවා, browser එක ආයෙත් දානවා (“ආයෙත් දානවා”). Shop එකට දෙකම Ana ගෙන් (“8f3a = Ana ✓”). උත්තරේ විතරක් ඒ page එකට පේන්නේ නැහැ (“උත්තරේ පේන්නේ නැහැ”).

#### Beginner

**In simple words**

The shopkeeper looks at the collar, not at the handwriting. And the collar is always on the dog, whoever wrote the note. But the dog runs back to Ana with the answer. So the stranger can send a note, and never hears what happened.

**Like in real life**

A company card that works for anyone who’s holding it.

**සරලව කිව්වොත්**

කඩේ මාමා බලන්නේ පටිය, අකුරු නෙවෙයි. කොළේ ලිව්වේ කවුරු වුණත් පටිය හැම වෙලේම බල්ලාගේ බෙල්ලේ. හැබැයි බල්ලා උත්තරේ අරන් දුවන්නේ Ana ළඟට. ඒ නිසා නාඳුනන කෙනාට කොළයක් යවන්න පුළුවන්, වුණේ මොකක්ද කියලා දැනගන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අතේ තියාගෙන ඉන්න ඕනම කෙනෙක්ට වැඩ කරන company card එකක් වගේ.

#### Advanced

**How it works**

- **The cookie proves which browser it is:** not which page asked, or that Ana wanted it. The browser adds it by itself (ambient authority).
- **The shop is a confused deputy:** it has the power to act, and uses it for the wrong person.
- **Sending isn’t reading:** the same-origin policy keeps the answer from the other page. So CSRF changes things; it doesn’t steal data.
- **Not like XSS:** there, bad code runs inside your page and can read everything. Here it stays outside.
- **A token in an Authorization header isn’t affected:** the browser doesn’t add that by itself.

**Example**

_Another site’s page_

```
✓ sends a request to the shop
✓ has Ana’s cookie added to it
✗ reads the cookie
✗ reads the answer
```

**මෙය වැඩ කරන හැටි**

- **Cookie එකෙන් කියන්නේ කොයි browser එකද කියලා:** කොයි page එකද ඇහුවේ, Ana ට ඒක ඕනෙද කියලා නෙවෙයි. Browser එක ඒක තමන්ම දානවා (ambient authority).
- **Shop එක confused deputy කෙනෙක්:** වැඩේ කරන්න බලය තියෙනවා, ඒක වැරදි කෙනාට පාවිච්චි කරනවා.
- **යවන එක කියවන එක නෙවෙයි:** same-origin policy එක උත්තරේ අනිත් page එකට දෙන්නේ නැහැ. ඒ නිසා CSRF එකෙන් දේවල් වෙනස් කරනවා, data හොරකම් කරන්නේ නැහැ.
- **XSS වගේ නෙවෙයි:** එතකොට නරක code එක ඔයාගේ page එක ඇතුළේ run වෙලා ඔක්කොම කියවනවා. මෙතන ඒක එළියේ.
- **Authorization header එකේ token එකකට මේක බලපාන්නේ නැහැ:** browser එක ඒක තමන්ම දාන්නේ නැහැ.

**උදාහරණය**

_වෙන site එකක page එකක්_

```
✓ shop එකට request එකක් යවනවා
✓ Ana ගේ cookie එක ඒකට වැටෙනවා
✗ cookie එක කියවනවා
✗ උත්තරේ කියවනවා
```

_Words to know:_ Ambient authority, Confused deputy · _Message:_ POST /address, from another site’s page

---

### 3. What can be forged · බොරුවට යවන්න පුළුවන් මොනවද

**Watch:** Another site’s page sends a plain form, and it arrives (“form: arrived”). Then it tries JSON. The browser asks the shop first (“asks first”). The shop doesn’t allow it, so the request is never sent (“JSON: never sent”).

**බලන්න:** වෙන site එකක page එකක් සාමාන්‍ය form එකක් යවනවා, ඒක එනවා (“form: ආවා”). ඊට පස්සේ JSON යවන්න හදනවා. Browser එක මුලින් shop එකෙන් අහනවා (“මුලින් අහනවා”). Shop එක ඉඩ දෙන්නේ නැහැ, ඒ නිසා request එක යවන්නෙම නැහැ (“JSON: ගියේ නැහැ”).

#### Beginner

**In simple words**

A little note fits in the dog’s bag, so the dog just takes it. But a big box? The dog has never carried one. It runs to the shopkeeper first: “May the stranger send a box?” He shakes his head. So the box stays where it is.

**Like in real life**

Anyone can push a letter through your door. For a wardrobe, they have to ring first.

**සරලව කිව්වොත්**

පොඩි කොළයක් බල්ලාගේ bag එකට දාන්න පුළුවන්, ඒ නිසා බල්ලා ඒක අරන් යනවා. හැබැයි ලොකු පෙට්ටියක්? බල්ලා කවදාවත් එහෙම එකක් ගෙනිහින් නැහැ. මුලින් කඩේ මාමා ළඟට දුවනවා: “නාඳුනන කෙනෙක් පෙට්ටියක් එවන්නද?” මාමා බැහැ කියනවා. ඒ නිසා පෙට්ටිය තිබුණ තැනමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඕනම කෙනෙක්ට ඔයාගේ දොර යටින් ලියුමක් දාන්න පුළුවන්. අල්මාරියක් නම් මුලින් bell එක ගහන්න ඕනේ.

#### Advanced

**How it works**

- **Any site may send what a form can send:** this is a simple request: GET, or POST with one of three content types. Forms could always do that, so it has to keep working (MDN).
- **Everything else asks first:** JSON, a header of your own, PUT, DELETE: the browser sends a CORS preflight. If the server doesn’t agree, the real request is never sent.
- **So a JSON API is safer, if it’s strict:** refuse text/plain, and never allow every origin together with cookies.
- **A header of your own does the same:** even for requests without a body (RFC 10017 §6.1.3.3.2).

**Example**

_From another site’s page_

```
<form method=post> → sent
POST, text/plain → sent
POST, JSON → asks first
your own header → asks first
PUT, DELETE → asks first
```

**මෙය වැඩ කරන හැටි**

- **Form එකකට යවන්න පුළුවන් දේ ඕනම site එකකට යවන්න පුළුවන්:** මේක simple request එකක්: GET, නැත්නම් content types තුනකින් එකක් තියෙන POST. Forms වලට හැමදාම ඒක පුළුවන්, ඒ නිසා දිගටම වැඩ කරන්න ඕනේ (MDN).
- **අනිත් ඔක්කොම මුලින් අහනවා:** JSON, ඔයාගේම header එකක්, PUT, DELETE: browser එක CORS preflight එකක් යවනවා. Server එක එකඟ නැත්නම්, ඇත්ත request එක යවන්නෙම නැහැ.
- **JSON API එකක් වඩා ආරක්ෂිතයි, තද නම්:** text/plain ගන්න එපා, cookies එක්ක හැම origin එකකටම ඉඩ දෙන්න එපා.
- **ඔයාගේම header එකකිනුත් ඒකම වෙනවා:** body එකක් නැති requests වලටත් (RFC 10017 §6.1.3.3.2).

**උදාහරණය**

_වෙන site එකක page එකකින්_

```
<form method=post> → යනවා
POST, text/plain → යනවා
POST, JSON → මුලින් අහනවා
ඔයාගේම header එකක් → මුලින් අහනවා
PUT, DELETE → මුලින් අහනවා
```

_Words to know:_ Simple request, Preflight request · _Message:_ The browser asks: may other.example send this?

---

## Keeping it out · එන්න දෙන්නේ නැහැ

### 4. Looking changes nothing · බැලුවාට මුකුත් වෙනස් වෙන්නේ නැහැ

**Watch:** At this shop, a mere link can change the address. Another site’s page uses it (“a link changed it!”). Then the shop fixes it: now a link only shows something (“only looked ✓”).

**බලන්න:** මේ shop එකේ නිකන් link එකකින් address එක මාරු කරන්න පුළුවන්. වෙන site එකක page එකක් ඒක පාවිච්චි කරනවා (“link එකෙන් මාරු වුණා!”). ඊට පස්සේ shop එක ඒක හදනවා: දැන් link එකකින් පෙන්නනවා විතරයි (“බැලුවා විතරයි ✓”).

#### Beginner

**In simple words**

Imagine that looking at a cake in the window means you’ve bought it! Anyone could point and shout: “Look, over there!” So here’s the rule: looking never changes anything.

**Like in real life**

A door bell. Ringing it shouldn’t unlock the door.

**සරලව කිව්වොත්**

වීදුරුවෙන් cake එකක් බැලුවාම ඒක ගත්තා වෙනවා කියලා හිතන්නකෝ! එතකොට ඕනම කෙනෙක්ට අත දික් කරලා “අන්න අර බලන්න!” කියලා කෑගහන්න පුළුවන්. ඒ නිසා නීතිය මේකයි: බැලුවාට කවදාවත් මුකුත් වෙනස් වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දොරේ bell එකක් වගේ. ඒක ගැහුවාට දොර ඇරෙන්න හොඳ නැහැ.

#### Advanced

**How it works**

- **GET must never change anything:** any page can cause one, with a link or a picture.
- **Lax doesn’t stop it:** the cookie goes along when Ana follows a link (the cookie module). OWASP calls this the most common way that SameSite fails.
- **Watch out for “method override”:** some frameworks let a GET count as a POST (MDN). Switch it off.
- **Other things follow links too:** browsers load pages in advance, and mail scanners open them.

**Example**

_Showing and changing, kept apart_

```
// ✗ a link is enough
app.get("/address/change", change);

// ✓
app.get("/address", show);
app.post("/address", change);
```

**මෙය වැඩ කරන හැටි**

- **GET එකකින් කවදාවත් මුකුත් වෙනස් වෙන්න හොඳ නැහැ:** ඕනම page එකකට link එකකින්, පින්තූරයකින් GET එකක් යවන්න පුළුවන්.
- **Lax මේක නවත්තන්නේ නැහැ:** Ana link එකක් click කරද්දී cookie එකත් යනවා (cookie module එක). SameSite වරදින්නේ වැඩියෙන්ම මෙහෙම කියලා OWASP කියනවා.
- **“Method override” ගැන පරිස්සම් වෙන්න:** සමහර frameworks GET එකක් POST එකක් විදිහට ගන්නවා (MDN). ඒක off කරන්න.
- **Links open කරන්නේ මිනිස්සු විතරක් නෙවෙයි:** browsers කලින්ම pages load කරනවා, mail scanners links open කරනවා.

**උදාහරණය**

_පෙන්නන එකයි වෙනස් කරන එකයි වෙන වෙනම_

```
// ✗ a link is enough
app.get("/address/change", change);

// ✓
app.get("/address", show);
app.post("/address", change);
```

_Words to know:_ Safe method · _Message:_ GET /address/change, from another site’s link

---

### 5. A secret word · රහස් වචනයක්

**Watch:** The shop sends its page with a secret word in the form (“knows: k7Q2”). When Ana sends the form, the word comes back, and the shop accepts it (“k7Q2 ✓”). Another site’s page doesn’t know the word (“no word: refused”).

**බලන්න:** Shop එක form එකේ රහස් වචනයක් දාලා page එක යවනවා (“දන්නවා: k7Q2”). Ana form එක යවද්දී වචනේ ආපහු එනවා, shop එක ඒක ගන්නවා (“k7Q2 ✓”). වෙන site එකක page එක ඒ වචනේ දන්නේ නැහැ (“වචනේ නැහැ: බැහැ”).

#### Beginner

**In simple words**

Every morning, the shopkeeper whispers a secret word to Ana. She writes it on each note. The stranger doesn’t know it. So when his note comes, the shopkeeper says: “No word? No, thank you.”

**Like in real life**

The code word that your parents agree with the person who picks you up.

**සරලව කිව්වොත්**

හැමදාම උදේ කඩේ මාමා Ana ගේ කනට රහස් වචනයක් කියනවා. එයා ඒක හැම කොළයකම ලියනවා. නාඳුනන කෙනා ඒක දන්නේ නැහැ. ඒ නිසා එයාගේ කොළේ ආවාම මාමා කියනවා: “වචනේ නැද්ද? එහෙනම් බැහැ.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාව ගන්න එන කෙනා එක්ක අම්මයි තාත්තයි කතා කරගත්ත code word එක වගේ.

#### Advanced

**How it works**

- **A CSRF token is a random value:** the server puts it into its own pages, and expects it back. The other site can’t guess it, and can’t read it: the same-origin policy keeps the page from it.
- **Two ways to check it (OWASP):** keep it in the session (synchronizer token), or, without server state, sign it together with the session (signed double-submit cookie).
- **Not in a cookie alone:** the browser would send that by itself. It has to come back in a field or a header. And never in the address, where it leaks.
- **Don’t build it yourself:** Django, Rails, Laravel and .NET have it.

**Example**

_The shop’s own form_

```
<form method="post"
      action="/address">
  <input type="hidden"
         name="csrf" value="k7Q2…">
  <input name="street">
</form>
```

**මෙය වැඩ කරන හැටි**

- **CSRF token එකක් කියන්නේ random value එකක්:** server එක ඒක තමන්ගේ pages වලට දාලා, ආපහු එනකම් බලනවා. අනිත් site එකට ඒක අනුමාන කරන්නත් බැහැ, කියවන්නත් බැහැ: same-origin policy එක page එක පෙන්නන්නේ නැහැ.
- **Check කරන විදිහ දෙකයි (OWASP):** session එකේ තියාගන්නවා (synchronizer token), නැත්නම් server එකේ මුකුත් තියාගන්නේ නැතුව session එකත් එක්ක sign කරනවා (signed double-submit cookie).
- **Cookie එකක විතරක් තියන්න එපා:** browser එක ඒක තමන්ම යවනවා. ඒක field එකකින් හෝ header එකකින් ආපහු එන්න ඕනේ. Address එකේ දාන්නම එපා, එතනින් එළියට යනවා.
- **තමන්ම හදන්න එපා:** Django, Rails, Laravel, .NET වල ඒක තියෙනවා.

**උදාහරණය**

_Shop එකේම form එක_

```
<form method="post"
      action="/address">
  <input type="hidden"
         name="csrf" value="k7Q2…">
  <input name="street">
</form>
```

_Words to know:_ CSRF token · _Message:_ POST /address, with the token

---

### 6. Where did it come from? · ආවේ කොහෙන්ද?

**Watch:** The shop’s page sends a request, and the browser says where it came from (“from: same-origin”). The shop accepts it (“same-origin ✓”). Then another site’s page sends one (“from: cross-site”), and the shop refuses (“cross-site: refused”).

**බලන්න:** Shop එකේ page එක request එකක් යවනවා, ඒක ආවේ කොහෙන්ද කියලා browser එක කියනවා (“same-origin එකෙන්”). Shop එක ඒක ගන්නවා (“same-origin ✓”). ඊට පස්සේ වෙන site එකක page එකක් යවනවා (“cross-site එකෙන්”), shop එක බැහැ කියනවා (“cross-site: බැහැ”).

#### Beginner

**In simple words**

This dog can’t lie. It tells the shopkeeper where it got the note: “From Ana’s house”, or “From a stranger in the street”. He only takes the notes from Ana’s house.

**Like in real life**

A postmark. It shows where a letter was posted, whatever the letter says.

**සරලව කිව්වොත්**

මේ බල්ලාට බොරු කියන්න බැහැ. කොළේ ගත්තේ කොහෙන්ද කියලා කඩේ මාමාට කියනවා: “Ana ගේ ගෙදරින්”, නැත්නම් “පාරේ හිටපු නාඳුනන කෙනෙක්ගෙන්”. මාමා ගන්නේ Ana ගේ ගෙදරින් එන කොළ විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලියුමක තියෙන post office seal එක වගේ. ලියුමේ මොනවා තිබුණත්, ඒක post කළේ කොහෙන්ද කියලා පේනවා.

#### Advanced

**How it works**

- **Sec-Fetch-Site says who caused the request:** same-origin, same-site, cross-site, or none (Ana herself, for example with a bookmark). Pages can’t set it. All the main browsers have sent it since March 2023.
- **If it’s missing, check Origin:** that’s an older header. OWASP says this fallback is a must. If that’s missing too, refuse.
- **Only for requests that change something:** or nobody could link to you. It needs HTTPS.
- **Token or sender check?** OWASP’s order: what your framework has, then tokens, or, if you only support modern browsers, this check. It’s the least work, because the page doesn’t change.

**Example**

_Sec-Fetch-Site, for a POST_

```
same-origin → accept
none → accept
same-site → refuse
cross-site → refuse
(missing) → check Origin
```

**මෙය වැඩ කරන හැටි**

- **Request එක ආවේ කාගෙන්ද කියලා Sec-Fetch-Site කියනවා:** same-origin, same-site, cross-site, නැත්නම් none (Ana ම, bookmark එකකින් වගේ). Pages වලට ඒක දාන්න බැහැ. 2023 මාර්තු ඉඳන් ප්‍රධාන browsers ඔක්කොම ඒක යවනවා.
- **ඒක නැත්නම් Origin බලන්න:** ඒක පරණ header එකක්. මේ fallback එක අනිවාර්යයි කියලා OWASP කියනවා. ඒකත් නැත්නම් බැහැ කියන්න.
- **දෙයක් වෙනස් කරන requests වලට විතරයි:** නැත්නම් කාටවත් ඔයාගේ site එකට link කරන්න බැහැ. HTTPS ඕනේ.
- **Token එකද, මේ check එකද?** OWASP කියන පිළිවෙළ: framework එකේ තියෙන දේ, ඊට පස්සේ tokens, නැත්නම් අලුත් browsers විතරක් නම් මේ check එක. Page එක වෙනස් වෙන්නේ නැති නිසා වැඩ අඩුම මේකේ.

**උදාහරණය**

_POST එකකට, Sec-Fetch-Site_

```
same-origin → ගන්නවා
none → ගන්නවා
same-site → බැහැ
cross-site → බැහැ
(නැත්නම්) → Origin බලනවා
```

_Words to know:_ Fetch metadata, Origin · _Message:_ POST /address, from the shop’s page

---

## In a real app · ඇත්ත app එකක

### 7. In a React app · React app එකකදී

**Watch:** The shop now runs on Next.js. Its own page calls a Server Action, and Next.js accepts it (“Origin = Host ✓”). Another site’s page tries the same, and is refused (“Origin ≠ Host: refused”). Then it tries an API route, where nobody checks (“API route: not checked”).

**බලන්න:** Shop එක දැන් Next.js. තමන්ගේම page එක Server Action එකක් call කරනවා, Next.js ඒක ගන්නවා (“Origin = Host ✓”). වෙන site එකක page එකක් ඒකම කරන්න හදනවා, බැහැ කියනවා (“Origin ≠ Host: බැහැ”). ඊට පස්සේ කවුරුත් check නොකරන API route එකක් try කරනවා (“API route: check නැහැ”).

#### Beginner

**In simple words**

Some dogs come from dog school, and already know: no notes from strangers! That’s lovely. But ask what it learned. Maybe it only watches the front door, and the back door is open.

**Like in real life**

A new house with an alarm. Check which windows it covers.

**සරලව කිව්වොත්**

සමහර බල්ලෝ බල්ලන්ගේ school එකට ගිහින්, නාඳුනන අයගෙන් කොළ ගන්න හොඳ නැහැ කියලා දන්නවා. හරිම හොඳයි! හැබැයි ඉගෙනගත්තේ මොනවද කියලා අහන්න. සමහරවිට බලන්නේ ඉස්සරහ දොර විතරයි, පිටිපස්සේ දොර ඇරලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Alarm එකක් තියෙන අලුත් ගෙදරක් වගේ. ඒක වැඩ කරන්නේ කොයි ජනෙල් වලටද කියලා බලන්න.

#### Advanced

**How it works**

- **Server Actions are protected:** they only accept POST, and Next.js compares Origin with Host.
- **Behind a proxy, the two may differ:** list your own hosts in serverActions.allowedOrigins. Don’t allow more than that.
- **API routes (route.ts) have no such check:** if they use cookies and change something, add one (step 6), or accept JSON and nothing else (step 3).
- **It’s not a permission check:** anyone can call a Server Action directly, so each one has to check who’s asking and what they may do.

**Example**

_A check for an API route_

```
// route.ts, inside POST(req)
const from = req.headers
  .get("origin");

if (from !== "https://shop.example") {
  return new Response("", {
    status: 403,
  });
}
```

**මෙය වැඩ කරන හැටි**

- **Server Actions ආරක්ෂිතයි:** POST විතරයි ගන්නේ, Next.js Origin එක Host එකත් එක්ක බලනවා.
- **Proxy එකක් පිටිපස්සේ නම් දෙක වෙනස් වෙන්න පුළුවන්:** ඔයාගේ hosts, serverActions.allowedOrigins එකේ දාන්න. ඊට වඩා ඉඩ දෙන්න එපා.
- **API routes (route.ts) වලට එහෙම check එකක් නැහැ:** cookies පාවිච්චි කරලා දෙයක් වෙනස් කරනවා නම්, check එකක් දාන්න (පියවර 6), නැත්නම් JSON විතරක් ගන්න (පියවර 3).
- **මේක permission check එකක් නෙවෙයි:** ඕනම කෙනෙක්ට Server Action එකක් කෙළින්ම call කරන්න පුළුවන්, ඒ නිසා අහන්නේ කවුද, එයාට මොනවා කරන්න පුළුවන්ද කියලා හැම එකක්ම බලන්න ඕනේ.

**උදාහරණය**

_API route එකකට check එකක්_

```
// route.ts, inside POST(req)
const from = req.headers
  .get("origin");

if (from !== "https://shop.example") {
  return new Response("", {
    status: 403,
  });
}
```

_Words to know:_ Server Action · _Message:_ A Server Action, called by another site’s page

---

### 8. All the layers · Layers ඔක්කොම

**Watch:** Another site’s page tries once more. The browser keeps the cookie back (“SameSite: no cookie”), and the shop refuses as well (“cross-site: refused”). Then Ana really changes her address. Because it matters, the shop asks for her password (“password, please”) and saves it (“address: Ana’s”).

**බලන්න:** වෙන site එකක page එකක් තව පාරක් try කරනවා. Browser එක cookie එක තියාගන්නවා (“SameSite: cookie නැහැ”), shop එකත් බැහැ කියනවා (“cross-site: බැහැ”). ඊට පස්සේ Ana ඇත්තටම address එක මාරු කරනවා. ඒක වැදගත් නිසා shop එක password එක අහනවා (“password එක දෙන්න”), ඊට පස්සේ save කරනවා (“address: Ana ගේ”).

#### Beginner

**In simple words**

Now we do it all. The dog doesn’t go near strangers. Notes need the secret word. The shopkeeper asks where they come from. And before something big, he rings Ana: “Is that really what you want?”

**Like in real life**

A bank. It has a lock, a camera, and for a lot of money they call you.

**සරලව කිව්වොත්**

දැන් අපි ඔක්කොම කරනවා. බල්ලා නාඳුනන අය ළඟට යන්නේ නැහැ. කොළ වල රහස් වචනේ තියෙන්න ඕනේ. කඩේ මාමා ආවේ කොහෙන්ද කියලා අහනවා. ලොකු දෙයකට කලින් Ana ට call කරනවා: “මේක ඇත්තටම ඕනෙද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bank එකක් වගේ. Lock එකක් තියෙනවා, camera එකක් තියෙනවා, ලොකු ගාණකට ඔයාට call කරනවා.

#### Advanced

**How it works**

- **First, one main defence:** your framework’s, a token, or the sender check.
- **Then SameSite:** it keeps the cookie at home. It’s a second layer: it trusts your subdomains, and not every browser treats it the same (OWASP).
- **For what matters most, the password again:** not a CAPTCHA: that only shows that somebody is human.
- **XSS breaks all of them (OWASP):** a script in your own page can read the token, and its requests are same-origin.
- **Check every place that changes something:** also the old ones, and the sign-in (scenario “Signed in as someone else”).

**Example**

_The layers, in order_

```
1. GET changes nothing
2. token or sender check
3. SameSite=Lax or Strict
4. password for what matters
```

**මෙය වැඩ කරන හැටි**

- **මුලින්ම ප්‍රධාන ආරක්ෂාවක්:** framework එකේ එක, token එකක්, නැත්නම් ආවේ කොහෙන්ද කියන check එක.
- **ඊට පස්සේ SameSite:** cookie එක යන්න දෙන්නේ නැහැ. ඒක දෙවෙනි layer එක: ඔයාගේ subdomains විශ්වාස කරනවා, හැම browser එකම එක විදිහට කරන්නේ නැහැ (OWASP).
- **වැදගත්ම දේට ආයෙත් password එක:** CAPTCHA එකක් නෙවෙයි: ඒකෙන් පේන්නේ කවුරුහරි මනුස්සයෙක් කියලා විතරයි.
- **XSS මේ ඔක්කොම කඩනවා (OWASP):** ඔයාගේම page එකේ script එකකට token එක කියවන්න පුළුවන්, ඒකේ requests same-origin.
- **දෙයක් වෙනස් කරන හැම තැනක්ම බලන්න:** පරණ ඒවාත්, sign-in එකත් (scenario “වෙන කෙනෙක් විදිහට sign in”).

**උදාහරණය**

_පිළිවෙළට layers_

```
1. GET එකෙන් වෙනස් වෙන්නේ නැහැ
2. token එකක්, නැත්නම් check එක
3. SameSite=Lax හෝ Strict
4. වැදගත් දේට password එක
```

_Words to know:_ Defence in depth, Re-authentication · _Message:_ POST /address, from another site’s page, without the cookie

---

## Scenarios

## Scenario: Signed in as someone else · වෙන කෙනෙක් විදිහට sign in

Another site signs Ana in to the attacker’s account, and she saves her card there. The sign-in form needs protection too.

වෙන site එකක් Ana ව attacker ගේ account එකට sign in කරනවා, එයා card එක එතන save කරනවා. Sign-in form එකටත් ආරක්ෂාව ඕනේ.

### 1. The wrong name on the collar · පටියේ වැරදි නමක්

**Watch:** Ana isn’t signed in. Another site’s page sends the shop’s sign-in form, with the attacker’s name and password. The shop answers with a cookie (“cookie: the attacker’s”). Ana doesn’t notice. She saves her card on the shop’s page, and it lands in the wrong account (“card: attacker’s account”).

**බලන්න:** Ana sign in වෙලා නැහැ. වෙන site එකක page එකක් shop එකේ sign-in form එක යවනවා, attacker ගේ නමයි password එකයි දාලා. Shop එක cookie එකකින් උත්තර දෙනවා (“cookie: attacker ගේ”). Ana ට තේරෙන්නේ නැහැ. එයා shop එකේ page එකේ card එක save කරනවා, ඒක යන්නේ වැරදි account එකට (“card: attacker ගේ account”).

#### Beginner

**In simple words**

The stranger swaps the dog’s collar. Now it has his name on it! Ana sends her pocket money to the shopkeeper, and he puts it in the stranger’s box.

**Like in real life**

Putting your coat in a locker, when somebody else has the key.

**සරලව කිව්වොත්**

නාඳුනන කෙනා බල්ලාගේ පටිය මාරු කරනවා. දැන් ඒකේ තියෙන්නේ එයාගේ නම! Ana එයාගේ සල්ලි කඩේ මාමාට යවනවා, මාමා ඒක දාන්නේ නාඳුනන කෙනාගේ පෙට්ටියට.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

යතුර වෙන කෙනෙක් ළඟ තියෙන locker එකකට ඔයාගේ කබාය දානවා වගේ.

#### Advanced

**How it works**

- **This is login CSRF:** the sign-in form is often left out, because “there’s no session yet”.
- **SameSite doesn’t help:** no cookie has to be sent, and the answer may set one (6265bis §5.7).
- **The fix:** protect the sign-in form as well, with the sender check, or with a token in a session for guests. After the sign-in, start a new session (the session module).
- **And show it clearly:** people should see which account they’re in.

**Example**

_The sign-in form, protected too_

```
POST /sign-in
Sec-Fetch-Site: cross-site
→ 403 Forbidden
```

**මෙය වැඩ කරන හැටි**

- **මේකට login CSRF කියනවා:** “තාම session එකක් නැහැනේ” කියලා sign-in form එක ගොඩක් වෙලාවට අමතක කරනවා.
- **SameSite උදව් වෙන්නේ නැහැ:** cookie එකක් යවන්න ඕනේ නැහැ, උත්තරෙන් එකක් දාන්න පුළුවන් (6265bis §5.7).
- **විසඳුම:** sign-in form එකත් ආරක්ෂා කරන්න: ආවේ කොහෙන්ද කියන check එකෙන්, නැත්නම් guest session එකක token එකකින්. Sign in වුණාට පස්සේ අලුත් session එකක් පටන් ගන්න (session module එක).
- **පැහැදිලිව පෙන්නන්න:** ඉන්නේ කොයි account එකේද කියලා මිනිස්සුන්ට පේන්න ඕනේ.

**උදාහරණය**

_Sign-in form එකත් ආරක්ෂිතයි_

```
POST /sign-in
Sec-Fetch-Site: cross-site
→ 403 Forbidden
```

_Words to know:_ Cross-site request forgery (CSRF), CSRF token · _Message:_ A cookie for the attacker’s account

---

## Scenario: The blog next door · අල්ලපු ගෙදර blog එක

The shop’s own blog is hacked. SameSite lets its requests through, but a strict check of the sender doesn’t.

Shop එකේම blog එක hack වෙලා. SameSite ඒකේ requests වලට ඉඩ දෙනවා, තද check එකක් දෙන්නේ නැහැ.

### 1. Same site, wrong page · එකම site එක, වැරදි page එක

**Watch:** The shop’s blog has been hacked, and its page sends a request. For the browser it’s the same site, so the cookie goes along (“from: same-site”). The shop accepts anything from its own site (“same-site: accepted!”). Then the shop gets stricter, and only its own origin counts (“same-site: refused”).

**බලන්න:** Shop එකේ blog එක hack වෙලා, ඒකේ page එකක් request එකක් යවනවා. Browser එකට ඒක එකම site එක, ඒ නිසා cookie එකත් යනවා (“same-site එකෙන්”). Shop එක තමන්ගේ site එකෙන් එන ඕනම දෙයක් ගන්නවා (“same-site: ගත්තා!”). ඊට පස්සේ shop එක තද වෙනවා, තමන්ගේම origin එක විතරයි ගන්නේ (“same-site: බැහැ”).

#### Beginner

**In simple words**

The dog says: “From Ana’s house.” But Ana lives in a big house with many doors. The note came from a neighbour! So the shopkeeper asks: “From which door?”

**Like in real life**

A key that opens every flat in the building.

**සරලව කිව්වොත්**

බල්ලා කියනවා: “Ana ගේ ගෙදරින්.” හැබැයි Ana ඉන්නේ දොරවල් ගොඩක් තියෙන ලොකු ගෙදරක. කොළේ ආවේ අල්ලපු ගෙදර කෙනෙක්ගෙන්! ඒ නිසා කඩේ මාමා අහනවා: “කොයි දොරෙන්ද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Building එකේ හැම ගෙදරක්ම අරින යතුරක් වගේ.

#### Advanced

**How it works**

- **Same-site means every subdomain:** the blog, an old test server, a page that a customer hosts with you. If one is taken over, its requests pass.
- **So accept only same-origin for changes:** unless you control every subdomain (OWASP).
- **A token works too:** the blog can’t read the shop’s pages.
- **Check the cookie’s Domain:** if it has one, the hacked blog even receives the cookie. Take it out (the cookie module).

**Example**

_Two checks, one hacked blog_

```
Origin: https://blog.shop.example
Sec-Fetch-Site: same-site

✗ if (site !== "cross-site") accept
✓ if (site === "same-origin") accept
```

**මෙය වැඩ කරන හැටි**

- **Same-site කියන්නේ හැම subdomain එකක්ම:** blog එක, පරණ test server එකක්, customer කෙනෙක් ඔයා ළඟ host කරන page එකක්. එකක් අල්ලගත්තොත් ඒකේ requests එනවා.
- **ඒ නිසා වෙනස්කම් වලට same-origin විතරක් ගන්න:** හැම subdomain එකක්ම ඔයාගේ පාලනයේ නැත්නම් (OWASP).
- **Token එකකුත් වැඩ:** blog එකට shop එකේ pages කියවන්න බැහැ.
- **Cookie එකේ Domain එක බලන්න:** ඒක තියෙනවා නම්, hack වුණ blog එකට cookie එකත් ලැබෙනවා. අයින් කරන්න (cookie module එක).

**උදාහරණය**

_Checks දෙකක්, hack වුණ blog එකක්_

```
Origin: https://blog.shop.example
Sec-Fetch-Site: same-site

✗ if (site !== "cross-site") accept
✓ if (site === "same-origin") accept
```

_Words to know:_ Fetch metadata, Origin · _Message:_ POST /address, from the blog’s page

---

## Parts of the scene

### Shop’s page (shop-page)

|                   | English                                                                                                                                                                                   | සිංහල                                                                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Page from shop.example                                                                                                                                                                    | shop.example එකේ page එකක්                                                                                                                                                                       |
| Simple summary    | Ana’s own note.                                                                                                                                                                           | Ana ගේම කොළේ.                                                                                                                                                                                   |
| Like in real life | Like a note in your own handwriting.                                                                                                                                                      | ඔයාගේම අකුරින් ලියපු කොළයක් වගේ.                                                                                                                                                                      |
| What it does      | Says what Ana wants; Knows the secret word                                                                                                                                                | Ana ට ඕන දේ කියනවා; රහස් වචනේ දන්නවා                                                                                                                                                               |
| Talks to          | Ana’s browser                                                                                                                                                                             | Ana’s browser                                                                                                                                                                                   |
| Technical summary | A page from the shop’s own origin. It can read the token, and its requests are same-origin.                                                                                               | Shop එකේම origin එකේ page එකක්. Token එක කියවන්න පුළුවන්, requests same-origin.                                                                                                                       |
| How it works      | The shop delivers it, with a token in the form if it uses one. When Ana sends the form, the browser adds her cookie and Sec-Fetch-Site: same-origin. No other page can read what’s in it. | Shop එක මේක යවනවා, token එකක් පාවිච්චි කරනවා නම් form එකේ ඒකත් තියෙනවා. Ana form එක යවද්දී browser එක එයාගේ cookie එකයි Sec-Fetch-Site: same-origin ඒකයි දානවා. ඇතුළේ තියෙන දේ වෙන කිසිම page එකකට කියවන්න බැහැ. |
| Responsibilities  | Send the token back; Change things only with POST and the like                                                                                                                            | Token එක ආපහු යවනවා; දේවල් වෙනස් කරන්නේ POST වගේ ඒවායින් විතරයි                                                                                                                                         |
| Inputs            | HTML from the shop; What Ana types                                                                                                                                                        | Shop එකෙන් එන HTML; Ana type කරන දේ                                                                                                                                                              |
| Outputs           | Requests that Ana meant to send                                                                                                                                                           | Ana යවන්න හිතපු requests                                                                                                                                                                           |
| Examples          | knows: k7Q2                                                                                                                                                                               | දන්නවා: k7Q2                                                                                                                                                                                     |
| Advantages        | The same-origin policy protects its content                                                                                                                                               | Same-origin policy එක ඇතුළේ තියෙන දේ ආරක්ෂා කරනවා                                                                                                                                                  |
| Limitations       | A script that gets in (XSS) has the same rights                                                                                                                                           | ඇතුළට එන script එකකටත් (XSS) ඒ අයිතිම තියෙනවා                                                                                                                                                        |
| Technologies      | HTML forms, fetch(), React                                                                                                                                                                |                                                                                                                                                                                                 |

### Another site’s page (other-page)

|                   | English                                                                                                                                                                                                       | සිංහල                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Page from other.example                                                                                                                                                                                       | other.example එකේ page එකක්                                                                                                                                         |
| Simple summary    | The stranger’s note.                                                                                                                                                                                          | නාඳුනන කෙනාගේ කොළේ.                                                                                                                                                 |
| Like in real life | Like someone who talks to your dog behind your back.                                                                                                                                                          | ඔයාට හොරෙන් ඔයාගේ බල්ලාට කතා කරන කෙනෙක් වගේ.                                                                                                                          |
| What it does      | Slips a note into the bag; Never hears the answer                                                                                                                                                             | Bag එකට කොළයක් දානවා; උත්තරේ ඇහෙන්නේ නැහැ                                                                                                                             |
| Talks to          | Ana’s browser                                                                                                                                                                                                 | Ana’s browser                                                                                                                                                      |
| Technical summary | Any page from another site. It can make the browser send requests to the shop, but it can’t read the answers.                                                                                                 | වෙන site එකක ඕනම page එකක්. Browser එකෙන් shop එකට requests යවන්න පුළුවන්, උත්තර කියවන්න බැහැ.                                                                              |
| How it works      | It may hold a link, a picture or a form that points to the shop. The web has always allowed that. The browser sends the request with what it knows about the shop, cookies included, unless SameSite says no. | ඒකේ shop එකට යන link එකක්, පින්තූරයක්, form එකක් තියෙන්න පුළුවන්. Web එකේ හැමදාම ඒකට ඉඩ තියෙනවා. SameSite බැහැ කියන්නේ නැත්නම්, browser එක shop එකේ cookies එක්කම request එක යවනවා. |
| Responsibilities  | None: it doesn’t belong to the shop                                                                                                                                                                           | මුකුත් නැහැ: මේක shop එකේ නෙවෙයි                                                                                                                                       |
| Inputs            | A visit from Ana                                                                                                                                                                                              | Ana ගේ visit එකක්                                                                                                                                                   |
| Outputs           | Requests that Ana didn’t make                                                                                                                                                                                 | Ana යවපු නැති requests                                                                                                                                               |
| Examples          | can’t read the answer; JSON: never sent                                                                                                                                                                       | උත්තරේ පේන්නේ නැහැ; JSON: ගියේ නැහැ                                                                                                                                   |
| Advantages        | Links between sites are what makes the web work                                                                                                                                                               | Web එක වැඩ කරන්නේ sites අතර links වලින්                                                                                                                               |
| Limitations       | Doesn’t know the token, and can’t hide where it comes from                                                                                                                                                    | Token එක දන්නේ නැහැ, ආපු තැන හංගන්නත් බැහැ                                                                                                                             |
| Technologies      | Any web page                                                                                                                                                                                                  |                                                                                                                                                                    |

### Blog’s page (blog-page)

|                   | English                                                                                                                                                                                         | සිංහල                                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Page from blog.shop.example                                                                                                                                                                     | blog.shop.example එකේ page එකක්                                                                                                                                                   |
| Simple summary    | A note from a neighbour in the same house.                                                                                                                                                      | එකම building එකේ අල්ලපු ගෙදරින් ආපු කොළයක්.                                                                                                                                            |
| Like in real life | Like someone who lives on your floor, behind another door.                                                                                                                                      | ඔයාගේ තට්ටුවේම, වෙන දොරක් පිටිපස්සේ ඉන්න කෙනෙක් වගේ.                                                                                                                                     |
| What it does      | Tells stories about the shop; Looks like family                                                                                                                                                 | Shop එක ගැන කතා කියනවා; පවුලේ කෙනෙක් වගේ පේනවා                                                                                                                                      |
| Talks to          | Ana’s browser                                                                                                                                                                                   | Ana’s browser                                                                                                                                                                    |
| Technical summary | A page from a subdomain: the same site as the shop, but another origin.                                                                                                                         | Subdomain එකක page එකක්: shop එකේම site එක, හැබැයි වෙන origin එකක්.                                                                                                                 |
| How it works      | Its requests to the shop are same-site, so SameSite cookies go along. But the origin is different, so it can’t read the shop’s pages, and Sec-Fetch-Site says same-site instead of same-origin. | Shop එකට යන ඒකේ requests same-site, ඒ නිසා SameSite cookies ත් යනවා. හැබැයි origin එක වෙනස්, ඒ නිසා shop එකේ pages කියවන්න බැහැ, Sec-Fetch-Site කියන්නේ same-origin නෙවෙයි same-site කියලා. |
| Responsibilities  | Be as safe as the shop, or not be trusted by it                                                                                                                                                 | Shop එක තරම්ම ආරක්ෂිත වෙනවා, නැත්නම් shop එක විශ්වාස කරන්නේ නැහැ                                                                                                                         |
| Inputs            | A visit from Ana                                                                                                                                                                                | Ana ගේ visit එකක්                                                                                                                                                                 |
| Outputs           | Same-site requests                                                                                                                                                                              | Same-site requests                                                                                                                                                               |
| Examples          | from: same-site                                                                                                                                                                                 | same-site එකෙන්                                                                                                                                                                   |
| Advantages        | Can be run by another team                                                                                                                                                                      | වෙන team එකකට බලාගන්න පුළුවන්                                                                                                                                                        |
| Limitations       | If it’s hacked, SameSite is no protection                                                                                                                                                       | ඒක hack වුණොත් SameSite ආරක්ෂාවක් නෙවෙයි                                                                                                                                              |
| Technologies      | WordPress, Any other web server                                                                                                                                                                 |                                                                                                                                                                                  |

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                      | සිංහල                                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Browser                                                                                                                                                                                                      | Browser                                                                                                                                                                        |
| Simple summary    | The dog that carries every note.                                                                                                                                                                             | හැම කොළයක්ම ගෙනියන බල්ලා.                                                                                                                                                         |
| Like in real life | Like a friendly dog that takes notes from anyone.                                                                                                                                                            | ඕනම කෙනෙක්ගෙන් කොළ ගන්න, යාළු බල්ලෙක් වගේ.                                                                                                                                           |
| What it does      | Carries the notes; Always wears Ana’s collar                                                                                                                                                                 | කොළ ගෙනියනවා; හැම වෙලේම Ana ගේ පටිය දාගෙන                                                                                                                                        |
| Talks to          | Shop; Shop’s page; Another site’s page; Blog’s page                                                                                                                                                          | Shop; Shop’s page; Another site’s page; Blog’s page                                                                                                                            |
| Technical summary | Sends the requests, adds the cookies, and tells the server where each request came from.                                                                                                                     | Requests යවනවා, cookies දානවා, හැම request එකක්ම ආවේ කොහෙන්ද කියලා server එකට කියනවා.                                                                                              |
| How it works      | For each request it looks up the cookies of the target, whichever page asked. It also adds Origin and Sec-Fetch-Site, which pages can’t change. For anything a form couldn’t send, it asks the server first. | කොයි page එක ඇහුවත්, හැම request එකකටම යන තැනේ cookies හොයලා දානවා. Pages වලට වෙනස් කරන්න බැරි Origin සහ Sec-Fetch-Site ත් දානවා. Form එකකට යවන්න බැරි ඕනම දෙයකට මුලින් server එකෙන් අහනවා. |
| Responsibilities  | Add the cookies that SameSite allows; Say truthfully who caused the request; Keep answers from pages of other origins                                                                                        | SameSite ඉඩ දෙන cookies දානවා; Request එක ආවේ කාගෙන්ද කියලා ඇත්ත කියනවා; වෙන origins වල pages වලට උත්තර දෙන්නේ නැහැ                                                                  |
| Inputs            | Pages from many sites                                                                                                                                                                                        | Sites ගොඩක pages                                                                                                                                                               |
| Outputs           | Requests with cookies, Origin and Sec-Fetch-Site                                                                                                                                                             | Cookies, Origin, Sec-Fetch-Site එක්ක requests                                                                                                                                   |
| Examples          | adds the cookie; from: cross-site                                                                                                                                                                            | cookie එක දානවා; cross-site එකෙන්                                                                                                                                               |
| Advantages        | Its headers can’t be faked by a page                                                                                                                                                                         | Page එකකට ඒකේ headers බොරුවට හදන්න බැහැ                                                                                                                                          |
| Limitations       | Doesn’t know what Ana wants                                                                                                                                                                                  | Ana ට ඕන මොකක්ද කියලා දන්නේ නැහැ                                                                                                                                                  |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                                                |                                                                                                                                                                                |

### Shop (shop)

|                   | English                                                                                                                                                                                 | සිංහල                                                                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (shop.example)                                                                                                                                                               | Web server (shop.example)                                                                                                                                                                 |
| Simple summary    | The shopkeeper, who has to find out who really wrote the note.                                                                                                                          | කොළේ ඇත්තටම ලිව්වේ කවුද කියලා හොයාගන්න ඕන කඩේ මාමා.                                                                                                                                             |
| Like in real life | Like a teacher who checks if a note is really from your parents.                                                                                                                        | ලියුම ඇත්තටම අම්මගෙන්ද කියලා බලන teacher කෙනෙක් වගේ.                                                                                                                                             |
| What it does      | Looks at the collar; Asks for the secret word, or where the note comes from                                                                                                             | පටිය බලනවා; රහස් වචනේ, නැත්නම් ආවේ කොහෙන්ද කියලා අහනවා                                                                                                                                          |
| Talks to          | Ana’s browser                                                                                                                                                                           | Ana’s browser                                                                                                                                                                             |
| Technical summary | The server. Before it changes something, it checks more than the cookie.                                                                                                                | Server එක. දෙයක් වෙනස් කරන්න කලින් cookie එකට වඩා දේවල් බලනවා.                                                                                                                                  |
| How it works      | The cookie says who’s signed in. A token, or Sec-Fetch-Site and Origin, say whether the shop’s own page asked. Only if both fit does it change anything. GET requests only show things. | Sign in වෙලා ඉන්නේ කවුද කියලා cookie එක කියනවා. ඇහුවේ shop එකේම page එකද කියලා token එකක්, නැත්නම් Sec-Fetch-Site සහ Origin කියනවා. දෙකම හරි නම් විතරයි දෙයක් වෙනස් කරන්නේ. GET requests වලින් පෙන්නනවා විතරයි. |
| Responsibilities  | Change nothing on GET; Check a token or the sender for every change; Ask for the password again for what matters most                                                                   | GET එකකින් මුකුත් වෙනස් කරන්නේ නැහැ; හැම වෙනසකටම token එකක් හෝ ආපු තැන බලනවා; වැදගත්ම දේට ආයෙත් password එක අහනවා                                                                                    |
| Inputs            | Requests with a cookie                                                                                                                                                                  | Cookie එකක් එක්ක requests                                                                                                                                                                   |
| Outputs           | Pages with tokens; 403 for requests it doesn’t trust                                                                                                                                    | Tokens තියෙන pages; විශ්වාස නැති requests වලට 403                                                                                                                                             |
| Examples          | no word: refused; cross-site: refused                                                                                                                                                   | වචනේ නැහැ: බැහැ; cross-site: බැහැ                                                                                                                                                         |
| Advantages        | One check in one place can cover every route                                                                                                                                            | එක තැනක එක check එකකින් හැම route එකක්ම ආරක්ෂා කරන්න පුළුවන්                                                                                                                                      |
| Limitations       | One forgotten route is enough for an attack                                                                                                                                             | අමතක වුණ එක route එකක් attack එකකට ඇති                                                                                                                                                       |
| Technologies      | Next.js, Express, Django, Rails                                                                                                                                                         |                                                                                                                                                                                           |

## Words to know

| Term                              | English                                                                          | සිංහල                                                                   |
| --------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Cross-site request forgery (CSRF) | Another site makes your browser send a request that you didn’t want.             | වෙන site එකක් ඔයාගේ browser එකෙන් ඔයාට ඕන නැති request එකක් යවන එක.        |
| State-changing request            | A request that changes something on the server, such as saving an address.       | Address එකක් save කරනවා වගේ, server එකේ දෙයක් වෙනස් කරන request එකක්.      |
| Ambient authority                 | A right that’s used by itself, like a cookie the browser always adds.            | Browser එක හැම වෙලේම දාන cookie එකක් වගේ, තමන්ම පාවිච්චි වෙන බලයක්.          |
| Confused deputy                   | Someone with the power to act, who’s tricked into using it for another.          | වැඩේ කරන්න බලය තියෙන, ඒක වෙන කෙනෙක්ට පාවිච්චි කරන්න රැවටුණ කෙනෙක්.              |
| Simple request                    | A request like those a form can send. Any site may cause one.                    | Form එකකට යවන්න පුළුවන් වගේ request එකක්. ඕනම site එකකට යවන්න පුළුවන්.          |
| Preflight request                 | The browser’s question to the server, before it sends anything unusual.          | අමුතු දෙයක් යවන්න කලින් browser එක server එකෙන් අහන ප්‍රශ්නය.                   |
| Safe method                       | An HTTP method that should only read, not change anything, such as GET.          | GET වගේ, කියවනවා විතරක් මිසක් මුකුත් වෙනස් නොකළ යුතු HTTP method එකක්.             |
| CSRF token                        | A secret random value in the site’s own forms, which other sites don’t know.     | Site එකේම forms වල තියෙන, වෙන sites දන්නේ නැති රහස් random value එකක්.      |
| Fetch metadata                    | Headers from the browser, such as Sec-Fetch-Site, that say who caused a request. | Request එක ආවේ කාගෙන්ද කියලා browser එක කියන headers, Sec-Fetch-Site වගේ. |
| Origin                            | The scheme, host and port of a page. Also the header that names it.              | Page එකක scheme, host, port එක. ඒක කියන header එකේ නමත් ඒකමයි.            |
| Server Action                     | A Next.js function that runs on the server and is called from a page.            | Page එකකින් call කරන, server එකේ run වෙන Next.js function එකක්.           |
| Defence in depth                  | Several layers of protection, so one mistake isn’t enough.                       | ආරක්ෂාව layers කිහිපයක්, එක වැරැද්දක් මදි වෙන විදිහට.                           |
| Re-authentication                 | Asking for the password again before something important.                        | වැදගත් දෙයකට කලින් ආයෙත් password එක අහන එක.                               |

## Message captions

| Message        | English                                                     | සිංහල                                                 |
| -------------- | ----------------------------------------------------------- | ---------------------------------------------------- |
| own-submit     | The shop’s page sends its form                              | Shop එකේ page එක form එක යවනවා                       |
| other-submit   | Another site’s page sends the same form                     | වෙන site එකක page එකක් ඒ form එකම යවනවා               |
| blog-submit    | The blog’s page sends the same form                         | Blog එකේ page එක ඒ form එකම යවනවා                    |
| own-post       | POST /address, from the shop’s page                         | Shop එකේ page එකෙන් POST /address                     |
| forged-post    | POST /address, from another site’s page                     | වෙන site එකක page එකකින් POST /address                 |
| saved-200      | The address is saved                                        | Address එක save වුණා                                  |
| json-try       | Another site’s page wants to send JSON                      | වෙන site එකක page එකක් JSON යවන්න හදනවා                |
| preflight      | The browser asks: may other.example send this?              | Browser එක අහනවා: other.example එකට මේක යවන්න පුළුවන්ද?  |
| preflight-no   | No permission                                               | අවසර නැහැ                                            |
| other-link     | A link on another site’s page                               | වෙන site එකක page එකක link එකක්                       |
| link-get       | GET /address/change, from another site’s link               | වෙන site එකක link එකකින් GET /address/change           |
| address-page   | The address page, unchanged                                 | Address page එක, වෙනස් වෙලා නැහැ                      |
| token-page     | The shop’s form, with a token                               | Token එකක් තියෙන, shop එකේ form එක                     |
| token-post     | POST /address, with the token                               | Token එකත් එක්ක POST /address                          |
| refused-403    | 403: refused                                                | 403: බැහැ                                            |
| action-post    | A Server Action, called by the shop’s page                  | Shop එකේ page එක call කරපු Server Action එකක්          |
| action-200     | The action’s answer                                         | Action එකේ උත්තරේ                                     |
| forged-action  | A Server Action, called by another site’s page              | වෙන site එකක page එකක් call කරපු Server Action එකක්     |
| action-refused | Next.js refuses                                             | Next.js බැහැ කියනවා                                   |
| forged-api     | POST /api/address, from another site’s page                 | වෙන site එකක page එකකින් POST /api/address             |
| no-cookie-post | POST /address, from another site’s page, without the cookie | වෙන site එකක page එකකින් POST /address, cookie එක නැතුව |
| ask-password   | Please enter your password                                  | ඔයාගේ password එක දෙන්න                               |
| own-password   | Ana enters her password                                     | Ana password එක දෙනවා                                |
| password-post  | POST /address, with the password                            | Password එකත් එක්ක POST /address                       |
| other-sign-in  | Another site’s page sends the sign-in form                  | වෙන site එකක page එකක් sign-in form එක යවනවා          |
| forged-sign-in | POST /sign-in, with the attacker’s password                 | Attacker ගේ password එකෙන් POST /sign-in              |
| wrong-cookie   | A cookie for the attacker’s account                         | Attacker ගේ account එකට cookie එකක්                   |
| own-card       | Ana saves her card                                          | Ana card එක save කරනවා                               |
| card-post      | POST /cards, with the attacker’s cookie                     | Attacker ගේ cookie එකත් එක්ක POST /cards               |
| card-200       | The card is saved                                           | Card එක save වුණා                                     |
| same-site-post | POST /address, from the blog’s page                         | Blog එකේ page එකෙන් POST /address                     |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                  | සිංහල                      |
| --------------- | ------------------------ | ------------------------- |
| address-ana     | address: Ana’s           | address: Ana ගේ           |
| address-changed | address: changed!        | address එක මාරුයි!          |
| adds            | adds the cookie          | cookie එක දානවා           |
| adds-again      | adds it again            | ආයෙත් දානවා                |
| found           | 8f3a = Ana ✓             | 8f3a = Ana ✓              |
| cant-read       | can’t read the answer    | උත්තරේ පේන්නේ නැහැ          |
| form-arrived    | form: arrived            | form: ආවා                 |
| asks-first      | asks first               | මුලින් අහනවා                 |
| json-never      | JSON: never sent         | JSON: ගියේ නැහැ            |
| link-changed    | a link changed it!       | link එකෙන් මාරු වුණා!        |
| only-looked     | only looked ✓            | බැලුවා විතරයි ✓              |
| knows           | knows: k7Q2              | දන්නවා: k7Q2               |
| word-ok         | k7Q2 ✓                   | k7Q2 ✓                    |
| no-word         | no word: refused         | වචනේ නැහැ: බැහැ           |
| from-origin     | from: same-origin        | same-origin එකෙන්          |
| origin-ok       | same-origin ✓            | same-origin ✓             |
| from-cross      | from: cross-site         | cross-site එකෙන්           |
| cross-refused   | cross-site: refused      | cross-site: බැහැ          |
| host-ok         | Origin = Host ✓          | Origin = Host ✓           |
| host-refused    | Origin ≠ Host: refused   | Origin ≠ Host: බැහැ       |
| api-unchecked   | API route: not checked   | API route: check නැහැ     |
| no-cookie       | SameSite: no cookie      | SameSite: cookie නැහැ     |
| password        | password, please         | password එක දෙන්න          |
| wrong-cookie    | cookie: the attacker’s   | cookie: attacker ගේ       |
| wrong-account   | card: attacker’s account | card: attacker ගේ account |
| from-same       | from: same-site          | same-site එකෙන්            |
| same-accepted   | same-site: accepted!     | same-site: ගත්තා!          |
| same-refused    | same-site: refused       | same-site: බැහැ           |
