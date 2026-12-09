# Single Sign-On (SSO) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/single-sign-on/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [single-sign-on.md](single-sign-on.md).

---

## Main path

## One sign-in, many apps · එක sign in එකක්, apps ගොඩක්

### 1. A password for every app · හැම app එකකටම password එකක්

**Watch:** Before SSO, each app has its own sign-in and its own list of users (“own login, own users”). Kai has a password for each (“3 apps, 3 passwords”). Ravi left last month. Orders admin removed him, but nobody told the Stock app (“Ravi left: still a user”).

**බලන්න:** SSO නැති කාලේ හැම app එකකටම තමන්ගේම sign in එකක් සහ users list එකක් තියෙනවා (“තමන්ගේම login, users”). Kai ට හැම එකකටම password එකක් තියෙනවා (“apps 3ට passwords 3යි”). Ravi ගිය මාසේ අස් වුණා. Orders admin එයාව අයින් කළා, ඒත් Stock app එකට කවුරුවත් කිව්වේ නැහැ (“Ravi ගියා: තාම user”).

#### Beginner

**In simple words**

At a festival without wristbands, every ride has its own ticket booth. You show who you are at the swings, again at the slide, again at the carousel. You have a pile of tickets in your pocket. And when someone goes home, every booth has to remember to throw their ticket away. One booth always forgets.

**Like in real life**

A bunch of keys for every door at work, and one of them still opens the door at your old job.

**සරලව කිව්වොත්**

Wristbands නැති festival එකක හැම ride එකකටම තමන්ගේම ticket කවුන්ටරයක් තියෙනවා. ඔයා කවුද කියලා swings ළඟ පෙන්නන්න ඕනේ, ආයෙත් slide එක ළඟ, ආයෙත් carousel එක ළඟ. ඔයාගේ සාක්කුවේ tickets ගොඩක්. කවුරුහරි ගෙදර ගියාම, හැම කවුන්ටරයක්ම එයාගේ ticket එක ඉවත් කරන්න මතක තියාගන්න ඕනේ. එක කවුන්ටරයකට හැමවෙලේම අමතක වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වැඩ කරන තැන හැම දොරකටම keys පොකුරක්, ඒකෙන් එකක් තාමත් පරණ රස්සාවේ දොර අරිනවා.

#### Advanced

**How it works**

- **Every app keeps its own passwords:** many passwords for each person, and the same password reused across apps.
- **Every app adds risk:** one more place to attack, and more password resets for the help desk.
- **Leavers are missed:** an account left behind in one app keeps working. NIST: when an account ends at the provider, it should be ended at every app too.
- **Federation:** one person uses many apps “without the need to hold or maintain separate authenticators at each” one. NIST: this “is sometimes known as single sign-on”.

**Example**

_Three apps, three passwords_

```
Orders admin  kai / ••••••• (1)
Stock app     kai / ••••••• (2)
Payroll       kai / ••••••• (3)
Ravi left:    removed in 1 of 3
```

**මෙය වැඩ කරන හැටි**

- **හැම app එකක්ම තමන්ගේ passwords තියාගන්නවා:** එක කෙනෙක්ට passwords ගොඩක්, එකම password එක apps ගොඩකට පාවිච්චි කරනවා.
- **හැම app එකක්ම අවදානමක් එකතු කරනවා:** පහර දෙන්න තව තැනක්, help desk එකට තව password resets.
- **අස් වෙන අය මඟ හැරෙනවා:** එක app එකක ඉතුරු වෙච්ච account එකක් දිගටම වැඩ කරනවා. NIST: provider එකේ account එකක් ඉවර වුණාම, හැම app එකකම ඒක ඉවර කරන්න ඕනේ.
- **Federation:** එක කෙනෙක් apps ගොඩක් පාවිච්චි කරනවා, හැම එකකම “වෙන වෙනම authenticators තියාගන්න ඕනේ නැතුව”. NIST: මේකට “සමහර වෙලාවට single sign-on කියනවා”.

**උදාහරණය**

_Apps 3ක්, passwords 3ක්_

```
Orders admin  kai / ••••••• (1)
Stock app     kai / ••••••• (2)
Payroll       kai / ••••••• (3)
Ravi left:    removed in 1 of 3
```

_Words to know:_ Password reuse, Orphaned account · _Message:_ Kai signs in to the Stock app, with another password

---

### 2. One front desk · එක front desk එකක්

**Watch:** Orders admin sends Kai to Staff Login. Staff Login checks the directory (“Kai: active staff”) and Kai types his password, once (“password ✓ at 9:00”). Staff Login keeps a session of its own (“Kai: session, 8 h”). It sends Kai back with a code, and Orders admin swaps the code for tokens over its own wire (“Kai signed in · 1 h”).

**බලන්න:** Orders admin Kai ව Staff Login එකට යවනවා. Staff Login directory එක බලනවා (“Kai: active staff”), Kai එයාගේ password එක එක පාරක් ගහනවා (“password ✓ 9:00 ට”). Staff Login තමන්ගේම session එකක් තියාගන්නවා (“Kai: session, පැය 8”). ඒක Kai ව code එකක් එක්ක ආපහු යවනවා, Orders admin ඒ code එක තමන්ගේම wire එකෙන් tokens වලට මාරු කරගන්නවා (“Kai sign in · පැය 1”).

#### Beginner

**In simple words**

Now the festival has one front gate. You show who you are there, once, and you get a wristband. The swings don’t ask who you are any more. They send you to the gate, the gate sees you, and the swings let you on.

**Like in real life**

A hotel reception checks your ID once and gives you a key card for your room, the gym and the pool.

**සරලව කිව්වොත්**

දැන් festival එකට තියෙන්නේ එක front gate එකයි. ඔයා කවුද කියලා එතන එක පාරක් පෙන්නුවම, wristband එකක් ලැබෙනවා. Swings තවදුරටත් ඔයා කවුද කියලා අහන්නේ නැහැ. ඒවා ඔයාව gate එකට යවනවා, gate එක ඔයාව දකිනවා, swings ඔයාට නගින්න දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Hotel reception එක ඔයාගේ ID එක එක පාරක් බලලා කාමරේට, gym එකට, pool එකට වැඩ කරන key card එකක් දෙනවා.

#### Advanced

**How it works**

- **Identity provider (IdP):** the one place that signs people in. Apps trust it instead of keeping passwords. OIDC calls it the OpenID Provider.
- **Relying Party (OIDC) or Service Provider (SAML):** each app that trusts it.
- **Two sessions start:** one at Staff Login, kept with its own cookie, and one at Orders admin. NIST: the app “manages its sessions separately from any sessions at the IdP”.
- **The OIDC flow is the one from the OpenID Connect module:** redirect, sign in, code, tokens, ID token checks.
- **The directory is the source:** Staff Login asks it who works here and which apps they may use.

**Example**

_Orders admin sends Kai to Staff Login_

```http
HTTP/1.1 302 Found
Location: https://login.shop.example
  /authorize
  ?client_id=orders-admin
  &response_type=code
  &scope=openid
```

**මෙය වැඩ කරන හැටි**

- **Identity provider (IdP):** මිනිස්සුන්ව sign in කරන එකම තැන. Apps passwords තියාගන්නේ නැතුව ඒක විශ්වාස කරනවා. OIDC ඒකට කියන්නේ OpenID Provider.
- **Relying Party (OIDC) හෝ Service Provider (SAML):** ඒක විශ්වාස කරන හැම app එකක්ම.
- **Sessions දෙකක් පටන් ගන්නවා:** එකක් Staff Login එකේ, ඒකේම cookie එකකින්, අනික Orders admin එකේ. NIST: app එක “තමන්ගේ sessions IdP එකේ sessions වලින් වෙනම manage කරනවා”.
- **OIDC flow එක OpenID Connect module එකේ තිබුණු එකමයි:** redirect, sign in, code, tokens, ID token checks.
- **Directory එක තමයි මූලාශ්‍රය:** මෙතන වැඩ කරන්නේ කවුද, එයාලට මොන apps පාවිච්චි කරන්න පුළුවන්ද කියලා Staff Login ඒකෙන් අහනවා.

**උදාහරණය**

_Orders admin Kai ව Staff Login එකට යවනවා_

```http
HTTP/1.1 302 Found
Location: https://login.shop.example
  /authorize
  ?client_id=orders-admin
  &response_type=code
  &scope=openid
```

_Words to know:_ Identity provider, Relying party, Identity provider session · _Message:_ Orders admin asks Staff Login to sign Kai in

---

### 3. The second app, no password · දෙවෙනි app එක, password නැතුව

**Watch:** At 9:20, Kai opens the Stock app. It sends him to Staff Login. Staff Login finds its session (“session found: no prompt”), and sends him straight back with a signed assertion. The Stock app starts its own session (“Kai signed in · 12 h”). Kai never typed anything (“no password typed ✓”).

**බලන්න:** 9:20 ට Kai Stock app එක අරිනවා. ඒක එයාව Staff Login එකට යවනවා. Staff Login තමන්ගේ session එක හොයාගන්නවා (“session හම්බුණා ✓”), signed assertion එකක් එක්ක එයාව කෙලින්ම ආපහු යවනවා. Stock app තමන්ගේම session එකක් පටන් ගන්නවා (“Kai sign in · පැය 12”). Kai මුකුත් type කළේ නැහැ (“password ගැහුවේ නෑ ✓”).

#### Beginner

**In simple words**

You walk to the slide. The slide sends you to the front gate. But the gate sees your wristband at once, and waves you through. You’re back at the slide before you know it. You didn’t show anything again. That’s single sign-on.

**Like in real life**

Showing your wristband at every ride, instead of your passport.

**සරලව කිව්වොත්**

ඔයා slide එක ළඟට යනවා. Slide එක ඔයාව front gate එකට යවනවා. ඒත් gate එක ඔයාගේ wristband එක එකපාරටම දැකලා ඔයාව යවනවා. ඔයා දැනගන්නත් කලින් ආපහු slide එක ළඟ. ඔයා ආයෙත් මුකුත් පෙන්නුවේ නැහැ. ඒ තමයි single sign-on.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම ride එකකදීම passport එක වෙනුවට wristband එක පෙන්නන එක.

#### Advanced

**How it works**

- **This is the moment that makes it “single” sign-on:** the provider’s session answers the second app without asking Kai again.
- **Each app still gets its own proof:** an assertion or an ID token, and starts its own session. NIST: a new transaction during a valid provider session creates “a new and separate assertion”.
- **The provider says how old the sign-in is:** auth_time in OIDC’s ID token, AuthnInstant in SAML (NIST).
- **Without a session:** the provider would show its sign-in page. OIDC’s prompt=none asks it never to: it answers login_required instead.

**Example**

_One sign-in, two apps_

```
9:00  Orders admin  password typed
9:20  Stock app     session found
                    no password
```

**මෙය වැඩ කරන හැටි**

- **මේ මොහොත තමයි ඒක “single” sign-on කරන්නේ:** provider ගේ session එක Kai ගෙන් ආයෙත් නොඅහම දෙවෙනි app එකට උත්තර දෙනවා.
- **හැම app එකකටම තාමත් තමන්ගේම සාක්ෂියක් ලැබෙනවා:** assertion එකක් හෝ ID token එකක්, තමන්ගේම session එකක් පටන් ගන්නවා. NIST: valid provider session එකක් තියෙද්දී අලුත් transaction එකක් “අලුත්, වෙනම assertion එකක්” හදනවා.
- **Sign in එක කොච්චර පරණද කියලා provider කියනවා:** OIDC ID token එකේ auth_time, SAML වල AuthnInstant (NIST).
- **Session එකක් නැත්නම්:** provider තමන්ගේ sign in page එක පෙන්නනවා. OIDC prompt=none එකෙන් කියන්නේ කවදාවත් පෙන්නන්න එපා කියලා: ඒ වෙනුවට ඒක login_required කියනවා.

**උදාහරණය**

_එක sign in එකක්, apps දෙකක්_

```
9:00  Orders admin  password typed
9:20  Stock app     session found
                    no password
```

_Words to know:_ Single sign-on · _Message:_ A form that posts the signed assertion

---

## How apps trust the desk · Apps desk එක විශ්වාස කරන්නේ කොහොමද

### 4. Two languages: SAML and OIDC · භාෂා දෙකක්: SAML සහ OIDC

**Watch:** The same front desk, two ways of talking (“same desk, two languages”). Orders admin gets a code through the browser and fetches its tokens over its own wire (“tokens by back channel”). The Stock app gets the whole signed XML through the browser, posted in a form (“assertion via browser”).

**බලන්න:** එකම front desk එක, කතා කරන විදි දෙකක් (“එක desk, භාෂා දෙකක්”). Orders admin ට browser එක හරහා code එකක් ලැබෙනවා, tokens ගන්නේ තමන්ගේම wire එකෙන් (“tokens: back channel”). Stock app ට මුළු signed XML එකම browser එක හරහා form එකකින් post වෙලා ලැබෙනවා (“assertion browser හරහා”).

#### Beginner

**In simple words**

Some rides read the wristband with a scanner. Others look at a stamp on your hand. Both trust the same front gate. They just check it in different ways.

**Like in real life**

One passport, read by a machine at one airport and by a person at another.

**සරලව කිව්වොත්**

සමහර rides wristband එක scanner එකකින් කියවනවා. තව ඒවා අතේ ගහපු stamp එක බලනවා. දෙකම විශ්වාස කරන්නේ එකම front gate එක. Check කරන විදිහ විතරයි වෙනස්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම passport එක, එක airport එකක machine එකකින්, තව එකක මනුස්සයෙක් කියවනවා.

#### Advanced

**How it works**

- **SAML 2.0 (2005):** signed XML. The app’s request (AuthnRequest) goes by redirect, squeezed into the URL. The answer (a Response with an Assertion) comes back through the browser, in a form that posts itself (Bindings).
- **The assertion says who and how:** the issuer, the subject, when and how they signed in (AuthnStatement), and attributes. With the POST binding, the assertions “MUST be signed” (Profiles).
- **OIDC:** JSON over OAuth 2.0. Only a short code goes through the browser, and the tokens come over the app’s own connection.
- **Where each fits:** SAML is everywhere in older company apps. OIDC suits newer apps, single-page apps and mobile apps. Most identity providers speak both.

**Example**

_A SAML response, trimmed_

```
<samlp:Response
  InResponseTo="_req_4f1a">
 <saml:Assertion ID="_a7c2">
  <saml:Issuer>
   https://login.shop.example
  </saml:Issuer>
  <ds:Signature>…</ds:Signature>
  <saml:Subject>kai@…</saml:Subject>
  …
```

**මෙය වැඩ කරන හැටි**

- **SAML 2.0 (2005):** signed XML. App එකේ request එක (AuthnRequest) redirect එකකින්, URL එකට තද කරලා යනවා. උත්තරය (Assertion එකක් එක්ක Response එකක්) browser එක හරහා, තනියම post වෙන form එකක ආපහු එනවා (Bindings).
- **Assertion එකේ තියෙන්නේ කවුද, කොහොමද කියලා:** issuer, subject, කවදා කොහොමද sign in වුණේ (AuthnStatement), attributes. POST binding එකේදී assertions “sign කරලා තියෙන්නම ඕනේ” (Profiles).
- **OIDC:** OAuth 2.0 උඩ JSON. Browser එක හරහා යන්නේ කෙටි code එකක් විතරයි, tokens එන්නේ app එකේම connection එකෙන්.
- **කොයි එක කොතනටද:** පරණ company apps වල හැම තැනම SAML. අලුත් apps, single-page apps, mobile apps වලට OIDC ගැළපෙනවා. ගොඩක් identity providers දෙකම කතා කරනවා.

**උදාහරණය**

_SAML response එකක්, කෙටි කරලා_

```
<samlp:Response
  InResponseTo="_req_4f1a">
 <saml:Assertion ID="_a7c2">
  <saml:Issuer>
   https://login.shop.example
  </saml:Issuer>
  <ds:Signature>…</ds:Signature>
  <saml:Subject>kai@…</saml:Subject>
  …
```

_Words to know:_ SAML, Assertion · _Message:_ The signed assertion, posted to the Stock app

---

### 5. Checking the proof · සාක්ෂිය check කරන එක

**Watch:** The Stock app checks the assertion before it trusts it, one thing after another (“signature ✓ · issuer ✓”, “audience ✓ · recipient ✓”, “in time ✓ · new ID ✓”). Later, Kai presses Back, and the browser posts the same form again. The Stock app has seen that assertion’s ID before (“ID seen before: refused”). It sends Kai through Staff Login once more, without a password (“signed in again ✓”).

**බලන්න:** Stock app assertion එක විශ්වාස කරන්න කලින් එකින් එක check කරනවා (“signature ✓ · issuer ✓”, “audience ✓ · recipient ✓”, “වෙලාව ✓ · අලුත් ID ✓”). පස්සේ Kai Back ඔබනවා, browser එක එකම form එක ආයෙත් post කරනවා. Stock app ඒ assertion එකේ ID එක කලින් දැකලා තියෙනවා (“ID කලින් දැකලා: බැහැ”). ඒක Kai ව ආයෙත් Staff Login හරහා, password නැතුව යවනවා (“ආයෙත් sign in ✓”).

#### Beginner

**In simple words**

Before the slide lets you on, it looks closely at your wristband. Is it really from this festival? Is it a slide wristband, not a pony-ride one? Is it from today? Has anyone used it before? Only if everything is right, you may slide.

**Like in real life**

A cashier who holds a banknote up to the light, checks it’s the right currency, and makes sure it isn’t a photocopy.

**සරලව කිව්වොත්**

Slide එක ඔයාට නගින්න දෙන්න කලින් ඔයාගේ wristband එක හොඳට බලනවා. ඒක ඇත්තටම මේ festival එකේද? ඒක slide wristband එකක්ද, pony-ride එකක් නෙවෙයිද? ඒක අද එකක්ද? කවුරුහරි කලින් ඒක පාවිච්චි කළාද? ඔක්කොම හරි නම් විතරයි ඔයාට slide කරන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Note එකක් එළියට අල්ලලා බලන, හරි මුදල් වර්ගයද කියලා බලන, photocopy එකක් නෙවෙයි කියලා තහවුරු කරගන්න cashier කෙනෙක්.

#### Advanced

**How it works**

- **What a SAML app must check:** the signature, that Recipient is its own assertion consumer URL, that NotOnOrAfter hasn’t passed, and that InResponseTo matches its request (Profiles §4.1.4.3).
- **The Audience must name this app:** as the Profiles (§4.1.4.2) and Core (§2.5.1.4) require. OWASP adds: check that Destination is exactly this app’s address.
- **Once only:** the app keeps the IDs it has used until they would expire anyway, so a bearer assertion can’t be replayed (Profiles §4.1.4.5).
- **Signature wrapping:** check that the signature covers the very assertion you read, and use the provider’s key that you stored, not one sent in the message (OWASP).
- **Unsolicited responses:** when sign-in starts at the provider, there’s no request to match, so no InResponseTo (Profiles §4.1.5). OWASP calls this “inherently less secure”: turn it off if you can.
- **OIDC has the same checks:** under other names: iss, aud, exp, nonce (the OpenID Connect module).

**Example**

_The Stock app’s checks_

```
signature    Staff Login’s key ✓
Audience     stock-app ✓
Recipient    …/saml/acs ✓
NotOnOrAfter 9:25 > 9:20 ✓
ID _a7c2     not used before ✓
```

**මෙය වැඩ කරන හැටි**

- **SAML app එකක් check කරන්නම ඕනේ දේවල්:** signature එක, Recipient එක තමන්ගේම assertion consumer URL එකද, NotOnOrAfter පහු වෙලා නැද්ද, InResponseTo තමන්ගේ request එකට ගැළපෙනවද (Profiles §4.1.4.3).
- **Audience එකේ මේ app එකේ නම තියෙන්නම ඕනේ:** Profiles (§4.1.4.2) සහ Core (§2.5.1.4) ඉල්ලන විදිහට. OWASP එකතු කරනවා: Destination එක හරියටම මේ app එකේ address එකද බලන්න.
- **එක පාරයි:** app එක තමන් පාවිච්චි කරපු IDs ඒවා කොහොමත් expire වෙනකම් මතක තියාගන්නවා, එතකොට bearer assertion එකක් replay කරන්න බැහැ (Profiles §4.1.4.5).
- **Signature wrapping:** signature එක ඔයා කියවන assertion එකම cover කරනවද බලන්න, message එකේ එවන key එකක් නෙවෙයි, ඔයා තියාගත්ත provider ගේ key එක පාවිච්චි කරන්න (OWASP).
- **Unsolicited responses:** sign in එක provider එකෙන් පටන් ගත්තම ගළපන්න request එකක් නැහැ, ඒ නිසා InResponseTo නැහැ (Profiles §4.1.5). OWASP මේකට “සැලසුමෙන්ම අඩු ආරක්ෂාවක්” කියනවා: පුළුවන් නම් off කරන්න.
- **OIDC ටත් එකම checks තියෙනවා:** වෙන නම් වලින්: iss, aud, exp, nonce (OpenID Connect module එක).

**උදාහරණය**

_Stock app ගේ checks_

```
signature    Staff Login’s key ✓
Audience     stock-app ✓
Recipient    …/saml/acs ✓
NotOnOrAfter 9:25 > 9:20 ✓
ID _a7c2     not used before ✓
```

_Words to know:_ Signature check, Assertion replay · _Message:_ The same assertion, posted again by the Back button

---

### 6. Three sessions, three clocks · Sessions තුනක්, ඔරලෝසු තුනක්

**Watch:** At 10:05, Orders admin’s one-hour session has run out (“session ended at 10:00”). Kai clicks, goes to Staff Login and comes straight back, still without a password (“back on the same page”). Then he wants to pay a refund out, which Orders admin treats as sensitive. It asks for a fresh sign-in (“fresh sign-in asked”). Kai types his password (“password ✓ at 10:06”), and Orders admin checks the time (“signed in at 10:06 ✓”).

**බලන්න:** 10:05 ට Orders admin ගේ පැයක session එක ඉවරයි (“session 10:00 ට ඉවරයි”). Kai click කරනවා, Staff Login එකට ගිහින් කෙලින්ම ආපහු එනවා, තාමත් password නැතුව (“ආපහු එකම page එකට”). ඊට පස්සේ එයාට refund එකක් ගෙවන්න ඕනේ, Orders admin ඒක සංවේදී දෙයක් විදිහට සලකනවා. ඒක අලුත් sign in එකක් ඉල්ලනවා (“අලුත් sign in ඉල්ලුවා”). Kai password එක ගහනවා (“password ✓ 10:06 ට”), Orders admin වෙලාව check කරනවා (“10:06 ට sign in ✓”).

#### Beginner

**In simple words**

Your wristband lasts all day. But the stamp from the slide fades after an hour. When it’s gone, the slide sends you to the gate again, the gate sees your wristband, and you get a new stamp. And for the big roller coaster, the gate checks your face again, even with a wristband. Just to be sure.

**Like in real life**

A building pass that works all day, but the bank vault asks for your code every time.

**සරලව කිව්වොත්**

ඔයාගේ wristband එක මුළු දවසම වැඩ. ඒත් slide එකේ stamp එක පැයකින් මැකෙනවා. ඒක නැති වුණාම slide එක ඔයාව ආයෙත් gate එකට යවනවා, gate එක wristband එක දකිනවා, ඔයාට අලුත් stamp එකක් ලැබෙනවා. ලොකු roller coaster එකට නම්, wristband එක තිබුණත් gate එක ආයෙත් ඔයාගේ මූණ බලනවා. නිකමට වගේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුළු දවසම වැඩ කරන building pass එකක්, ඒත් bank vault එක හැම පාරම ඔයාගේ code එක ඉල්ලනවා.

#### Advanced

**How it works**

- **Three clocks:** the provider’s session, each app’s session, and the assertion’s short validity window. They’re “independent” (NIST §4.7).
- **App sessions outlive assertions:** usually by far (NIST). Choose each app’s session length on purpose.
- **When an app’s session ends:** the app sends the user back to the provider. If the provider’s session is still alive, nothing is asked.
- **Fresh sign-in:** OIDC’s max_age or prompt=login, then check auth_time. SAML’s ForceAuthn. NIST: the app may ask for a maximum time since the last sign-in.
- **Keep the place:** remember where Kai was. OIDC uses state. SAML uses RelayState, which must be no longer than 80 bytes (Bindings), so store a short key, not the address.
- **Silent renewal:** a hidden iframe needs the provider’s cookie as a third-party cookie. Firefox and Safari keep such cookies apart or block them by default (MDN). Use a top-level redirect, or a backend that renews tokens (the OAuth 2.0 module). FedCM is a new browser API for sign-in without third-party cookies (MDN).

**Example**

_Asking for a fresh sign-in_

```http
GET /authorize?client_id=orders-admin
  &response_type=code&scope=openid
  &max_age=0&state=k7Qx… HTTP/1.1
Host: login.shop.example
```

**මෙය වැඩ කරන හැටි**

- **ඔරලෝසු තුනක්:** provider ගේ session එක, හැම app එකකම session එක, assertion එකේ කෙටි valid කාලය. ඒවා “එකිනෙකින් ස්වාධීනයි” (NIST §4.7).
- **App sessions assertions වලට වඩා වැඩි කල් තියෙනවා:** සාමාන්‍යයෙන් ගොඩක් වැඩි කල් (NIST). හැම app එකකම session දිග හිතලා තෝරන්න.
- **App එකක session එක ඉවර වුණාම:** app එක user ව ආපහු provider ට යවනවා. Provider ගේ session එක තාම ජීවතුන් අතර නම්, මුකුත් අහන්නේ නැහැ.
- **අලුත් sign in:** OIDC max_age හෝ prompt=login, ඊට පස්සේ auth_time check කරන්න. SAML ForceAuthn. NIST: අන්තිම sign in එකෙන් පස්සේ උපරිම කාලයක් app එකට ඉල්ලන්න පුළුවන්.
- **තැන මතක තියාගන්න:** Kai හිටපු තැන මතක තියාගන්න. OIDC state පාවිච්චි කරනවා. SAML RelayState පාවිච්චි කරනවා, ඒක bytes 80ට වඩා දිග වෙන්න බැහැ (Bindings), ඒ නිසා address එක නෙවෙයි, කෙටි key එකක් තියාගන්න.
- **Silent renewal:** hidden iframe එකකට provider ගේ cookie එක third-party cookie එකක් විදිහට ඕනේ. Firefox සහ Safari default විදිහට එහෙම cookies වෙන් කරනවා හෝ block කරනවා (MDN). Top-level redirect එකක් පාවිච්චි කරන්න, නැත්නම් tokens renew කරන backend එකක් (OAuth 2.0 module එක). FedCM කියන්නේ third-party cookies නැතුව sign in වෙන්න අලුත් browser API එකක් (MDN).

**උදාහරණය**

_අලුත් sign in එකක් ඉල්ලන එක_

```http
GET /authorize?client_id=orders-admin
  &response_type=code&scope=openid
  &max_age=0&state=k7Qx… HTTP/1.1
Host: login.shop.example
```

_Words to know:_ Session lifetime, Reauthentication, Relay state · _Message:_ A fresh sign-in, please

---

## Leaving, and the risks · අස් වෙන එක, අවදානම්

### 7. Signing out everywhere · හැම තැනින්ම sign out වෙන එක

**Watch:** Kai signs out of Orders admin. It ends its own session (“session ended”) and sends him to Staff Login, which ends its session too. Then Staff Login tells the Stock app (“logout request ✓”) and counts the answers (“2 of 2 apps signed out”). Kai is signed out everywhere (“signed out everywhere”).

**බලන්න:** Kai Orders admin එකෙන් sign out වෙනවා. ඒක තමන්ගේ session එක ඉවර කරලා (“session ඉවරයි”) එයාව Staff Login එකට යවනවා, ඒකත් තමන්ගේ session එක ඉවර කරනවා. ඊට පස්සේ Staff Login Stock app එකට කියනවා (“logout request ✓”), උත්තර ගණන් කරනවා (“apps 2න් 2ම sign out”). Kai හැම තැනින්ම sign out (“හැම තැනින්ම sign out”).

#### Beginner

**In simple words**

When you go home, the front gate cuts your wristband. Then it phones every ride you went on: “Kai has gone home, wash off his stamp!” Only then is Kai really gone from the whole festival.

**Like in real life**

Handing in your hotel key card, which also stops it working at the gym and the pool.

**සරලව කිව්වොත්**

ඔයා ගෙදර යනකොට front gate එක ඔයාගේ wristband එක කපනවා. ඊට පස්සේ ඔයා ගිය හැම ride එකටම call කරනවා: “Kai ගෙදර ගියා, එයාගේ stamp එක හෝදලා දාන්න!” එතකොට විතරයි Kai ඇත්තටම මුළු festival එකෙන්ම ගිහින්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Hotel key card එක භාර දෙන එක, එතකොට gym එකේ, pool එකේ වැඩ කරන එකත් නවතිනවා.

#### Advanced

**How it works**

- **Ending one session ends no other:** “the IdP terminating the subscriber’s session at the IdP will not necessarily terminate any sessions” at the apps (NIST §4.7).
- **The provider is the session authority:** the apps are the participants. SAML’s Single Logout asks it to end the session at every participant (Profiles §4.4).
- **SAML Single Logout:** can go through the browser, from app to app, or server to server. When one app doesn’t answer, the result is PartialLogout (Core).
- **OIDC back-channel logout:** the provider posts a signed logout token to each app’s server (the OpenID Connect module). It doesn’t need the browser.
- **Front-channel logout:** loads each app in a hidden iframe, which blocked third-party cookies can break. The specification suggests telling the user when it fails.
- **Front end:** after signing out, clear what the page keeps (caches, local storage), and show which apps were signed out.

**Example**

_A SAML logout request_

```
<samlp:LogoutRequest ID="_lo_91"
  NotOnOrAfter="…">
 <saml:NameID>kai@…</saml:NameID>
 <samlp:SessionIndex>
  _s_77
 </samlp:SessionIndex>
</samlp:LogoutRequest>
```

**මෙය වැඩ කරන හැටි**

- **එක session එකක් ඉවර කරන එකෙන් අනිත් ඒවා ඉවර වෙන්නේ නැහැ:** “IdP එකේ session එක ඉවර කරන එකෙන් අනිවාර්යයෙන්ම” apps වල sessions “ඉවර වෙන්නේ නැහැ” (NIST §4.7).
- **Provider තමයි session authority:** apps තමයි participants. SAML Single Logout එකෙන් ඒකෙන් ඉල්ලන්නේ හැම participant කෙනෙක් ළඟම session එක ඉවර කරන්න කියලා (Profiles §4.4).
- **SAML Single Logout:** browser එක හරහා app එකෙන් app එකට හෝ server එකෙන් server එකට යන්න පුළුවන්. එක app එකක් උත්තර නොදුන්නොත් ප්‍රතිඵලය PartialLogout (Core).
- **OIDC back-channel logout:** provider හැම app එකකම server එකට signed logout token එකක් post කරනවා (OpenID Connect module එක). ඒකට browser එක ඕනේ නැහැ.
- **Front-channel logout:** හැම app එකක්ම hidden iframe එකක load කරනවා, block කරපු third-party cookies වලින් ඒක කැඩෙන්න පුළුවන්. Fail වුණොත් user ට කියන්න කියලා specification එක යෝජනා කරනවා.
- **Front end:** sign out වුණාට පස්සේ page එක තියාගන්න දේවල් (caches, local storage) clear කරන්න, මොන apps වලින්ද sign out වුණේ කියලා පෙන්නන්න.

**උදාහරණය**

_SAML logout request එකක්_

```
<samlp:LogoutRequest ID="_lo_91"
  NotOnOrAfter="…">
 <saml:NameID>kai@…</saml:NameID>
 <samlp:SessionIndex>
  _s_77
 </samlp:SessionIndex>
</samlp:LogoutRequest>
```

_Words to know:_ Single logout, Back-channel logout · _Message:_ Staff Login: end Kai’s session here too

---

### 8. One key to everything · හැමදේටම එක key එකක්

**Watch:** One sign-in now opens every app (“1 sign-in = every app”). So Staff Login asks for more than a password (“password + passkey”). Then Staff Login is down for 20 minutes (“down for 20 min”). The Stock app’s open session still works (“session still works”), but Orders admin can’t sign anyone in (“new sign-in: can’t”).

**බලන්න:** දැන් එක sign in එකකින් හැම app එකක්ම ඇරෙනවා (“sign in 1 = හැම app එකම”). ඒ නිසා Staff Login password එකකට වඩා දෙයක් ඉල්ලනවා (“password + passkey”). ඊට පස්සේ Staff Login විනාඩි 20ක් down (“විනාඩි 20ක් down”). Stock app ගේ ඇරලා තියෙන session එක තාමත් වැඩ (“session තාම වැඩ”), ඒත් Orders admin ට කාවවත් sign in කරන්න බැහැ (“අලුත් sign in: බැහැ”).

#### Beginner

**In simple words**

The wristband opens every ride. So if someone steals it, they can go on every ride too! That’s why the gate checks extra carefully when it gives you one. And if the gate is closed for a while? Kids who already have a stamp can keep riding. New kids have to wait.

**Like in real life**

A master key. Very handy, and very important not to lose.

**සරලව කිව්වොත්**

Wristband එකෙන් හැම ride එකක්ම ඇරෙනවා. ඉතින් කවුරුහරි ඒක හොරකම් කළොත්, එයාටත් හැම ride එකකම යන්න පුළුවන්! ඒකයි gate එක wristband එකක් දෙනකොට හරිම පරිස්සමින් බලන්නේ. Gate එක ටික වෙලාවකට වහලා නම්? Stamp එකක් තියෙන ළමයින්ට දිගටම යන්න පුළුවන්. අලුත් ළමයින්ට ඉන්න වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Master key එකක්. හරිම පහසුයි, නැති නොකර ඉන්න එක හරිම වැදගත්.

#### Advanced

**How it works**

- **One account opens every app:** so stealing it is worth more. Protect the sign-in at the provider with strong multi-factor authentication, ideally phishing-resistant, such as passkeys (the Multi-Factor Authentication module).
- **One place for policy:** MFA, blocked accounts and sign-in logs live at the provider, not in every app. That’s also SSO’s strength.
- **A single point of failure:** when the provider is down, no one can start a new session. Sessions already open keep working, because they’re separate (NIST §4.7).
- **Break-glass accounts:** one or two emergency administrator accounts that don’t depend on the provider, locked away and watched.
- **Watch the provider:** its sign-in logs show strange sign-ins across all apps at once.

**Example**

_While Staff Login is down_

```
Staff Login down  10:30–10:50
Stock app   open session ✓
Orders      new sign-in ✗
admin       break-glass ✓
```

**මෙය වැඩ කරන හැටි**

- **එක account එකකින් හැම app එකක්ම ඇරෙනවා:** ඒ නිසා ඒක හොරකම් කරන එකට වටිනාකම වැඩියි. Provider ළඟ sign in එක ශක්තිමත් multi-factor authentication එකකින් ආරක්ෂා කරන්න, පුළුවන් නම් phishing-resistant එකකින්, passkeys වගේ (Multi-Factor Authentication module එක).
- **Policy වලට එක තැනක්:** MFA, block කරපු accounts, sign in logs තියෙන්නේ provider ළඟ, හැම app එකකම නෙවෙයි. ඒකත් SSO ගේ ශක්තියක්.
- **Single point of failure එකක්:** provider down වුණාම කාටවත් අලුත් session එකක් පටන් ගන්න බැහැ. කලින්ම ඇරපු sessions දිගටම වැඩ, මොකද ඒවා වෙනම (NIST §4.7).
- **Break-glass accounts:** provider මත රඳා නොපවතින emergency administrator accounts එකක් දෙකක්, ආරක්ෂිතව තියලා, බලාගෙන ඉන්න.
- **Provider ව බලාගෙන ඉන්න:** ඒකේ sign in logs වලින් හැම app එකකම අමුතු sign ins එකපාරටම පේනවා.

**උදාහරණය**

_Staff Login down වෙලා තියෙද්දී_

```
Staff Login down  10:30–10:50
Stock app   open session ✓
Orders      new sign-in ✗
admin       break-glass ✓
```

_Words to know:_ Single point of failure, Break-glass account · _Message:_ Open a stock count

---

## Scenarios

## Scenario: The ticket for another ride · වෙන ride එකක ticket එක

The Stock app accepts an assertion made for Payroll, because it checks only the signature.

Stock app Payroll වලට හදපු assertion එකක් පිළිගන්නවා, මොකද ඒක check කරන්නේ signature එක විතරයි.

### 1. Made for Payroll · Payroll වලට හදපු එක

**Watch:** Kai may use Payroll, but no longer the Stock app (“Kai: no Stock app”), so Staff Login won’t make him a Stock app assertion. But his browser still holds one made for Payroll, signed by Staff Login, and it’s posted to the Stock app (“Payroll assertion”). The Stock app checks only the signature (“signature ✓ … that’s all”), and lets him in (“in with Payroll’s ticket”). The team adds the missing checks (“audience: Payroll ✗”), and the answer is no (“403: not for this app”).

**බලන්න:** Kai ට Payroll පාවිච්චි කරන්න පුළුවන්, ඒත් තවදුරටත් Stock app නැහැ (“Kai: Stock app නැහැ”), ඒ නිසා Staff Login එයාට Stock app assertion එකක් හදන්නේ නැහැ. ඒත් එයාගේ browser එකේ Staff Login sign කරපු, Payroll වලට හදපු එකක් තාම තියෙනවා, ඒක Stock app එකට post වෙනවා (“Payroll assertion එක”). Stock app check කරන්නේ signature එක විතරයි (“signature ✓ … එච්චරයි”), එයාව ඇතුළට ගන්නවා (“Payroll ticket එකෙන් in”). Team එක නැති checks එකතු කරනවා (“audience: Payroll ✗”), උත්තරය බැහැ (“403: මේ app එකට නෙවෙයි”).

#### Beginner

**In simple words**

Kai has a wristband for the pony ride, not for the slide. The slide only checks that it’s a real festival wristband, and lets him on. Oops! Now the slide reads which ride the wristband is for.

**Like in real life**

A cinema ticket for screen 2, used at screen 5, because nobody reads the screen number.

**සරලව කිව්වොත්**

Kai ට තියෙන්නේ pony ride එකේ wristband එකක්, slide එකේ එකක් නෙවෙයි. Slide එක බලන්නේ ඒක ඇත්ත festival wristband එකක්ද කියලා විතරයි, එයාට නගින්න දෙනවා. අපොයි! දැන් slide එක wristband එක මොන ride එකටද කියලා කියවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Screen 2 ට තියෙන cinema ticket එකක් screen 5 දී පාවිච්චි කරනවා, මොකද කවුරුවත් screen අංකය කියවන්නේ නැහැ.

#### Advanced

**How it works**

- **A real signature isn’t enough:** Staff Login signs assertions for every app, so the signature only proves who made it.
- **The Audience says who it’s for:** it “MUST” name the app (Profiles §4.1.4.2), and the condition is valid only if the app is in it (Core §2.5.1.4).
- **Check Destination and Recipient too:** OWASP says this “prevents cross-SP assertion replay”.
- **Use a library:** one that runs every check, and test it with an assertion for another app.

**Example**

_Whose ticket is it?_

```
Audience  payroll
expected  stock-app
→ refuse
```

**මෙය වැඩ කරන හැටි**

- **ඇත්ත signature එකක් ඇති නැහැ:** Staff Login හැම app එකකටම assertions sign කරනවා, ඒ නිසා signature එකෙන් ඔප්පු වෙන්නේ ඒක හැදුවේ කවුද කියලා විතරයි.
- **Audience එකෙන් කියන්නේ ඒක කාටද කියලා:** ඒකේ app එකේ නම “තියෙන්නම ඕනේ” (Profiles §4.1.4.2), app එක ඒකේ ඉන්නවා නම් විතරයි condition එක valid (Core §2.5.1.4).
- **Destination සහ Recipient ත් check කරන්න:** OWASP කියනවා මේකෙන් “SP අතර assertion replay නවත්තනවා” කියලා.
- **Library එකක් පාවිච්චි කරන්න:** හැම check එකක්ම කරන එකක්, වෙන app එකකට හදපු assertion එකකින් test කරන්න.

**උදාහරණය**

_මේ ticket එක කාගේද?_

```
Audience  payroll
expected  stock-app
→ refuse
```

_Words to know:_ Audience restriction · _Message:_ An assertion made for Payroll

---

## Scenario: The leaver’s open tab · අස් වෙන කෙනාගේ ඇරපු tab එක

Kai’s account is disabled, but his open Stock app session keeps working.

Kai ගේ account එක disable කරලා, ඒත් එයාගේ ඇරපු Stock app session එක දිගටම වැඩ.

### 1. The last day · අන්තිම දවස

**Watch:** It’s Kai’s last day. Mia disables his account (“Kai: disabled”), and Staff Login refuses him from now on (“Kai: can’t sign in”). But his Stock app tab is still open, and that session lasts 12 hours (“session: 9 h left”). He changes a stock count (“leaver changed stock”). The team connects the apps: Staff Login now tells them when someone leaves (“Kai: deactivated”), the session ends, and Kai’s next click is refused (“401: signed out”).

**බලන්න:** අද Kai ගේ අන්තිම දවස. Mia එයාගේ account එක disable කරනවා (“Kai: disabled”), මෙතැන් ඉඳන් Staff Login එයාව ප්‍රතික්ෂේප කරනවා (“Kai: sign in බැහැ”). ඒත් එයාගේ Stock app tab එක තාම ඇරලා, ඒ session එක පැය 12ක් තියෙනවා (“session: පැය 9ක් ඉතුරු”). එයා stock count එකක් මාරු කරනවා (“ගිය කෙනා stock මාරු කළා”). Team එක apps සම්බන්ධ කරනවා: දැන් කවුරුහරි අස් වුණාම Staff Login ඒවාට කියනවා (“Kai: deactivated”), session එක ඉවරයි, Kai ගේ ඊළඟ click එක ප්‍රතික්ෂේප වෙනවා (“401: sign out වෙලා”).

#### Beginner

**In simple words**

Kai goes home for good, and the gate cuts his wristband. But his stamp at the slide is still fresh! He slides one more time. So now the gate phones every ride when someone leaves, and the stamp gets washed off at once.

**Like in real life**

A door code that’s changed on someone’s last day, not a month later.

**සරලව කිව්වොත්**

Kai සම්පූර්ණයෙන්ම ගෙදර යනවා, gate එක එයාගේ wristband එක කපනවා. ඒත් slide එකේ එයාගේ stamp එක තාම අලුත්! එයා තව එක පාරක් slide කරනවා. ඉතින් දැන් කවුරුහරි යනකොට gate එක හැම ride එකටම call කරනවා, stamp එක එකපාරටම හෝදලා දානවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කෙනෙක්ගේ අන්තිම දවසේම මාරු කරන door code එකක්, මාසෙකට පස්සේ නෙවෙයි.

#### Advanced

**How it works**

- **Disabling the account at the provider stops new sign-ins only:** sessions already open keep going (NIST §4.7).
- **The provider should tell the apps:** NIST: it “SHOULD signal” them when an account ends, through shared signals or a provisioning API, and they “SHALL” act on it.
- **SCIM:** the standard API for this. PATCH with active: false suspends the user, and DELETE removes them (RFC 7643, RFC 7644).
- **The app acts:** it ends that user’s sessions at once.
- **Also:** shorter app sessions, and back-channel logout.

**Example**

_Staff Login tells the Stock app_

```http
PATCH /scim/v2/Users/kai-2819
Content-Type: application/scim+json

{ "Operations": [{
    "op": "replace",
    "value": { "active": false } }] }
```

**මෙය වැඩ කරන හැටි**

- **Provider ළඟ account එක disable කරන එකෙන් නවතින්නේ අලුත් sign ins විතරයි:** කලින්ම ඇරපු sessions දිගටම යනවා (NIST §4.7).
- **Provider apps වලට කියන්න ඕනේ:** NIST: account එකක් ඉවර වුණාම ඒක ඒවාට “signal කරන්න ඕනේ” (SHOULD), shared signals හෝ provisioning API එකක් හරහා, ඒවා ඒ අනුව “ක්‍රියා කරන්නම ඕනේ” (SHALL).
- **SCIM:** මේකට තියෙන standard API එක. active: false එක්ක PATCH එකෙන් user ව suspend කරනවා, DELETE එකෙන් අයින් කරනවා (RFC 7643, RFC 7644).
- **App එක ක්‍රියා කරනවා:** ඒ user ගේ sessions එකපාරටම ඉවර කරනවා.
- **තව:** කෙටි app sessions, back-channel logout.

**උදාහරණය**

_Staff Login Stock app එකට කියනවා_

```http
PATCH /scim/v2/Users/kai-2819
Content-Type: application/scim+json

{ "Operations": [{
    "op": "replace",
    "value": { "active": false } }] }
```

_Words to know:_ Deprovisioning, SCIM · _Message:_ Kai has left: deactivate him

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                                                                     | සිංහල                                                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                     | Browser                                                                                                                                                              |
| Simple summary    | Kai, with his wristband.                                                                                                                                                    | Kai, එයාගේ wristband එක එක්ක.                                                                                                                                         |
| Like in real life | Like a festival visitor with a wristband on his arm.                                                                                                                        | අතේ wristband එකක් දාගත්තු festival එකට ආපු කෙනෙක් වගේ.                                                                                                                   |
| What it does      | Goes from app to app; Visits the front desk; Carries the proof                                                                                                              | App එකෙන් app එකට යනවා; Front desk එකට යනවා; සාක්ෂිය ගෙනියනවා                                                                                                            |
| Talks to          | Orders admin; Stock app; Staff Login                                                                                                                                        | Orders admin; Stock app; Staff Login                                                                                                                                 |
| Technical summary | Carries every redirect, the OIDC code and the SAML form post, and holds the provider’s session cookie. It never decides anything.                                           | හැම redirect එකක්ම, OIDC code එක, SAML form post එක ගෙනියනවා, provider ගේ session cookie එක තියාගන්නවා. කවදාවත් මුකුත් තීරණය කරන්නේ නැහැ.                                      |
| How it works      | When an app needs to know who Kai is, it sends the browser to Staff Login. The browser comes back with a code (OIDC) or with a form that posts the signed assertion (SAML). | Kai කවුද කියලා app එකකට දැනගන්න ඕනේ වුණාම, ඒක browser එක Staff Login එකට යවනවා. Browser එක code එකක් (OIDC) හෝ signed assertion එක post කරන form එකක් (SAML) එක්ක ආපහු එනවා. |
| Responsibilities  | Follow the redirects; Keep the provider’s session cookie; Bring Kai back to the page he was on                                                                              | Redirects අනුව යන්න; Provider ගේ session cookie එක තියාගන්න; Kai ව එයා හිටපු page එකට ආපහු ගේන්න                                                                             |
| Inputs            | Redirects; Forms from Staff Login                                                                                                                                           | Redirects; Staff Login එකෙන් එන forms                                                                                                                                 |
| Outputs           | Codes; Assertions; Requests to the apps                                                                                                                                     | Codes; Assertions; Apps වලට requests                                                                                                                                 |
| Examples          | no password typed ✓; signed out everywhere                                                                                                                                  | password ගැහුවේ නෑ ✓; හැම තැනින්ම sign out                                                                                                                              |
| Advantages        | Kai signs in once a day                                                                                                                                                     | Kai දවසකට එක පාරයි sign in වෙන්නේ                                                                                                                                      |
| Limitations       | Third-party cookie rules can break silent renewal                                                                                                                           | Third-party cookie rules වලින් silent renewal කැඩෙන්න පුළුවන්                                                                                                              |
| Technologies      | Any modern browser, Next.js admin apps                                                                                                                                      |                                                                                                                                                                      |

### Orders admin (orders)

|                   | English                                                                                                                                                                                                | සිංහල                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Relying Party                                                                                                                                                                                          | Relying Party                                                                                                                                                                              |
| Simple summary    | A ride that scans the wristband.                                                                                                                                                                       | Wristband එක scan කරන ride එකක්.                                                                                                                                                            |
| Like in real life | Like a ride with a scanner at the entrance.                                                                                                                                                            | ඇතුල් වෙන තැන scanner එකක් තියෙන ride එකක් වගේ.                                                                                                                                                 |
| What it does      | Sends Kai to the front desk; Checks the proof; Keeps its own stamp                                                                                                                                     | Kai ව front desk එකට යවනවා; සාක්ෂිය check කරනවා; තමන්ගේම stamp එක තියාගන්නවා                                                                                                                    |
| Talks to          | Kai’s browser; Staff Login                                                                                                                                                                             | Kai’s browser; Staff Login                                                                                                                                                                 |
| Technical summary | An OIDC Relying Party. Gets a code through the browser, fetches tokens over its own connection, checks the ID token, and keeps a one-hour session. Asks for a fresh sign-in before paying refunds out. | OIDC Relying Party එකක්. Browser එක හරහා code එකක් අරගෙන, තමන්ගේම connection එකෙන් tokens ගන්නවා, ID token එක check කරනවා, පැයක session එකක් තියාගන්නවා. Refunds ගෙවන්න කලින් අලුත් sign in එකක් ඉල්ලනවා. |
| How it works      | Without a session, it redirects to Staff Login. With the code it gets back, it calls Staff Login’s token endpoint, checks the ID token, and starts its own session.                                    | Session එකක් නැත්නම් Staff Login එකට redirect කරනවා. ආපහු ලැබෙන code එකෙන් Staff Login ගේ token endpoint එකට call කරලා, ID token එක check කරලා, තමන්ගේම session එකක් පටන් ගන්නවා.                   |
| Responsibilities  | Check the ID token; Keep its own session; Ask for a fresh sign-in for sensitive actions                                                                                                                | ID token එක check කරන්න; තමන්ගේම session එක තියාගන්න; සංවේදී දේවල් වලට අලුත් sign in එකක් ඉල්ලන්න                                                                                                     |
| Inputs            | Codes; Tokens                                                                                                                                                                                          | Codes; Tokens                                                                                                                                                                              |
| Outputs           | Its own session; Redirects to Staff Login                                                                                                                                                              | තමන්ගේම session එක; Staff Login එකට redirects                                                                                                                                               |
| Examples          | Kai signed in · 1 h; signed in at 10:06 ✓                                                                                                                                                              | Kai sign in · පැය 1; 10:06 ට sign in ✓                                                                                                                                                     |
| Advantages        | No passwords to keep; Tokens never pass through the browser                                                                                                                                            | තියාගන්න passwords නැහැ; Tokens කවදාවත් browser එක හරහා යන්නේ නැහැ                                                                                                                             |
| Limitations       | Can’t start new sessions while Staff Login is down                                                                                                                                                     | Staff Login down වෙලා තියෙද්දී අලුත් sessions පටන් ගන්න බැහැ                                                                                                                                      |
| Technologies      | Next.js with an OIDC library (Auth.js, openid-client)                                                                                                                                                  |                                                                                                                                                                                            |

### Stock app (stock)

|                   | English                                                                                                                                                                               | සිංහල                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service Provider                                                                                                                                                                      | Service Provider                                                                                                                                                                       |
| Simple summary    | A ride that looks at the stamp.                                                                                                                                                       | Stamp එක බලන ride එකක්.                                                                                                                                                                 |
| Like in real life | Like a ride where a person checks your hand stamp.                                                                                                                                    | මනුස්සයෙක් ඔයාගේ අතේ stamp එක බලන ride එකක් වගේ.                                                                                                                                           |
| What it does      | Sends Kai to the front desk; Checks the proof carefully; Keeps its own stamp                                                                                                          | Kai ව front desk එකට යවනවා; සාක්ෂිය පරිස්සමින් check කරනවා; තමන්ගේම stamp එක තියාගන්නවා                                                                                                         |
| Talks to          | Kai’s browser; Staff Login                                                                                                                                                            | Kai’s browser; Staff Login                                                                                                                                                             |
| Technical summary | A SAML Service Provider. Gets a signed assertion posted through the browser, checks signature, Audience, Recipient, time and ID, and keeps a 12-hour session.                         | SAML Service Provider එකක්. Browser එක හරහා post වෙලා එන signed assertion එකක් අරගෙන, signature, Audience, Recipient, වෙලාව, ID check කරලා, පැය 12ක session එකක් තියාගන්නවා.                |
| How it works      | Without a session, it redirects to Staff Login with an AuthnRequest. The assertion comes back as a form post to its assertion consumer URL, where it’s checked and its ID remembered. | Session එකක් නැත්නම් AuthnRequest එකක් එක්ක Staff Login එකට redirect කරනවා. Assertion එක එන්නේ ඒකේ assertion consumer URL එකට form post එකක් විදිහට, එතනදී ඒක check කරලා ඒකේ ID එක මතක තියාගන්නවා. |
| Responsibilities  | Check every part of the assertion; Refuse an assertion it has seen before; End sessions when Staff Login says so                                                                      | Assertion එකේ හැම කොටසක්ම check කරන්න; කලින් දැකපු assertion එකක් ප්‍රතික්ෂේප කරන්න; Staff Login කියනකොට sessions ඉවර කරන්න                                                                        |
| Inputs            | Assertions; Logout requests; SCIM updates                                                                                                                                             | Assertions; Logout requests; SCIM updates                                                                                                                                              |
| Outputs           | Its own session                                                                                                                                                                       | තමන්ගේම session එක                                                                                                                                                                      |
| Examples          | audience ✓ · recipient ✓; ID seen before: refused                                                                                                                                     | audience ✓ · recipient ✓; ID කලින් දැකලා: බැහැ                                                                                                                                           |
| Advantages        | Works with almost every company identity provider                                                                                                                                     | හැම company identity provider එකක් එක්කම වගේ වැඩ කරනවා                                                                                                                                   |
| Limitations       | Many checks to get right; A long session outlives a leaver                                                                                                                            | හරියට කරන්න checks ගොඩක්; දිග session එකක් අස් වෙන කෙනා ගියාටත් පස්සේ තියෙනවා                                                                                                                    |
| Technologies      | An older Java or .NET app with a SAML library, Spring Security SAML, ITfoxtec, A SAML proxy in front                                                                                  |                                                                                                                                                                                        |

### Staff Login (idp)

|                   | English                                                                                                                                                                            | සිංහල                                                                                                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Identity provider                                                                                                                                                                  | Identity provider                                                                                                                                                                                |
| Simple summary    | The festival’s front gate, which hands out the wristbands.                                                                                                                         | Wristbands දෙන festival එකේ front gate එක.                                                                                                                                                       |
| Like in real life | Like the front gate where you show your ID once.                                                                                                                                   | ඔයාගේ ID එක එක පාරක් පෙන්නන front gate එක වගේ.                                                                                                                                                     |
| What it does      | Signs people in; Remembers who’s signed in; Tells the rides when someone leaves                                                                                                    | මිනිස්සුන්ව sign in කරනවා; කවුද sign in වෙලා කියලා මතක තියාගන්නවා; කවුරුහරි ගියාම rides වලට කියනවා                                                                                                             |
| Talks to          | Kai’s browser; Orders admin; Stock app; Staff directory                                                                                                                            | Kai’s browser; Orders admin; Stock app; Staff directory                                                                                                                                          |
| Technical summary | The identity provider. Signs people in, keeps its own session, issues assertions and ID tokens, coordinates signing out, and tells apps when someone leaves. Speaks SAML and OIDC. | Identity provider එක. මිනිස්සුන්ව sign in කරනවා, තමන්ගේම session එකක් තියාගන්නවා, assertions සහ ID tokens දෙනවා, sign out කිරීම සම්බන්ධීකරණය කරනවා, කවුරුහරි අස් වුණාම apps වලට කියනවා. SAML සහ OIDC දෙකම කතා කරනවා. |
| How it works      | The first app’s request makes Kai sign in, and starts Staff Login’s own session. Every later request, from any app, finds that session and is answered without asking him again.   | පළවෙනි app එකේ request එකෙන් Kai sign in වෙනවා, Staff Login ගේ session එක පටන් ගන්නවා. පස්සේ ඕනම app එකකින් එන හැම request එකක්ම ඒ session එක හොයාගෙන, එයාගෙන් ආයෙත් නොඅහම උත්තර දෙනවා.                     |
| Responsibilities  | Sign people in, with strong MFA; Keep its own session; Issue signed assertions and tokens; Sign people out everywhere, and tell apps about leavers                                 | ශක්තිමත් MFA එක්ක මිනිස්සුන්ව sign in කරන්න; තමන්ගේම session එක තියාගන්න; Signed assertions සහ tokens දෙන්න; හැම තැනින්ම sign out කරන්න, අස් වෙන අය ගැන apps වලට කියන්න                                              |
| Inputs            | Sign-in requests; The directory                                                                                                                                                    | Sign in requests; Directory එක                                                                                                                                                                   |
| Outputs           | Assertions; ID tokens; Logout requests; SCIM updates                                                                                                                               | Assertions; ID tokens; Logout requests; SCIM updates                                                                                                                                             |
| Examples          | session found: no prompt; 2 of 2 apps signed out                                                                                                                                   | session හම්බුණා ✓; apps 2න් 2ම sign out                                                                                                                                                             |
| Advantages        | One place for sign-in, MFA and logs                                                                                                                                                | Sign in, MFA, logs වලට එක තැනක්                                                                                                                                                                   |
| Limitations       | One stolen sign-in opens every app; A single point of failure                                                                                                                      | හොරකම් කරපු එක sign in එකකින් හැම app එකක්ම ඇරෙනවා; Single point of failure එකක්                                                                                                                       |
| Technologies      | Microsoft Entra ID, Okta, Google Workspace, Keycloak, Auth0                                                                                                                        |                                                                                                                                                                                                  |

### Staff directory (directory)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                  | Database                                                                                                                                                  |
| Simple summary    | The list of everyone who works at the festival.                                                                                                           | Festival එකේ වැඩ කරන හැමෝගෙම list එක.                                                                                                                     |
| Like in real life | Like the list at the staff entrance.                                                                                                                      | Staff entrance එකේ තියෙන list එක වගේ.                                                                                                                      |
| What it does      | Knows who works here; Knows which apps they use; Knows who has left                                                                                       | මෙතන වැඩ කරන්නේ කවුද දන්නවා; එයාලා මොන apps පාවිච්චි කරනවද දන්නවා; කවුද ගියේ කියලා දන්නවා                                                                            |
| Talks to          | Staff Login                                                                                                                                               | Staff Login                                                                                                                                               |
| Technical summary | Who works here, whether their account is active, and which apps they may use. Joining and leaving start here.                                             | මෙතන වැඩ කරන්නේ කවුද, එයාලගේ account එක active ද, එයාලට මොන apps පාවිච්චි කරන්න පුළුවන්ද. එකතු වෙන එකයි අස් වෙන එකයි පටන් ගන්නේ මෙතනින්.                                   |
| How it works      | Staff Login reads it when someone signs in. When HR or a manager disables an account, Staff Login stops signing that person in, and should tell the apps. | කවුරුහරි sign in වෙනකොට Staff Login මේක කියවනවා. HR හෝ manager කෙනෙක් account එකක් disable කළාම Staff Login ඒ කෙනාව sign in කරන එක නවත්තනවා, apps වලටත් කියන්න ඕනේ. |
| Responsibilities  | Keep accounts up to date; Say which apps each person may use                                                                                              | Accounts අලුත්ව තියාගන්න; හැම කෙනෙක්ටම පාවිච්චි කරන්න පුළුවන් apps කියන්න                                                                                               |
| Inputs            | Changes from HR and managers                                                                                                                              | HR සහ managers ගෙන් එන වෙනස්කම්                                                                                                                              |
| Outputs           | Accounts and their apps                                                                                                                                   | Accounts සහ ඒවායේ apps                                                                                                                                    |
| Examples          | Kai: active staff; Kai: disabled                                                                                                                          | Kai: active staff; Kai: disabled                                                                                                                          |
| Advantages        | One place to add and remove people                                                                                                                        | මිනිස්සු එකතු කරන්නයි අයින් කරන්නයි එක තැනක්                                                                                                                          |
| Limitations       | Apps learn about changes only if they’re told                                                                                                             | Apps වෙනස්කම් ගැන දැනගන්නේ කිව්වොත් විතරයි                                                                                                                        |
| Technologies      | Active Directory, An LDAP directory, The HR system, The identity provider’s own directory                                                                 |                                                                                                                                                           |

## Words to know

| Term                      | English                                                                                        | සිංහල                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Password reuse            | Using the same password in several places, so one leak opens them all.                         | එකම password එක තැන් ගොඩකට පාවිච්චි කරන එක, එතකොට එක leak එකකින් ඔක්කොම ඇරෙනවා.             |
| Orphaned account          | An account that still works after its owner has left.                                          | අයිතිකාරයා ගියාට පස්සෙත් තාම වැඩ කරන account එකක්.                                         |
| Identity provider         | The one service that signs people in for many apps.                                            | Apps ගොඩකට මිනිස්සුන්ව sign in කරන එකම service එක.                                        |
| Relying party             | An app that trusts the identity provider. SAML calls it a service provider.                    | Identity provider ව විශ්වාස කරන app එකක්. SAML ඒකට service provider කියනවා.              |
| Identity provider session | The provider’s own memory that someone has signed in, which lets other apps skip the password. | කවුරුහරි sign in වුණා කියන provider ගේම මතකය, ඒකෙන් අනිත් apps වලට password එක මඟ හරින්න පුළුවන්. |
| Single sign-on            | Signing in once, at an identity provider, and using many apps without signing in again.        | Identity provider එකක එක පාරක් sign in වෙලා, ආයෙත් sign in නොවී apps ගොඩක් පාවිච්චි කරන එක. |
| SAML                      | An XML standard (2005) for sending signed statements about a person from a provider to an app. | කෙනෙක් ගැන signed ප්‍රකාශ provider එකකින් app එකකට යවන XML standard එකක් (2005).          |
| Assertion                 | A signed statement from the provider: who this is, and when and how they signed in.            | Provider ගෙන් signed ප්‍රකාශයක්: මේ කවුද, කවදා කොහොමද sign in වුණේ.                       |
| Signature check           | Making sure the provider really made the proof, with a key the app already has.                | App එක ළඟ කලින්ම තියෙන key එකකින්, සාක්ෂිය ඇත්තටම provider හැදුවද කියලා තහවුරු කරන එක.           |
| Assertion replay          | Using the same proof twice. Apps remember the IDs they’ve used to stop it.                     | එකම සාක්ෂිය දෙපාරක් පාවිච්චි කරන එක. ඒක නවත්තන්න apps පාවිච්චි කරපු IDs මතක තියාගන්නවා.            |
| Session lifetime          | How long a session lasts. The provider’s and each app’s are set separately.                    | Session එකක් කොච්චර කල් තියෙනවද. Provider ගේ එකයි හැම app එකකම එකයි වෙන වෙනම දානවා.        |
| Reauthentication          | Asking someone to sign in again, even with a session, before something sensitive.              | Session එකක් තිබුණත්, සංවේදී දෙයකට කලින් ආයෙත් sign in වෙන්න කියන එක.                          |
| Relay state               | A short value that travels with the sign-in, so the app can bring the user back to their page. | Sign in එකත් එක්ක යන කෙටි value එකක්, එතකොට app එකට user ව එයාගේ page එකට ආපහු ගේන්න පුළුවන්. |
| Single logout             | Signing out of every app at once, coordinated by the provider.                                 | Provider සම්බන්ධීකරණය කරලා, හැම app එකකින්ම එකපාරටම sign out වෙන එක.                      |
| Back-channel logout       | The provider tells each app’s server directly that a session has ended.                        | Session එකක් ඉවරයි කියලා provider හැම app එකකම server එකට කෙලින්ම කියන එක.                 |
| Single point of failure   | One part that, when it fails, stops everything that depends on it.                             | Fail වුණාම ඒක මත රඳා පවතින හැමදේම නවත්තන එක කොටසක්.                                      |
| Break-glass account       | An emergency administrator account that works even when the provider doesn’t.                  | Provider වැඩ නොකරන වෙලාවටත් වැඩ කරන emergency administrator account එකක්.              |
| Audience restriction      | The part of an assertion that says which app it’s for.                                         | Assertion එකේ ඒක මොන app එකටද කියන කොටස.                                              |
| Deprovisioning            | Removing someone’s access in every app when they leave.                                        | කෙනෙක් අස් වුණාම හැම app එකකින්ම එයාගේ access අයින් කරන එක.                                 |
| SCIM                      | A standard API for creating, changing and removing users in other apps.                        | වෙනත් apps වල users හදන්න, වෙනස් කරන්න, අයින් කරන්න තියෙන standard API එකක්.                  |

## Message captions

| Message              | English                                              | සිංහල                                                        |
| -------------------- | ---------------------------------------------------- | ----------------------------------------------------------- |
| sign-in-orders       | Kai signs in to Orders admin, with its own password  | Kai Orders admin එකට එකේම password එකෙන් sign in වෙනවා       |
| sign-in-stock        | Kai signs in to the Stock app, with another password | Kai Stock app එකට වෙන password එකකින් sign in වෙනවා           |
| signed-in            | Signed in to this app                                | මේ app එකට sign in වුණා                                      |
| open-orders          | Open Orders admin                                    | Orders admin අරින්න                                           |
| to-staff-login       | Go and sign in at Staff Login                        | Staff Login එකට ගිහින් sign in වෙන්න                            |
| authorize            | Orders admin asks Staff Login to sign Kai in         | Kai ව sign in කරන්න කියලා Orders admin Staff Login ගෙන් ඉල්ලනවා |
| is-kai-staff         | Does Kai work here?                                  | Kai මෙතන වැඩ කරනවද?                                         |
| kai-active-answer    | Yes: active, three apps                              | ඔව්: active, apps තුනයි                                        |
| code-redirect        | Back to Orders admin, with a code                    | Code එකක් එක්ක ආපහු Orders admin එකට                           |
| code                 | Here’s the code                                      | මෙන්න code එක                                                |
| code-for-tokens      | Swap this code for tokens                            | මේ code එක tokens වලට මාරු කරන්න                              |
| tokens               | An ID token and an access token                      | ID token එකකුයි access token එකකුයි                             |
| open-stock           | Open the Stock app                                   | Stock app අරින්න                                              |
| saml-redirect        | Go to Staff Login, with a SAML request               | SAML request එකක් එක්ක Staff Login එකට යන්න                    |
| authn-request        | The Stock app asks Staff Login who this is           | මේ කවුද කියලා Stock app Staff Login ගෙන් අහනවා                 |
| saml-response        | A form that posts the signed assertion               | Signed assertion එක post කරන form එකක්                       |
| saml-post            | The signed assertion, posted to the Stock app        | Signed assertion එක, Stock app එකට post කළා                 |
| saml-post-again      | The same assertion, posted again by the Back button  | එකම assertion එක, Back button එකෙන් ආයෙත් post කළා            |
| saml-post-new        | A new assertion                                      | අලුත් assertion එකක්                                           |
| stock-page           | Signed in: here are the stock counts                 | Sign in වුණා: මෙන්න stock counts                              |
| pay-out              | Pay refund 2041 out                                  | Refund 2041 ගෙවන්න                                           |
| to-staff-login-fresh | Sign in again, please: max_age=0                     | කරුණාකරලා ආයෙත් sign in වෙන්න: max_age=0                       |
| authorize-fresh      | A fresh sign-in, please                              | අලුත් sign in එකක්, කරුණාකරලා                                   |
| tokens-fresh         | Tokens: signed in at 10:06                           | Tokens: 10:06 ට sign in වුණා                                 |
| paid-out             | Refund 2041 is paid out                              | Refund 2041 ගෙව්වා                                           |
| sign-out             | Sign me out                                          | මාව sign out කරන්න                                           |
| to-end-session       | Now sign out at Staff Login                          | දැන් Staff Login එකෙනුත් sign out වෙන්න                         |
| end-session          | End Kai’s session at Staff Login                     | Staff Login එකේ Kai ගේ session එක ඉවර කරන්න                  |
| logout-request       | Staff Login: end Kai’s session here too              | Staff Login: මෙතනත් Kai ගේ session එක ඉවර කරන්න               |
| logout-response      | Done: Kai is signed out of the Stock app             | හරි: Kai Stock app එකෙන් sign out                             |
| signed-out-page      | Signed out everywhere                                | හැම තැනින්ම sign out                                          |
| stock-click          | Open a stock count                                   | Stock count එකක් අරින්න                                        |
| payroll-post         | An assertion made for Payroll                        | Payroll වලට හදපු assertion එකක්                               |
| forbidden            | 403: this isn’t for you                              | 403: මේක ඔයාට නෙවෙයි                                         |
| account-disabled     | Kai’s account is disabled                            | Kai ගේ account එක disable කළා                               |
| change-count         | Change the lamp count to 12                          | Lamp count එක 12 කරන්න                                       |
| count-saved          | Saved                                                | Save කළා                                                    |
| scim-deactivate      | Kai has left: deactivate him                         | Kai අස් වුණා: එයාව deactivate කරන්න                            |
| scim-ok              | Kai is deactivated                                   | Kai deactivate කළා                                          |
| unauthorized         | 401: please sign in                                  | 401: කරුණාකරලා sign in වෙන්න                                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge                 | English                  | සිංහල                     |
| --------------------- | ------------------------ | ------------------------ |
| own-login             | own login, own users     | තමන්ගේම login, users      |
| three-passwords       | 3 apps, 3 passwords      | apps 3ට passwords 3යි     |
| ravi-still-user       | Ravi left: still a user  | Ravi ගියා: තාම user       |
| kai-active            | Kai: active staff        | Kai: active staff        |
| password-9            | password ✓ at 9:00       | password ✓ 9:00 ට        |
| idp-session-8h        | Kai: session, 8 h        | Kai: session, පැය 8      |
| orders-signed-in      | Kai signed in · 1 h      | Kai sign in · පැය 1      |
| session-found         | session found: no prompt | session හම්බුණා ✓          |
| stock-signed-in       | Kai signed in · 12 h     | Kai sign in · පැය 12     |
| no-password           | no password typed ✓      | password ගැහුවේ නෑ ✓      |
| two-languages         | same desk, two languages | එක desk, භාෂා දෙකක්       |
| tokens-back-channel   | tokens by back channel   | tokens: back channel     |
| assertion-via-browser | assertion via browser    | assertion browser හරහා   |
| sig-issuer            | signature ✓ · issuer ✓   | signature ✓ · issuer ✓   |
| aud-recipient         | audience ✓ · recipient ✓ | audience ✓ · recipient ✓ |
| time-new-id           | in time ✓ · new ID ✓     | වෙලාව ✓ · අලුත් ID ✓       |
| id-seen               | ID seen before: refused  | ID කලින් දැකලා: බැහැ       |
| signed-in-again       | signed in again ✓        | ආයෙත් sign in ✓           |
| orders-ended-10       | session ended at 10:00   | session 10:00 ට ඉවරයි     |
| same-page             | back on the same page    | ආපහු එකම page එකට         |
| fresh-asked           | fresh sign-in asked      | අලුත් sign in ඉල්ලුවා        |
| password-1006         | password ✓ at 10:06      | password ✓ 10:06 ට       |
| auth-time-ok          | signed in at 10:06 ✓     | 10:06 ට sign in ✓        |
| session-ended         | session ended            | session ඉවරයි             |
| logout-ok             | logout request ✓         | logout request ✓         |
| two-of-two            | 2 of 2 apps signed out   | apps 2න් 2ම sign out      |
| signed-out-everywhere | signed out everywhere    | හැම තැනින්ම sign out       |
| one-sign-in-all       | 1 sign-in = every app    | sign in 1 = හැම app එකම  |
| password-passkey      | password + passkey       | password + passkey       |
| down-20               | down for 20 min          | විනාඩි 20ක් down            |
| still-works           | session still works      | session තාම වැඩ          |
| new-sign-in-cant      | new sign-in: can’t       | අලුත් sign in: බැහැ        |
| kai-no-stock          | Kai: no Stock app        | Kai: Stock app නැහැ      |
| payroll-assertion     | Payroll assertion        | Payroll assertion එක     |
| signature-only        | signature ✓ … that’s all | signature ✓ … එච්චරයි      |
| in-with-payroll       | in with Payroll’s ticket | Payroll ticket එකෙන් in   |
| audience-payroll-no   | audience: Payroll ✗      | audience: Payroll ✗      |
| not-for-this-app      | 403: not for this app    | 403: මේ app එකට නෙවෙයි    |
| kai-disabled          | Kai: disabled            | Kai: disabled            |
| kai-cant-sign-in      | Kai: can’t sign in       | Kai: sign in බැහැ        |
| nine-hours-left       | session: 9 h left        | session: පැය 9ක් ඉතුරු      |
| leaver-changed        | leaver changed stock     | ගිය කෙනා stock මාරු කළා    |
| kai-deactivated       | Kai: deactivated         | Kai: deactivated         |
| signed-out-401        | 401: signed out          | 401: sign out වෙලා       |
