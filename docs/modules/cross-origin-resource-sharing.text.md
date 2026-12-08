# Cross-Origin Resource Sharing (CORS) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/cross-origin-resource-sharing/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [cross-origin-resource-sharing.md](cross-origin-resource-sharing.md).

---

## Main path

## Why the browser says no · Browser එක බැහැ කියන්නේ ඇයි

### 1. Same house or not? · එකම ගෙදරද, නැද්ද?

**Watch:** Each place shows its address: the shop’s page (“shop.example”), its API (“api.shop.example”) and another site’s page (“other.example”). The shop’s page wants something from the API. The browser compares the two addresses (“two different origins”).

**බලන්න:** හැම තැනකම address එක පේනවා: shop එකේ page එක (“shop.example”), API එක (“api.shop.example”), වෙන site එකක page එක (“other.example”). Shop එකේ page එකට API එකෙන් දෙයක් ඕනේ. Browser එක addresses දෙක සංසන්දනය කරනවා (“origins දෙකක්”).

#### Beginner

**In simple words**

Ana lives at number 5. Grandma lives in number 5a, just behind. They’re the same family! But for the postman, they’re two houses, because the doors are different. Our browser is as strict as the postman.

**Like in real life**

Your phone number and your mum’s. Same family, two numbers.

**සරලව කිව්වොත්**

Ana ඉන්නේ අංක 5 ගෙදර. ආච්චි ඉන්නේ ඒකට පිටිපස්සේ, අංක 5a ගෙදර. එකම පවුල! හැබැයි තැපැල් මාමාට ඒ ගෙවල් දෙකක්, මොකද දොරවල් දෙකක්. අපේ browser එකත් තැපැල් මාමා වගේම තදයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ phone number එකයි අම්මාගේ එකයි වගේ. එකම පවුල, numbers දෙකක්.

#### Advanced

**How it works**

- **An origin is three things:** the scheme (https), the host (shop.example) and the port. If one differs, it’s another origin.
- **Not the same as a site:** api.shop.example is the same site as shop.example (the cookie module), but another origin.
- **The same-origin policy:** a page may send to other origins, and show things from them, such as pictures. But its scripts may not read their answers.
- **Why?** Otherwise any page you open could read your mail in another tab, with your cookies.
- **CORS:** this is the way to make exceptions.

**Example**

_Same origin or not?_

```
compared with https://shop.example

✓ https://shop.example/lamp
✗ https://api.shop.example
✗ http://shop.example
✗ https://shop.example:8443
```

**මෙය වැඩ කරන හැටි**

- **Origin එකක් කියන්නේ දේවල් තුනක්:** scheme එක (https), host එක (shop.example), port එක. එකක් වෙනස් නම්, ඒක වෙන origin එකක්.
- **Site එකක් කියන්නේ ඒක නෙවෙයි:** api.shop.example කියන්නේ shop.example එකේම site එක (cookie module එක), හැබැයි වෙන origin එකක්.
- **Same-origin policy එක:** page එකකට වෙන origins වලට යවන්නත්, එතනින් පින්තූර වගේ දේවල් පෙන්නන්නත් පුළුවන්. හැබැයි ඒකේ scripts වලට උත්තර කියවන්න බැහැ.
- **ඇයි?** නැත්නම් ඔයා open කරන ඕනම page එකකට, ඔයාගේ cookies එක්ක, වෙන tab එකක තියෙන ඔයාගේ mails කියවන්න පුළුවන්.
- **CORS:** මේ නීතියට ඉඩ දෙන විදිහ ඒක.

**උදාහරණය**

_එකම origin එකද, නැද්ද?_

```
https://shop.example එක්ක බැලුවොත්

✓ https://shop.example/lamp
✗ https://api.shop.example
✗ http://shop.example
✗ https://shop.example:8443
```

_Words to know:_ Origin, Same-origin policy · _Message:_ The page wants the lamp’s price

---

### 2. The answer that isn’t handed over · අතට නොදෙන උත්තරේ

**Watch:** The shop’s page asks for the lamp’s price. The request reaches the API, and the API answers (“answered: 200”). The answer comes back, but the browser doesn’t hand it over (“keeps it back”). The page gets only an error (“CORS error”).

**බලන්න:** Shop එකේ page එක lamp එකේ ගාණ අහනවා. Request එක API එකට එනවා, API එක උත්තර දෙනවා (“උත්තර දුන්නා: 200”). උත්තරේ ආපහු එනවා, හැබැයි browser එක ඒක page එකට දෙන්නේ නැහැ (“තියාගන්නවා”). Page එකට ලැබෙන්නේ error එකක් විතරයි (“CORS error”).

#### Beginner

**In simple words**

Ana writes to the neighbours: “What does your lamp cost?” They write back. But Mum opens all the letters. She sees that this one isn’t from our house, and puts it away. Ana only hears: “Sorry, no.”

**Like in real life**

A parcel that’s waiting at customs. It arrived, but you can’t have it.

**සරලව කිව්වොත්**

Ana අල්ලපු ගෙදරට ලියනවා: “ඔයාලගේ lamp එක කීයද?” එයාලා උත්තරයක් එවනවා. හැබැයි ලියුම් ඔක්කොම අරින්නේ අම්මා. මේක අපේ ගෙදරින් නෙවෙයි කියලා දැකලා, අම්මා ඒක පැත්තකින් තියනවා. Ana ට ඇහෙන්නේ: “Sorry, බැහැ.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Customs එකේ තියෙන පාර්සලයක් වගේ. ඇවිල්ලා, හැබැයි ඔයාට ගන්න බැහැ.

#### Advanced

**How it works**

- **The request did arrive:** the API did its work and answered 200. Only reading the answer is blocked. If it had been an order, it would now be placed.
- **It’s the browser’s rule, to protect Ana:** curl, Postman and other servers don’t have it. That’s why “it works in Postman”.
- **The page isn’t told why:** the script only gets “TypeError: Failed to fetch”. The reason is in the console (MDN).
- **So the fix isn’t in the page:** permission has to come from the API.

**Example**

_What the console says_

```
Access to fetch at
'https://api.shop.example/lamp'
from origin 'https://shop.example'
has been blocked by CORS policy:
No 'Access-Control-Allow-Origin'
header…
```

**මෙය වැඩ කරන හැටි**

- **Request එක ඇත්තටම ආවා:** API එක වැඩේ කරලා 200 කියලා උත්තර දුන්නා. Block වුණේ උත්තරේ කියවන එක විතරයි. ඒක order එකක් නම්, දැන් order කරලා ඉවරයි.
- **Ana ව ආරක්ෂා කරන්න browser එක දාපු නීතියක්:** curl, Postman, අනිත් servers වලට ඒක නැහැ. “Postman එකේ වැඩ” වෙන්නේ ඒකයි.
- **ඇයි කියලා page එකට කියන්නේ නැහැ:** script එකට ලැබෙන්නේ “TypeError: Failed to fetch” විතරයි. හේතුව තියෙන්නේ console එකේ (MDN).
- **ඒ නිසා විසඳුම page එකේ නෙවෙයි:** අවසරය එන්න ඕනේ API එකෙන්.

**උදාහරණය**

_Console එකේ තියෙන දේ_

```
Access to fetch at
'https://api.shop.example/lamp'
from origin 'https://shop.example'
has been blocked by CORS policy:
No 'Access-Control-Allow-Origin'
header…
```

_Words to know:_ Cross-origin request, CORS error · _Message:_ The price, without CORS headers

---

### 3. The permission slip · අවසර කොළේ

**Watch:** The same question again. This time the API’s answer has a line for the browser (“shop.example may read”), so the browser hands it over (“price: 25 ✓”). Then another site’s page asks. It gets the same line, but its own name isn’t there (“CORS error”).

**බලන්න:** ආයෙත් ඒ ප්‍රශ්නෙම. මේ පාර API එකේ උත්තරේ browser එකට පේළියක් තියෙනවා (“shop.example ට පුළුවන්”), ඒ නිසා browser එක ඒක දෙනවා (“ගාණ: 25 ✓”). ඊට පස්සේ වෙන site එකක page එකක් අහනවා. ඒකටත් එන්නේ ඒ පේළියමයි, හැබැයි ඒකේ නම නැහැ (“CORS error”).

#### Beginner

**In simple words**

The neighbours learn. Now they write on the envelope: “Ana may read this.” Mum sees it and says: “Oh, that’s for you!” When the boy from across the road asks, the envelope doesn’t say his name. So his mum keeps it.

**Like in real life**

A slip from your parents, so you may go on the school trip.

**සරලව කිව්වොත්**

අල්ලපු ගෙදර අය ඉගෙනගන්නවා. දැන් ලියුම් කවරේ ලියනවා: “මේක Ana ට කියවන්න පුළුවන්.” අම්මා ඒක දැකලා කියනවා: “ආ, මේක ඔයාටනේ!” පාරෙන් එහා ගෙදර කොල්ලා ඇහුවොත්, කවරේ එයාගේ නම නැහැ. ඒ නිසා එයාගේ අම්මා ඒක තියාගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

School trip එකට යන්න අම්මලා තාත්තලා දෙන අවසර කොළේ වගේ.

#### Advanced

**How it works**

- **One response header:** Access-Control-Allow-Origin. It holds one origin, exactly, or \* for everyone.
- **\* is fine for public data:** such as prices or fonts. Not with cookies (step 6).
- **It can’t be a list:** with several pages, the API looks up the request’s Origin in its own list, and answers with that one. Then it must also send Vary: Origin (scenario “The mixed-up copy”).
- **Headers need permission too:** scripts can read only a few of the answer’s headers, unless Access-Control-Expose-Headers names more.

**Example**

_An answer with permission_

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin:
  https://shop.example
Vary: Origin

{ "lamp": 25 }
```

**මෙය වැඩ කරන හැටි**

- **එක response header එකක්:** Access-Control-Allow-Origin. ඒකේ තියෙන්නේ හරියටම එක origin එකක්, නැත්නම් හැමෝටම නම් \*.
- **හැමෝටම පේන data වලට \* හොඳයි:** ගාණවල්, fonts වගේ. Cookies එක්ක බැහැ (පියවර 6).
- **ඒක list එකක් වෙන්න බැහැ:** pages කීපයක් නම්, API එක request එකේ Origin එක තමන්ගේ list එකේ බලලා, ඒකම උත්තරේ දානවා. එතකොට Vary: Origin කියලත් යවන්න ඕනේ (“මාරු වුණ copy එක” scenario එක).
- **Headers වලටත් අවසර ඕනේ:** scripts වලට කියවන්න පුළුවන් උත්තරේ headers ටිකක් විතරයි, Access-Control-Expose-Headers එකේ තව ඒවා දැම්මේ නැත්නම්.

**උදාහරණය**

_අවසර තියෙන උත්තරයක්_

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin:
  https://shop.example
Vary: Origin

{ "lamp": 25 }
```

_Words to know:_ Access-Control-Allow-Origin · _Message:_ The price: shop.example may read it

---

## Asking first · මුලින් අහනවා

### 4. Mum phones first · අම්මා මුලින් call එකක් ගන්නවා

**Watch:** Ana writes a review, and the page sends it as JSON. The browser doesn’t send it yet: it asks the API first (“asks first”). The API agrees (“JSON: yes”). Only now does the review itself go out (“review saved ✓”).

**බලන්න:** Ana review එකක් ලියනවා, page එක ඒක JSON විදිහට යවනවා. Browser එක තාම යවන්නේ නැහැ: මුලින් API එකෙන් අහනවා (“මුලින් අහනවා”). API එක එකඟයි (“JSON: පුළුවන්”). Review එක යන්නේ දැන් තමයි (“review save වුණා ✓”).

#### Beginner

**In simple words**

For a little postcard, Mum doesn’t ask. But today Ana wants to send a big parcel! So Mum phones the neighbours first: “May Ana send you a parcel?” “Yes, she may.” Only then does it go to the post.

**Like in real life**

Ringing before you visit. You don’t just stand there with five suitcases.

**සරලව කිව්වොත්**

පොඩි postcard එකකට අම්මා අහන්නේ නැහැ. හැබැයි අද Ana ට ලොකු පාර්සලයක් යවන්න ඕනේ! ඒ නිසා අම්මා මුලින් අල්ලපු ගෙදරට call එකක් ගන්නවා: “Ana පාර්සලයක් එවන්නද?” “හා, එවන්න.” ඊට පස්සේ තමයි post කරන්නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාගෙහරි ගෙදරකට යන්න කලින් call කරනවා වගේ. Bags පහකුත් අරන් එකපාරට යන්නේ නැහැනේ.

#### Advanced

**How it works**

- **The preflight:** an OPTIONS request that the browser sends by itself. It says what it’s about to do, and the server says what’s allowed.
- **When?** For everything that an HTML form couldn’t send: PUT, PATCH, DELETE, JSON, or a header of your own, such as Authorization.
- **If the answer is no:** the real request is never sent. That’s the difference from step 2.
- **It carries no cookies, ever:** so don’t ask for a sign-in on OPTIONS: that’s a common cause of errors.
- **The real answer needs the header too:** Access-Control-Allow-Origin, as in step 3.

**Example**

_The question and the answer_

```http
OPTIONS /reviews HTTP/1.1
Origin: https://shop.example
Access-Control-Request-Method: POST
Access-Control-Request-Headers:
  content-type

HTTP/1.1 204 No Content
Access-Control-Allow-Origin:
  https://shop.example
Access-Control-Allow-Headers:
  content-type
```

**මෙය වැඩ කරන හැටි**

- **Preflight එක:** browser එක තමන්ම යවන OPTIONS request එකක්. කරන්න යන දේ ඒකෙන් කියනවා, ඉඩ තියෙන දේ server එක කියනවා.
- **කොයි වෙලාවටද?** HTML form එකකට යවන්න බැරි හැමදේකටම: PUT, PATCH, DELETE, JSON, නැත්නම් Authorization වගේ header එකක්.
- **උත්තරේ බැහැ නම්:** ඇත්ත request එක යවන්නෙම නැහැ. පියවර 2 එක්ක වෙනස ඒකයි.
- **ඒකේ cookies කවදාවත් නැහැ:** ඒ නිසා OPTIONS වලට sign-in එකක් ඉල්ලන්න එපා: errors එන ප්‍රධාන හේතුවක් ඒක.
- **ඇත්ත උත්තරේටත් header එක ඕනේ:** Access-Control-Allow-Origin, පියවර 3 වගේම.

**උදාහරණය**

_ප්‍රශ්නෙයි උත්තරෙයි_

```http
OPTIONS /reviews HTTP/1.1
Origin: https://shop.example
Access-Control-Request-Method: POST
Access-Control-Request-Headers:
  content-type

HTTP/1.1 204 No Content
Access-Control-Allow-Origin:
  https://shop.example
Access-Control-Allow-Headers:
  content-type
```

_Words to know:_ Preflight request, Simple request · _Message:_ The browser asks: may shop.example send this?

---

### 5. Remembering the answer · උත්තරේ මතක තියාගන්නවා

**Watch:** Ana sends a second review. The browser still knows the answer (“remembers: yes”), so the review goes out at once (“review saved ✓”). Ten minutes later it has forgotten (“asks again”), and phones once more (“JSON: yes”).

**බලන්න:** Ana දෙවෙනි review එකක් යවනවා. Browser එකට උත්තරේ තාම මතකයි (“මතකයි: පුළුවන්”), ඒ නිසා review එක කෙලින්ම යනවා (“review save වුණා ✓”). විනාඩි දහයකට පස්සේ ඒක අමතකයි (“ආයෙත් අහනවා”), ආයෙත් call එකක් (“JSON: පුළුවන්”).

#### Beginner

**In simple words**

Mum doesn’t phone for each parcel. The neighbours said: “Ana may send parcels all morning.” So she remembers that. In the afternoon, she phones again.

**Like in real life**

A day ticket. You show it once, and then just walk in.

**සරලව කිව්වොත්**

හැම පාර්සලයකටම අම්මා call කරන්නේ නැහැ. අල්ලපු ගෙදර අය කිව්වා: “උදේම Ana ට පාර්සල් එවන්න පුළුවන්.” අම්මා ඒක මතක තියාගන්නවා. හවසට ආයෙත් call කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දවසටම ගන්න ticket එකක් වගේ. එක පාරක් පෙන්නුවම, ඊට පස්සේ නිකම්ම යන්න පුළුවන්.

#### Advanced

**How it works**

- **A preflight costs a whole extra round trip:** before the real one. On a slow phone connection, you can feel it.
- **Access-Control-Max-Age:** for how many seconds the browser may remember the answer. Without it: 5 seconds (MDN).
- **Browsers have a maximum of their own:** whatever you write (MDN).
- **Or don’t need one:** a plain GET without special headers isn’t preflighted. Better still, share one origin (step 8).

**Example**

_Ask once, send three times_

```
Access-Control-Max-Age: 600

1st review → OPTIONS, POST
2nd review → POST
3rd review → POST
10 min later → OPTIONS, POST
```

**මෙය වැඩ කරන හැටි**

- **Preflight එකකට තව round trip එකක් යනවා:** ඇත්ත එකට කලින්. Slow phone connection එකකදී ඒක දැනෙනවා.
- **Access-Control-Max-Age:** browser එකට උත්තරේ තත්පර කීයක් මතක තියාගන්න පුළුවන්ද කියනවා. ඒක නැත්නම්: තත්පර 5යි (MDN).
- **Browsers වලට තමන්ගේම උපරිමයක් තියෙනවා:** ඔයා මොනවා දැම්මත් (MDN).
- **නැත්නම් preflight එකක් ඕන නොවෙන විදිහට කරන්න:** විශේෂ headers නැති සාමාන්‍ය GET එකකට preflight එකක් නැහැ. ඊටත් හොඳයි, එකම origin එකක් (පියවර 8).

**උදාහරණය**

_එක පාරක් අහලා, තුන් පාරක් යවනවා_

```
Access-Control-Max-Age: 600

1 review → OPTIONS, POST
2 review → POST
3 review → POST
විනාඩි 10න් → OPTIONS, POST
```

_Words to know:_ Access-Control-Max-Age · _Message:_ Yes, it may, for the next 600 seconds

---

### 6. Bringing the key · යතුර අරන් යනවා

**Watch:** The page asks for Ana’s orders, but her cookie isn’t sent (“who is this?”). It asks again, with the cookie. The API answers that everyone may read, and the browser refuses (“‘everyone’ won’t do”). At last the API names the page and allows cookies (“shop.example + cookie”), and it works (“Ana’s orders ✓”).

**බලන්න:** Page එක Ana ගේ orders ඉල්ලනවා, හැබැයි එයාගේ cookie එක යන්නේ නැහැ (“මේ කවුද?”). Cookie එකත් එක්ක ආයෙත් ඉල්ලනවා. හැමෝටම කියවන්න පුළුවන් කියලා API එක කියනවා, browser එක ඒක ගන්නේ නැහැ (“‘හැමෝටම’ මදි”). අන්තිමට API එක page එකේ නම කියලා cookies වලටත් ඉඩ දෙනවා (“shop.example + cookie”), එතකොට වැඩ (“Ana ගේ orders ✓”).

#### Beginner

**In simple words**

Now Ana wants something from her own box at the neighbours’, so the letter needs her key. Mum becomes extra careful. “‘Everyone may read it’ isn’t good enough for a letter with a key! I want to see Ana’s name on it.”

**Like in real life**

Anyone may read a poster. A letter from the bank is handed over only to you.

**සරලව කිව්වොත්**

දැන් Ana ට ඕනේ අල්ලපු ගෙදර තියෙන එයාගේම පෙට්ටියෙන් දෙයක්, ඒ නිසා ලියුමට එයාගේ යතුර ඕනේ. අම්මා දැන් තවත් පරිස්සම් වෙනවා. “යතුරක් තියෙන ලියුමකට ‘හැමෝටම කියවන්න පුළුවන්’ මදි! මට Ana ගේ නම දකින්න ඕනේ.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Poster එකක් ඕනම කෙනෙක්ට කියවන්න පුළුවන්. Bank එකෙන් එන ලියුම දෙන්නේ ඔයාටම විතරයි.

#### Advanced

**How it works**

- **Cookies stay at home by default:** the page has to ask: fetch(url, { credentials: "include" }).
- **Then the API has to say two things:** the exact origin, not \*, and Access-Control-Allow-Credentials: true. Otherwise the page can’t read the answer.
- **The request is sent either way:** with the cookie, even if a header is missing. It’s again only the reading that’s blocked.
- **The cookie’s own rules still count:** api.shop.example is the same site, so SameSite=Lax is fine. On a really different site it would need SameSite=None, and some browsers block that.

**Example**

_Permission for one page, with cookies_

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin:
  https://shop.example
Access-Control-Allow-Credentials:
  true
Vary: Origin
```

**මෙය වැඩ කරන හැටි**

- **Cookies සාමාන්‍යයෙන් යන්නේ නැහැ:** page එක ඉල්ලන්න ඕනේ: fetch(url, { credentials: "include" }).
- **එතකොට API එක දේවල් දෙකක් කියන්න ඕනේ:** \* නෙවෙයි, හරියටම origin එක, සහ Access-Control-Allow-Credentials: true. නැත්නම් page එකට උත්තරේ කියවන්න බැහැ.
- **කොහොම වුණත් request එක යනවා:** header එකක් නැති වුණත්, cookie එකත් එක්කම. මෙතනත් block වෙන්නේ කියවන එක විතරයි.
- **Cookie එකේම නීති තාම තියෙනවා:** api.shop.example එකම site එක, ඒ නිසා SameSite=Lax හරි. ඇත්තටම වෙන site එකක් නම් SameSite=None ඕනේ, සමහර browsers ඒකත් block කරනවා.

**උදාහරණය**

_එක page එකකට, cookies එක්ක අවසර_

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin:
  https://shop.example
Access-Control-Allow-Credentials:
  true
Vary: Origin
```

_Words to know:_ Credentialed request · _Message:_ The orders: shop.example may read them

---

## In a real app · ඇත්ත app එකක

### 7. Reading the error · Error එක කියවමු

**Watch:** The page shows a CORS error again (“CORS error”). But this time the API has crashed (“500: crashed”), and its error page has no permission slip. The browser’s Network tab shows the truth (“Network: 500”). The API is repaired, and from now on sends the slip with errors too (“slip on errors too”). The page gets its price (“price: 25 ✓”).

**බලන්න:** Page එකේ ආයෙත් CORS error එකක් (“CORS error”). හැබැයි මේ පාර API එක crash වෙලා (“500: crash වුණා”), ඒකේ error page එකේ අවසර කොළේ නැහැ. ඇත්ත පේන්නේ browser එකේ Network tab එකේ (“Network: 500”). API එක හදනවා, මෙතනින් පස්සේ errors එක්කත් කොළේ යවනවා (“errors එක්කත් අවසර”). Page එකට ගාණ ලැබෙනවා (“ගාණ: 25 ✓”).

#### Beginner

**In simple words**

Ana gets no letter. “Mum’s being strict again!” But no: the neighbours’ printer is broken, and it forgot to print “Ana may read this”. So before you’re cross with Mum, look at what’s in the envelope.

**Like in real life**

The light doesn’t come on. Before you change the bulb, check if there’s a power cut.

**සරලව කිව්වොත්**

Ana ට ලියුමක් නැහැ. “අම්මා ආයෙත් තද වෙලා!” නෑ නෑ: අල්ලපු ගෙදර printer එක කැඩිලා, ඒකෙන් “මේක Ana ට කියවන්න පුළුවන්” කියලා print වුණේ නැහැ. ඒ නිසා අම්මා එක්ක තරහ වෙන්න කලින්, කවරේ ඇතුළේ මොනවද කියලා බලන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Light එක පත්තු වෙන්නේ නැහැ. Bulb එක මාරු කරන්න කලින් current එක ගිහින්ද බලන්න.

#### Advanced

**How it works**

- **Look in the Network tab first:** a crash (500) or a sign-in page (401) without the header looks just like a CORS error.
- **Then check:** is OPTIONS answered without a sign-in? Is the origin written exactly (https, no / at the end)? Do error answers have the header too?
- **What doesn’t help:** mode: "no-cors" (you get an empty answer that you can’t read), a browser extension (it only works for you), a public CORS proxy (it sees all your data).
- **CORS doesn’t protect the API:** anyone can call it without a browser. It still needs sign-in, permission checks, and CSRF protection.

**Example**

_Where to look first_

```
1. Network tab: what status?
   500 → fix the server
   401 → sign-in on OPTIONS?
   200 → go on
2. Allow-Origin there? Exact?
3. Cookies? Then no *
```

**මෙය වැඩ කරන හැටි**

- **මුලින් Network tab එක බලන්න:** header එක නැති crash එකක් (500), sign-in page එකක් (401) පේන්නෙත් හරියට CORS error එකක් වගේ.
- **ඊට පස්සේ බලන්න:** sign-in නැතුව OPTIONS වලට උත්තර දෙනවද? Origin එක හරියටම තියෙනවද (https, අන්තිමට / නැතුව)? Error උත්තර වලත් header එක තියෙනවද?
- **වැඩක් නැති දේවල්:** mode: "no-cors" (කියවන්න බැරි හිස් උත්තරයක් එනවා), browser extension එකක් (වැඩ ඔයාට විතරයි), public CORS proxy එකක් (ඔයාගේ data ඔක්කොම ඒකට පේනවා).
- **CORS එකෙන් API එක ආරක්ෂා වෙන්නේ නැහැ:** browser එකක් නැතුව ඕනම කෙනෙක්ට call කරන්න පුළුවන්. Sign-in, permission checks, CSRF protection තාම ඕනේ.

**උදාහරණය**

_මුලින් බලන්න ඕන තැන්_

```
1. Network tab: status එක?
   500 → server එක හදන්න
   401 → OPTIONS වලට sign-in?
   200 → ඊළඟ එක බලන්න
2. Allow-Origin හරියටම තියෙනවද?
3. Cookies තියෙනවද? * බැහැ
```

_Words to know:_ Opaque response · _Message:_ 500: the API has crashed

---

### 8. No need to ask · අහන්න ඕනෙම නැහැ

**Watch:** The page now asks for shop.example/api/lamp, which is its own address (“same origin ✓”). The request goes to the CDN at shop.example, which passes it on to the API (“/api → API”). The answer comes back the same way, and nobody has to give permission (“price: 25 ✓”).

**බලන්න:** Page එක දැන් ඉල්ලන්නේ shop.example/api/lamp, ඒ කියන්නේ තමන්ගේම address එක (“එකම origin ✓”). Request එක shop.example එකේ CDN එකට යනවා, ඒක API එකට ඒක යවනවා (“/api → API”). උත්තරේ ආවේ ඒ පාරෙන්මයි, කාටවත් අවසර දෙන්න ඕන වුණේ නැහැ (“ගාණ: 25 ✓”).

#### Beginner

**In simple words**

Ana’s family and the neighbours make a little door in the wall between them. Now a letter doesn’t have to go out of the house at all! So Mum doesn’t need to open it.

**Like in real life**

A canteen inside the school. Nobody needs a slip to go there.

**සරලව කිව්වොත්**

Ana ගේ පවුලයි අල්ලපු ගෙදර අයයි තාප්පේ පොඩි දොරක් හදනවා. දැන් ලියුමක් ගෙදරින් එළියට යන්නෙවත් ඕනේ නැහැ! ඒ නිසා අම්මාට ඒක අරින්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

School එක ඇතුළේම තියෙන canteen එක වගේ. එතනට යන්න අවසර කොළයක් ඕනේ නැහැ.

#### Advanced

**How it works**

- **One origin for both:** whatever starts with /api is passed on to the API. To the browser, everything comes from shop.example.
- **What you save:** no CORS headers, no preflights, and cookies simply work.
- **How:** a CDN or a reverse proxy, a BFF, or in Next.js rewrites. That also helps on your own computer, where the page and the API often have different ports.
- **What it costs:** one more hop, and a server that passes things on. A purely static site needs a CDN for that.
- **When you do need CORS:** for an API that other people’s pages may use.

**Example**

_One origin in Next.js_

```
// next.config.js
const api =
  "https://api.shop.example";

async rewrites() {
  return [{
    source: "/api/:path*",
    destination: `${api}/:path*`,
  }];
}
```

**මෙය වැඩ කරන හැටි**

- **දෙකටම එක origin එකයි:** /api වලින් පටන් ගන්න හැමදේම API එකට යවනවා. Browser එකට පේන්නේ ඔක්කොම shop.example එකෙන් එනවා වගේ.
- **ඉතුරු වෙන දේ:** CORS headers නැහැ, preflights නැහැ, cookies නිකම්ම වැඩ.
- **කොහොමද:** CDN එකක් හෝ reverse proxy එකක්, BFF එකක්, නැත්නම් Next.js වල rewrites. Page එකයි API එකයි ports දෙකක තියෙන, ඔයාගේම computer එකේදීත් ඒක හොඳයි.
- **ඒකට යන වියදම:** තව එක hop එකක්, requests යවන server එකක්. Static විතරක් වෙන site එකකට ඒකට CDN එකක් ඕනේ.
- **CORS ඇත්තටම ඕන වෙන්නේ:** අනිත් අයගේ pages වලටත් පාවිච්චි කරන්න දෙන API එකකට.

**උදාහරණය**

_Next.js වල එක origin එකක්_

```
// next.config.js
const api =
  "https://api.shop.example";

async rewrites() {
  return [{
    source: "/api/:path*",
    destination: `${api}/:path*`,
  }];
}
```

_Words to know:_ Reverse proxy · _Message:_ GET the price from shop.example

---

## Scenarios

## Scenario: The mixed-up copy · මාරු වුණ copy එක

The CDN keeps a copy of an answer, with one page’s name on it. The next page gets it, and a CORS error.

CDN එක උත්තරයක copy එකක් තියාගන්නවා, ඒකේ තියෙන්නේ එක page එකක නම. ඊළඟ page එකට එන්නෙත් ඒක, CORS error එකක් එක්ක.

### 1. Somebody else’s slip · වෙන කෙනෙක්ගේ අවසර කොළේ

**Watch:** The API allows two pages: the shop’s, and a friendly other site’s. The shop’s page asks first, and the CDN keeps a copy of the answer (“copy: for shop.example”). Then the other page asks. It gets the copy, with the wrong name on it (“CORS error”). The API adds one line (“one copy for each”), and both pages can read (“price: 25 ✓”).

**බලන්න:** API එක pages දෙකකට ඉඩ දෙනවා: shop එකේ එකටයි, යාළු site එකක එකටයි. මුලින් අහන්නේ shop එකේ page එක, CDN එක උත්තරේ copy එකක් තියාගන්නවා (“copy: shop.example ට”). ඊට පස්සේ අනිත් page එක අහනවා. එන්නේ වැරදි නම තියෙන copy එක (“CORS error”). API එක එක පේළියක් දානවා (“එක එක්කෙනාට copy එක”), දැන් දෙකටම කියවන්න පුළුවන් (“ගාණ: 25 ✓”).

#### Beginner

**In simple words**

The post office makes a copy of the letter, so it’s quicker next time. But the copy says: “For Ana.” Now Ben asks the same thing, and gets Ana’s copy. His mum says: “That isn’t your name.”

**Like in real life**

A name badge that’s handed to the next visitor.

**සරලව කිව්වොත්**

ඊළඟ පාර ඉක්මන් වෙන්න post office එක ලියුමේ copy එකක් තියාගන්නවා. හැබැයි copy එකේ තියෙන්නේ: “Ana ට.” දැන් Ben ත් ඒකම අහනවා, එයාට එන්නේ Ana ගේ copy එක. එයාගේ අම්මා කියනවා: “මේ ඔයාගේ නම නෙවෙයිනේ.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කලින් ආපු කෙනාගේ name badge එක ඊළඟ කෙනාට දෙනවා වගේ.

#### Advanced

**How it works**

- **The answer differs for each origin:** the API repeats the name of whoever asked, if it’s on its list. A cache doesn’t know that.
- **The fix:** Vary: Origin tells the cache to keep one copy for each origin.
- **It’s hard to find:** whether it fails depends on who asked first.
- **For public data, \* is simpler:** one copy fits everyone.

**Example**

_One line more_

```
✗ Access-Control-Allow-Origin:
    https://shop.example

✓ Access-Control-Allow-Origin:
    https://shop.example
  Vary: Origin
```

**මෙය වැඩ කරන හැටි**

- **Origin එකෙන් එකට උත්තරේ වෙනස්:** ඇහුවේ කවුද, එයා list එකේ නම්, API එක එයාගේ නම දානවා. Cache එකක් ඒක දන්නේ නැහැ.
- **විසඳුම:** Vary: Origin කිව්වම cache එක origin එකකට copy එකක් ගානේ තියාගන්නවා.
- **හොයාගන්න අමාරුයි:** වැරදෙනවද නැද්ද තියෙන්නේ මුලින් ඇහුවේ කවුද කියන එක මත.
- **හැමෝටම පේන data වලට \* ලේසියි:** එක copy එකක් හැමෝටම හරි.

**උදාහරණය**

_තව එක පේළියක්_

```
✗ Access-Control-Allow-Origin:
    https://shop.example

✓ Access-Control-Allow-Origin:
    https://shop.example
  Vary: Origin
```

_Words to know:_ Access-Control-Allow-Origin · _Message:_ The price: shop.example may read it (cached)

---

## Scenario: Everyone may read it · හැමෝටම කියවන්න පුළුවන්

To get rid of an error, the API allows any origin, with cookies. Now any site can read Ana’s orders.

Error එකක් නැති කරගන්න API එක ඕනම origin එකකට, cookies එක්ක, ඉඩ දෙනවා. දැන් ඕනම site එකකට Ana ගේ orders කියවන්න පුළුවන්.

### 1. Any name will do · ඕනම නමක් හරි

**Watch:** A partner’s page got a CORS error, so someone made the API repeat whatever origin asks, and allow cookies (“any name + cookie”). Ana opens another site’s page. It asks for her orders, and her cookie goes along. The API writes that site’s name on the slip, so the browser hands the answer over (“reads Ana’s orders!”). The API goes back to a short list (“only shop.example”).

**බලන්න:** Partner කෙනෙක්ගේ page එකකට CORS error එකක් ආවා, ඒ නිසා කවුරුහරි API එක හැදුවා, අහන ඕනම origin එකක නම දාලා, cookies වලටත් ඉඩ දෙන්න (“ඕනම නමක් + cookie”). Ana වෙන site එකක page එකක් open කරනවා. ඒක එයාගේ orders ඉල්ලනවා, එයාගේ cookie එකත් යනවා. API එක අවසර කොළේ ඒ site එකේ නම ලියනවා, ඒ නිසා browser එක උත්තරේ දෙනවා (“Ana ගේ orders කියවනවා!”). API එක ආයෙත් පොඩි list එකකට එනවා (“shop.example විතරයි”).

#### Beginner

**In simple words**

Mum wants to see a name on the envelope. So the neighbours just write down every name that asks. The stranger says: “I’m a stranger!” And they write: “The stranger may read this.” With Ana’s letter inside.

**Like in real life**

A doorman who lets in everyone who can say their own name.

**සරලව කිව්වොත්**

කවරේ නමක් තියෙන්න ඕනේ කියලා අම්මා කියනවා. ඒ නිසා අල්ලපු ගෙදර අය අහන හැමෝගෙම නම නිකම්ම ලියනවා. නාඳුනන කෙනා කියනවා: “මම නාඳුනන කෙනෙක්!” එයාලා ලියනවා: “මේක නාඳුනන කෙනාට කියවන්න පුළුවන්.” ඇතුළේ Ana ගේ ලියුම.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තමන්ගේ නම කියන්න පුළුවන් හැමෝටම ඇතුළට එන්න දෙන security මාමා කෙනෙක් වගේ.

#### Advanced

**How it works**

- **The same effect as \*:** the browser doesn’t accept \* with cookies. Repeating the Origin header gets around that, and every site may read Ana’s data.
- **It needs a cookie that’s sent across sites:** so SameSite=None. With Lax or Strict, only your own subdomains could do this.
- **The fix:** compare with a fixed list of whole origins.
- **Not “ends with shop.example”:** evilshop.example ends like that too. And never allow null.

**Example**

_Check the whole origin_

```
const list = ["https://shop.example"]

✗ allow(origin)
✗ origin.endsWith("shop.example")
✓ list.includes(origin)
```

**මෙය වැඩ කරන හැටි**

- **\* දැම්මා වගේම තමයි:** browser එක cookies එක්ක \* ගන්නේ නැහැ. Origin header එකම ආපහු දැම්මම ඒක මඟ ඇරෙනවා, හැම site එකකටම Ana ගේ data කියවන්න පුළුවන්.
- **මේකට sites අතර යන cookie එකක් ඕනේ:** ඒ කියන්නේ SameSite=None. Lax හෝ Strict නම් මේක කරන්න පුළුවන් ඔයාගේම subdomains වලට විතරයි.
- **විසඳුම:** සම්පූර්ණ origins තියෙන, වෙනස් නොවෙන list එකක් එක්ක සංසන්දනය කරන්න.
- **“shop.example වලින් ඉවරයි” කියලා බලන්න එපා:** evilshop.example ඉවර වෙන්නෙත් එහෙමයි. null වලට කවදාවත් ඉඩ දෙන්න එපා.

**උදාහරණය**

_සම්පූර්ණ origin එක බලන්න_

```
const list = ["https://shop.example"]

✗ allow(origin)
✗ origin.endsWith("shop.example")
✓ list.includes(origin)
```

_Words to know:_ Credentialed request, Access-Control-Allow-Origin · _Message:_ The orders: other.example may read them

---

## Parts of the scene

### Shop’s page (shop-page)

|                   | English                                                                                                                                                                           | සිංහල                                                                                                                                                          |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Document (shop.example)                                                                                                                                                           | Document (shop.example)                                                                                                                                       |
| Simple summary    | Ana, who writes the letters.                                                                                                                                                      | ලියුම් ලියන Ana.                                                                                                                                                  |
| Like in real life | Like a child who asks for something, and waits for the answer.                                                                                                                    | දෙයක් ඉල්ලලා, උත්තරේ එනකම් බලාගෙන ඉන්න ළමයෙක් වගේ.                                                                                                                  |
| What it does      | Asks for things; Gets only what Mum hands over                                                                                                                                    | දේවල් ඉල්ලනවා; ලැබෙන්නේ අම්මා දෙන දේ විතරයි                                                                                                                         |
| Talks to          | Ana’s browser                                                                                                                                                                     | Ana’s browser                                                                                                                                                 |
| Technical summary | A page from https://shop.example. Its scripts may read the API’s answers if the API allows that origin.                                                                           | https://shop.example එකේ page එකක්. API එක ඒ origin එකට ඉඩ දෙනවා නම්, ඒකේ scripts වලට උත්තර කියවන්න පුළුවන්.                                                          |
| How it works      | Its scripts call fetch(). The browser adds the page’s origin to the request, and the page can’t change that. If permission is missing, the script gets an error without a reason. | ඒකේ scripts fetch() call කරනවා. Browser එක request එකට page එකේ origin එක දානවා, page එකට ඒක මාරු කරන්න බැහැ. අවසරය නැත්නම්, script එකට හේතුවක් නැති error එකක් එනවා. |
| Responsibilities  | Ask for cookies only when they’re needed; Handle a failed fetch                                                                                                                   | ඕන වෙලාවට විතරක් cookies ඉල්ලනවා; Fail වෙන fetch එකක් බලාගන්නවා                                                                                                    |
| Inputs            | Answers that the browser hands over                                                                                                                                               | Browser එක දෙන උත්තර                                                                                                                                           |
| Outputs           | Requests to the API                                                                                                                                                               | API එකට යන requests                                                                                                                                           |
| Examples          | price: 25 ✓; CORS error                                                                                                                                                           | ගාණ: 25 ✓; CORS error                                                                                                                                         |
| Advantages        | Needs no CORS settings of its own                                                                                                                                                 | ඒකේ CORS settings මුකුත් ඕනේ නැහැ                                                                                                                                |
| Limitations       | Can’t give itself permission                                                                                                                                                      | තමන්ටම අවසර දෙන්න බැහැ                                                                                                                                          |
| Technologies      | fetch(), React, TanStack Query                                                                                                                                                    |                                                                                                                                                               |

### Another site’s page (other-page)

|                   | English                                                                                                                                                               | සිංහල                                                                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Document (other.example)                                                                                                                                              | Document (other.example)                                                                                                                                              |
| Simple summary    | Someone else’s child. Perhaps nice, perhaps not.                                                                                                                      | වෙන කෙනෙක්ගේ ළමයෙක්. හොඳ කෙනෙක් වෙන්නත් පුළුවන්, නැති වෙන්නත් පුළුවන්.                                                                                                              |
| Like in real life | Like the boy from across the road, who’d like to read your letter.                                                                                                    | ඔයාගේ ලියුම කියවන්න ආස, පාරෙන් එහා ගෙදර කොල්ලා වගේ.                                                                                                                         |
| What it does      | Asks for things too; Mustn’t read what isn’t for them                                                                                                                 | එයත් දේවල් ඉල්ලනවා; එයාට නොවන දේ කියවන්න බැහැ                                                                                                                              |
| Talks to          | Ana’s browser                                                                                                                                                         | Ana’s browser                                                                                                                                                         |
| Technical summary | A page from any other origin. It may send requests, but reads only what the API allows.                                                                               | වෙන ඕනම origin එකක page එකක්. Requests යවන්න පුළුවන්, හැබැයි කියවන්න පුළුවන් API එක ඉඩ දෙන දේ විතරයි.                                                                              |
| How it works      | It calls the same API with the same fetch(). Only the Origin header differs, so the API can decide whether to allow it: a partner’s page perhaps, an unknown one not. | ඒකත් ඒ API එකම, ඒ fetch() එකෙන්ම call කරනවා. වෙනස Origin header එක විතරයි, ඒ නිසා ඉඩ දෙනවද කියලා API එකට තීරණය කරන්න පුළුවන්: partner කෙනෙක්ගේ page එකකට සමහරවිට, නාඳුනන එකකට නැහැ. |
| Responsibilities  | None: it doesn’t belong to the shop                                                                                                                                   | මුකුත් නැහැ: මේක shop එකේ නෙවෙයි                                                                                                                                          |
| Inputs            | Answers, if the API allows its origin                                                                                                                                 | API එක ඒ origin එකට ඉඩ දෙනවා නම්, උත්තර                                                                                                                                 |
| Outputs           | Requests to the API                                                                                                                                                   | API එකට යන requests                                                                                                                                                   |
| Examples          | CORS error; reads Ana’s orders!                                                                                                                                       | CORS error; Ana ගේ orders කියවනවා!                                                                                                                                     |
| Advantages        | With permission, partners can build on the API                                                                                                                        | අවසර තියෙනවා නම්, partners ලට API එකෙන් දේවල් හදන්න පුළුවන්                                                                                                                   |
| Limitations       | Without permission, it can send but not read                                                                                                                          | අවසර නැත්නම්, යවන්න පුළුවන්, කියවන්න බැහැ                                                                                                                                     |
| Technologies      | Any web page                                                                                                                                                          |                                                                                                                                                                       |

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Browser                                                                                                                                                                                                                       | Browser                                                                                                                                                                              |
| Simple summary    | Mum, who opens the letters.                                                                                                                                                                                                   | ලියුම් අරින අම්මා.                                                                                                                                                                        |
| Like in real life | Like a customs officer, who looks before handing over a parcel.                                                                                                                                                               | පාර්සලයක් දෙන්න කලින් බලන customs මාමා කෙනෙක් වගේ.                                                                                                                                         |
| What it does      | Opens every letter; Looks for the name on it; Phones first for a parcel                                                                                                                                                       | හැම ලියුමක්ම අරිනවා; ඒකේ නම බලනවා; පාර්සලයකට මුලින් call කරනවා                                                                                                                               |
| Talks to          | Shop’s page; Another site’s page; Shop API; CDN                                                                                                                                                                               | Shop’s page; Another site’s page; Shop API; CDN                                                                                                                                      |
| Technical summary | Sends each request with its Origin, asks first when needed, and gives the answer to the page only if the headers allow it.                                                                                                    | හැම request එකක්ම Origin එකත් එක්ක යවනවා, ඕන නම් මුලින් අහනවා, headers ඉඩ දෙනවා නම් විතරක් උත්තරේ page එකට දෙනවා.                                                                               |
| How it works      | It compares the page’s origin with the address. If they differ, it needs Access-Control-Allow-Origin in the answer. For anything a form couldn’t send, it asks first, with a preflight, and remembers the answer for a while. | Page එකේ origin එකයි address එකයි සංසන්දනය කරනවා. වෙනස් නම්, උත්තරේ Access-Control-Allow-Origin තියෙන්න ඕනේ. Form එකකට යවන්න බැරි දේකට, preflight එකකින් මුලින් අහලා, උත්තරේ ටික වෙලාවක් මතක තියාගන්නවා. |
| Responsibilities  | Add the Origin header; Send preflights; Keep back answers without permission                                                                                                                                                  | Origin header එක දානවා; Preflights යවනවා; අවසර නැති උත්තර තියාගන්නවා                                                                                                                     |
| Inputs            | Requests from pages; Answers and their headers                                                                                                                                                                                | Pages වලින් එන requests; උත්තර සහ ඒවායේ headers                                                                                                                                         |
| Outputs           | Preflights and requests; Answers that a page may read                                                                                                                                                                         | Preflights සහ requests; Page එකකට කියවන්න පුළුවන් උත්තර                                                                                                                                    |
| Examples          | keeps it back; asks first; same origin ✓                                                                                                                                                                                      | තියාගන්නවා; මුලින් අහනවා; එකම origin ✓                                                                                                                                                    |
| Advantages        | Protects Ana on every site, without her doing anything                                                                                                                                                                        | Ana මුකුත් නොකරම, හැම site එකකදීම එයාව ආරක්ෂා වෙනවා                                                                                                                                       |
| Limitations       | Only browsers do this: other programs read everything                                                                                                                                                                         | මේක කරන්නේ browsers විතරයි: අනිත් programs ඔක්කොම කියවනවා                                                                                                                                   |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                                                                 |                                                                                                                                                                                      |

### Shop API (api)

|                   | English                                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service (api.shop.example)                                                                                                                                                                                                    | Service (api.shop.example)                                                                                                                                                                                     |
| Simple summary    | The neighbours, who write the names on the envelopes.                                                                                                                                                                         | ලියුම් කවර වල නම් ලියන, අල්ලපු ගෙදර අය.                                                                                                                                                                               |
| Like in real life | Like a school that writes down who may pick you up.                                                                                                                                                                           | ඔයාව ගන්න එන්න පුළුවන් අයගේ නම් ලියාගන්න school එක වගේ.                                                                                                                                                                |
| What it does      | Answers the letters; Writes down who may read them                                                                                                                                                                            | ලියුම් වලට උත්තර දෙනවා; කියවන්න පුළුවන් කාටද කියලා ලියනවා                                                                                                                                                                 |
| Talks to          | Ana’s browser; CDN                                                                                                                                                                                                            | Ana’s browser; CDN                                                                                                                                                                                             |
| Technical summary | Decides which origins may read its answers, and says so in its headers. It must still check who’s asking.                                                                                                                     | උත්තර කියවන්න පුළුවන් මොන origins වලටද කියලා තීරණය කරලා, headers වල කියනවා. අහන්නේ කවුද කියලා තාම බලන්න ඕනේ.                                                                                                                |
| How it works      | It looks up the request’s Origin in its list, and repeats it in Access-Control-Allow-Origin. It answers OPTIONS without a sign-in. CORS doesn’t protect it: for that it needs sign-in, permission checks and CSRF protection. | Request එකේ Origin එක තමන්ගේ list එකේ බලලා, Access-Control-Allow-Origin එකේ ඒකම දානවා. Sign-in නැතුව OPTIONS වලට උත්තර දෙනවා. CORS එකෙන් ඒක ආරක්ෂා වෙන්නේ නැහැ: ඒකට sign-in, permission checks, CSRF protection ඕනේ. |
| Responsibilities  | Keep a short list of origins; Answer preflights; Send the headers with errors too                                                                                                                                             | Origins පොඩි list එකක් තියාගන්නවා; Preflights වලට උත්තර දෙනවා; Errors එක්කත් headers යවනවා                                                                                                                            |
| Inputs            | Requests with an Origin; Preflights (OPTIONS)                                                                                                                                                                                 | Origin එකක් තියෙන requests; Preflights (OPTIONS)                                                                                                                                                                 |
| Outputs           | Answers with CORS headers                                                                                                                                                                                                     | CORS headers තියෙන උත්තර                                                                                                                                                                                         |
| Examples          | shop.example may read; JSON: yes                                                                                                                                                                                              | shop.example ට පුළුවන්; JSON: පුළුවන්                                                                                                                                                                                |
| Advantages        | Can open itself to exactly the pages it wants                                                                                                                                                                                 | ඕන pages වලට විතරක් ඉඩ දෙන්න පුළුවන්                                                                                                                                                                                 |
| Limitations       | Can’t stop programs that aren’t browsers with this                                                                                                                                                                            | Browsers නොවන programs මේකෙන් නවත්තන්න බැහැ                                                                                                                                                                       |
| Technologies      | Express with cors, Spring, Next.js Route Handlers, An API gateway                                                                                                                                                             |                                                                                                                                                                                                                |

### CDN (cdn)

|                   | English                                                                                                                                                                             | සිංහල                                                                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache and reverse proxy                                                                                                                                                             | Cache and reverse proxy                                                                                                                                     |
| Simple summary    | The post office, which sometimes keeps a copy.                                                                                                                                      | සමහර වෙලාවට copy එකක් තියාගන්න post office එක.                                                                                                                 |
| Like in real life | Like a little door in the wall, when it stands between two houses.                                                                                                                  | ගෙවල් දෙකක් අතර තියෙනකොට, තාප්පේ තියෙන පොඩි දොර වගේ.                                                                                                              |
| What it does      | Passes letters on; Keeps copies, so it’s quicker                                                                                                                                    | ලියුම් යවනවා; ඉක්මන් වෙන්න copies තියාගන්නවා                                                                                                                        |
| Talks to          | Ana’s browser; Shop API                                                                                                                                                             | Ana’s browser; Shop API                                                                                                                                     |
| Technical summary | Stands in front of the API. It can cache answers, and put the page and the API under one origin.                                                                                    | API එකට ඉස්සරහින් ඉන්නවා. උත්තර cache කරන්නත්, page එකයි API එකයි එක origin එකකට ගන්නත් පුළුවන්.                                                                          |
| How it works      | It passes on whatever starts with /api to the API, so the browser sees just one origin. If it caches answers that differ for each origin, it needs Vary: Origin to keep them apart. | /api වලින් පටන් ගන්න හැමදේම API එකට යවනවා, ඒ නිසා browser එකට පේන්නේ එක origin එකයි. Origin එකෙන් එකට වෙනස් වෙන උත්තර cache කරනවා නම්, ඒවා වෙන් කරගන්න Vary: Origin ඕනේ. |
| Responsibilities  | Pass on requests; Keep one copy for each origin                                                                                                                                     | Requests ඉස්සරහට යවනවා; Origin එකකට copy එකක් ගානේ තියාගන්නවා                                                                                                   |
| Inputs            | Requests from the browser                                                                                                                                                           | Browser එකෙන් එන requests                                                                                                                                    |
| Outputs           | Copies, or the API’s own answers                                                                                                                                                    | Copies, නැත්නම් API එකේම උත්තර                                                                                                                                 |
| Examples          | /api → API; one copy for each                                                                                                                                                       | /api → API; එක එක්කෙනාට copy එක                                                                                                                              |
| Advantages        | One origin: no CORS headers and no preflights                                                                                                                                       | එක origin එකයි: CORS headers නැහැ, preflights නැහැ                                                                                                           |
| Limitations       | One more hop, and one more thing to set up                                                                                                                                          | තව එක hop එකක්, හදන්න තව එක දෙයක්                                                                                                                              |
| Technologies      | Cloudflare, CloudFront, Fastly, Vercel                                                                                                                                              |                                                                                                                                                             |

## Words to know

| Term                        | English                                                                         | සිංහල                                                                          |
| --------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Origin                      | The scheme, host and port of an address, such as https://shop.example.          | Address එකක scheme, host, port තුන, https://shop.example වගේ.                  |
| Same-origin policy          | The browser’s rule: a page’s scripts may read answers only from its own origin. | Browser එකේ නීතියක්: page එකක scripts වලට කියවන්න පුළුවන් තමන්ගේ origin එකේ උත්තර විතරයි. |
| Cross-origin request        | A request from a page to an address with another origin.                        | Page එකකින් වෙන origin එකක address එකකට යන request එකක්.                         |
| CORS error                  | What a page gets when the browser doesn’t let it read an answer.                | Browser එක උත්තරයක් කියවන්න දෙන්නේ නැති වෙලාවට page එකට එන දේ.                      |
| Access-Control-Allow-Origin | The response header that says which origin may read the answer.                 | උත්තරේ කියවන්න පුළුවන් මොන origin එකටද කියලා කියන response header එක.                 |
| Preflight request           | The browser’s question (OPTIONS) before a request that a form couldn’t send.    | Form එකකට යවන්න බැරි request එකකට කලින් browser එක අහන ප්‍රශ්නේ (OPTIONS).          |
| Simple request              | One that a form could send too, so the browser doesn’t ask first.               | Form එකකටත් යවන්න පුළුවන් එකක්, ඒ නිසා browser එක මුලින් අහන්නේ නැහැ.                    |
| Access-Control-Max-Age      | For how many seconds the browser may remember a preflight’s answer.             | Preflight එකක උත්තරේ browser එකට තත්පර කීයක් මතක තියාගන්න පුළුවන්ද කියන එක.             |
| Credentialed request        | A request that takes cookies along. For those, the rules are stricter.          | Cookies එක්ක යන request එකක්. ඒවාට නීති තවත් තදයි.                                  |
| Opaque response             | What no-cors gives you: an answer that the page can’t look into.                | no-cors වලින් එන දේ: page එකට ඇතුළ බලන්න බැරි උත්තරයක්.                              |
| Reverse proxy               | A server in front of others that passes requests on to the right one.           | අනිත් servers වලට ඉස්සරහින් ඉඳලා, requests හරි එකට යවන server එකක්.                  |

## Message captions

| Message               | English                                            | සිංහල                                              |
| --------------------- | -------------------------------------------------- | ------------------------------------------------- |
| lamp-fetch            | The page wants the lamp’s price                    | Page එකට lamp එකේ ගාණ ඕනේ                         |
| lamp-request          | GET the price, for shop.example                    | ගාණ GET කරනවා, shop.example ට                     |
| lamp-request-other    | GET the price, for other.example                   | ගාණ GET කරනවා, other.example ට                    |
| lamp-plain            | The price, without CORS headers                    | ගාණ, CORS headers නැතුව                            |
| lamp-allowed          | The price: shop.example may read it                | ගාණ: shop.example ට කියවන්න පුළුවන්                    |
| cors-failed           | All that the page is told                          | Page එකට කියන්නේ මෙච්චරයි                             |
| review-fetch          | The page wants to send a review, as JSON           | Page එකට JSON විදිහට review එකක් යවන්න ඕනේ            |
| preflight             | The browser asks: may shop.example send this?      | Browser එක අහනවා: shop.example ට මේක යවන්න පුළුවන්ද?  |
| preflight-yes         | Yes, it may, for the next 600 seconds              | පුළුවන්, ඊළඟ තත්පර 600ට                               |
| review-post           | POST the review                                    | Review එක POST කරනවා                              |
| review-created        | The review is saved                                | Review එක save වුණා                                |
| orders-fetch          | The page wants Ana’s orders                        | Page එකට Ana ගේ orders ඕනේ                        |
| orders-request        | GET the orders, without a cookie                   | Orders GET කරනවා, cookie එක නැතුව                  |
| orders-401            | 401: who are you?                                  | 401: ඔයා කවුද?                                     |
| orders-fetch-cookie   | The page wants Ana’s orders, with her cookie       | Page එකට Ana ගේ orders ඕනේ, cookie එකත් එක්ක        |
| orders-request-cookie | GET the orders, with the cookie                    | Orders GET කරනවා, cookie එකත් එක්ක                  |
| orders-star           | The orders: everyone may read them                 | Orders: හැමෝටම කියවන්න පුළුවන්                         |
| orders-allowed        | The orders: shop.example may read them             | Orders: shop.example ට කියවන්න පුළුවන්                 |
| lamp-500              | 500: the API has crashed                           | 500: API එක crash වුණා                             |
| own-fetch             | The page asks its own address                      | Page එක තමන්ගේම address එකෙන් ඉල්ලනවා                |
| own-request           | GET the price from shop.example                    | shop.example එකෙන් ගාණ GET කරනවා                   |
| passed-request        | The CDN passes it on to the API                    | CDN එක ඒක API එකට යවනවා                           |
| lamp-for-shop         | The price: shop.example may read it (cached)       | ගාණ: shop.example ට කියවන්න පුළුවන් (cache කරපු)        |
| lamp-for-other        | The price: other.example may read it               | ගාණ: other.example ට කියවන්න පුළුවන්                   |
| orders-other          | Another site’s page wants Ana’s orders             | වෙන site එකක page එකකට Ana ගේ orders ඕනේ          |
| orders-request-other  | GET the orders, for other.example, with the cookie | Orders GET කරනවා, other.example ට, cookie එකත් එක්ක |
| orders-any-name       | The orders: other.example may read them            | Orders: other.example ට කියවන්න පුළුවන්                |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                | සිංහල                  |
| ------------- | ---------------------- | --------------------- |
| at-shop       | shop.example           | shop.example          |
| at-api        | api.shop.example       | api.shop.example      |
| at-other      | other.example          | other.example         |
| two-origins   | two different origins  | origins දෙකක්          |
| answered      | answered: 200          | උත්තර දුන්නා: 200        |
| keeps-back    | keeps it back          | තියාගන්නවා              |
| cors-error    | CORS error             | CORS error            |
| may-read      | shop.example may read  | shop.example ට පුළුවන්   |
| price         | price: 25 ✓            | ගාණ: 25 ✓             |
| asks-first    | asks first             | මුලින් අහනවා             |
| json-yes      | JSON: yes              | JSON: පුළුවන්            |
| review-saved  | review saved ✓         | review save වුණා ✓     |
| remembers-yes | remembers: yes         | මතකයි: පුළුවන්            |
| asks-again    | asks again             | ආයෙත් අහනවා            |
| who           | who is this?           | මේ කවුද?               |
| not-everyone  | ‘everyone’ won’t do    | ‘හැමෝටම’ මදි           |
| named         | shop.example + cookie  | shop.example + cookie |
| orders        | Ana’s orders ✓         | Ana ගේ orders ✓       |
| crashed       | 500: crashed           | 500: crash වුණා        |
| network       | Network: 500           | Network: 500          |
| slip-always   | slip on errors too     | errors එක්කත් අවසර      |
| same-origin   | same origin ✓          | එකම origin ✓          |
| passes-on     | /api → API             | /api → API            |
| copy-shop     | copy: for shop.example | copy: shop.example ට  |
| copy-each     | one copy for each      | එක එක්කෙනාට copy එක    |
| any-name      | any name + cookie      | ඕනම නමක් + cookie      |
| reads-orders  | reads Ana’s orders!    | Ana ගේ orders කියවනවා! |
| only-shop     | only shop.example      | shop.example විතරයි     |
