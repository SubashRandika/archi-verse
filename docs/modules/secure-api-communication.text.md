# Secure API Communication module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/secure-api-communication/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [secure-api-communication.md](secure-api-communication.md).

---

## Main path

## The way there · යන පාර

### 1. A postcard · Postcard එකක්

**Watch:** Ana’s browser asks the shop for the lamp’s price, without any protection. The Wi-Fi carries the request, and the attacker reads it (“reads: 8f3a”). The answer comes back. The attacker changes it on the way (“25 → 99”), and Ana gets the wrong price (“price: 99”).

**බලන්න:** Ana ගේ browser එක shop එකෙන් lamp එකේ ගාණ අහනවා, කිසිම ආරක්ෂාවක් නැතුව. Wi-Fi එක request එක ගෙනියනවා, attacker ඒක කියවනවා (“කියවනවා: 8f3a”). උත්තරේ ආපහු එනවා. Attacker ඒක මඟදී මාරු කරනවා (“25 → 99”), Ana ට එන්නේ වැරදි ගාණ (“ගාණ: 99”).

#### Beginner

**In simple words**

Ana sends the shop a postcard: “I’m Ana, my secret word is Banana. What does the lamp cost?” Many hands carry it. A naughty postman reads it: “Aha, Banana!” And when the answer comes, he crosses out 25 and writes 99.

**Like in real life**

Whispering a secret through ten children. Everyone hears it, and something else comes out.

**සරලව කිව්වොත්**

Ana shop එකට postcard එකක් යවනවා: “මම Ana, මගේ රහස් වචනේ Banana. Lamp එක කීයද?” ගොඩක් අත් මාරු වෙලා ඒක යනවා. දඟ තැපැල් මාමා කෙනෙක් ඒක කියවනවා: “ආ, Banana!” උත්තරේ එද්දී, එයා 25 කපලා 99 ලියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ළමයි දහ දෙනෙක් හරහා කණට කරලා රහසක් කියනවා වගේ. හැමෝටම ඇහෙනවා, අන්තිමට එන්නේ වෙන එකක්.

#### Advanced

**How it works**

- **HTTP is plain text:** every machine on the way can read it: the Wi-Fi, the provider, and everyone in between.
- **They can change it, too:** Ana’s browser can’t notice.
- **Whoever reads the cookie is Ana:** until it expires.
- **It’s called a man-in-the-middle attack:** MITM for short. MDN says “manipulator in the middle”.
- **Public pages need protection as well:** a script could be added to any of them (OWASP).

**Example**

_Everyone on the way can read this_

```http
GET /lamp HTTP/1.1
Host: shop.example
Cookie: session=8f3a…
```

**මෙය වැඩ කරන හැටි**

- **HTTP කියන්නේ plain text:** මඟ තියෙන හැම machine එකකටම ඒක කියවන්න පුළුවන්: Wi-Fi එකට, provider ට, අතර ඉන්න හැමෝටම.
- **එයාලට මාරු කරන්නත් පුළුවන්:** Ana ගේ browser එකට ඒක දැනෙන්නේ නැහැ.
- **Cookie එක කියවන කෙනා Ana:** ඒක expire වෙනකම්.
- **මේකට කියන්නේ man-in-the-middle attack එකක්:** කෙටියෙන් MITM. MDN කියන්නේ “manipulator in the middle” කියලා.
- **Public pages වලටත් ආරක්ෂාව ඕනේ:** ඕනම එකකට script එකක් දාන්න පුළුවන් (OWASP).

**උදාහරණය**

_මඟ ඉන්න හැමෝටම මේක කියවන්න පුළුවන්_

```http
GET /lamp HTTP/1.1
Host: shop.example
Cookie: session=8f3a…
```

_Words to know:_ Man in the middle (MITM) · _Message:_ GET the price, readable for everyone

---

### 2. The locked box · Lock කරපු පෙට්ටිය

**Watch:** First, the browser and the shop agree on a key, right in front of everyone (“key: agreed ✓”). Now the same request goes out, locked. The attacker gets a copy again, and can’t open it (“only sees: shop.example”). The answer arrives unchanged (“price: 25 ✓”).

**බලන්න:** මුලින් browser එකයි shop එකයි, හැමෝටම පේන්නම, යතුරක් ගැන එකඟ වෙනවා (“යතුර: එකඟයි ✓”). දැන් ඒ request එකම යන්නේ lock කරලා. Attacker ට ආයෙත් copy එකක් එනවා, හැබැයි අරින්න බැහැ (“පේන්නේ: shop.example”). උත්තරේ මාරු වෙන්නේ නැතුව එනවා (“ගාණ: 25 ✓”).

#### Beginner

**In simple words**

Now Ana and the shop have a box with a lock, and only they have a key. The postman shakes the box. He can’t look inside! And if he breaks it, the shop sees that and throws it away. He can only read the address on it.

**Like in real life**

A diary with a little lock.

**සරලව කිව්වොත්**

දැන් Ana ටයි shop එකටයි lock එකක් තියෙන පෙට්ටියක් තියෙනවා, යතුර තියෙන්නේ එයාලට විතරයි. තැපැල් මාමා පෙට්ටිය හොලවනවා. ඇතුළ බලන්න බැහැ! එයා ඒක කැඩුවොත්, shop එක ඒක දැකලා විසි කරනවා. එයාට කියවන්න පුළුවන් උඩ තියෙන address එක විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පොඩි lock එකක් තියෙන diary එකක් වගේ.

#### Advanced

**How it works**

- **TLS is what puts the S into HTTPS:** it does three things (MDN): nobody else can read, nobody can change anything unnoticed, and you know who you’re talking to (step 3).
- **The key is new for each connection:** in the handshake, both sides exchange public values, and each works out the same key. Someone who only listens can’t.
- **Everything in the HTTP message is inside:** path, query, headers, cookies and body.
- **Still outside:** the server’s name and address, and how much is sent when.
- **Tampering is noticed:** one changed bit, and the connection breaks.
- **Use TLS 1.3:** and 1.2 only for older clients. Everything before that is off (OWASP).

**Example**

_Two views_

```
the Wi-Fi sees
  shop.example
  17 03 03 01 1a 8e c4 …

only Ana and the shop see
  GET /lamp
  Cookie: session=8f3a…
```

**මෙය වැඩ කරන හැටි**

- **HTTPS වල S එක එන්නේ TLS නිසා:** ඒකෙන් දේවල් තුනක් වෙනවා (MDN): වෙන කාටවත් කියවන්න බැහැ, හොරෙන් මුකුත් මාරු කරන්න බැහැ, කතා කරන්නේ කාත් එක්කද කියලා ඔයා දන්නවා (පියවර 3).
- **හැම connection එකකටම අලුත් යතුරක්:** handshake එකේදී දෙපැත්තම public values මාරු කරගෙන, දෙපැත්තම එකම යතුර හදාගන්නවා. අහගෙන විතරක් ඉන්න කෙනෙක්ට ඒක බැහැ.
- **HTTP message එකේ ඔක්කොම ඇතුළේ:** path එක, query එක, headers, cookies, body එක.
- **තාම එළියේ:** server එකේ නමයි address එකයි, කොයි වෙලාවේ කොච්චර යවනවද කියන එකයි.
- **මාරු කළොත් දැනගන්නවා:** එක bit එකක් මාරු වුණත් connection එක කැඩෙනවා.
- **TLS 1.3 පාවිච්චි කරන්න:** 1.2 පරණ clients වලට විතරයි. ඊට කලින් ඒවා ඔක්කොම off (OWASP).

**උදාහරණය**

_පැති දෙකක්_

```
Wi-Fi එකට පේන්නේ
  shop.example
  17 03 03 01 1a 8e c4 …

Ana ටයි shop එකටයි විතරක් පේන්නේ
  GET /lamp
  Cookie: session=8f3a…
```

_Words to know:_ TLS, Handshake · _Message:_ The browser’s hello: let’s agree on a key

---

### 3. Is it really the shop? · මේ ඇත්තටම shop එකද?

**Watch:** Ana’s browser wants to agree on a key again. But this time, the attacker answers instead of the shop (“I’m the shop!”). The browser checks the badge, and it’s home-made (“badge: not real”). It stops, before anything was sent. Then the real shop answers (“badge ✓”), and the browser goes on (“it’s the shop ✓”).

**බලන්න:** Ana ගේ browser එකට ආයෙත් යතුරක් ගැන එකඟ වෙන්න ඕනේ. හැබැයි මේ පාර shop එක වෙනුවට උත්තර දෙන්නේ attacker (“මම තමයි shop එක!”). Browser එක badge එක බලනවා, ඒක ගෙදර හදපු එකක් (“badge: බොරු”). මුකුත් යවන්න කලින් ඒක නවතිනවා. ඊට පස්සේ ඇත්ත shop එක උත්තර දෙනවා (“badge ✓”), browser එක ඉස්සරහට යනවා (“shop එක තමයි ✓”).

#### Beginner

**In simple words**

A locked box only helps if the right person has the other key! A man says: “I’m the shop. Let’s share a key!” Ana says: “Show me your badge.” A real badge has a stamp from the town hall. His has none: he painted it himself. “Go away!”

**Like in real life**

A policewoman shows you her card before you open the door.

**සරලව කිව්වොත්**

Lock කරපු පෙට්ටියකින් වැඩක් වෙන්නේ අනිත් යතුර හරි කෙනා ළඟ තියෙනවා නම් විතරයි! මනුස්සයෙක් කියනවා: “මම තමයි shop එක. අපි යතුරක් හදාගමු!” Ana කියනවා: “ඔයාගේ badge එක පෙන්නන්න.” ඇත්ත badge එකක නගර සභාවේ මුද්‍රාවක් තියෙනවා. එයාගේ එකේ නැහැ: එයාම පාට කරපු එකක්. “යන්න යන්න!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දොර අරින්න කලින් police නෝනා කෙනෙක් එයාගේ card එක පෙන්නනවා වගේ.

#### Advanced

**How it works**

- **A certificate is the badge:** it says: this key belongs to shop.example. A certificate authority (CA), which browsers already trust, has signed it.
- **The browser checks:** the name, the dates and the signature. And the server has to prove that it has the matching private key.
- **If one of these is wrong, nothing is sent:** no path, no cookie.
- **Never switch the check off in code:** not even “just for testing”: rejectUnauthorized: false lets every attacker in.
- **The lock doesn’t mean “honest”:** it only says that this really is shop.example. Swindlers get certificates too.
- **They’re free:** for example from Let’s Encrypt. Many hosts do it for you (MDN).

**Example**

_What’s on the badge_

```
Name: shop.example
Valid: 2026-11-01 – 2027-01-30
Key: 04 a1 7c …
Signed by a trusted authority
```

**මෙය වැඩ කරන හැටි**

- **Certificate එකක් තමයි badge එක:** ඒකේ තියෙනවා: මේ යතුර shop.example එකේ. Browsers දැනටමත් විශ්වාස කරන certificate authority (CA) එකක් ඒක sign කරලා.
- **Browser එක බලන දේවල්:** නම, දින, signature එක. ඒකට ගැළපෙන private key එක තියෙනවා කියලා server එකත් ඔප්පු කරන්න ඕනේ.
- **එකක් හරි වැරදි නම්, මුකුත් යවන්නේ නැහැ:** path එක නැහැ, cookie එක නැහැ.
- **Code එකෙන් මේ check එක off කරන්න එපා:** “test කරන්න විතරයි” කියලවත් එපා: rejectUnauthorized: false දැම්මොත් හැම attacker කෙනෙක්ටම එන්න පුළුවන්.
- **Lock එකෙන් කියන්නේ “අවංකයි” කියලා නෙවෙයි:** මේ ඇත්තටම shop.example කියලා විතරයි. වංචාකාරයින්ටත් certificates ගන්න පුළුවන්.
- **ඒවා නොමිලේ:** Let’s Encrypt වගේ තැනකින්. ගොඩක් hosts ඔයා වෙනුවෙන් ඒක කරනවා (MDN).

**උදාහරණය**

_Badge එකේ තියෙන දේ_

```
නම: shop.example
වලංගුයි: 2026-11-01 – 2027-01-30
Key එක: 04 a1 7c …
විශ්වාස CA එකක් sign කරලා
```

_Words to know:_ Certificate, Certificate authority (CA) · _Message:_ The shop’s real certificate

---

## Keep it locked · හැමදාම lock කරලා

### 4. Always the box · හැමදාම පෙට්ටිය

**Watch:** Ana types the shop’s address without “https”, so the browser starts with a postcard (“http://”). The shop answers: come back with the box. And it adds a rule (“HTTPS only, 1 year”). The browser remembers it (“remembers: HTTPS”). Next time, it takes the box at once (“can’t read it”).

**බලන්න:** Ana shop එකේ address එක “https” නැතුව type කරනවා, ඒ නිසා browser එක පටන් ගන්නේ postcard එකකින් (“http://”). Shop එක කියනවා: පෙට්ටියත් අරන් එන්න. නීතියකුත් දානවා (“HTTPS විතරයි, අවුරුද්දක්”). Browser එක ඒක මතක තියාගන්නවා (“මතකයි: HTTPS”). ඊළඟ පාර කෙලින්ම පෙට්ටිය ගන්නවා (“කියවන්න බැහැ”).

#### Beginner

**In simple words**

Sometimes Ana forgets the box and starts writing a postcard. So the shop says: “Ana, please always take the box, for a whole year!” Mum sticks a note on the fridge. From now on, Ana can’t forget.

**Like in real life**

A car that doesn’t drive off before you’re buckled up.

**සරලව කිව්වොත්**

සමහර වෙලාවට Ana ට පෙට්ටිය අමතක වෙලා postcard එකක් ලියන්න පටන් ගන්නවා. ඒ නිසා shop එක කියනවා: “Ana, මුළු අවුරුද්දෙම පෙට්ටිය ගන්නකෝ!” අම්මා fridge එකේ කොළයක් අලවනවා. දැන් ඉතින් Ana ට අමතක වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Seat belt එක දානකම් යන්නේ නැති car එකක් වගේ.

#### Advanced

**How it works**

- **A redirect alone isn’t enough:** the first request has already gone out in the open, and an attacker can stop the redirect (MDN).
- **HSTS is the rule:** Strict-Transport-Security: max-age=31536000. The browser then changes http: to https: by itself. It only counts if it came over HTTPS.
- **And there’s no more “continue anyway”:** when a certificate is wrong (MDN).
- **An API shouldn’t redirect at all, but refuse (OWASP):** otherwise the client has sent its token in the open, and nobody notices.
- **No mixed content:** browsers don’t let a secure page load scripts or data over HTTP.
- **Secure cookies:** they stay at home without HTTPS (the cookie module).

**Example**

_First a redirect, then the rule_

```http
HTTP/1.1 301 Moved Permanently
Location: https://shop.example/

HTTP/1.1 200 OK
Strict-Transport-Security:
  max-age=31536000;
  includeSubDomains
```

**මෙය වැඩ කරන හැටි**

- **Redirect එකක් විතරක් මදි:** පළවෙනි request එක දැනටමත් ඇරිලා ගිහින්, attacker කෙනෙක්ට redirect එක නවත්තන්නත් පුළුවන් (MDN).
- **නීතිය තමයි HSTS:** Strict-Transport-Security: max-age=31536000. ඊට පස්සේ browser එක තමන්ම http: එක https: කරනවා. ගණන් ගන්නේ HTTPS එකෙන් ආවොත් විතරයි.
- **“කමක් නැහැ, යමු” කියන්නත් බැහැ:** certificate එකක් වැරදි නම් (MDN).
- **API එකක් redirect කරන්න හොඳ නැහැ, බැහැ කියන්න ඕනේ (OWASP):** නැත්නම් client එක token එක ඇරලා යවලා ඉවරයි, කවුරුත් දැනගන්නේ නැහැ.
- **Mixed content බැහැ:** secure page එකකට HTTP වලින් scripts, data ගේන්න browsers ඉඩ දෙන්නේ නැහැ.
- **Secure cookies:** HTTPS නැත්නම් ඒවා ගෙදර (cookie module එක).

**උදාහරණය**

_මුලින් redirect එකක්, ඊට පස්සේ නීතිය_

```http
HTTP/1.1 301 Moved Permanently
Location: https://shop.example/

HTTP/1.1 200 OK
Strict-Transport-Security:
  max-age=31536000;
  includeSubDomains
```

_Words to know:_ HSTS · _Message:_ The page, and the rule: HTTPS only

---

### 5. Behind the front door · ඉස්සරහ දොරෙන් එහා

**Watch:** A locked request reaches the gateway, and is unlocked there (“unlocks here”). It travels on to the Orders service in the open (“no lock in here”). Then the shop uses locks inside as well. The gateway brings a badge (“shows its badge”), and the Orders service looks at it (“checks it ✓”).

**බලන්න:** Lock කරපු request එකක් gateway එකට එනවා, ඒක අරින්නේ එතන (“මෙතන අරිනවා”). එතනින් Orders service එකට යන්නේ ඇරලා (“මෙතන lock නැහැ”). ඊට පස්සේ shop එක ඇතුළෙත් locks දානවා. Gateway එක badge එකක් ගේනවා (“badge එක පෙන්නනවා”), Orders service එක ඒක බලනවා (“check කළා ✓”).

#### Beginner

**In simple words**

At the shop’s front door, the box is opened. Then the letter is carried through a big, big building, and everyone who works there can read it! So they use boxes inside as well. And both must show a badge: the one who brings the box, and the one who takes it.

**Like in real life**

A hospital. You need a card for the front door, and for the medicine cupboard too.

**සරලව කිව්වොත්**

Shop එකේ ඉස්සරහ දොර ළඟදී පෙට්ටිය අරිනවා. ඊට පස්සේ ලියුම ලොකු ලොකු building එකක් මැදින් ගෙනියනවා, එතන වැඩ කරන හැමෝටම ඒක කියවන්න පුළුවන්! ඒ නිසා එයාලා ඇතුළෙත් පෙට්ටි ගන්නවා. දෙන්නම badge එක පෙන්නන්න ඕනේ: පෙට්ටිය ගේන කෙනයි, ගන්න කෙනයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්පිරිතාලයක් වගේ. ඉස්සරහ දොරටත් card එකක් ඕනේ, බෙහෙත් අල්මාරියටත් ඕනේ.

#### Advanced

**How it works**

- **TLS ends where it’s unlocked:** at the gateway, the load balancer or the CDN. Whoever runs that can read everything.
- **Behind it, there’s often no protection:** if an attacker gets inside, they can listen to everything. So encrypt again.
- **Mutual TLS (mTLS):** the caller shows a certificate, too. The Orders service then only answers those it knows.
- **A service mesh does that for you:** including new certificates (the API Gateway module).
- **Rare in browsers (MDN):** every visitor would need a certificate.
- **It proves which service is calling, not for whom:** Ana’s token still has to be passed on and checked.

**Example**

_Who shows a badge?_

```
browser → gateway: TLS
  the shop shows a certificate

gateway → orders: mTLS
  both show a certificate
```

**මෙය වැඩ කරන හැටි**

- **TLS ඉවර වෙන්නේ අරින තැනින්:** gateway එකේ, load balancer එකේ, නැත්නම් CDN එකේ. ඒක කරගෙන යන කෙනාට ඔක්කොම කියවන්න පුළුවන්.
- **එතනින් එහා ගොඩක් වෙලාවට ආරක්ෂාවක් නැහැ:** attacker කෙනෙක් ඇතුළට ආවොත් ඔක්කොම අහගෙන ඉන්න පුළුවන්. ඒ නිසා ආයෙත් encrypt කරන්න.
- **Mutual TLS (mTLS):** call කරන කෙනත් certificate එකක් පෙන්නනවා. එතකොට Orders service එක උත්තර දෙන්නේ දන්න අයට විතරයි.
- **Service mesh එකක් ඒක ඔයා වෙනුවෙන් කරනවා:** අලුත් certificates එක්කම (API Gateway module එක).
- **Browsers වල අඩුයි (MDN):** එන හැම කෙනෙක්ටම certificate එකක් ඕන වෙනවා.
- **ඒකෙන් ඔප්පු වෙන්නේ call කරන service එක, කා වෙනුවෙන්ද කියලා නෙවෙයි:** Ana ගේ token එක තාම යවන්නත් check කරන්නත් ඕනේ.

**උදාහරණය**

_Badge එක පෙන්නන්නේ කවුද?_

```
browser → gateway: TLS
  shop එක certificate එක පෙන්නනවා

gateway → orders: mTLS
  දෙන්නම certificate පෙන්නනවා
```

_Words to know:_ TLS termination, Mutual TLS (mTLS) · _Message:_ GET the orders, unlocked

---

## What the lock can’t do · Lock එකට බැරි දේ

### 6. Not on the slip · කොළ කෑල්ලේ ලියන්න එපා

**Watch:** Ana’s request is locked, and arrives safely. But the secret is in the address, and the gateway writes every address in its log (“log: ?token=8f3a”). Then the secret moves into a header. Now the log is harmless (“log: /orders”), and Ana gets her orders (“orders ✓”).

**බලන්න:** Ana ගේ request එක lock කරලා, පරිස්සමට එනවා. හැබැයි රහස තියෙන්නේ address එකේ, gateway එක හැම address එකක්ම log එකේ ලියනවා (“log: ?token=8f3a”). ඊට පස්සේ රහස header එකකට දානවා. දැන් log එකෙන් කරදරයක් නැහැ (“log: /orders”), Ana ට orders එනවා (“orders ✓”).

#### Beginner

**In simple words**

In every box, there’s a little slip: “What is it about?” The shop pins all the slips on the wall, to count them. Ana wrote her secret word on the slip! Now it hangs there, and every visitor can read it.

**Like in real life**

Writing your PIN on your bank card.

**සරලව කිව්වොත්**

හැම පෙට්ටියකම පොඩි කොළ කෑල්ලක් තියෙනවා: “මේ මොකක් ගැනද?” ගණන් කරන්න ඕන නිසා shop එක ඒවා ඔක්කොම බිත්තියේ ගහනවා. Ana එයාගේ රහස් වචනේ ලිව්වේ කොළ කෑල්ලේ! දැන් ඒක බිත්තියේ, එන හැමෝටම කියවන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bank card එකේම PIN එක ලියනවා වගේ.

#### Advanced

**How it works**

- **TLS protects the way, not the two ends:** an address is encrypted on its journey, and then kept: in server logs, the browser’s history and monitoring tools.
- **So no passwords, tokens or API keys in URLs (OWASP):** use a header or the body.
- **Personal answers:** Cache-Control: no-store, so that no cache keeps them (OWASP).
- **Errors:** say little to the outside. No stack traces (OWASP).
- **Your own logs:** leave out cookies and Authorization headers.

**Example**

_Where the token goes_

```
✗ GET /orders?token=8f3a…

✓ GET /orders
  Authorization: Bearer 8f3a…
```

**මෙය වැඩ කරන හැටි**

- **TLS ආරක්ෂා කරන්නේ පාර, දෙපැත්ත නෙවෙයි:** address එකක් යන පාරේදී encrypt වෙලා, ඊට පස්සේ තියාගන්නවා: server logs වල, browser history එකේ, monitoring tools වල.
- **ඒ නිසා URLs වල passwords, tokens, API keys දාන්න එපා (OWASP):** header එකක් හෝ body එක පාවිච්චි කරන්න.
- **පෞද්ගලික උත්තර:** කිසිම cache එකක් තියාගන්නේ නැති වෙන්න Cache-Control: no-store (OWASP).
- **Errors:** එළියට කියන්නේ ටිකයි. Stack traces එපා (OWASP).
- **ඔයාගේම logs:** cookies, Authorization headers දාන්න එපා.

**උදාහරණය**

_Token එක යන තැන_

```
✗ GET /orders?token=8f3a…

✓ GET /orders
  Authorization: Bearer 8f3a…
```

_Words to know:_ Access log · _Message:_ GET the orders, with the token in the address

---

### 7. Check what’s inside · ඇතුළේ තියෙන දේ බලන්න

**Watch:** The attacker now uses HTTPS, just like everyone else (“locked, too ✓”). Their order arrives safely: minus five lamps. The Orders service does as it’s told (“−5 lamps: pays 125!”). Then the shop adds a check. The same order comes again, and is refused (“1 to 10 only”).

**බලන්න:** දැන් attacker ත් හැමෝම වගේ HTTPS පාවිච්චි කරනවා (“මේකත් lock ✓”). එයාගේ order එක පරිස්සමට එනවා: lamps ඍණ පහක්. Orders service එක කියපු දේම කරනවා (“−5 lamps: 125ක් දෙනවා!”). ඊට පස්සේ shop එක check එකක් දානවා. ඒ order එකම ආයෙත් එනවා, බැහැ කියනවා (“1 ඉඳන් 10ට විතරයි”).

#### Beginner

**In simple words**

A box arrives. The lock is fine. Inside there’s a letter: “I want minus five lamps, so you have to give me money!” A good lock doesn’t make a letter sensible. So the shop reads every letter first, before it does anything.

**Like in real life**

You have a ticket for the plane. Your bag is still checked.

**සරලව කිව්වොත්**

පෙට්ටියක් එනවා. Lock එක හරි. ඇතුළේ ලියුමක්: “මට lamps ඍණ පහක් ඕනේ, ඒ නිසා ඔයාලා මට සල්ලි දෙන්න!” Lock එක හොඳ වුණා කියලා ලියුම තේරුමක් ඇති එකක් වෙන්නේ නැහැ. ඒ නිසා shop එක මුකුත් කරන්න කලින් හැම ලියුමක්ම කියවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Plane එකට ticket එකක් තියෙනවා. ඒත් ඔයාගේ bag එක check කරනවා.

#### Advanced

**How it works**

- **Attackers have HTTPS as well:** it protects their request just as carefully.
- **The checks in your form are only for comfort:** anyone can call the API without it. That goes for Server Actions too (Next.js).
- **Check on the server:** type, length, range and format, and refuse everything else (OWASP). A schema does that in a few lines, for example with Zod.
- **Take only the fields you expect:** if you save whatever comes, somebody will send their own price along (OWASP: mass assignment).
- **Set limits:** too large is a 413, a wrong format is a 415.

**Example**

_A schema for an order_

```
const Order = z.strictObject({
  lampId: z.string().max(20),
  count: z.int().min(1).max(10),
});

const order = Order.parse(body);
```

**මෙය වැඩ කරන හැටි**

- **Attackers ලටත් HTTPS තියෙනවා:** එයාලගේ request එකත් ඒ විදිහටම ආරක්ෂා කරනවා.
- **Form එකේ checks තියෙන්නේ පහසුවට විතරයි:** ඕනම කෙනෙක්ට ඒක නැතුව API එක call කරන්න පුළුවන්. Server Actions වලටත් එහෙමයි (Next.js).
- **Server එකේ check කරන්න:** type, length, range, format, අනිත් ඔක්කොම ප්‍රතික්ෂේප කරන්න (OWASP). Zod වගේ schema එකකින් පේළි කීපයකින් ඒක කරන්න පුළුවන්.
- **බලාපොරොත්තු වෙන fields විතරක් ගන්න:** එන හැමදේම save කළොත්, කවුරුහරි තමන්ගෙම ගාණකුත් එවනවා (OWASP: mass assignment).
- **සීමා දාන්න:** ලොකු වැඩි නම් 413, format එක වැරදි නම් 415.

**උදාහරණය**

_Order එකකට schema එකක්_

```
const Order = z.strictObject({
  lampId: z.string().max(20),
  count: z.int().min(1).max(10),
});

const order = Order.parse(body);
```

_Words to know:_ Input validation · _Message:_ An order for minus five lamps

---

### 8. Only what you need · ඕන දේ විතරයි

**Watch:** Ana asks for her order, number 1042, and gets it (“order 1042 ✓”). Then she tries 1043. The Orders service only checks that she’s signed in, and sends it (“Ben’s order!”). Now it also checks whose order it is (“only Ana’s own”), and she gets nothing (“404: nothing here”).

**බලන්න:** Ana එයාගේ order එක, අංක 1042, ඉල්ලනවා, ලැබෙනවා (“order 1042 ✓”). ඊට පස්සේ 1043 try කරනවා. Orders service එක බලන්නේ එයා sign in වෙලාද කියලා විතරයි, ඒ නිසා ඒකත් යවනවා (“Ben ගේ order එක!”). දැන් ඒක කාගෙද කියලත් බලනවා (“Ana ගේ ඒවා විතරයි”), එයාට මුකුත් එන්නේ නැහැ (“404: මුකුත් නැහැ”).

#### Beginner

**In simple words**

Ana fetches her parcel, number 42. Then she gets curious: “And number 43?” But that’s Ben’s! It isn’t enough that the shopkeeper knows Ana. He has to look whose name is on the parcel.

**Like in real life**

At the cloakroom, you only get your own coat.

**සරලව කිව්වොත්**

Ana එයාගේ පාර්සලේ, අංක 42, ගන්නවා. ඊට පස්සේ හිතෙනවා: “43 මොකක්ද?” හැබැයි ඒක Ben ගේ! කඩේ මාමා Ana ව දන්නවා කියලා මදි. පාර්සලේ තියෙන්නේ කාගෙ නමද කියලා එයා බලන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bags තියන තැනකින් ඔයාට දෙන්නේ ඔයාගේම bag එක විතරයි වගේ.

#### Advanced

**How it works**

- **Number 1 in OWASP’s list of API risks:** broken object level authorization (BOLA). You’re signed in and may use the function, but not for this order.
- **Check the record itself:** in every function that takes an ID from outside.
- **IDs that can’t be guessed:** a nice extra, and no replacement.
- **Send only what the page shows:** pick the fields one by one, not the whole record (OWASP, API3).
- **In Next.js:** one data access layer that runs only on the server, checks every time, and returns small objects.
- **Least privilege goes for machines too:** each service may do only what it needs.

**Example**

_Whose order is it?_

```
import "server-only";

const order = await db.order.find({
  id,
  customerId: ana.id,
});
if (!order) notFound();
return { id, status: order.status };
```

**මෙය වැඩ කරන හැටි**

- **OWASP එකේ API risks list එකේ අංක 1:** broken object level authorization (BOLA). ඔයා sign in වෙලා, function එක පාවිච්චි කරන්නත් පුළුවන්, හැබැයි මේ order එකට බැහැ.
- **Record එකම check කරන්න:** එළියෙන් ID එකක් ගන්න හැම function එකකම.
- **අනුමාන කරන්න බැරි IDs:** හොඳ අමතර දෙයක්, ඒත් check එක වෙනුවට නෙවෙයි.
- **Page එකේ පෙන්නන දේ විතරක් යවන්න:** මුළු record එකම නෙවෙයි, fields එකින් එක තෝරන්න (OWASP, API3).
- **Next.js වල:** server එකේ විතරක් run වෙන, හැම පාරම check කරන, පොඩි objects දෙන data access layer එකක්.
- **Machines වලටත් least privilege:** හැම service එකකටම පුළුවන් ඕන දේ විතරයි.

**උදාහරණය**

_මේ කාගේ order එකද?_

```
import "server-only";

const order = await db.order.find({
  id,
  customerId: ana.id,
});
if (!order) notFound();
return { id, status: order.status };
```

_Words to know:_ BOLA, Least privilege · _Message:_ GET order 1043

---

## Scenarios

## Scenario: The very first visit · පළවෙනිම visit එක

Ana’s browser doesn’t know yet that this shop wants HTTPS. The attacker makes sure it never finds out.

මේ shop එකට HTTPS ඕනේ කියලා Ana ගේ browser එක තාම දන්නේ නැහැ. ඒක දැනගන්න attacker ඉඩ දෙන්නෙත් නැහැ.

### 1. Before the shop could say so · Shop එකට කියන්න කලින්

**Watch:** Ana has never been to this shop, so her browser doesn’t know the rule. It starts with a postcard (“http://”). The attacker doesn’t pass on “come back with the box”. They talk to the shop with the box, and to Ana without (“in the middle”). Ana signs in, and the attacker reads along (“password: read!”). The shop joins a list that browsers have built in (“on the list ✓”). Now even the first visit uses the box (“can’t read it”).

**බලන්න:** Ana කවදාවත් මේ shop එකට ගිහින් නැහැ, ඒ නිසා browser එක නීතිය දන්නේ නැහැ. ඒක පටන් ගන්නේ postcard එකකින් (“http://”). “පෙට්ටියත් අරන් එන්න” කියන එක attacker ඉස්සරහට දෙන්නේ නැහැ. එයා shop එකත් එක්ක කතා කරන්නේ පෙට්ටියෙන්, Ana එක්ක නැතුව (“මැද ඉන්නවා”). Ana sign in වෙනවා, attacker ඒක කියවනවා (“password: කියෙව්වා!”). Shop එක browsers ඇතුළේම තියෙන list එකකට එකතු වෙනවා (“list එකේ ✓”). දැන් පළවෙනි පාරත් පෙට්ටියෙන් (“කියවන්න බැහැ”).

#### Beginner

**In simple words**

Mum’s note on the fridge says: always take the box. But it’s Ana’s first letter to this shop, so there isn’t a note yet! The postman says nothing, and reads along. That’s why there’s a big book in every house, with the names of all shops that always want the box.

**Like in real life**

You learn the rules of the swimming pool at the entrance, not after you’ve slipped.

**සරලව කිව්වොත්**

Fridge එකේ අම්මාගේ කොළේ තියෙනවා: හැමදාම පෙට්ටිය ගන්න. හැබැයි මේ Ana මේ shop එකට ලියන පළවෙනි ලියුම, ඒ නිසා තාම කොළයක් නැහැ! තැපැල් මාමා මුකුත් නොකියා කියවනවා. ඒ නිසා හැම ගෙදරකම ලොකු පොතක් තියෙනවා, හැමදාම පෙට්ටිය ඕන shops ඔක්කොගෙම නම් එක්ක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Swimming pool එකේ නීති කියන්නේ ඇතුළු වෙද්දී, ලිස්සලා වැටුණට පස්සේ නෙවෙයි වගේ.

#### Advanced

**How it works**

- **This is SSL stripping:** HSTS only works after the first secure visit.
- **The preload list is built into browsers:** so it works before that (MDN).
- **What it needs:** preload, includeSubDomains and at least one year.
- **Think first:** all subdomains must then have HTTPS, and it’s hard to undo.
- **It’s getting rarer:** many browsers now try HTTPS first by themselves.

**Example**

_Ready for the list_

```http
Strict-Transport-Security:
  max-age=31536000;
  includeSubDomains;
  preload
```

**මෙය වැඩ කරන හැටි**

- **මේකට කියන්නේ SSL stripping:** HSTS වැඩ කරන්නේ පළවෙනි secure visit එකට පස්සේ.
- **Preload list එක browsers ඇතුළේම තියෙනවා:** ඒ නිසා ඊට කලිනුත් වැඩ (MDN).
- **ඒකට ඕන දේ:** preload, includeSubDomains, අඩුම අවුරුද්දක්.
- **මුලින් හිතන්න:** subdomains ඔක්කොටම HTTPS ඕනේ, ආපහු හරවන්න අමාරුයි.
- **දැන් මේක අඩුයි:** ගොඩක් browsers දැන් මුලින්ම HTTPS try කරනවා.

**උදාහරණය**

_List එකට ලෑස්තියි_

```http
Strict-Transport-Security:
  max-age=31536000;
  includeSubDomains;
  preload
```

_Words to know:_ SSL stripping, Preload list · _Message:_ The sign-in page, without a lock

---

## Scenario: The key in the window · ජනේලේ එල්ලපු යතුර

Somebody puts a secret key into the page’s code. Everyone who opens the page can read it.

කවුරුහරි රහස් key එකක් page එකේ code එකට දානවා. Page එක open කරන හැමෝටම ඒක කියවන්න පුළුවන්.

### 1. Everyone can read it · හැමෝටම කියවන්න පුළුවන්

**Watch:** The shop’s page needs a secret key to call the Orders service, so somebody puts it into the page’s code (“key in the code”). The attacker opens the page like any visitor, and finds it (“found the key!”). They use it to fetch every order (“all orders!”). The shop cancels the key, and keeps the new one on the server (“key stays here”). The old one doesn’t work any more (“old key: 401”).

**බලන්න:** Orders service එක call කරන්න shop එකේ page එකට රහස් key එකක් ඕනේ, ඒ නිසා කවුරුහරි ඒක page එකේ code එකට දානවා (“key එක code එකේ”). Attacker ඕනම කෙනෙක් වගේ page එක open කරලා, ඒක හොයාගන්නවා (“key එක හම්බවුණා!”). ඒකෙන් හැම order එකක්ම ගන්නවා (“orders ඔක්කොම!”). Shop එක key එක cancel කරලා, අලුත් එක server එකේ තියාගන්නවා (“key එක මෙතන”). පරණ එක දැන් වැඩ නැහැ (“පරණ key: 401”).

#### Beginner

**In simple words**

The shopkeeper hangs the key to the storeroom in the shop window, so that his helper finds it quickly. What a good idea! Except that everybody who walks by finds it as well.

**Like in real life**

Hiding the house key under the doormat.

**සරලව කිව්වොත්**

උදව්කාරයාට ඉක්මනට හොයාගන්න, කඩේ මාමා ගබඩාවේ යතුර කඩේ ජනේලේ එල්ලනවා. මොන තරම් හොඳ අදහසක්ද! හැබැයි පාරේ යන හැමෝටමත් ඒක පේනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර යතුර පාපිස්ස යට හංගනවා වගේ.

#### Advanced

**How it works**

- **Everything that’s sent to a browser is public:** minifying isn’t hiding. HTTPS doesn’t help either, because the visitor is at the end of the line.
- **NEXT_PUBLIC\_:** in Next.js, every variable that starts like this is written into the page’s code.
- **The fix:** let the browser call your own server, and have that add the key. With import "server-only", the build fails if such code ends up in the browser.
- **If a key got out:** cancel it first, then tidy up.
- **Some keys are meant to be public:** limit what those may do.

**Example**

_Two lines in .env_

```
✗ NEXT_PUBLIC_ORDERS_KEY=key-7Qm…

✓ ORDERS_KEY=key-9Xw…
```

**මෙය වැඩ කරන හැටි**

- **Browser එකකට යවන හැමදේම public:** minify කළාට හැංගෙන්නේ නැහැ. HTTPS වලිනුත් වැඩක් නැහැ, මොකද පාරේ අන්තිමට ඉන්නේ බලන්න එන කෙනාම.
- **NEXT_PUBLIC\_:** Next.js වල, මෙහෙම පටන් ගන්න හැම variable එකක්ම page එකේ code එකට ලියනවා.
- **විසඳුම:** browser එක ඔයාගේම server එක call කරන්න දෙන්න, key එක දාන්නේ ඒක. import "server-only" දැම්මම, එහෙම code එකක් browser එකට ගියොත් build එක fail වෙනවා.
- **Key එකක් එළියට ගියා නම්:** මුලින් cancel කරන්න, ඊට පස්සේ පිළිවෙල කරන්න.
- **සමහර keys public වෙන්නමයි තියෙන්නේ:** ඒවාට පුළුවන් දේ සීමා කරන්න.

**උදාහරණය**

_.env එකේ පේළි දෙකක්_

```
✗ NEXT_PUBLIC_ORDERS_KEY=key-7Qm…

✓ ORDERS_KEY=key-9Xw…
```

_Words to know:_ API key · _Message:_ The code, with the key in it

---

## Parts of the scene

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                                                | සිංහල                                                                                                                                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                                                                                | Browser                                                                                                                                                                                        |
| Simple summary    | Ana, who writes the letters and locks the box.                                                                                                                                                                                         | ලියුම් ලියලා පෙට්ටිය lock කරන Ana.                                                                                                                                                                   |
| Like in real life | Like a careful child who asks for the badge first.                                                                                                                                                                                     | මුලින්ම badge එක ඉල්ලන පරිස්සම් ළමයෙක් වගේ.                                                                                                                                                            |
| What it does      | Locks the box; Checks the badge; Remembers who wants a box                                                                                                                                                                             | පෙට්ටිය lock කරනවා; Badge එක බලනවා; පෙට්ටිය ඕන කාටද කියලා මතක තියාගන්නවා                                                                                                                              |
| Talks to          | Café Wi-Fi                                                                                                                                                                                                                             | Café Wi-Fi                                                                                                                                                                                     |
| Technical summary | Agrees on keys, checks certificates, and remembers which sites want HTTPS.                                                                                                                                                             | යතුරු ගැන එකඟ වෙනවා, certificates බලනවා, HTTPS ඕන sites මතක තියාගන්නවා.                                                                                                                            |
| How it works      | Before the first request, it does a TLS handshake: it agrees on a key with the server and checks the certificate’s name, dates and signature. If something’s wrong, it stops. It also keeps a list of sites that asked for HTTPS only. | පළවෙනි request එකට කලින් TLS handshake එකක් කරනවා: server එකත් එක්ක යතුරක් ගැන එකඟ වෙලා, certificate එකේ නම, දින, signature එක බලනවා. මොනවාහරි වැරදි නම් නවතිනවා. HTTPS විතරක් ඉල්ලපු sites list එකකුත් තියාගන්නවා. |
| Responsibilities  | Check certificates; Encrypt requests; Follow HSTS; Block mixed content                                                                                                                                                                 | Certificates බලනවා; Requests encrypt කරනවා; HSTS අහනවා; Mixed content block කරනවා                                                                                                              |
| Inputs            | Addresses that Ana opens; Certificates and answers                                                                                                                                                                                     | Ana open කරන addresses; Certificates සහ උත්තර                                                                                                                                                   |
| Outputs           | Encrypted requests                                                                                                                                                                                                                     | Encrypt කරපු requests                                                                                                                                                                           |
| Examples          | price: 25 ✓; badge: not real                                                                                                                                                                                                           | ගාණ: 25 ✓; badge: බොරු                                                                                                                                                                          |
| Advantages        | Does all this by itself                                                                                                                                                                                                                | මේ ඔක්කොම තමන්ම කරනවා                                                                                                                                                                            |
| Limitations       | Can’t keep a secret that’s in the page’s code                                                                                                                                                                                          | Page එකේ code එකේ තියෙන රහසක් හංගන්න බැහැ                                                                                                                                                         |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                                                                          |                                                                                                                                                                                                |

### Café Wi-Fi (wifi)

|                   | English                                                                                                                                                                                            | සිංහල                                                                                                                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Network                                                                                                                                                                                            | Network                                                                                                                                                                        |
| Simple summary    | The postman, who may be naughty.                                                                                                                                                                   | තැපැල් මාමා. සමහරවිට දඟ කෙනෙක්.                                                                                                                                                   |
| Like in real life | Like a stranger who carries your letter.                                                                                                                                                           | ඔයාගේ ලියුම ගෙනියන නාඳුනන කෙනෙක් වගේ.                                                                                                                                               |
| What it does      | Carries everything; Might look at it on the way                                                                                                                                                    | හැමදේම ගෙනියනවා; මඟදී බලන්නත් පුළුවන්                                                                                                                                                 |
| Talks to          | Ana’s browser; Shop’s gateway; Attacker                                                                                                                                                            | Ana’s browser; Shop’s gateway; Attacker                                                                                                                                        |
| Technical summary | Any network on the way. Assume that it listens and changes things.                                                                                                                                 | මඟ තියෙන ඕනම network එකක්. ඒක අහගෙන ඉන්නවා, මාරු කරනවා කියලා හිතන්න.                                                                                                                  |
| How it works      | It passes packets on in both directions. Whoever runs it, or sits in it, can copy, change or redirect them. With TLS, that still works, but it only yields the server’s name and unreadable bytes. | දෙපැත්තටම packets යවනවා. ඒක කරගෙන යන කෙනාට, ඒකේ ඉන්න කෙනාට, ඒවා copy කරන්න, මාරු කරන්න, වෙන තැනකට යවන්න පුළුවන්. TLS තිබ්බත් ඒක පුළුවන්, හැබැයි පේන්නේ server එකේ නමයි කියවන්න බැරි bytes ටිකයි විතරයි. |
| Responsibilities  | Pass packets on                                                                                                                                                                                    | Packets ඉස්සරහට යවනවා                                                                                                                                                           |
| Inputs            | Packets from both sides                                                                                                                                                                            | දෙපැත්තෙන්ම එන packets                                                                                                                                                           |
| Outputs           | Packets, hopefully unchanged                                                                                                                                                                       | මාරු නොවුණ (කියලා හිතන) packets                                                                                                                                                    |
| Examples          | 17 03 03 01 1a 8e c4 …                                                                                                                                                                             | 17 03 03 01 1a 8e c4 …                                                                                                                                                         |
| Advantages        | With TLS, it doesn’t have to be trusted                                                                                                                                                            | TLS තියෙනවා නම් ඒක විශ්වාස කරන්න ඕනේ නැහැ                                                                                                                                           |
| Limitations       | Still sees which site you visit                                                                                                                                                                    | ඔයා යන site එක තාම පේනවා                                                                                                                                                       |
| Technologies      | Wi-Fi, Mobile networks, Internet providers                                                                                                                                                         |                                                                                                                                                                                |

### Shop’s gateway (gateway)

|                   | English                                                                                                                                                                                             | සිංහල                                                                                                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Gateway (shop.example)                                                                                                                                                                              | Gateway (shop.example)                                                                                                                                                                                |
| Simple summary    | The shop’s front door, where boxes are opened.                                                                                                                                                      | පෙට්ටි අරින, shop එකේ ඉස්සරහ දොර.                                                                                                                                                                         |
| Like in real life | Like a reception desk that takes in the post.                                                                                                                                                       | ලියුම් භාරගන්න reception එක වගේ.                                                                                                                                                                          |
| What it does      | Shows its badge; Opens the boxes; Passes the letters on                                                                                                                                             | Badge එක පෙන්නනවා; පෙට්ටි අරිනවා; ලියුම් ඉස්සරහට දෙනවා                                                                                                                                                        |
| Talks to          | Café Wi-Fi; Orders service                                                                                                                                                                          | Café Wi-Fi; Orders service                                                                                                                                                                            |
| Technical summary | Shows the certificate, ends TLS, and passes requests on inside.                                                                                                                                     | Certificate එක පෙන්නනවා, TLS ඉවර කරනවා, requests ඇතුළට යවනවා.                                                                                                                                           |
| How it works      | It has the private key for shop.example. It decrypts each request, logs it, and sends it on, ideally over a new TLS connection with a certificate of its own (mTLS). It also sends the HSTS header. | shop.example එකේ private key එක තියෙන්නේ මෙතන. හැම request එකක්ම decrypt කරලා, log කරලා, ඉස්සරහට යවනවා, හොඳම විදිහ තමන්ගේම certificate එකක් තියෙන අලුත් TLS connection එකකින් (mTLS). HSTS header එක යවන්නෙත් මෙතනින්. |
| Responsibilities  | Keep the private key safe; Send HSTS; Encrypt again towards the inside; Keep secrets out of the log                                                                                                 | Private key එක පරිස්සමට තියාගන්නවා; HSTS යවනවා; ඇතුළට යද්දී ආයෙත් encrypt කරනවා; Log එකේ රහස් දාන්නේ නැහැ                                                                                                       |
| Inputs            | Encrypted requests                                                                                                                                                                                  | Encrypt කරපු requests                                                                                                                                                                                  |
| Outputs           | Requests to services; Encrypted answers; A log                                                                                                                                                      | Services වලට යන requests; Encrypt කරපු උත්තර; Log එකක්                                                                                                                                                   |
| Examples          | unlocks here; log: /orders                                                                                                                                                                          | මෙතන අරිනවා; log: /orders                                                                                                                                                                              |
| Advantages        | Certificates in one place                                                                                                                                                                           | Certificates එක තැනක                                                                                                                                                                                  |
| Limitations       | Reads everything, so it’s worth attacking                                                                                                                                                           | ඔක්කොම කියවනවා, ඒ නිසා attack කරන්න වටින තැනක්                                                                                                                                                              |
| Technologies      | nginx, Envoy, A cloud load balancer, A CDN                                                                                                                                                          |                                                                                                                                                                                                       |

### Orders service (orders)

|                   | English                                                                                                                                                                                       | සිංහල                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service                                                                                                                                                                                       | Service                                                                                                                                            |
| Simple summary    | The shopkeeper, who reads each letter before doing what it says.                                                                                                                              | කියපු දේ කරන්න කලින් හැම ලියුමක්ම කියවන කඩේ මාමා.                                                                                                           |
| Like in real life | Like a cloakroom attendant who looks at your number.                                                                                                                                          | Bag එක දෙන්න කලින් ඔයාගේ අංකය බලන කෙනෙක් වගේ.                                                                                                          |
| What it does      | Checks if a letter makes sense; Checks whose parcel it is                                                                                                                                     | ලියුම තේරුමක් ඇති එකක්ද බලනවා; පාර්සලේ කාගෙද කියලා බලනවා                                                                                                   |
| Talks to          | Shop’s gateway                                                                                                                                                                                | Shop’s gateway                                                                                                                                     |
| Technical summary | Checks what arrived, checks whose it is, and returns only what’s needed.                                                                                                                      | ආපු දේ බලනවා, කාගෙද කියලා බලනවා, ඕන දේ විතරක් දෙනවා.                                                                                                   |
| How it works      | It parses the input with a schema, finds out who’s asking, loads the record only if it belongs to them, and picks the fields for the answer. It does this for every request, whoever sent it. | Input එක schema එකකින් parse කරලා, අහන්නේ කවුද කියලා බලලා, record එක එයාගෙ නම් විතරක් ගෙනල්ලා, උත්තරේට fields තෝරනවා. කවුරු එව්වත්, හැම request එකකටම මේක කරනවා. |
| Responsibilities  | Validate the input; Check access to each record; Return few fields                                                                                                                            | Input එක validate කරනවා; හැම record එකකටම access බලනවා; Fields ටිකක් විතරක් දෙනවා                                                                      |
| Inputs            | Requests from the gateway                                                                                                                                                                     | Gateway එකෙන් එන requests                                                                                                                           |
| Outputs           | Only what the caller may see                                                                                                                                                                  | අහන කෙනාට පේන්න පුළුවන් දේ විතරයි                                                                                                                        |
| Examples          | 1 to 10 only; only Ana’s own                                                                                                                                                                  | 1 ඉඳන් 10ට විතරයි; Ana ගේ ඒවා විතරයි                                                                                                                    |
| Advantages        | Safe, whatever the front end does                                                                                                                                                             | Front end එක මොනවා කළත් ආරක්ෂිතයි                                                                                                                      |
| Limitations       | Each endpoint needs the checks, and one is easily forgotten                                                                                                                                   | හැම endpoint එකකටම checks ඕනේ, එකක් අමතක වෙන්න ලේසියි                                                                                                  |
| Technologies      | Next.js, Express, Spring, Zod                                                                                                                                                                 |                                                                                                                                                    |

### Attacker (attacker)

|                   | English                                                                                                                                                                                                               | සිංහල                                                                                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Somebody in the café                                                                                                                                                                                                  | Café එකේ ඉන්න කෙනෙක්                                                                                                                                                          |
| Simple summary    | Someone who’d like to read your letters.                                                                                                                                                                              | ඔයාගේ ලියුම් කියවන්න ආස කෙනෙක්.                                                                                                                                                   |
| Like in real life | Like a nosy neighbour with a ladder.                                                                                                                                                                                  | ඉනිමඟක් තියාගෙන එබෙන අල්ලපු ගෙදර කෙනෙක් වගේ.                                                                                                                                      |
| What it does      | Listens; Pretends to be the shop; Tries funny letters                                                                                                                                                                 | අහගෙන ඉන්නවා; Shop එක වගේ රඟපානවා; අමුතු ලියුම් යවලා බලනවා                                                                                                                        |
| Talks to          | Café Wi-Fi; Shop’s gateway                                                                                                                                                                                            | Café Wi-Fi; Shop’s gateway                                                                                                                                                  |
| Technical summary | First listens on the network, then calls the API like anyone else.                                                                                                                                                    | මුලින් network එකේ අහගෙන ඉන්නවා, ඊට පස්සේ ඕනම කෙනෙක් වගේ API එක call කරනවා.                                                                                                       |
| How it works      | Without TLS, being on the same network is enough to read and change everything. With TLS, that’s over, so they turn to the API itself: unexpected input, other people’s IDs, and secrets that were left lying around. | TLS නැත්නම්, එකම network එකේ හිටියම ඇති, ඔක්කොම කියවන්නත් මාරු කරන්නත් පුළුවන්. TLS තියෙනවා නම් ඒක බැහැ, ඒ නිසා API එකටම හැරෙනවා: බලාපොරොත්තු නොවන input, අනිත් අයගේ IDs, එහෙ මෙහෙ දාලා තියෙන රහස්. |
| Responsibilities  | None: they don’t belong to the shop                                                                                                                                                                                   | මුකුත් නැහැ: මෙයා shop එකේ නෙවෙයි                                                                                                                                               |
| Inputs            | What the network carries; What the shop publishes                                                                                                                                                                     | Network එක ගෙනියන දේ; Shop එක publish කරන දේ                                                                                                                                 |
| Outputs           | Changed answers; Unexpected requests                                                                                                                                                                                  | මාරු කරපු උත්තර; බලාපොරොත්තු නොවන requests                                                                                                                                       |
| Examples          | reads: 8f3a; found the key!                                                                                                                                                                                           | කියවනවා: 8f3a; key එක හම්බවුණා!                                                                                                                                                |
| Advantages        | One mistake is enough                                                                                                                                                                                                 | එක වැරැද්දක් ඇති                                                                                                                                                               |
| Limitations       | Can’t break TLS, so they look for a way around it                                                                                                                                                                     | TLS කඩන්න බැහැ, ඒ නිසා වෙන පාරක් හොයනවා                                                                                                                                        |
| Technologies      | Any computer                                                                                                                                                                                                          |                                                                                                                                                                             |

## Words to know

| Term                       | English                                                                        | සිංහල                                                                           |
| -------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Man in the middle (MITM)   | Somebody between you and the site, who reads or changes what’s sent.           | ඔයයි site එකයි අතර ඉඳලා, යවන දේ කියවන, මාරු කරන කෙනෙක්.                             |
| TLS                        | The protection behind HTTPS: private, unchanged, and with the right site.      | HTTPS පිටිපස්සේ තියෙන ආරක්ෂාව: පෞද්ගලිකයි, මාරු වෙන්නේ නැහැ, හරි site එකත් එක්කමයි.          |
| Handshake                  | The start of a TLS connection: agreeing on a key and checking the certificate. | TLS connection එකක මුල: යතුරක් ගැන එකඟ වෙලා certificate එක බලන එක.                |
| Certificate                | A signed document that says which key belongs to which site.                   | කොයි key එක කොයි site එකේද කියලා කියන, sign කරපු document එකක්.                      |
| Certificate authority (CA) | An organisation that browsers trust to sign certificates.                      | Certificates sign කරන්න browsers විශ්වාස කරන ආයතනයක්.                              |
| HSTS                       | A header that tells the browser: from now on, visit me only over HTTPS.        | මෙතනින් පස්සේ HTTPS එකෙන් විතරක් එන්න කියලා browser එකට කියන header එකක්.                |
| TLS termination            | The place where the encryption ends, often a gateway or a CDN.                 | Encryption එක ඉවර වෙන තැන, ගොඩක් වෙලාවට gateway එකක් හෝ CDN එකක්.                 |
| Mutual TLS (mTLS)          | TLS in which both sides show a certificate, not only the server.               | Server එක විතරක් නෙවෙයි, දෙපැත්තම certificate එකක් පෙන්නන TLS.                       |
| Access log                 | A server’s list of all requests, with their addresses.                         | Server එකකට එන හැම request එකකම list එක, addresses එක්ක.                        |
| Input validation           | Checking what arrives before using it: type, length, range and format.         | එන දේ පාවිච්චි කරන්න කලින් check කරන එක: type, length, range, format.                |
| BOLA                       | Broken object level authorization: getting someone else’s record by its ID.    | Broken object level authorization: ID එකෙන් වෙන කෙනෙක්ගේ record එකක් ගන්න පුළුවන් වීම. |
| Least privilege            | Everyone may do only what they need, and no more.                              | හැමෝටම පුළුවන් එයාලට ඕන දේ විතරයි, ඊට වැඩිය නැහැ.                                    |
| SSL stripping              | An attacker keeps a visitor on HTTP, although the site offers HTTPS.           | Site එකේ HTTPS තිබුණත්, attacker කෙනෙක් එන කෙනාව HTTP එකේම තියාගන්න එක.              |
| Preload list               | A list inside browsers of sites that are only ever visited over HTTPS.         | HTTPS එකෙන් විතරක් යන sites වල, browsers ඇතුළේම තියෙන list එකක්.                     |
| API key                    | A secret that a program shows to be allowed to use an API.                     | API එකක් පාවිච්චි කරන්න අවසර තියෙනවා කියලා program එකක් පෙන්නන රහසක්.                    |

## Message captions

| Message        | English                                       | සිංහල                                         |
| -------------- | --------------------------------------------- | -------------------------------------------- |
| plain-request  | GET the price, readable for everyone          | ගාණ GET කරනවා, හැමෝටම කියවන්න පුළුවන්             |
| plain-answer   | The price: 25                                 | ගාණ: 25                                      |
| plain-changed  | The price, changed on the way: 99             | මඟදී මාරු කරපු ගාණ: 99                          |
| hello          | The browser’s hello: let’s agree on a key     | Browser එකේ hello එක: යතුරක් ගැන එකඟ වෙමු       |
| hello-back     | The shop’s hello, with its certificate        | Shop එකේ hello එක, certificate එකත් එක්ක       |
| locked-request | A locked request                              | Lock කරපු request එකක්                         |
| locked-answer  | A locked answer                               | Lock කරපු උත්තරයක්                              |
| fake-badge     | A home-made certificate                       | ගෙදර හදපු certificate එකක්                     |
| real-badge     | The shop’s real certificate                   | Shop එකේ ඇත්ත certificate එක                  |
| http-visit     | GET the shop’s page, without a lock           | Shop එකේ page එක GET කරනවා, lock එකක් නැතුව    |
| redirect       | Come back with HTTPS                          | HTTPS එකෙන් ආයෙත් එන්න                          |
| hsts-answer    | The page, and the rule: HTTPS only            | Page එකයි නීතියයි: HTTPS විතරයි                    |
| plain-inside   | GET the orders, unlocked                      | Orders GET කරනවා, lock එකක් නැතුව              |
| inside-hello   | The gateway’s hello, with its own certificate | Gateway එකේ hello එක, තමන්ගේම certificate එක්ක |
| orders-answer  | Ana’s orders                                  | Ana ගේ orders                                |
| token-url      | GET the orders, with the token in the address | Orders GET කරනවා, token එක address එකේ       |
| token-header   | GET the orders, with the token in a header    | Orders GET කරනවා, token එක header එකක        |
| minus-order    | An order for minus five lamps                 | Lamps ඍණ පහකට order එකක්                      |
| refused        | 400: no                                       | 400: බැහැ                                    |
| ask-1042       | GET order 1042                                | Order 1042 GET කරනවා                         |
| ask-1043       | GET order 1043                                | Order 1043 GET කරනවා                         |
| order-1042     | Ana’s order                                   | Ana ගේ order එක                              |
| order-1043     | Ben’s order                                   | Ben ගේ order එක                              |
| not-found      | 404: not found                                | 404: හම්බවුණේ නැහැ                             |
| sign-in-page   | The sign-in page, without a lock              | Lock එකක් නැති sign-in page එක                 |
| password       | Ana’s password, readable                      | කියවන්න පුළුවන්, Ana ගේ password එක               |
| page-request   | GET the page’s code                           | Page එකේ code එක GET කරනවා                   |
| page-with-key  | The code, with the key in it                  | Key එක ඇතුළේ තියෙන code එක                     |
| key-call       | GET all orders, with the key                  | Key එකෙන් orders ඔක්කොම GET කරනවා              |
| all-orders     | Everyone’s orders                             | හැමෝගෙම orders                               |
| server-call    | The gateway asks, with the new key            | Gateway එක අලුත් key එකෙන් ඉල්ලනවා               |
| old-key        | 401: this key doesn’t work                    | 401: මේ key එක වැඩ නැහැ                      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                 | සිංහල                  |
| ------------- | ----------------------- | --------------------- |
| reads         | reads: 8f3a             | කියවනවා: 8f3a          |
| changes       | 25 → 99                 | 25 → 99               |
| price-99      | price: 99               | ගාණ: 99               |
| key-agreed    | key: agreed ✓           | යතුර: එකඟයි ✓           |
| only-name     | only sees: shop.example | පේන්නේ: shop.example   |
| price-25      | price: 25 ✓             | ගාණ: 25 ✓             |
| im-shop       | I’m the shop!           | මම තමයි shop එක!       |
| not-real      | badge: not real         | badge: බොරු            |
| badge-ok      | badge ✓                 | badge ✓               |
| its-shop      | it’s the shop ✓         | shop එක තමයි ✓         |
| http          | http://                 | http://               |
| https-only    | HTTPS only, 1 year      | HTTPS විතරයි, අවුරුද්දක්    |
| remembers     | remembers: HTTPS        | මතකයි: HTTPS           |
| cant-read     | can’t read it           | කියවන්න බැහැ            |
| unlocks       | unlocks here            | මෙතන අරිනවා            |
| no-lock       | no lock in here         | මෙතන lock නැහැ        |
| shows-badge   | shows its badge         | badge එක පෙන්නනවා      |
| checks-badge  | checks it ✓             | check කළා ✓           |
| log-token     | log: ?token=8f3a        | log: ?token=8f3a      |
| log-orders    | log: /orders            | log: /orders          |
| orders-ok     | orders ✓                | orders ✓              |
| locked-too    | locked, too ✓           | මේකත් lock ✓           |
| minus-five    | −5 lamps: pays 125!     | −5 lamps: 125ක් දෙනවා! |
| one-to-ten    | 1 to 10 only            | 1 ඉඳන් 10ට විතරයි        |
| own-order     | order 1042 ✓            | order 1042 ✓          |
| bens-order    | Ben’s order!            | Ben ගේ order එක!      |
| only-own      | only Ana’s own          | Ana ගේ ඒවා විතරයි       |
| nothing       | 404: nothing here       | 404: මුකුත් නැහැ         |
| in-middle     | in the middle           | මැද ඉන්නවා             |
| password-read | password: read!         | password: කියෙව්වා!     |
| on-list       | on the list ✓           | list එකේ ✓            |
| key-in-code   | key in the code         | key එක code එකේ       |
| found-key     | found the key!          | key එක හම්බවුණා!        |
| all-orders    | all orders!             | orders ඔක්කොම!         |
| key-stays     | key stays here          | key එක මෙතන           |
| old-key       | old key: 401            | පරණ key: 401          |
