# Multi-Factor Authentication (MFA) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/multi-factor-authentication/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [multi-factor-authentication.md](multi-factor-authentication.md).

---

## Main path

## Why one proof isn’t enough · එක සාක්ෂියක් ඇති නැත්තේ ඇයි

### 1. A password anyone can copy · ඕනම කෙනෙක්ට copy කරන්න පුළුවන් password එකක්

**Watch:** A cycling forum was breached, and Kai used the same password there (“Kai’s password, leaked”). Kai signs in (“signed in ✓”). So does the stranger, from far away. Staff Login only sees a correct password (“password ✓ … but who?”), and lets them in (“signed in as Kai”).

**බලන්න:** Cycling forum එකක් breach වුණා, Kai එතනත් එකම password එක පාවිච්චි කළා (“Kai ගේ password leak”). Kai sign in වෙනවා (“sign in ✓”). ඈත ඉඳන් stranger කෙනෙකුත් එහෙමම කරනවා. Staff Login දකින්නේ හරි password එකක් විතරයි (“password ✓ … ඒත් කවුද?”), ඒ කෙනාටත් ඇතුළට එන්න දෙනවා (“Kai විදිහට sign in”).

#### Beginner

**In simple words**

Kai’s treehouse club has a secret password. But Kai said it out loud at the park, and someone heard. Now that someone says the password at the treehouse door, and the door opens! A password only proves that you know the password. It doesn’t prove that you’re Kai.

**Like in real life**

A door code written on a sticky note. Anyone who reads the note can open the door.

**සරලව කිව්වොත්**

Kai ගේ treehouse club එකට රහස් password එකක් තියෙනවා. ඒත් Kai park එකේදී ඒක සද්දෙට කිව්වා, කවුරුහරි ඒක ඇහුවා. දැන් ඒ කෙනා treehouse දොර ළඟ password එක කියනවා, දොර ඇරෙනවා! Password එකකින් ඔප්පු වෙන්නේ ඔයා password එක දන්නවා කියලා විතරයි. ඔයා Kai කියලා ඔප්පු වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Sticky note එකක ලියපු door code එකක්. Note එක කියවන ඕනම කෙනෙක්ට දොර අරින්න පුළුවන්.

#### Advanced

**How it works**

- **A password is “something you know”:** NIST’s words, and anyone who learns it knows it too.
- **Leaked passwords get tried everywhere:** lists from one breach are tried on other sites (credential stuffing). OWASP calls MFA “by far the best defense” against it.
- **The server can’t tell them apart:** both requests carry the right password.
- **Single-factor:** one proof of one kind. MFA adds a proof of a different kind.

**Example**

_The same password, anyone_

```
POST /login HTTP/1.1
Host: login.shop.example

user=kai&password=•••••••
→ 302 Found   for Kai
→ 302 Found   and for anyone
```

**මෙය වැඩ කරන හැටි**

- **Password එකක් කියන්නේ “දන්න දෙයක්”:** NIST ගේ වචන, ඒක දැනගන්න ඕනම කෙනෙක්ත් ඒක දන්නවා.
- **Leak වුණු passwords හැම තැනම try කරනවා:** එක breach එකක lists වෙන sites වල try කරනවා (credential stuffing). OWASP කියනවා MFA ඒකට “තියෙන හොඳම ආරක්ෂාව” කියලා.
- **Server එකට ඒ දෙන්නා වෙන් කරලා අඳුනගන්න බැහැ:** requests දෙකේම තියෙන්නේ හරි password එක.
- **Single-factor:** එක වර්ගයක එක සාක්ෂියක්. MFA වෙනත් වර්ගයක සාක්ෂියක් එකතු කරනවා.

**උදාහරණය**

_එකම password එක, ඕනම කෙනෙක්_

```
POST /login HTTP/1.1
Host: login.shop.example

user=kai&password=•••••••
→ 302 Found   for Kai
→ 302 Found   and for anyone
```

_Words to know:_ Credential stuffing, Single-factor authentication · _Message:_ Kai’s user name and password

---

### 2. Three kinds of proof · සාක්ෂි වර්ග තුනක්

**Watch:** Staff Login now asks for two kinds of proof. Something Kai knows (“know: password”). Something he has (“have: this phone”). And something he is, which only unlocks the phone (“are: unlocks the phone”). Staff Login needs two different kinds (“two kinds of proof ✓”).

**බලන්න:** දැන් Staff Login වර්ග දෙකක සාක්ෂි ඉල්ලනවා. Kai දන්න දෙයක් (“දන්න දේ: password”). එයා ළඟ තියෙන දෙයක් (“තියෙන දේ: මේ phone එක”). එයාම වන දෙයක්, ඒකෙන් කරන්නේ phone එක unlock කරන එක විතරයි (“ඔයාම: phone එක අරිනවා”). Staff Login ට ඕනේ වෙනස් වර්ග දෙකක් (“වර්ග දෙකක සාක්ෂි ✓”).

#### Beginner

**In simple words**

The treehouse gets stricter. You need the password, something you know. And your club badge, something you have. Some clubs also have a doorkeeper who knows your face, something you are. Someone who heard the password still doesn’t have your badge.

**Like in real life**

A bank card and its PIN. The card alone isn’t enough, and neither is the PIN.

**සරලව කිව්වොත්**

Treehouse එක තව තදින් බලනවා. ඔයාට password එක ඕනේ, ඒ ඔයා දන්න දෙයක්. ඔයාගේ club badge එකත් ඕනේ, ඒ ඔයා ළඟ තියෙන දෙයක්. සමහර clubs වල ඔයාගේ මූණ අඳුනන doorkeeper කෙනෙකුත් ඉන්නවා, ඒ ඔයාම වන දෙයක්. Password එක ඇහුණු කෙනා ළඟ තාමත් ඔයාගේ badge එක නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bank card එකකුයි ඒකේ PIN එකයි. Card එක විතරක් ඇති නැහැ, PIN එක විතරකුත් ඇති නැහැ.

#### Advanced

**How it works**

- **Three kinds:** something you know (a password), something you have (a phone, a security key), something you are (a fingerprint, a face). NIST names all three.
- **Two of the same kind aren’t MFA:** a password and a security question are both “know”. OWASP: security questions “are no longer recognized as an acceptable authentication factor per NIST SP 800-63”.
- **At NIST’s AAL2:** two single-factor proofs must include “one physical authenticator”, something you have.
- **A fingerprint isn’t sent anywhere:** it unlocks the phone or the key, which then proves itself. NIST: a biometric “is not recognized as an authenticator by itself”, and checking it on the device is preferred.

**Example**

_Two different kinds_

```
know  password           ✓
have  Kai’s phone        ✓
are   fingerprint → phone
know + know  (question)  ✗
```

**මෙය වැඩ කරන හැටි**

- **වර්ග තුනක්:** දන්න දෙයක් (password එකක්), තියෙන දෙයක් (phone එකක්, security key එකක්), ඔයාම වන දෙයක් (fingerprint එකක්, මූණ). NIST තුනම නම් කරනවා.
- **එකම වර්ගයේ දෙකක් MFA නෙවෙයි:** password එකකුයි security question එකකුයි දෙකම “දන්න දේ”. OWASP: security questions “NIST SP 800-63 අනුව පිළිගත හැකි authentication factor එකක් විදිහට තවදුරටත් සලකන්නේ නැහැ”.
- **NIST ගේ AAL2 වලදී:** single-factor සාක්ෂි දෙකක් අතර “එක physical authenticator එකක්”, ඒ කියන්නේ තියෙන දෙයක් තියෙන්නම ඕනේ.
- **Fingerprint එකක් කොහෙටවත් යවන්නේ නැහැ:** ඒකෙන් phone එක හෝ key එක unlock කරනවා, ඊට පස්සේ ඒක තමන්ව ඔප්පු කරනවා. NIST: biometric එකක් “තනියම authenticator එකක් විදිහට පිළිගන්නේ නැහැ”, device එකේම check කරන එකට කැමතියි.

**උදාහරණය**

_වෙනස් වර්ග දෙකක්_

```
know  password           ✓
have  Kai’s phone        ✓
are   fingerprint → phone
know + know  (question)  ✗
```

_Words to know:_ Authentication factor, Multi-factor authentication · _Message:_ Now the second step

---

## Second factors · දෙවෙනි factors

### 3. Codes from the phone · Phone එකෙන් codes

**Watch:** Kai sets up an authenticator app. Staff Login makes a secret and keeps it (“Kai: code secret”); a QR code puts it on the phone (“secret saved”). Next day, after his password, the phone shows a code (“code 287 082 · 30 s”). Kai types it. Staff Login makes the same code from the same secret and the same clock (“same code ✓ · first use”), and he’s in (“signed in ✓”).

**බලන්න:** Kai authenticator app එකක් set up කරනවා. Staff Login secret එකක් හදලා තියාගන්නවා (“Kai: code secret”); QR code එකකින් ඒක phone එකට යනවා (“secret save කළා”). ඊළඟ දවසේ, password එකට පස්සේ phone එක code එකක් පෙන්නනවා (“code 287 082 · 30 s”). Kai ඒක type කරනවා. Staff Login එකම secret එකෙන්, එකම ඔරලෝසුවෙන් එකම code එක හදනවා (“එකම code ✓ · පළවෙනි පාර”), එයා ඇතුළට (“sign in ✓”).

#### Beginner

**In simple words**

Kai and the doorkeeper share a secret recipe. Every half minute, both of them use the recipe and the clock to make a new number. Kai’s phone shows the number, and he says it at the door. The doorkeeper makes the same number. They match! A minute later, that number is useless.

**Like in real life**

A bank token that shows a new number every time you press it.

**සරලව කිව්වොත්**

Kai ටයි doorkeeper ටයි එකම රහස් recipe එකක් තියෙනවා. හැම තත්පර තිහකටම, දෙන්නම recipe එකයි ඔරලෝසුවයි පාවිච්චි කරලා අලුත් අංකයක් හදනවා. Kai ගේ phone එක අංකය පෙන්නනවා, එයා ඒක දොර ළඟ කියනවා. Doorkeeper එකම අංකය හදනවා. ගැළපෙනවා! විනාඩියකට පස්සේ ඒ අංකයෙන් වැඩක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔබන හැම පාරම අලුත් අංකයක් පෙන්නන bank token එකක්.

#### Advanced

**How it works**

- **TOTP:** the code is HMAC of the shared secret and the number of 30-second steps since 1970, cut down to 6 digits (RFC 6238, RFC 4226).
- **The secret is shared once:** at setup, usually in a QR code. The server keeps it, so a database leak means new secrets for everyone (OWASP).
- **Checking:** allow for clock drift and typing time (NIST), and accept each code only once. The same code repeats for 30 seconds, so the server has to remember it.
- **Rate limits:** NIST: at most 100 failed attempts in a row before that authenticator is disabled.
- **Codes can be phished:** anything Kai types can be typed again by someone else.
- **SMS codes:** NIST calls them “restricted”, because of SIM swaps and intercepted messages (OWASP). Use an app, a push, or a passkey instead.
- **Tried out:** all six SHA-1 rows of RFC 6238’s test table match. At 59 s and at 31 s the 6-digit code is 287 082; at 61 s it’s a new one.

**Example**

_How the code is made_

```
T = floor(unixTime / 30)
h = HMAC-SHA1(secret, T)
code = truncate(h) mod 10⁶
59 s  → T 1 → 287 082
61 s  → T 2 → 359 152
```

**මෙය වැඩ කරන හැටි**

- **TOTP:** code එක කියන්නේ shared secret එකයි 1970 ඉඳන් තත්පර 30 steps ගණනයි HMAC කරලා, ඉලක්කම් 6කට කපපු එක (RFC 6238, RFC 4226).
- **Secret එක share කරන්නේ එක පාරයි:** set up කරනකොට, සාමාන්‍යයෙන් QR code එකකින්. Server එක ඒක තියාගන්නවා, ඒ නිසා database leak එකක් වුණොත් හැමෝටම අලුත් secrets (OWASP).
- **Check කරන එක:** ඔරලෝසු වෙනසටයි type කරන වෙලාවටයි ඉඩ දෙන්න (NIST), හැම code එකක්ම එක පාරයි පිළිගන්න. එකම code එක තත්පර 30ක් තියෙනවා, ඒ නිසා server එකට ඒක මතක තියාගන්න වෙනවා.
- **Rate limits:** NIST: ඒ authenticator එක disable කරන්න කලින් පිළිවෙළින් වැරදි උත්සාහ 100ක් උපරිමයි.
- **Codes phish කරන්න පුළුවන්:** Kai type කරන ඕනම දෙයක් වෙන කෙනෙක්ට ආයෙත් type කරන්න පුළුවන්.
- **SMS codes:** NIST ඒවාට “restricted” කියනවා, SIM swaps සහ අල්ලගන්න messages නිසා (OWASP). ඒ වෙනුවට app එකක්, push එකක් හෝ passkey එකක් පාවිච්චි කරන්න.
- **කරලා බැලුවා:** RFC 6238 test table එකේ SHA-1 පේළි හයම ගැළපෙනවා. තත්පර 59 දීයි 31 දීයි ඉලක්කම් 6 code එක 287 082; 61 දී අලුත් එකක්.

**උදාහරණය**

_Code එක හැදෙන විදිහ_

```
T = floor(unixTime / 30)
h = HMAC-SHA1(secret, T)
code = truncate(h) mod 10⁶
59 s  → T 1 → 287 082
61 s  → T 2 → 359 152
```

_Words to know:_ TOTP, Shared secret · _Message:_ A QR code with the secret

---

### 4. Approve on the phone · Phone එකෙන් approve කරන එක

**Watch:** After his password, Staff Login sends a sign-in request to Kai’s phone. The browser shows a number (“number shown: 47”), and the phone asks Kai to type it (“type the number shown”). He types 47 (“47 typed ✓”), the phone sends it back, and Staff Login compares (“number matches ✓”). Kai is in (“signed in ✓”).

**බලන්න:** Password එකට පස්සේ Staff Login Kai ගේ phone එකට sign in request එකක් යවනවා. Browser එක අංකයක් පෙන්නනවා (“පෙන්නන අංකය: 47”), phone එක Kai ට ඒක type කරන්න කියනවා (“පේන අංකය type කරන්න”). එයා 47 type කරනවා (“47 type කළා ✓”), phone එක ඒක ආපහු යවනවා, Staff Login සසඳනවා (“අංකය ගැළපෙනවා ✓”). Kai ඇතුළට (“sign in ✓”).

#### Beginner

**In simple words**

Now the doorkeeper rings Kai’s badge, and it buzzes. But the doorkeeper doesn’t just ask “Is that you?”. He shows a number at the door, and Kai has to type that number on his badge. So Kai has to be at the door to know it.

**Like in real life**

A parcel locker that shows a code on the screen, which you type into the app to open it.

**සරලව කිව්වොත්**

දැන් doorkeeper Kai ගේ badge එකට call කරනවා, ඒක buzz කරනවා. ඒත් doorkeeper “ඒ ඔයාද?” කියලා විතරක් අහන්නේ නැහැ. එයා දොර ළඟ අංකයක් පෙන්නනවා, Kai ට ඒ අංකය badge එකේ type කරන්න වෙනවා. ඉතින් ඒක දැනගන්න Kai දොර ළඟ ඉන්නම ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Screen එකේ code එකක් පෙන්නන parcel locker එකක්, ඒක ඇරෙන්න ඔයා ඒ code එක app එකේ type කරනවා.

#### Advanced

**How it works**

- **Out-of-band:** the second factor travels on another channel, straight between the phone and the server (NIST §3.1.3).
- **“Tap Approve” alone invites fatigue:** NIST no longer accepts approving without moving a secret between the channels, because people approve “to eliminate the annoyance”.
- **Number matching:** the number shown in the browser must be typed on the phone. CISA recommends it where phishing-resistant MFA isn’t possible yet, though it’s “not as strong”.
- **Limits:** a sign-in must finish within 10 minutes, and push requests should be limited (NIST).
- **Still phishable:** a fake page can show the real number too. Only passkeys close that gap.

**Example**

_The phone’s prompt_

```json
{
  "prompt": "Sign in to Staff Login?",
  "enterNumber": true,
  "expires": "10 min"
}
```

**මෙය වැඩ කරන හැටි**

- **Out-of-band:** දෙවෙනි factor එක phone එකයි server එකයි අතරේ කෙලින්ම, වෙනත් channel එකකින් යනවා (NIST §3.1.3).
- **“Approve” ඔබන එක විතරක් fatigue එකට ආරාධනාවක්:** channels අතර secret එකක් ගෙනියන්නේ නැතුව approve කරන එක NIST තවදුරටත් පිළිගන්නේ නැහැ, මොකද මිනිස්සු approve කරන්නේ “කරදරේ නවත්තන්න”.
- **Number matching:** browser එකේ පෙන්නන අංකය phone එකේ type කරන්නම ඕනේ. Phishing-resistant MFA තාම කරන්න බැරි තැන්වල CISA මේක නිර්දේශ කරනවා, ඒක “ඒ තරම් ශක්තිමත් නැති” වුණත්.
- **Limits:** sign in එකක් විනාඩි 10ක් ඇතුළත ඉවර වෙන්නම ඕනේ, push requests සීමා කරන්න ඕනේ (NIST).
- **තාමත් phish කරන්න පුළුවන්:** fake page එකකටත් ඇත්ත අංකය පෙන්නන්න පුළුවන්. ඒ හිඩැස වහන්නේ passkeys විතරයි.

**උදාහරණය**

_Phone එකේ prompt එක_

```json
{
  "prompt": "Sign in to Staff Login?",
  "enterNumber": true,
  "expires": "10 min"
}
```

_Words to know:_ Push approval, Number matching · _Message:_ Kai typed 47

---

### 5. Passkeys · Passkeys

**Watch:** Kai adds a passkey. His phone makes a key pair and keeps the private key; Staff Login stores only the public key (“Kai: public key only”). To sign in, Staff Login sends a challenge, the browser passes it to the phone, and Kai touches the sensor (“fingerprint → sign”). The phone signs the challenge with the site’s name in it. Staff Login checks the signature and the site (“signature ✓ · origin ✓”). No code, no password (“signed in, no code ✓”).

**බලන්න:** Kai passkey එකක් එකතු කරනවා. එයාගේ phone එක key pair එකක් හදලා private key එක තියාගන්නවා; Staff Login තියාගන්නේ public key එක විතරයි (“Kai: public key විතරයි”). Sign in වෙන්න Staff Login challenge එකක් යවනවා, browser එක ඒක phone එකට දෙනවා, Kai sensor එක ස්පර්ශ කරනවා (“fingerprint → sign”). Phone එක site එකේ නමත් එක්ක challenge එක sign කරනවා. Staff Login signature එකයි site එකයි check කරනවා (“signature ✓ · origin ✓”). Code නැහැ, password නැහැ (“sign in, code නැතුව ✓”).

#### Beginner

**In simple words**

Kai’s badge gets a magic stamp that only works on his own treehouse door. He presses his finger on the badge, and it stamps a picture that the doorkeeper can check. If a pretend treehouse asks for the stamp, the badge simply won’t stamp there. It knows the difference!

**Like in real life**

A house key that only fits your own front door, even if someone builds a copy of your house.

**සරලව කිව්වොත්**

Kai ගේ badge එකට එයාගේම treehouse දොරේ විතරක් වැඩ කරන මැජික් stamp එකක් ලැබෙනවා. එයා badge එක උඩ ඇඟිල්ල තියනවා, ඒක doorkeeper ට check කරන්න පුළුවන් පින්තූරයක් stamp කරනවා. බොරු treehouse එකක් stamp එක ඉල්ලුවොත්, badge එක එතන stamp කරන්නේම නැහැ. ඒක වෙනස දන්නවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුහරි ඔයාගේ ගෙදර copy එකක් හැදුවත්, ඔයාගේම ඉස්සරහ දොරට විතරක් හරියන ගෙදර key එකක්.

#### Advanced

**How it works**

- **Public-key cryptography:** the private key stays in the authenticator (phone, laptop, security key). The server keeps only the public key (MDN).
- **The signature covers the challenge and the origin:** the origin is the page that asked (MDN). A key made for login.shop.example can’t be used by login.shop-example.com.
- **That’s phishing resistance:** NIST calls it “verifier name binding” and names WebAuthn as an example. Codes and push “SHALL NOT be considered phishing-resistant”.
- **Check user verification:** require it, and check the flag on the server. A touch alone isn’t a second factor (OWASP).
- **Synced passkeys:** a person’s devices can share them through their platform’s account (MDN). Device-bound keys never leave one device.
- **NIST:** services at AAL2 “SHALL offer” a phishing-resistant option, and AAL3 requires one.

**Example**

_Signing in with a passkey_

```
const cred = await navigator
  .credentials.get({
    publicKey: {
      challenge,
      rpId: "login.shop.example",
      userVerification: "required",
    },
  });
```

**මෙය වැඩ කරන හැටි**

- **Public-key cryptography:** private key එක authenticator එකේ (phone, laptop, security key) තියෙනවා. Server එක තියාගන්නේ public key එක විතරයි (MDN).
- **Signature එක challenge එකයි origin එකයි cover කරනවා:** origin කියන්නේ ඉල්ලපු page එක (MDN). login.shop.example එකට හදපු key එකක් login.shop-example.com එකට පාවිච්චි කරන්න බැහැ.
- **ඒ තමයි phishing resistance:** NIST ඒකට “verifier name binding” කියනවා, WebAuthn උදාහරණයක් විදිහට නම් කරනවා. Codes සහ push “phishing-resistant විදිහට සලකන්න බැහැ” (SHALL NOT).
- **User verification check කරන්න:** ඒක ඉල්ලන්න, server එකේ flag එක check කරන්න. ස්පර්ශයක් විතරක් දෙවෙනි factor එකක් නෙවෙයි (OWASP).
- **Synced passkeys:** කෙනෙක්ගේ devices වලට platform එකේ account එක හරහා ඒවා share කරන්න පුළුවන් (MDN). Device-bound keys කවදාවත් එක device එකෙන් එළියට යන්නේ නැහැ.
- **NIST:** AAL2 services phishing-resistant option එකක් “දෙන්නම ඕනේ” (SHALL offer), AAL3 ට ඒක අනිවාර්යයි.

**උදාහරණය**

_Passkey එකකින් sign in වෙන එක_

```
const cred = await navigator
  .credentials.get({
    publicKey: {
      challenge,
      rpId: "login.shop.example",
      userVerification: "required",
    },
  });
```

_Words to know:_ Passkey, Phishing-resistant · _Message:_ Signed, with the site’s address inside

---

## Living with MFA · MFA එක්ක ජීවත් වෙන එක

### 6. When to ask · අහන්නේ කවදාද

**Watch:** Kai signed in with his passkey this morning, and moves around without being asked again (“no prompt: browsing”). Then he wants to pay a refund out. Staff Login asks for a fresh proof (“step-up for pay-out”). Kai touches the sensor (“fingerprint ✓”), and Staff Login notes the time (“fresh proof at 10:06”).

**බලන්න:** Kai අද උදේ passkey එකෙන් sign in වුණා, ආයෙත් අහන්නේ නැතුව එහෙ මෙහෙ යනවා (“prompt නැහැ: browsing”). ඊට පස්සේ එයාට refund එකක් ගෙවන්න ඕනේ. Staff Login අලුත් සාක්ෂියක් ඉල්ලනවා (“pay-out එකට step-up”). Kai sensor එක ස්පර්ශ කරනවා (“fingerprint ✓”), Staff Login වෙලාව සටහන් කරනවා (“10:06 ට අලුත් සාක්ෂිය”).

#### Beginner

**In simple words**

Once you’re inside the treehouse, nobody asks for your badge every minute. But to open the treasure chest, the doorkeeper checks your badge again. Just for the chest.

**Like in real life**

Your phone stays unlocked while you use it, but the bank app asks for your face before a big payment.

**සරලව කිව්වොත්**

Treehouse එක ඇතුළට ආවට පස්සේ හැම විනාඩියකම කවුරුවත් ඔයාගේ badge එක අහන්නේ නැහැ. ඒත් නිධාන පෙට්ටිය අරින්න නම්, doorkeeper ආයෙත් ඔයාගේ badge එක බලනවා. පෙට්ටියට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා පාවිච්චි කරනකොට phone එක unlock වෙලා තියෙනවා, ඒත් ලොකු ගෙවීමකට කලින් bank app එක ඔයාගේ මූණ ඉල්ලනවා.

#### Advanced

**How it works**

- **At sign-in:** both factors, once per session.
- **Step-up:** ask again before something sensitive. With SSO, that’s max_age or prompt=login (the Single Sign-On module).
- **Reauthentication:** NIST at AAL2: at least every 24 hours, and after an hour without activity.
- **Assurance levels:** AAL2 needs two factors. AAL3 needs a phishing-resistant key that can’t be exported (NIST).
- **“Remember this device”:** skips the second factor on a known browser. It’s convenient, and a stolen laptop inherits it.

**Example**

_One day at Staff Login_

```
09:00  sign-in      password + passkey
09:00–10:05  browsing  no prompt
10:06  pay-out      passkey again
```

**මෙය වැඩ කරන හැටි**

- **Sign in වෙනකොට:** factors දෙකම, session එකකට එක පාරක්.
- **Step-up:** සංවේදී දෙයකට කලින් ආයෙත් අහන්න. SSO එක්ක ඒ max_age හෝ prompt=login (Single Sign-On module එක).
- **Reauthentication:** AAL2 දී NIST: අඩුම තරමේ පැය 24කට සැරයක්, පැයක් වැඩක් නැතුව හිටියාමත්.
- **Assurance levels:** AAL2 ට factors දෙකක් ඕනේ. AAL3 ට export කරන්න බැරි phishing-resistant key එකක් ඕනේ (NIST).
- **“මේ device එක මතක තියාගන්න”:** දන්න browser එකකදී දෙවෙනි factor එක මඟ හරිනවා. ඒක පහසුයි, හොරකම් කරපු laptop එකකටත් ඒක ලැබෙනවා.

**උදාහරණය**

_Staff Login එකේ එක දවසක්_

```
09:00  sign-in      password + passkey
09:00–10:05  browsing  no prompt
10:06  pay-out      passkey again
```

_Words to know:_ Step-up authentication, Authentication assurance level · _Message:_ Pay out a refund: prove it’s you again

---

### 7. A lost phone · නැති වුණු phone එකක්

**Watch:** Kai leaves his phone on the bus (“lost on the bus”). He signs in with his password and one of his printed recovery codes (“recovery code ✓”). Staff Login crosses that code out (“code #3 crossed out”) and removes the lost phone’s key (“old phone’s key removed”). Kai adds his new phone (“new phone: new passkey”), and gets an email about it (“email: new factor added”).

**බලන්න:** Kai එයාගේ phone එක bus එකේ දාලා යනවා (“bus එකේ නැති වුණා”). එයා password එකයි print කරපු recovery codes වලින් එකකුයි පාවිච්චි කරලා sign in වෙනවා (“recovery code ✓”). Staff Login ඒ code එක කපලා දානවා (“code #3 කපලා දැම්මා”), නැති වුණු phone එකේ key එක අයින් කරනවා (“පරණ phone key අයින් කළා”). Kai එයාගේ අලුත් phone එක එකතු කරනවා (“අලුත් phone: අලුත් key”), ඒ ගැන email එකක් ලැබෙනවා (“email: අලුත් factor එකක්”).

#### Beginner

**In simple words**

Oh no, Kai lost his club badge! But when he joined, he got a little card of spare secret words, and he kept it safe at home. He uses one word to get in, and the doorkeeper crosses it off the list. Then Kai gets a new badge, and the old one stops working.

**Like in real life**

A spare house key kept with a neighbour you trust.

**සරලව කිව්වොත්**

අපොයි, Kai ගේ club badge එක නැති වුණා! ඒත් එයා club එකට එකතු වෙනකොට එයාට අමතර රහස් වචන තියෙන පොඩි card එකක් ලැබුණා, එයා ඒක ගෙදර පරිස්සමින් තිබ්බා. එයා එක වචනයක් පාවිච්චි කරලා ඇතුළට යනවා, doorkeeper ඒක list එකෙන් කපනවා. ඊට පස්සේ Kai ට අලුත් badge එකක් ලැබෙනවා, පරණ එක වැඩ කරන එක නවතිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

විශ්වාසවන්ත අල්ලපු ගෙදර කෙනෙක් ළඟ තියන අමතර ගෙදර key එකක්.

#### Advanced

**How it works**

- **Recovery codes:** given at setup, kept offline, stored only as hashes, and each one works once. After use, issue a new one (NIST §4.2.1.1).
- **More than one factor:** a second passkey or a security key means one loss doesn’t lock you out (OWASP).
- **Remove the lost device’s key:** then tell the person whenever a factor changes (OWASP).
- **Recovery is the weak point:** NIST warns that help desks invite “social engineering”. Recovery “should be no weaker than regular authentication” (OWASP).

**Example**

_Recovery codes_

```
recovery codes (shown once)
  4f7k-2m9x  ✓ used 11:40
  9qz3-t8hc
  …  10 codes
stored: hash(code) only
```

**මෙය වැඩ කරන හැටි**

- **Recovery codes:** set up කරනකොට දෙනවා, offline තියාගන්නවා, hashes විදිහට විතරක් store කරනවා, හැම එකක්ම එක පාරයි වැඩ. පාවිච්චි කළාට පස්සේ අලුත් එකක් දෙන්න (NIST §4.2.1.1).
- **Factors එකකට වඩා:** දෙවෙනි passkey එකක් හෝ security key එකක් තිබුණොත් එකක් නැති වුණාම ඔයා lock වෙන්නේ නැහැ (OWASP).
- **නැති වුණු device එකේ key එක අයින් කරන්න:** factor එකක් වෙනස් වෙන හැම වෙලාවකම ඒ කෙනාට කියන්න (OWASP).
- **Recovery තමයි දුර්වලම තැන:** help desks “social engineering” වලට ආරාධනා කරනවා කියලා NIST අනතුරු අඟවනවා. Recovery “සාමාන්‍ය authentication එකට වඩා දුර්වල වෙන්න හොඳ නැහැ” (OWASP).

**උදාහරණය**

_Recovery codes_

```
recovery codes (shown once)
  4f7k-2m9x  ✓ used 11:40
  9qz3-t8hc
  …  10 codes
stored: hash(code) only
```

_Words to know:_ Recovery code, Account recovery · _Message:_ Email: a new passkey was added

---

### 8. The sign-in screen · Sign in screen එක

**Watch:** On the sign-in page, the browser offers Kai’s passkey right in the username field (“passkey autofill offered”). On a borrowed laptop he uses a code instead, and the code field is marked for one-time codes. He mistypes it a few times (“5 wrong: wait 1 min”). After the pause he gets it right (“signed in ✓”).

**බලන්න:** Sign in page එකේදී browser එක username field එකේම Kai ගේ passkey එක පෙන්නනවා (“passkey autofill එක”). ඉල්ලගත්තු laptop එකකදී එයා ඒ වෙනුවට code එකක් පාවිච්චි කරනවා, code field එක one-time codes වලට mark කරලා. එයා ඒක කීප පාරක් වැරදියට type කරනවා (“5ක් වැරදියි: විනාඩියක්”). නැවතුමෙන් පස්සේ එයා හරියට ගහනවා (“sign in ✓”).

#### Beginner

**In simple words**

A good treehouse door has a big, clear sign: “Badge here!” If you get the secret word wrong, it says “Try again”, kindly. And if someone keeps guessing, the door waits a little before it listens again.

**Like in real life**

A phone that waits a minute after five wrong PINs.

**සරලව කිව්වොත්**

හොඳ treehouse දොරක ලොකු, පැහැදිලි board එකක් තියෙනවා: “Badge එක මෙතන!” ඔයා රහස් වචනය වැරදියට කිව්වොත්, ඒක කාරුණිකව “ආයෙත් try කරන්න” කියනවා. කවුරුහරි දිගටම අනුමාන කළොත්, දොර ආයෙත් අහන්න කලින් ටිකක් ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වැරදි PINs පහකට පස්සේ විනාඩියක් ඉන්න phone එකක්.

#### Advanced

**How it works**

- **Passkey autofill:** autocomplete="username webauthn" on the field, plus navigator.credentials.get() with mediation: "conditional". The browser offers passkeys in the field’s autofill (MDN).
- **Code fields:** autocomplete="one-time-code" lets the browser or phone fill the code (MDN). Use inputmode="numeric", not a number input.
- **Limit attempts:** do it on the server, with pauses, and don’t reset the count when a new code is sent (NIST).
- **After a right password and a failed second factor:** offer another factor, and tell the person about the attempt, with time and place (OWASP).
- **Accessibility:** no page time limit shorter than the code’s, and errors that screen readers read out.

**Example**

_Two sign-in fields_

```
<input name="username"
  autocomplete="username webauthn">

<input name="code"
  inputmode="numeric"
  autocomplete="one-time-code">
```

**මෙය වැඩ කරන හැටි**

- **Passkey autofill:** field එකට autocomplete="username webauthn", ඒ එක්කම mediation: "conditional" එක්ක navigator.credentials.get(). Browser එක field එකේ autofill එකේ passkeys පෙන්නනවා (MDN).
- **Code fields:** autocomplete="one-time-code" එකෙන් browser එකට හෝ phone එකට code එක පුරවන්න පුළුවන් (MDN). Number input එකක් නෙවෙයි, inputmode="numeric" පාවිච්චි කරන්න.
- **උත්සාහ සීමා කරන්න:** server එකේ, නැවතුම් එක්ක, අලුත් code එකක් යවනකොට ගණන reset කරන්න එපා (NIST).
- **හරි password එකකුයි fail වුණු දෙවෙනි factor එකකුයි නම්:** වෙනත් factor එකක් දෙන්න, වෙලාවයි තැනයි එක්ක ඒ උත්සාහය ගැන ඒ කෙනාට කියන්න (OWASP).
- **Accessibility:** code එකට වඩා කෙටි page time limit එකක් එපා, screen readers කියවන errors.

**උදාහරණය**

_Sign in fields දෙකක්_

```
<input name="username"
  autocomplete="username webauthn">

<input name="code"
  inputmode="numeric"
  autocomplete="one-time-code">
```

_Words to know:_ Conditional mediation, Rate limiting · _Message:_ 429: too many tries, wait a minute

---

## Scenarios

## Scenario: The look-alike page · එහෙම්මම වගේ page එක

A fake Staff Login page passes Kai’s password and code on as he types them.

බොරු Staff Login page එකක් Kai ගේ password එකයි code එකයි එයා type කරන ගමන්ම ඉස්සරහට යවනවා.

### 1. The relay · Relay එක

**Watch:** Kai follows a link in an email to a page that looks exactly like Staff Login (“looks like Staff Login”). He types his password and his code. The site passes them on to the real Staff Login as he types (“passes them on, live”). Staff Login sees a right password and a right code (“password ✓ · code ✓”), and the fake site keeps the session (“Kai’s session: stolen”). Now with a passkey: the fake site asks for one, and the phone has none for that address (“no passkey for this site”). There’s nothing to pass on (“nothing to relay”).

**බලන්න:** Kai email එකක link එකක් අනුව හරියටම Staff Login වගේ පේන page එකකට යනවා (“Staff Login වගේමයි”). එයා password එකයි code එකයි type කරනවා. ඒ site එක එයා type කරන ගමන්ම ඒවා ඇත්ත Staff Login එකට යවනවා (“ගහන ගමන්ම යවනවා”). Staff Login දකින්නේ හරි password එකකුයි හරි code එකකුයි (“password ✓ · code ✓”), fake site එක session එක තියාගන්නවා (“Kai ගේ session: හොරකම්”). දැන් passkey එකක් එක්ක: fake site එක passkey එකක් ඉල්ලනවා, ඒ address එකට phone එකේ එකක්වත් නැහැ (“මේ site එකට passkey නැහැ”). යවන්න මුකුත් නැහැ (“යවන්න දෙයක් නැහැ”).

#### Beginner

**In simple words**

Someone builds a pretend treehouse next to the real one. Kai says the password and today’s number at the pretend door. A helper runs to the real door and says them first, and gets in! But Kai’s magic badge won’t stamp at the pretend door, so with the badge, the helper gets nothing.

**Like in real life**

A fake cash machine that reads your card and your PIN, and passes them to the real one.

**සරලව කිව්වොත්**

කවුරුහරි ඇත්ත treehouse එක ළඟම බොරු treehouse එකක් හදනවා. Kai බොරු දොර ළඟ password එකයි අද අංකයයි කියනවා. උදව්කාරයෙක් ඇත්ත දොර ළඟට දුවගෙන ගිහින් ඒවා කලින්ම කියලා ඇතුළට යනවා! ඒත් Kai ගේ මැජික් badge එක බොරු දොර ළඟ stamp කරන්නේ නැහැ, ඉතින් badge එක එක්ක උදව්කාරයාට මුකුත් ලැබෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ card එකයි PIN එකයි කියවලා ඇත්ත machine එකට යවන බොරු cash machine එකක්.

#### Advanced

**How it works**

- **Adversary in the middle:** the fake page relays everything as it’s typed. NIST: codes and push “SHALL NOT be considered phishing-resistant”, because “an impostor verifier could relay an authenticator output”.
- **A passkey is bound to the origin:** the fake site’s address is different, so the authenticator won’t sign for it (MDN, NIST §3.2.5.2).
- **Don’t rely on people spotting the address:** NIST defines phishing resistance as working “without relying on the vigilance of the claimant”.
- **Number matching doesn’t help here:** the same fake page could show the real push number.

**Example**

_Code against passkey_

```
real   login.shop.example
fake   login.shop-example.com
code     relayed ✗
passkey  bound to real ✓
```

**මෙය වැඩ කරන හැටි**

- **Adversary in the middle:** fake page එක type කරන ගමන්ම හැමදේම relay කරනවා. NIST: codes සහ push “phishing-resistant විදිහට සලකන්න බැහැ”, මොකද “impostor verifier කෙනෙක්ට authenticator output එකක් relay කරන්න පුළුවන්”.
- **Passkey එකක් origin එකට බැඳිලා:** fake site එකේ address එක වෙනස්, ඒ නිසා authenticator එක ඒකට sign කරන්නේ නැහැ (MDN, NIST §3.2.5.2).
- **Address එක මිනිස්සු අඳුනගනී කියලා විශ්වාස කරන්න එපා:** NIST phishing resistance අර්ථ දක්වන්නේ “claimant ගේ අවධානය මත රඳා නොපවතින” දෙයක් විදිහට.
- **Number matching මෙතනට උදව් වෙන්නේ නැහැ:** එකම fake page එකට ඇත්ත push අංකය පෙන්නන්න පුළුවන්.

**උදාහරණය**

_Code එකට එරෙහිව passkey_

```
real   login.shop.example
fake   login.shop-example.com
code     relayed ✗
passkey  bound to real ✓
```

_Words to know:_ Adversary in the middle · _Message:_ The same password and code, passed on

---

## Scenario: Approve, approve, approve · Approve, approve, approve

Someone with Kai’s password makes his phone buzz until he taps Approve.

Kai ගේ password එක තියෙන කෙනෙක් එයා Approve ඔබනකම් එයාගේ phone එක buzz කරනවා.

### 1. Buzz at 2 a.m. · රෑ 2 ට buzz

**Watch:** The stranger has Kai’s password (“Kai’s password, leaked”). Before number matching, Staff Login only asked “Approve?”. At 2 a.m., Kai’s phone buzzes, again and again (“approve? ×6”). Half asleep, he taps Approve to make it stop (“signed in as Kai”). With number matching, the phone asks for the number shown on the sign-in page (“type the number shown”), which only the stranger can see. Kai taps “This wasn’t me” (“wasn’t me: reported”), and Staff Login stops the prompts and locks the password (“prompts stopped · locked”).

**බලන්න:** Stranger ළඟ Kai ගේ password එක තියෙනවා (“Kai ගේ password leak”). Number matching එන්න කලින් Staff Login ඇහුවේ “Approve?” කියලා විතරයි. රෑ 2 ට Kai ගේ phone එක ආයෙ ආයෙත් buzz කරනවා (“approve? ×6”). බාගෙට නින්දෙන් ඉන්න එයා නවත්තන්න කියලා Approve ඔබනවා (“Kai විදිහට sign in”). Number matching එක්ක phone එක sign in page එකේ පෙන්නන අංකය ඉල්ලනවා (“පේන අංකය type කරන්න”), ඒක දකින්න පුළුවන් stranger ට විතරයි. Kai “මේ මම නෙවෙයි” ඔබනවා (“මම නෙවෙයි: report කළා”), Staff Login prompts නවත්තලා password එක lock කරනවා (“prompts නැහැ · lock කළා”).

#### Beginner

**In simple words**

Someone who heard the password keeps ringing Kai’s badge in the middle of the night. Buzz, buzz, buzz! Kai is so sleepy that he presses yes, just to make it stop. Now the badge asks for a number that’s written on the door, and Kai isn’t at the door. So he presses “That’s not me!”.

**Like in real life**

A doorbell that rings until you open the door just to make it stop.

**සරලව කිව්වොත්**

Password එක ඇහුණු කෙනෙක් මැදියමේ දිගටම Kai ගේ badge එකට call කරනවා. Buzz, buzz, buzz! Kai ට හරි නිදිමතයි, ඉතින් එයා ඒක නවත්තන්න විතරක් ඔව් ඔබනවා. දැන් badge එක දොරේ ලියලා තියෙන අංකයක් ඉල්ලනවා, Kai දොර ළඟ නැහැ. ඉතින් එයා “ඒ මම නෙවෙයි!” ඔබනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා දොර අරිනකම් නවත්තන්නේ නැතුව නාද වෙන doorbell එකක්.

#### Advanced

**How it works**

- **MFA fatigue:** NIST describes attackers who send many requests, hoping one is approved “to eliminate the annoyance”, and no longer accepts plain approval.
- **Number matching:** moves a secret between the channels, which a sleepy tap can’t.
- **Limit pushes:** count them from the last successful sign-in, and stop at a limit (NIST).
- **“This wasn’t me”:** should end the attempt, lock the password and alert security, because the password is clearly known. OWASP: tell the person about failed second factors.

**Example**

_One night’s prompts_

```
02:03  approve?  ignored
02:04  approve?  ignored
…
02:09  approve?  approved ✗
```

**මෙය වැඩ කරන හැටි**

- **MFA fatigue:** requests ගොඩක් යවලා, එකක් “කරදරේ නවත්තන්න” approve වෙයි කියලා බලාපොරොත්තු වෙන attackers ගැන NIST විස්තර කරනවා, සාමාන්‍ය approval තවදුරටත් පිළිගන්නේ නැහැ.
- **Number matching:** channels අතර secret එකක් ගෙනියනවා, නිදිමත tap එකකට ඒක කරන්න බැහැ.
- **Pushes සීමා කරන්න:** අන්තිම සාර්ථක sign in එකේ ඉඳන් ගණන් කරලා සීමාවකදී නවත්තන්න (NIST).
- **“මේ මම නෙවෙයි”:** උත්සාහය ඉවර කරලා, password එක lock කරලා, security ට කියන්න ඕනේ, මොකද password එක දන්නවා කියලා පැහැදිලියි. OWASP: fail වුණු දෙවෙනි factors ගැන ඒ කෙනාට කියන්න.

**උදාහරණය**

_එක රෑක prompts_

```
02:03  approve?  ignored
02:04  approve?  ignored
…
02:09  approve?  approved ✗
```

_Words to know:_ MFA fatigue · _Message:_ Approve?

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                         | Browser                                                                                                                                                                          |
| Simple summary    | Kai at the treehouse door.                                                                                                                                                      | Treehouse දොර ළඟ Kai.                                                                                                                                                            |
| Like in real life | Like Kai standing at the door, ready to say the password.                                                                                                                       | Password එක කියන්න ලෑස්තියෙන් දොර ළඟ ඉන්න Kai වගේ.                                                                                                                                     |
| What it does      | Types the password; Types or passes on the second proof; Shows the number                                                                                                       | Password එක type කරනවා; දෙවෙනි සාක්ෂිය type කරනවා හෝ ඉස්සරහට දෙනවා; අංකය පෙන්නනවා                                                                                                     |
| Talks to          | Staff Login; Kai’s phone                                                                                                                                                        | Staff Login; Kai’s phone                                                                                                                                                         |
| Technical summary | The sign-in page: password, code field and passkey autofill. Shows the number for number matching, and passes challenges to the phone for passkeys.                             | Sign in page එක: password, code field, passkey autofill. Number matching වලට අංකය පෙන්නනවා, passkeys වලට challenges phone එකට දෙනවා.                                              |
| How it works      | After the password, it asks for a second factor. For a passkey it calls navigator.credentials.get(), and the browser talks to the phone over Bluetooth if the passkey is there. | Password එකට පස්සේ ඒක දෙවෙනි factor එකක් ඉල්ලනවා. Passkey එකකට ඒක navigator.credentials.get() call කරනවා, passkey එක phone එකේ නම් browser එක Bluetooth හරහා phone එකත් එක්ක කතා කරනවා. |
| Responsibilities  | Offer passkeys in autofill; Mark the code field for one-time codes; Show clear, kind errors                                                                                     | Autofill එකේ passkeys පෙන්නන්න; Code field එක one-time codes වලට mark කරන්න; පැහැදිලි, කාරුණික errors පෙන්නන්න                                                                            |
| Inputs            | What Kai types; Signed challenges from the phone                                                                                                                                | Kai type කරන දේ; Phone එකෙන් sign කරපු challenges                                                                                                                                  |
| Outputs           | Sign-in requests                                                                                                                                                                | Sign in requests                                                                                                                                                                 |
| Examples          | passkey autofill offered; number shown: 47                                                                                                                                      | passkey autofill එක; පෙන්නන අංකය: 47                                                                                                                                              |
| Advantages        | One page for every kind of second factor                                                                                                                                        | හැම වර්ගයකම දෙවෙනි factor එකකට එක page එකක්                                                                                                                                         |
| Limitations       | Can’t tell a fake site from a real one for Kai: only a passkey can                                                                                                              | Kai ට fake site එකක් ඇත්ත එකෙන් වෙන් කරලා කියන්න බැහැ: ඒක කරන්න පුළුවන් passkey එකකට විතරයි                                                                                                  |
| Technologies      | Any modern browser, A Next.js sign-in page using WebAuthn                                                                                                                       |                                                                                                                                                                                  |

### Kai’s phone (phone)

|                   | English                                                                                                                                                                       | සිංහල                                                                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Phone                                                                                                                                                                         | Phone                                                                                                                                                                |
| Simple summary    | Kai’s club badge.                                                                                                                                                             | Kai ගේ club badge එක.                                                                                                                                                |
| Like in real life | Like a club badge that only works for Kai, and only at the real door.                                                                                                         | Kai ට විතරක්, ඇත්ත දොරේ විතරක් වැඩ කරන club badge එකක් වගේ.                                                                                                                |
| What it does      | Shows codes; Asks for the number; Keeps the passkey                                                                                                                           | Codes පෙන්නනවා; අංකය ඉල්ලනවා; Passkey එක තියාගන්නවා                                                                                                                      |
| Talks to          | Kai’s browser; Staff Login                                                                                                                                                    | Kai’s browser; Staff Login                                                                                                                                           |
| Technical summary | The “something you have”: an authenticator app (TOTP), push approvals, and a passkey. Unlocked by Kai’s fingerprint or face, which never leaves the phone.                    | “තියෙන දේ”: authenticator app එකක් (TOTP), push approvals, passkey එකක්. Kai ගේ fingerprint එකෙන් හෝ මූණෙන් unlock වෙනවා, ඒවා කවදාවත් phone එකෙන් එළියට යන්නේ නැහැ.            |
| How it works      | For codes, it runs the same TOTP sum as Staff Login. For push, it asks Kai to type the number. For a passkey, it signs the challenge with a private key that never leaves it. | Codes වලට ඒක Staff Login කරන එකම TOTP ගණනය කරනවා. Push වලට ඒක Kai ට අංකය type කරන්න කියනවා. Passkey එකකට ඒක කවදාවත් එළියට නොයන private key එකකින් challenge එක sign කරනවා. |
| Responsibilities  | Keep secrets and private keys safe; Check Kai’s fingerprint or face locally; Sign only for the right site                                                                     | Secrets සහ private keys ආරක්ෂිතව තියාගන්න; Kai ගේ fingerprint හෝ මූණ phone එකේම check කරන්න; හරි site එකට විතරක් sign කරන්න                                                    |
| Inputs            | QR codes; Push requests; Challenges                                                                                                                                           | QR codes; Push requests; Challenges                                                                                                                                  |
| Outputs           | Codes; Typed numbers; Signatures                                                                                                                                              | Codes; Type කරපු අංක; Signatures                                                                                                                                      |
| Examples          | code 287 082 · 30 s; fingerprint → sign                                                                                                                                       | code 287 082 · 30 s; fingerprint → sign                                                                                                                              |
| Advantages        | Something a stranger with the password doesn’t have                                                                                                                           | Password එක තියෙන stranger ළඟ නැති දෙයක්                                                                                                                                |
| Limitations       | Can be lost, so plan for recovery                                                                                                                                             | නැති වෙන්න පුළුවන්, ඒ නිසා recovery ගැන හිතන්න                                                                                                                               |
| Technologies      | iOS and Android passkeys, Google Authenticator, Microsoft Authenticator, Security keys such as YubiKey                                                                        |                                                                                                                                                                      |

### Staff Login (idp)

|                   | English                                                                                                                                              | සිංහල                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Identity provider                                                                                                                                    | Identity provider                                                                                                                         |
| Simple summary    | The doorkeeper, who checks every proof.                                                                                                              | හැම සාක්ෂියක්ම check කරන doorkeeper.                                                                                                         |
| Like in real life | Like a doorkeeper who checks the password and the badge.                                                                                             | Password එකයි badge එකයි check කරන doorkeeper කෙනෙක් වගේ.                                                                                    |
| What it does      | Checks the password; Checks the second proof; Stops people who keep guessing                                                                         | Password එක check කරනවා; දෙවෙනි සාක්ෂිය check කරනවා; දිගටම අනුමාන කරන අය නවත්තනවා                                                               |
| Talks to          | Kai’s browser; Kai’s phone; Factor store                                                                                                             | Kai’s browser; Kai’s phone; Factor store                                                                                                  |
| Technical summary | The verifier. Checks passwords, codes, push answers and passkey signatures, limits attempts, asks again before sensitive actions, and runs recovery. | Verifier එක. Passwords, codes, push උත්තර, passkey signatures check කරනවා, උත්සාහ සීමා කරනවා, සංවේදී දේවල් වලට කලින් ආයෙත් අහනවා, recovery කරනවා. |
| How it works      | It looks up each person’s factors in the Factor store, checks the proof against them, and accepts each code or challenge only once.                  | Factor store එකෙන් හැම කෙනෙක්ගෙම factors හොයලා, ඒවාට එරෙහිව සාක්ෂිය check කරනවා, හැම code එකක්ම හෝ challenge එකක්ම එක පාරයි පිළිගන්නේ.               |
| Responsibilities  | Offer a phishing-resistant option; Limit attempts and push prompts; Ask again before sensitive actions; Tell people when a factor changes            | Phishing-resistant option එකක් දෙන්න; උත්සාහ සහ push prompts සීමා කරන්න; සංවේදී දේවල් වලට කලින් ආයෙත් අහන්න; Factor එකක් වෙනස් වුණාම ඒ කෙනාට කියන්න       |
| Inputs            | Passwords; Codes; Push answers; Signed challenges                                                                                                    | Passwords; Codes; Push උත්තර; Sign කරපු challenges                                                                                          |
| Outputs           | Sessions; Challenges; Push requests                                                                                                                  | Sessions; Challenges; Push requests                                                                                                       |
| Examples          | signature ✓ · origin ✓; 5 wrong: wait 1 min                                                                                                          | signature ✓ · origin ✓; 5ක් වැරදියි: විනාඩියක්                                                                                                  |
| Advantages        | One place for every factor and every rule                                                                                                            | හැම factor එකකටම, හැම rule එකකටම එක තැනක්                                                                                                  |
| Limitations       | Can’t see who typed a code: it could be relayed                                                                                                      | Code එකක් type කළේ කවුද කියලා දකින්න බැහැ: ඒක relay කරලා තියෙන්න පුළුවන්                                                                            |
| Technologies      | Microsoft Entra ID, Okta, Google Workspace, Keycloak, Auth0, A library such as SimpleWebAuthn in your own app                                        |                                                                                                                                           |

### Factor store (store)

|                   | English                                                                                                                                            | සිංහල                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                           | Database                                                                                                                                                 |
| Simple summary    | The doorkeeper’s locked notebook.                                                                                                                  | Doorkeeper ගේ lock කරපු notebook එක.                                                                                                                      |
| Like in real life | Like a locked notebook with each child’s badge number.                                                                                             | හැම ළමයෙක්ගෙම badge අංකය තියෙන lock කරපු notebook එකක් වගේ.                                                                                                  |
| What it does      | Keeps code secrets; Keeps passkeys’ public keys; Keeps recovery codes, scrambled                                                                   | Code secrets තියාගන්නවා; Passkeys වල public keys තියාගන්නවා; Recovery codes පටලවලා තියාගන්නවා                                                                  |
| Talks to          | Staff Login                                                                                                                                        | Staff Login                                                                                                                                              |
| Technical summary | TOTP secrets (encrypted), passkeys’ public keys and IDs, hashed recovery codes, and the list of each person’s factors.                             | TOTP secrets (encrypt කරලා), passkeys වල public keys සහ IDs, hash කරපු recovery codes, හැම කෙනෙක්ගෙම factors list එක.                                      |
| How it works      | Staff Login reads it on every second-factor check. A public key is safe to store, a TOTP secret isn’t, and recovery codes are kept only as hashes. | හැම දෙවෙනි factor check එකකදීම Staff Login මේක කියවනවා. Public key එකක් store කරන එක ආරක්ෂිතයි, TOTP secret එකක් නෙවෙයි, recovery codes තියාගන්නේ hashes විදිහට විතරයි. |
| Responsibilities  | Keep secrets encrypted; Keep recovery codes hashed; Remove lost devices                                                                            | Secrets encrypt කරලා තියාගන්න; Recovery codes hash කරලා තියාගන්න; නැති වුණු devices අයින් කරන්න                                                                    |
| Inputs            | New factors; Used recovery codes                                                                                                                   | අලුත් factors; පාවිච්චි කරපු recovery codes                                                                                                                    |
| Outputs           | Secrets and public keys for checking                                                                                                               | Check කරන්න secrets සහ public keys                                                                                                                        |
| Examples          | Kai: public key only; code #3 crossed out                                                                                                          | Kai: public key විතරයි; code #3 කපලා දැම්මා                                                                                                                 |
| Advantages        | Public keys are useless to a thief                                                                                                                 | හොරෙකුට public keys වලින් වැඩක් නැහැ                                                                                                                         |
| Limitations       | A leak of TOTP secrets means new secrets for everyone                                                                                              | TOTP secrets leak වුණොත් හැමෝටම අලුත් secrets                                                                                                                |
| Technologies      | The identity provider’s own store, PostgreSQL with encrypted columns                                                                               |                                                                                                                                                          |

### Stranger’s browser (stranger)

|                   | English                                                                                                                           | සිංහල                                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                           | Browser                                                                                                                           |
| Simple summary    | Someone who heard Kai’s password.                                                                                                 | Kai ගේ password එක ඇහුණු කෙනෙක්.                                                                                                     |
| Like in real life | Like someone who overheard the treehouse password at the park.                                                                    | Park එකේදී treehouse password එක අහගත්තු කෙනෙක් වගේ.                                                                                  |
| What it does      | Tries Kai’s password; Makes Kai’s phone buzz                                                                                      | Kai ගේ password එක try කරනවා; Kai ගේ phone එක buzz කරනවා                                                                          |
| Talks to          | Staff Login                                                                                                                       | Staff Login                                                                                                                       |
| Technical summary | An attacker with a leaked password, trying it at Staff Login. Its wire appears only in step 1 and in “Approve, approve, approve”. | Leak වුණු password එකක් එක්ක Staff Login එකේ try කරන attacker කෙනෙක්. ඒකේ wire එක පේන්නේ පියවර 1 සහ “Approve, approve, approve” වල විතරයි. |
| How it works      | It sends Kai’s user name and password like anyone else. With MFA, it still needs Kai’s phone, or Kai’s tap.                       | ඒක අනිත් ඕනම කෙනෙක් වගේ Kai ගේ user name එකයි password එකයි යවනවා. MFA එක්ක ඒකට තාමත් Kai ගේ phone එක, නැත්නම් Kai ගේ tap එක ඕනේ.          |
| Responsibilities  | (none: it’s the threat)                                                                                                           | (නැහැ: ඒක තර්ජනය)                                                                                                                  |
| Inputs            | A leaked password                                                                                                                 | Leak වුණු password එකක්                                                                                                              |
| Outputs           | Sign-in attempts                                                                                                                  | Sign in උත්සාහ                                                                                                                     |
| Examples          | Kai’s password, leaked; signed in as Kai                                                                                          | Kai ගේ password leak; Kai විදිහට sign in                                                                                            |
| Advantages        | (none)                                                                                                                            | (නැහැ)                                                                                                                            |
| Limitations       | Doesn’t have Kai’s phone                                                                                                          | ඒක ළඟ Kai ගේ phone එක නැහැ                                                                                                        |
| Technologies      | Any browser                                                                                                                       |                                                                                                                                   |

### Look-alike site (fake)

|                   | English                                                                                                                 | සිංහල                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Kind              | Phishing site                                                                                                           | Phishing site                                                                                                   |
| Simple summary    | The pretend treehouse.                                                                                                  | බොරු treehouse එක.                                                                                               |
| Like in real life | Like a cardboard copy of the treehouse with a helper behind it.                                                         | පිටිපස්සේ උදව්කාරයෙක් ඉන්න කාඩ්බෝඩ් treehouse copy එකක් වගේ.                                                             |
| What it does      | Looks like Staff Login; Passes on what Kai types                                                                        | Staff Login වගේ පේනවා; Kai type කරන දේ ඉස්සරහට යවනවා                                                             |
| Talks to          | Kai’s browser; Staff Login                                                                                              | Kai’s browser; Staff Login                                                                                      |
| Technical summary | A phishing page that relays what Kai types to the real Staff Login. Its wires appear only in “The look-alike page”.     | Kai type කරන දේ ඇත්ත Staff Login එකට relay කරන phishing page එකක්. ඒකේ wires පේන්නේ “එහෙම්මම වගේ page එක” එකේ විතරයි. |
| How it works      | It shows a copy of the sign-in page and forwards every field to the real one at once, so even a fresh code still works. | ඒක sign in page එකේ copy එකක් පෙන්නලා, හැම field එකක්ම එකපාරටම ඇත්ත එකට යවනවා, ඒ නිසා අලුත් code එකක් වුණත් තාම වැඩ.      |
| Responsibilities  | (none: it’s the threat)                                                                                                 | (නැහැ: ඒක තර්ජනය)                                                                                                |
| Inputs            | What Kai types                                                                                                          | Kai type කරන දේ                                                                                                 |
| Outputs           | The same, sent on to Staff Login                                                                                        | ඒවාම, Staff Login එකට යවලා                                                                                      |
| Examples          | passes them on, live; nothing to relay                                                                                  | ගහන ගමන්ම යවනවා; යවන්න දෙයක් නැහැ                                                                                  |
| Advantages        | (none)                                                                                                                  | (නැහැ)                                                                                                          |
| Limitations       | Can’t get a passkey to sign for its address                                                                             | ඒකේ address එකට passkey එකක් sign කරවගන්න බැහැ                                                                    |
| Technologies      | Illustrative only                                                                                                       |                                                                                                                 |

## Words to know

| Term                           | English                                                                                                | සිංහල                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Credential stuffing            | Trying passwords leaked from one site on other sites.                                                  | එක site එකකින් leak වුණු passwords වෙනත් sites වල try කරන එක.                                             |
| Single-factor authentication   | Signing in with one kind of proof, usually only a password.                                            | එක වර්ගයක සාක්ෂියකින්, සාමාන්‍යයෙන් password එකකින් විතරක් sign in වෙන එක.                                      |
| Authentication factor          | A kind of proof: something you know, something you have, or something you are.                         | සාක්ෂි වර්ගයක්: දන්න දෙයක්, තියෙන දෙයක්, හෝ ඔයාම වන දෙයක්.                                                    |
| Multi-factor authentication    | Signing in with proofs of at least two different kinds.                                                | අඩුම තරමේ වෙනස් වර්ග දෙකක සාක්ෂි එක්ක sign in වෙන එක.                                                      |
| TOTP                           | A time-based one-time code, made from a shared secret and the clock, new every 30 seconds.             | Shared secret එකකුයි ඔරලෝසුවෙනුයි හදන, තත්පර 30කට සැරයක් අලුත් වෙන time-based one-time code එකක්.              |
| Shared secret                  | A secret that both the phone and the server keep, to make the same codes.                              | එකම codes හදන්න phone එකයි server එකයි දෙකම තියාගන්න secret එකක්.                                          |
| Push approval                  | A sign-in request sent straight to the phone, which the person answers there.                          | කෙලින්ම phone එකට යවන sign in request එකක්, කෙනා ඒකට එතනම උත්තර දෙනවා.                                   |
| Number matching                | Typing the number shown on the sign-in page into the phone, to prove you’re at that page.              | ඔයා ඒ page එක ළඟ ඉන්නවා කියලා ඔප්පු කරන්න, sign in page එකේ පෙන්නන අංකය phone එකේ type කරන එක.             |
| Passkey                        | A key pair for one site: the private key stays on the device and signs, the site keeps the public key. | එක site එකකට key pair එකක්: private key එක device එකේ ඉඳන් sign කරනවා, site එක public key එක තියාගන්නවා. |
| Phishing-resistant             | A proof that a fake site can’t use, because it’s bound to the real site.                               | ඇත්ත site එකට බැඳිලා තියෙන නිසා fake site එකකට පාවිච්චි කරන්න බැරි සාක්ෂියක්.                                    |
| Step-up authentication         | Asking for a fresh proof before something sensitive, during a session.                                 | Session එකක් අතරේ, සංවේදී දෙයකට කලින් අලුත් සාක්ෂියක් ඉල්ලන එක.                                                |
| Authentication assurance level | NIST’s levels of confidence in a sign-in: AAL1, AAL2 and AAL3.                                         | Sign in එකක් ගැන NIST ගේ විශ්වාස මට්ටම්: AAL1, AAL2, AAL3.                                                |
| Recovery code                  | A spare one-time secret, kept offline, for when the usual factor is lost.                              | සාමාන්‍ය factor එක නැති වුණාම පාවිච්චි කරන්න offline තියාගන්න අමතර one-time secret එකක්.                       |
| Account recovery               | Getting back into an account after losing a factor. It should be no weaker than signing in.            | Factor එකක් නැති වුණාට පස්සේ account එකට ආපහු එන එක. ඒක sign in වෙන එකට වඩා දුර්වල වෙන්න හොඳ නැහැ.           |
| Conditional mediation          | Passkeys offered in a field’s autofill list, without a separate button.                                | වෙනම button එකක් නැතුව, field එකක autofill list එකේ පෙන්නන passkeys.                                    |
| Rate limiting                  | Allowing only so many tries, so guessing takes too long.                                               | උත්සාහ ගණනක් විතරක් ඉඩ දෙන එක, එතකොට අනුමාන කරන්න ගොඩක් කල් යනවා.                                            |
| Adversary in the middle        | A fake site that passes everything on to the real one as it’s typed.                                   | Type කරන ගමන්ම හැමදේම ඇත්ත site එකට යවන fake site එකක්.                                                 |
| MFA fatigue                    | Sending prompt after prompt until the person approves one, just to make it stop.                       | කෙනා කරදරේ නවත්තන්න විතරක් එකක් approve කරනකම් prompt පිටුපස prompt යවන එක.                                  |

## Message captions

| Message            | English                                           | සිංහල                                                |
| ------------------ | ------------------------------------------------- | --------------------------------------------------- |
| sign-in-pw         | Kai’s user name and password                      | Kai ගේ user name එකයි password එකයි                   |
| welcome            | Welcome: you’re signed in                         | සාදරයෙන් පිළිගන්නවා: ඔයා sign in                        |
| second-factor-page | Now the second step                               | දැන් දෙවෙනි පියවර                                      |
| save-secret        | Keep Kai’s new code secret                        | Kai ගේ අලුත් code secret එක තියාගන්න                    |
| saved              | Saved                                             | Save කළා                                            |
| qr                 | A QR code with the secret                         | Secret එක තියෙන QR code එකක්                          |
| qr-scan            | The phone scans the QR code                       | Phone එක QR code එක scan කරනවා                      |
| code-read          | Kai reads the code off his phone                  | Kai phone එකෙන් code එක කියවනවා                       |
| send-code          | The code: 287 082                                 | Code එක: 287 082                                    |
| get-secret         | What is Kai’s code secret?                        | Kai ගේ code secret එක මොකක්ද?                        |
| secret             | Kai’s code secret                                 | Kai ගේ code secret එක                               |
| push-request       | Sign in? Type the number you see                  | Sign in වෙන්නද? පේන අංකය type කරන්න                   |
| number-page        | Type 47 on your phone                             | ඔයාගේ phone එකේ 47 type කරන්න                        |
| number-typed       | Kai typed 47                                      | Kai 47 type කළා                                     |
| create-passkey     | Make a passkey for Staff Login                    | Staff Login එකට passkey එකක් හදන්න                    |
| new-public-key     | The new passkey’s public key                      | අලුත් passkey එකේ public key එක                       |
| register-key       | Remember this public key for Kai                  | Kai ට මේ public key එක මතක තියාගන්න                   |
| save-public-key    | Keep Kai’s public key                             | Kai ගේ public key එක තියාගන්න                         |
| start-passkey      | I’d like to sign in with a passkey                | මට passkey එකකින් sign in වෙන්න ඕනේ                    |
| challenge          | Sign this challenge, for login.shop.example       | login.shop.example එකට, මේ challenge එක sign කරන්න   |
| to-phone           | The challenge goes to the phone                   | Challenge එක phone එකට යනවා                         |
| signed             | Signed, with the site’s address inside            | Site එකේ address එකත් එක්ක sign කළා                   |
| assertion          | The signed challenge                              | Sign කරපු challenge එක                               |
| get-public-key     | What is Kai’s public key?                         | Kai ගේ public key එක මොකක්ද?                         |
| public-key         | Kai’s public key                                  | Kai ගේ public key එක                                |
| browse             | Open a page                                       | Page එකක් අරින්න                                       |
| page               | Here’s the page                                   | මෙන්න page එක                                        |
| step-up            | Pay out a refund: prove it’s you again            | Refund එකක් ගෙවන්න: ඒ ඔයාමයි කියලා ආයෙත් ඔප්පු කරන්න        |
| recovery-code      | A recovery code: 4f7k-2m9x                        | Recovery code එකක්: 4f7k-2m9x                        |
| check-recovery     | Is this one of Kai’s unused codes?                | මේක Kai ගේ පාවිච්චි නොකරපු codes වලින් එකක්ද?              |
| recovery-match     | Yes: code #3, now crossed out                     | ඔව්: code #3, දැන් කපලා                               |
| remove-key         | Remove the lost phone’s key                       | නැති වුණු phone එකේ key එක අයින් කරන්න                    |
| factor-email       | Email: a new passkey was added                    | Email: අලුත් passkey එකක් එකතු කළා                      |
| open-sign-in       | Open the sign-in page                             | Sign in page එක අරින්න                                |
| autofill-page      | A username field that offers passkeys             | Passkeys පෙන්නන username field එකක්                   |
| send-wrong-code    | A mistyped code                                   | වැරදියට type කරපු code එකක්                            |
| wrong-code         | 401: that code isn’t right                        | 401: ඒ code එක හරි නැහැ                              |
| wait-a-minute      | 429: too many tries, wait a minute                | 429: උත්සාහ වැඩියි, විනාඩියක් ඉන්න                         |
| open-fake          | Open the link from the email                      | Email එකේ link එක අරින්න                              |
| fake-page          | A page that looks like Staff Login                | Staff Login වගේ පේන page එකක්                        |
| typed-to-fake      | Kai’s password and code, typed into the fake page | Fake page එකේ type කරපු Kai ගේ password එකයි code එකයි |
| relayed            | The same password and code, passed on             | එකම password එකයි code එකයි, ඉස්සරහට යැව්වා             |
| real-session       | A real session, now held by the fake site         | ඇත්ත session එකක්, දැන් fake site එක ළඟ                |
| fake-passkey-ask   | The fake site asks for a passkey                  | Fake site එක passkey එකක් ඉල්ලනවා                     |
| passkey-for-fake   | A passkey for this address?                       | මේ address එකට passkey එකක්?                         |
| no-passkey         | None: Kai’s passkey is for the real site          | නැහැ: Kai ගේ passkey එක ඇත්ත site එකට                |
| push-plain         | Approve?                                          | Approve?                                            |
| approved           | Approved                                          | Approve කළා                                         |
| report             | This wasn’t me                                    | මේ මම නෙවෙයි                                         |
| locked             | 403: account locked                               | 403: account එක lock කළා                            |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge             | English                  | සිංහල                     |
| ----------------- | ------------------------ | ------------------------ |
| leaked            | Kai’s password, leaked   | Kai ගේ password leak     |
| signed-in         | signed in ✓              | sign in ✓                |
| password-but-who  | password ✓ … but who?    | password ✓ … ඒත් කවුද?     |
| signed-in-as-kai  | signed in as Kai         | Kai විදිහට sign in         |
| know-password     | know: password           | දන්න දේ: password         |
| have-phone        | have: this phone         | තියෙන දේ: මේ phone එක     |
| are-unlocks       | are: unlocks the phone   | ඔයාම: phone එක අරිනවා     |
| two-kinds         | two kinds of proof ✓     | වර්ග දෙකක සාක්ෂි ✓          |
| code-secret       | Kai: code secret         | Kai: code secret         |
| secret-saved      | secret saved             | secret save කළා          |
| code-287          | code 287 082 · 30 s      | code 287 082 · 30 s      |
| same-code         | same code ✓ · first use  | එකම code ✓ · පළවෙනි පාර   |
| number-shown      | number shown: 47         | පෙන්නන අංකය: 47           |
| type-number       | type the number shown    | පේන අංකය type කරන්න       |
| typed-47          | 47 typed ✓               | 47 type කළා ✓            |
| number-matches    | number matches ✓         | අංකය ගැළපෙනවා ✓          |
| public-key-only   | Kai: public key only     | Kai: public key විතරයි     |
| fingerprint-sign  | fingerprint → sign       | fingerprint → sign       |
| sig-origin        | signature ✓ · origin ✓   | signature ✓ · origin ✓   |
| signed-in-no-code | signed in, no code ✓     | sign in, code නැතුව ✓     |
| no-prompt         | no prompt: browsing      | prompt නැහැ: browsing    |
| step-up           | step-up for pay-out      | pay-out එකට step-up      |
| fingerprint-ok    | fingerprint ✓            | fingerprint ✓            |
| fresh-proof       | fresh proof at 10:06     | 10:06 ට අලුත් සාක්ෂිය        |
| lost-phone        | lost on the bus          | bus එකේ නැති වුණා          |
| recovery-ok       | recovery code ✓          | recovery code ✓          |
| code-crossed      | code #3 crossed out      | code #3 කපලා දැම්මා       |
| old-key-removed   | old phone’s key removed  | පරණ phone key අයින් කළා    |
| new-passkey       | new phone: new passkey   | අලුත් phone: අලුත් key       |
| email-new-factor  | email: new factor added  | email: අලුත් factor එකක්    |
| passkey-autofill  | passkey autofill offered | passkey autofill එක      |
| five-wrong        | 5 wrong: wait 1 min      | 5ක් වැරදියි: විනාඩියක්         |
| looks-like        | looks like Staff Login   | Staff Login වගේමයි        |
| passes-on         | passes them on, live     | ගහන ගමන්ම යවනවා           |
| password-code-ok  | password ✓ · code ✓      | password ✓ · code ✓      |
| session-stolen    | Kai’s session: stolen    | Kai ගේ session: හොරකම්    |
| no-passkey-here   | no passkey for this site | මේ site එකට passkey නැහැ |
| nothing-to-relay  | nothing to relay         | යවන්න දෙයක් නැහැ           |
| approve-count     | approve? ×{count}        | approve? ×{count}        |
| wasnt-me          | wasn’t me: reported      | මම නෙවෙයි: report කළා     |
| prompts-stopped   | prompts stopped · locked | prompts නැහැ · lock කළා  |
