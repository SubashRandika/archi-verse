# JWT module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/jwt/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [jwt.md](jwt.md).

---

## Main path

## What’s inside · ඇතුළේ මොනවද

### 1. Ask, or read it yourself · අහනවද, තමන්ම කියවනවද

**Watch:** Price Tracker calls the Orders API with an opaque token. The API can’t read it (“token: 8xLOxBtZp8 · ?”), so it has to ask Shop Accounts (“asks on every call”). Then Price Tracker calls again with a JWT: the API checks it on the spot, with no call to Shop Accounts (“checked here · no call”).

**බලන්න:** Price Tracker opaque token එකකින් Orders API එකට call කරනවා. API එකට ඒක කියවන්න බැහැ (“token: 8xLOxBtZp8 · ?”), ඒ නිසා Shop Accounts ගෙන් අහන්න වෙනවා (“හැම call එකකම අහනවා”). ඊට පස්සේ Price Tracker JWT එකකින් ආයෙත් call කරනවා: API එක Shop Accounts ට call කරන්නේ නැතුව එතනම ඒක check කරනවා (“මෙතනම බැලුවා · call නැහැ”).

#### Beginner

**In simple words**

Imagine a ticket with only a number on it. The person at the door has to phone the office every time: “Is number 8 allowed in?” Now imagine a ticket that says “Ana, orders, until ten past ten”, with the office’s stamp on it. The person at the door can just read it.

**Like in real life**

A cloakroom tag means nothing without the cloakroom. A stamped train ticket can be checked by any inspector.

**සරලව කිව්වොත්**

අංකයක් විතරක් තියෙන ticket එකක් හිතන්න. දොර ළඟ ඉන්න කෙනාට හැම පාරම office එකට call කරන්න වෙනවා: “අංක 8 ට ඇතුළට එන්න පුළුවන්ද?” දැන් “Ana, orders, දහයයි දහය වෙනකම්” කියලා ලියලා, office එකේ stamp එක ගහපු ticket එකක් හිතන්න. දොර ළඟ ඉන්න කෙනාට ඒක කියවන්න විතරයි තියෙන්නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cloakroom එක නැතුව cloakroom tag එකකින් වැඩක් නැහැ. Stamp එක ගහපු train ticket එකක් ඕනම inspector කෙනෙක්ට check කරන්න පුළුවන්.

#### Advanced

**How it works**

- **An opaque token is only a reference:** the API asks the authorization server what it means (token introspection, RFC 7662): a network call, and a dependency, on each request or each cache miss.
- **A JWT carries the facts by value (RFC 7519):** claims as JSON, signed by the issuer. The API checks it with the issuer’s public key, which it already has.
- **OAuth allows both (OAuth 2.1 §1.4):** an access token’s format is between the authorization server and the API. RFC 9068 defines the JWT format used here.
- **The trade:** no call per request, but no way to ask “is it still good?” either (step 8).

**Example**

_Two kinds of token_

```
opaque  8xLOxBtZp8
  → ask Shop Accounts; cancel any time
JWT     eyJ0eXAi….eyJpc3Mi….xlLUgu…
  → check it here; good till it expires
```

**මෙය වැඩ කරන හැටි**

- **Opaque token එකක් කියන්නේ reference එකක් විතරයි:** ඒකෙන් කියන්නේ මොකක්ද කියලා API එක authorization server එකෙන් අහනවා (token introspection, RFC 7662): හැම request එකකම, නැත්නම් හැම cache miss එකකම, network call එකක් සහ dependency එකක්.
- **JWT එකක් විස්තර ටික තමන්ම අරන් එනවා (RFC 7519):** issuer අත්සන් කරපු, JSON විදිහට තියෙන claims. API එක ඒක check කරන්නේ දැනටමත් තමන් ළඟ තියෙන issuer ගේ public key එකෙන්.
- **OAuth දෙකටම ඉඩ දෙනවා (OAuth 2.1 §1.4):** access token එකක format එක authorization server එකයි API එකයි අතර දෙයක්. මෙතන පාවිච්චි කරන JWT format එක RFC 9068 එකේ තියෙනවා.
- **හුවමාරුව:** හැම request එකකටම call එකක් නැහැ, හැබැයි “මේක තාම හොඳද?” කියලා අහන්න විදිහකුත් නැහැ (පියවර 8).

**උදාහරණය**

_Token වර්ග දෙකක්_

```
opaque  8xLOxBtZp8
  → Shop Accounts ගෙන් අහනවා
JWT     eyJ0eXAi….eyJpc3Mi….xlLUgu…
  → මෙතනම check කරනවා
```

_Words to know:_ JWT, Opaque token, Token introspection · _Message:_ It’s Ana’s, and it may read orders

---

### 2. Three parts · කොටස් තුනක්

**Watch:** Shop Accounts gives Price Tracker a token, and it opens up in front: the header (“alg ES256 · kid 2026-12”), then the payload (“sub 24400320 · orders:read”), then the signature (“64 bytes of proof”). The wires between them are the dots in the token.

**බලන්න:** Shop Accounts Price Tracker ට token එකක් දෙනවා, ඒක ඉස්සරහ දිග හැරෙනවා: header එක (“alg ES256 · kid 2026-12”), ඊට පස්සේ payload එක (“sub 24400320 · orders:read”), ඊට පස්සේ signature එක (“bytes 64 ක සාක්ෂියක්”). ඒවා අතර තියෙන wires තමයි token එකේ තිත්.

#### Beginner

**In simple words**

The ticket has three pieces. The first says what kind of stamp it has. The second says who it’s for and what they may do. The third is the stamp itself.

**Like in real life**

A letter with a letterhead, the message, and a signature at the bottom.

**සරලව කිව්වොත්**

Ticket එකේ කෑලි තුනක් තියෙනවා. පළවෙනි එකෙන් කියන්නේ මොන වගේ stamp එකක්ද කියලා. දෙවෙනි එකෙන් කියන්නේ ඒක කාටද, එයාට මොනවා කරන්න පුළුවන්ද කියලා. තුන්වෙනි එක තමයි stamp එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

උඩින් letterhead එකත්, මැද පණිවිඩයත්, යටින් අත්සනත් තියෙන ලියුමක් වගේ.

#### Advanced

**How it works**

- **Three base64url parts joined by dots (RFC 7519 §3, RFC 7515):** header.payload.signature. Base64url is an encoding that’s safe in URLs and headers.
- **The header:** how the token is signed. It holds alg, kid (which key) and typ (at+jwt for an access token, RFC 9068 §2.1).
- **The payload:** the claims. RFC 7519 §4.1 registers iss, sub, aud, exp, nbf, iat and jti, all optional there; RFC 9068 §2.2 requires iss, exp, aud, sub, client_id, iat and jti in an access token.
- **The signature:** proof over the first two parts, exactly as they’re sent.
- **Strictly speaking:** this is a JWT in the JWS format. A JWT can also be encrypted (JWE), in five parts.

**Example**

_A real JWT (line breaks added)_

```
eyJ0eXAiOiJhdCtqd3QiLCJhbGciOiJFUz
I1NiIsImtpZCI6IjIwMjYtMTIifQ
.eyJpc3MiOiJodHRwczovL2FjY291bnRzL
nNob3AuZXhhbXBsZSIsInN1YiI6IjI0NDA
wMzIwIiwiYXVkIjoiaHR0cHM6Ly9hcGkuc
2hvcC5leGFtcGxlIiwiY2xpZW50X2lkIjo
icHJpY2UtdHJhY2tlciIsInNjb3BlIjoib
3JkZXJzOnJlYWQiLCJpYXQiOjE3OTY2Mzc
2MDAsImV4cCI6MTc5NjYzODIwMCwianRpI
joiNWYxYzBhN2JlMmQ5NGMzZiJ9
.xlLUguup4ScjoQJ5AdN78UHuNVrzPUZQH
ggw3yaqTqUxE6tCHl80pQq7oLOr44u7TMA
NqW8asByH7Bx2av9F3Q
```

**මෙය වැඩ කරන හැටි**

- **තිත් වලින් එකතු කරපු base64url කොටස් තුනක් (RFC 7519 §3, RFC 7515):** header.payload.signature. Base64url කියන්නේ URLs වලයි headers වලයි ප්‍රශ්නයක් නැති encoding එකක්.
- **Header එක:** අත්සන් කරපු විදිහ. ඒකේ තියෙන්නේ alg, kid (මොන key එකද) සහ typ (access token එකකට at+jwt, RFC 9068 §2.1).
- **Payload එක:** claims ටික. RFC 7519 §4.1 එකේ iss, sub, aud, exp, nbf, iat සහ jti register කරලා තියෙනවා, එතන ඔක්කොම optional; RFC 9068 §2.2 access token එකකට iss, exp, aud, sub, client_id, iat සහ jti අනිවාර්ය කරනවා.
- **Signature එක:** මුල් කොටස් දෙක යවන විදිහටම ආවරණය කරනවා.
- **හරියටම කිව්වොත්:** මේක JWS format එකේ JWT එකක්. JWT එකක් encrypt කරන්නත් පුළුවන් (JWE), කොටස් පහකින්.

**උදාහරණය**

_ඇත්ත JWT එකක් (පේළි වලට කඩලා)_

```
eyJ0eXAiOiJhdCtqd3QiLCJhbGciOiJFUz
I1NiIsImtpZCI6IjIwMjYtMTIifQ
.eyJpc3MiOiJodHRwczovL2FjY291bnRzL
nNob3AuZXhhbXBsZSIsInN1YiI6IjI0NDA
wMzIwIiwiYXVkIjoiaHR0cHM6Ly9hcGkuc
2hvcC5leGFtcGxlIiwiY2xpZW50X2lkIjo
icHJpY2UtdHJhY2tlciIsInNjb3BlIjoib
3JkZXJzOnJlYWQiLCJpYXQiOjE3OTY2Mzc
2MDAsImV4cCI6MTc5NjYzODIwMCwianRpI
joiNWYxYzBhN2JlMmQ5NGMzZiJ9
.xlLUguup4ScjoQJ5AdN78UHuNVrzPUZQH
ggw3yaqTqUxE6tCHl80pQq7oLOr44u7TMA
NqW8asByH7Bx2av9F3Q
```

_Words to know:_ Header, Payload, Signature, Base64url · _Message:_ The new access token, a JWT

---

### 3. Readable, not secret · කියවන්න පුළුවන්, රහසක් නෙවෙයි

**Watch:** The header and the payload turn amber: anyone who holds the token can read them, with no key at all (“anyone can read this”). The signature doesn’t hide anything (“proves, doesn’t hide”).

**බලන්න:** Header එකයි payload එකයි amber පාට වෙනවා: token එක අතේ තියෙන ඕනම කෙනෙක්ට, කිසිම key එකක් නැතුව ඒවා කියවන්න පුළුවන් (“කාටත් පේනවා”). Signature එකෙන් මුකුත් හංගන්නේ නැහැ (“ඔප්පු කරනවා, හංගන්නේ නැහැ”).

#### Beginner

**In simple words**

The stamp doesn’t hide the writing. Anyone who finds the ticket can read it, like a postcard. So we never write secrets on it.

**Like in real life**

A postcard with a wax seal: everyone can read it, but nobody can change it without breaking the seal.

**සරලව කිව්වොත්**

Stamp එකෙන් අකුරු හංගන්නේ නැහැ. Ticket එක හම්බවෙන ඕනම කෙනෙක්ට ඒක postcard එකක් වගේ කියවන්න පුළුවන්. ඒ නිසා අපි ඒකේ රහස් ලියන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉටි මුද්‍රාවක් ගහපු postcard එකක් වගේ: හැමෝටම කියවන්න පුළුවන්, හැබැයි මුද්‍රාව කඩන්නේ නැතුව කාටවත් ඒක වෙනස් කරන්න බැහැ.

#### Advanced

**How it works**

- **Encoding isn’t encryption:** decoding needs no key: two lines in any browser console.
- **Leave private data out:** RFC 7519 §12 calls it the simplest way to avoid privacy problems. No passwords, card numbers or internal notes.
- **Clients don’t read access tokens:** RFC 9068 §6: the client MUST NOT inspect an access token, because its format may change at any time. A front end that wants a name to show uses the ID token’s claims, or an API.
- **Decoding isn’t checking:** a front end may decode its own ID token to show a name, but hiding a button isn’t security: only the API’s check counts.

**Example**

_Reading a payload in the browser console_

```
> const payload = token.split(".")[1]
> atob(payload.replaceAll("-", "+").replaceAll("_", "/"))
'{"iss":"https://accounts.shop.example","sub":"24400320",…,"scope":"orders:read",…}'
```

**මෙය වැඩ කරන හැටි**

- **Encoding කියන්නේ encryption නෙවෙයි:** Decode කරන්න key එකක් ඕනේ නැහැ: ඕනම browser console එකක පේළි දෙකයි.
- **පෞද්ගලික data දාන්න එපා:** privacy ප්‍රශ්න වළක්වන ලේසිම විදිහ ඒකයි කියලා RFC 7519 §12 කියනවා. Passwords, card numbers, ඇතුළත notes මුකුත් එපා.
- **Clients access tokens කියවන්නේ නැහැ:** RFC 9068 §6: client එක access token එකක ඇතුළ බලන්නම බැහැ (MUST NOT), මොකද ඒකේ format එක ඕනම වෙලාවක වෙනස් වෙන්න පුළුවන්. නමක් පෙන්නන්න ඕන front end එකක් ID token එකේ claims, නැත්නම් API එකක් පාවිච්චි කරනවා.
- **Decode කරන එක check කරන එක නෙවෙයි:** නමක් පෙන්නන්න front end එකකට තමන්ගේ ID token එක decode කරන්න පුළුවන්, හැබැයි button එකක් හංගන එක ආරක්ෂාවක් නෙවෙයි: ගණන් ගන්නේ API එකේ check එක විතරයි.

**උදාහරණය**

_Browser console එකේ payload එකක් කියවනවා_

```
> const payload = token.split(".")[1]
> atob(payload.replaceAll("-", "+").replaceAll("_", "/"))
'{"iss":"https://accounts.shop.example","sub":"24400320",…,"scope":"orders:read",…}'
```

_Words to know:_ Encoding, Encryption · _Message:_ The header and the payload, decoded

---

## Trusting it · විශ්වාස කරනවා

### 4. Signing · අත්සන් කරනවා

**Watch:** Shop Accounts takes the header and the payload, and works on them with a key only it has (“private key · never leaves”). Out comes the signature (“signed: ES256”), and the finished token goes to Price Tracker.

**බලන්න:** Shop Accounts header එකයි payload එකයි අරගෙන, තමන් ළඟ විතරක් තියෙන key එකකින් වැඩ කරනවා (“private key · එළියට යන්නේ නැහැ”). Signature එක හැදෙනවා (“අත්සන් කළා: ES256”), සම්පූර්ණ token එක Price Tracker ට යනවා.

#### Beginner

**In simple words**

The office has a special stamp that only it owns. It presses the stamp onto the ticket, and the stamp’s picture depends on every letter of the writing. Everyone has a card showing how to check the stamp, but nobody else can make one.

**Like in real life**

A wax seal: anyone can recognise the king’s seal, but only the king has the ring.

**සරලව කිව්වොත්**

Office එකට විතරක් අයිති විශේෂ stamp එකක් තියෙනවා. ඒක ticket එකට ගහනවා, stamp එකේ පින්තූරය ලියලා තියෙන හැම අකුරක් මතම වෙනස් වෙනවා. Stamp එක check කරන විදිහ පෙන්නන card එකක් හැමෝම ළඟ තියෙනවා, හැබැයි වෙන කාටවත් එකක් හදන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

රජතුමාගේ ඉටි මුද්‍රාව වගේ: ඕනම කෙනෙක්ට ඒක අඳුනගන්න පුළුවන්, හැබැයි මුද්ද තියෙන්නේ රජතුමා ළඟ විතරයි.

#### Advanced

**How it works**

- **What gets signed:** the text base64url(header) + “.” + base64url(payload) (RFC 7515 §5.2). The payload can’t change without changing the signature.
- **A key pair (RS256, ES256):** the private key signs, the public key only checks. Any number of APIs can hold the public key, and none of them can make a token. RFC 9068 §2.1 recommends it.
- **A shared secret (HS256):** one secret both signs and checks, so everyone who can check can also forge. It’s fine when one service does both. The key MUST be at least 256 bits (RFC 7518 §3.2).
- **ES256 or RS256:** ES256 signatures are 64 bytes; RS256’s are at least 256. RFC 9068 requires servers to support RS256.

**Example**

_Three common algorithms_

```
        sign      check    size
HS256   secret    secret   32 bytes
RS256   private   public   256 bytes
ES256   private   public   64 bytes
```

**මෙය වැඩ කරන හැටි**

- **අත්සන් කරන්නේ මොකක්ද:** base64url(header) + “.” + base64url(payload) කියන text එක (RFC 7515 §5.2). Signature එක වෙනස් නොකර payload එක වෙනස් කරන්න බැහැ.
- **Key pair එකක් (RS256, ES256):** private key එකෙන් අත්සන් කරනවා, public key එකෙන් check කරනවා විතරයි. ඕනම APIs ගාණකට public key එක තියාගන්න පුළුවන්, ඒ එකකටවත් token එකක් හදන්න බැහැ. RFC 9068 §2.1 මේක නිර්දේශ කරනවා.
- **Shared secret එකක් (HS256):** එකම secret එකෙන් අත්සන් කරලා check කරනවා, ඒ නිසා check කරන්න පුළුවන් හැමෝටම බොරු ඒවා හදන්නත් පුළුවන්. එක service එකක් දෙකම කරනවා නම් කමක් නැහැ. Key එක අඩුම ගානේ bits 256 ක් වෙන්න ඕනේ (MUST) (RFC 7518 §3.2).
- **ES256 ද RS256 ද:** ES256 signatures bytes 64 යි; RS256 ඒවා අඩුම ගානේ 256 යි. RFC 9068 servers වලට RS256 support කරන්න කියනවා.

**උදාහරණය**

_සුලබ algorithms තුනක්_

```
        sign      check    size
HS256   secret    secret   32 bytes
RS256   private   public   256 bytes
ES256   private   public   64 bytes
```

_Words to know:_ Private key, Public key, Shared secret (HS256) · _Message:_ The text that gets signed

---

### 5. Checking the signature · Signature එක check කරනවා

**Watch:** The Orders API fetches Shop Accounts’ public keys once (“keys cached”). Price Tracker calls, and the API finds the right key and checks the signature (“kid 2026-12 · signature ✓”). Then someone edits the payload (“orders:write”). Now the signature doesn’t fit (“doesn’t match ✗”), and the API refuses it (“401 · invalid_token”).

**බලන්න:** Orders API එක Shop Accounts ගේ public keys එක පාරක් ගන්නවා (“keys තියාගත්තා”). Price Tracker call කරනවා, API එක හරි key එක හොයාගෙන signature එක check කරනවා (“kid 2026-12 · signature ✓”). ඊට පස්සේ කවුරුහරි payload එක වෙනස් කරනවා (“orders:write”). දැන් signature එක ගැළපෙන්නේ නැහැ (“ගැළපෙන්නේ නැහැ ✗”), API එක ප්‍රතික්ෂේප කරනවා (“401 · invalid_token”).

#### Beginner

**In simple words**

The person at the door looks at the stamp. If even one letter on the ticket was changed, the stamp doesn’t fit the writing any more, and the ticket goes in the bin.

**Like in real life**

A jigsaw piece: cut it a little differently and it won’t fit.

**සරලව කිව්වොත්**

දොර ළඟ ඉන්න කෙනා stamp එක බලනවා. Ticket එකේ එක අකුරක් හරි වෙනස් කරලා නම්, stamp එක ඒ අකුරු වලට තවත් ගැළපෙන්නේ නැහැ, ticket එක කුණු කූඩෙට යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Jigsaw කෑල්ලක් වගේ: ටිකක් වෙනස් විදිහට කැපුවොත් ඒක හරියන්නේ නැහැ.

#### Advanced

**How it works**

- **Find the key:** kid is a hint (RFC 7515 §4.1.4) that picks one key from the issuer’s JWKS.
- **Choose the algorithm yourself:** the API decides which alg values it accepts, and each key is used with exactly one (RFC 8725 §3.1). It doesn’t just do what the header says (scenario “alg: none”).
- **Use the issuer’s keys only:** the key MUST belong to iss (RFC 8725 §3.8). Don’t follow key URLs found in the token itself (§3.10).
- **All or nothing:** if any check fails, the JWT MUST be rejected (RFC 7519 §7.2).
- **Use a library:** jose, java-jwt, PyJWT or Microsoft.IdentityModel, for example. This isn’t code to write by hand.

**Example**

_Verifying a JWT with jose (JavaScript)_

```
import { createRemoteJWKSet, jwtVerify } from "jose";

const keys = createRemoteJWKSet(new URL("https://accounts.shop.example/jwks"));
const { payload } = await jwtVerify(token, keys, {
  algorithms: ["ES256"],
  typ: "at+jwt",
  issuer: "https://accounts.shop.example",
  audience: "https://api.shop.example",
});
```

**මෙය වැඩ කරන හැටි**

- **Key එක හොයනවා:** kid එක issuer ගේ JWKS එකෙන් key එකක් තෝරන ඉඟියක් (RFC 7515 §4.1.4).
- **Algorithm එක තමන්ම තෝරනවා:** පිළිගන්න alg values මොනවද කියලා තීරණය කරන්නේ API එක, හැම key එකක්ම පාවිච්චි කරන්නේ එකක් එක්ක විතරයි (RFC 8725 §3.1). Header එක කියන දේම කරන්නේ නැහැ (scenario “alg: none”).
- **Issuer ගේ keys විතරක් පාවිච්චි කරනවා:** key එක iss ට අයිති වෙන්නම ඕනේ (MUST) (RFC 8725 §3.8). Token එකේම තියෙන key URLs පස්සේ යන්න එපා (§3.10).
- **ඔක්කොම නැත්නම් මුකුත් නැහැ:** එක check එකක් හරි fail වුණොත් JWT එක ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST) (RFC 7519 §7.2).
- **Library එකක් පාවිච්චි කරන්න:** jose, java-jwt, PyJWT, Microsoft.IdentityModel වගේ. මේක අතින් ලියන code එකක් නෙවෙයි.

**උදාහරණය**

_jose (JavaScript) එකෙන් JWT එකක් verify කරනවා_

```
import { createRemoteJWKSet, jwtVerify } from "jose";

const keys = createRemoteJWKSet(new URL("https://accounts.shop.example/jwks"));
const { payload } = await jwtVerify(token, keys, {
  algorithms: ["ES256"],
  typ: "at+jwt",
  issuer: "https://accounts.shop.example",
  audience: "https://api.shop.example",
});
```

_Words to know:_ Key ID (kid), Signature verification · _Message:_ The public keys (a JWK Set)

---

### 6. Checking the claims · Claims check කරනවා

**Watch:** The signature is fine, so now the API reads what the token says, one claim at a time: “typ at+jwt ✓”, “iss ✓ · aud ✓”, “exp ✓ · 10 min left” and “scope orders:read ✓”. Then it answers with the orders.

**බලන්න:** Signature එක හරි, ඒ නිසා දැන් API එක token එකේ කියන දේ claim එකින් එක කියවනවා: “typ at+jwt ✓”, “iss ✓ · aud ✓”, “exp ✓ · තව විනාඩි 10” සහ “scope orders:read ✓”. ඊට පස්සේ orders එක්ක උත්තර දෙනවා.

#### Beginner

**In simple words**

A real stamp isn’t enough. The person at the door also checks: is this ticket from our office, for this door, and not out of date? And does it let you do what you’re asking?

**Like in real life**

A genuine train ticket still has to be for this train, today.

**සරලව කිව්වොත්**

ඇත්ත stamp එකක් තිබ්බට මදි. දොර ළඟ ඉන්න කෙනා තව බලනවා: මේ ticket එක අපේ office එකෙන්ද, මේ දොරටමද, කල් ඉකුත් වෙලා නැද්ද? ඔයා ඉල්ලන දේ කරන්න ඒකෙන් ඉඩ දෙනවද?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඇත්ත train ticket එකක් වුණත්, මේ train එකට, අද දවසට වෙන්න ඕනේ.

#### Advanced

**How it works**

- **A valid signature says who wrote it, not that it’s for you:** RFC 9068 §4 requires an API to check that typ is at+jwt (so an ID token can’t pass), iss matches exactly, aud names this API, and the time is before exp (a few minutes’ leeway is allowed).
- **No unsigned tokens:** alg: none MUST be rejected (RFC 9068 §4).
- **Then authorise:** scope says what the client may do; whether Ana may see this particular order is still the API’s decision.
- **Errors (RFC 6750 §3.1):** a failed check is 401 with invalid_token; too little scope is 403 with insufficient_scope.

**Example**

_The checks, claim by claim_

```
typ    at+jwt
       ✓ an access token
iss    https://accounts.shop.example
       ✓ the issuer I trust
aud    https://api.shop.example
       ✓ me
exp    1796638200 (10:10 UTC)
       ✓ later than now (10:00 UTC)
scope  orders:read
       ✓ enough for GET /orders
```

**මෙය වැඩ කරන හැටි**

- **වලංගු signature එකකින් කියන්නේ ඒක ලිව්වේ කවුද කියලා, ඒක ඔයාටයි කියලා නෙවෙයි:** RFC 9068 §4 අනුව API එකක් check කරන්න ඕනේ: typ එක at+jwt ද (එතකොට ID token එකකට යන්න බැහැ), iss හරියටම ගැළපෙනවද, aud එකේ මේ API එක තියෙනවද, වෙලාව exp එකට කලින්ද (විනාඩි කීපයක ඉඩක් දෙන්න පුළුවන්).
- **අත්සන් නොකරපු tokens එපා:** alg: none ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST) (RFC 9068 §4).
- **ඊට පස්සේ අවසරය බලනවා:** client එකට කරන්න පුළුවන් දේ scope එකෙන් කියනවා; Ana ට මේ order එකම බලන්න පුළුවන්ද කියන එක තාමත් API එකේ තීරණයක්.
- **Errors (RFC 6750 §3.1):** check එකක් fail වුණොත් invalid_token එක්ක 401; scope මදි නම් insufficient_scope එක්ක 403.

**උදාහරණය**

_Checks ටික, claim එකින් එක_

```
typ    at+jwt
       ✓ access token එකක්
iss    https://accounts.shop.example
       ✓ මම විශ්වාස කරන issuer
aud    https://api.shop.example
       ✓ මම
exp    1796638200 (10:10 UTC)
       ✓ දැන් වෙලාවට (10:00 UTC) පස්සේ
scope  orders:read
       ✓ GET /orders ට ඇති
```

_Words to know:_ Registered claims, Explicit typing (typ) · _Message:_ The header and the payload, decoded

---

## Living with it · ඒකත් එක්ක ජීවත් වෙනවා

### 7. Changing keys · Keys මාරු කරනවා

**Watch:** Shop Accounts makes a new key and publishes both (“keys: 2026-12 + 2027-01”). The next token is signed with the new one (“kid 2027-01”). The API doesn’t know that key (“kid 2027-01 · unknown”), so it fetches the keys again (“keys refreshed”) and accepts the token. A token signed with the old key still works too (“old key · still ✓”).

**බලන්න:** Shop Accounts අලුත් key එකක් හදලා දෙකම publish කරනවා (“keys: 2026-12 + 2027-01”). ඊළඟ token එක අලුත් එකෙන් අත්සන් කරනවා (“kid 2027-01”). API එක ඒ key එක දන්නේ නැහැ (“kid 2027-01 · දන්නේ නැහැ”), ඒ නිසා keys ආයෙත් ගන්නවා (“keys අලුත් කළා”), token එක පිළිගන්නවා. පරණ key එකෙන් අත්සන් කරපු token එකකුත් තාම වැඩ (“පරණ key · තාම ✓”).

#### Beginner

**In simple words**

Every so often the office gets a new stamp, in case someone copied the old one. For a little while both stamps are good, so nobody with an older ticket is turned away.

**Like in real life**

New banknotes come out, and the shops take the old ones for a while too.

**සරලව කිව්වොත්**

කවුරුහරි පරණ stamp එක copy කරලා නම් කියලා, office එක ඉඳලා හිටලා අලුත් stamp එකක් ගන්නවා. ටික කාලෙකට stamps දෙකම හොඳයි, ඒ නිසා පරණ ticket එකක් තියෙන කාවවත් ආපහු හරවන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් නෝට්ටු ආවම, කඩවල් ටික කාලෙකට පරණ ඒවත් ගන්නවා වගේ.

#### Advanced

**How it works**

- **The method (OpenID Connect Core §10.1.1):** add the new key to the JWKS, start signing with it, and show the change with kid. An API that meets an unknown kid fetches the JWKS again.
- **Keep the old public key:** it SHOULD stay published for a while, at least until the last token signed with it has expired.
- **Limit the refetching:** made-up kid values could make the API hammer Shop Accounts, so libraries wait between fetches.
- **In an emergency:** if the private key leaks, remove the key at once: every token it signed stops working, as soon as the APIs’ caches refresh.

**Example**

_A key change, hour by hour_

```
09:00  JWKS: [2026-12]
       signing with 2026-12
10:00  JWKS: [2026-12, 2027-01]
       publish the new key first
11:00  signing with 2027-01
11:10  the last 2026-12 token expires
12:00  JWKS: [2027-01]
       remove the old key
```

**මෙය වැඩ කරන හැටි**

- **ක්‍රමය (OpenID Connect Core §10.1.1):** අලුත් key එක JWKS එකට දානවා, ඒකෙන් අත්සන් කරන්න පටන් ගන්නවා, kid එකෙන් වෙනස පෙන්නනවා. නොදන්න kid එකක් දකින API එකක් JWKS එක ආයෙත් ගන්නවා.
- **පරණ public key එක තියාගන්න:** ටික කාලෙකට publish කරලා තියන්න ඕනේ (SHOULD), අඩුම ගානේ ඒකෙන් අත්සන් කරපු අන්තිම token එක expire වෙනකම්.
- **ආයෙ ආයෙ ගන්න එක සීමා කරන්න:** බොරු kid values නිසා API එක Shop Accounts ට දිගටම call කරන්න පුළුවන්, ඒ නිසා libraries එක පාරකින් පස්සේ ටිකක් ඉන්නවා.
- **හදිසියකදී:** private key එකක් leak වුණොත්, key එක එවෙලේම අයින් කරන්න: APIs වල caches අලුත් වුණ ගමන් ඒකෙන් අත්සන් කරපු හැම token එකක්ම නවතිනවා.

**උදාහරණය**

_Key මාරුවක්, පැයෙන් පැය_

```
09:00  JWKS: [2026-12]
       2026-12 එකෙන් අත්සන් කරනවා
10:00  JWKS: [2026-12, 2027-01]
       මුලින්ම අලුත් key එක publish කරනවා
11:00  2027-01 එකෙන් අත්සන් කරනවා
11:10  අන්තිම 2026-12 token එක expire වෙනවා
12:00  JWKS: [2027-01]
       පරණ key එක අයින් කරනවා
```

_Words to know:_ Key rotation · _Message:_ Both public keys

---

### 8. You can’t take it back · ආපහු ගන්න බැහැ

**Watch:** Ana signs out at Shop Accounts (“10:03 · signed out”). Price Tracker sends the same token again; it’s properly signed and not expired, so the API accepts it (“10:05 · still valid”). Only at ten past ten does it stop (“10:10 · expired”). One remedy: the API keeps a list of tokens to refuse (“denylist: jti 5f1c…”).

**බලන්න:** Ana Shop Accounts එකෙන් sign out වෙනවා (“10:03 · sign out වුණා”). Price Tracker එකම token එක ආයෙත් යවනවා; ඒක හරියට අත්සන් කරලා, expire වෙලත් නැහැ, ඒ නිසා API එක පිළිගන්නවා (“10:05 · තාම වලංගුයි”). ඒක නවතින්නේ දහයයි දහයට විතරයි (“10:10 · expire වුණා”). එක විසඳුමක්: ප්‍රතික්ෂේප කරන්න ඕන tokens වල list එකක් API එක තියාගන්නවා (“denylist: jti 5f1c…”).

#### Beginner

**In simple words**

Once a stamped ticket is out, the office can’t reach out and tear it up. It works until the time printed on it. So the office makes tickets that only last ten minutes, and you get a fresh one when you need it.

**Like in real life**

A day pass at the zoo works all day, even if you change your mind about going.

**සරලව කිව්වොත්**

Stamp එක ගහපු ticket එකක් එළියට ගියාම, office එකට ගිහින් ඒක ඉරන්න බැහැ. ඒකේ ගහලා තියෙන වෙලාව වෙනකම් ඒක වැඩ. ඒ නිසා office එක හදන්නේ විනාඩි දහයක් විතරක් වැඩ කරන tickets, ඔයාට ඕන වුණාම අලුත් එකක් ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Zoo එකේ day pass එකක් වගේ: ඔයා යන්නේ නැහැ කියලා හිතුවත් ඒක මුළු දවසම වැඩ.

#### Advanced

**How it works**

- **No call means no news:** the API never asks Shop Accounts, so it can’t learn that Ana signed out, changed her password or lost her rights.
- **Short lifetimes are the main answer:** servers SHOULD issue short-lived tokens (OAuth 2.1 §7.1.3.5), with a refresh token to get new ones (its own module).
- **A denylist:** a list of jti values, kept only until each token’s exp, gives instant revocation, but brings back a lookup on every request.
- **Or don’t use a JWT:** if you need instant sign-out and have one server, a session cookie or an opaque token is simpler. JWTs pay off when many services check tokens on their own.

**Example**

_A sign-out the API never hears about_

```
10:00  token issued, exp 10:10
10:03  Ana signs out at Shop Accounts
10:05  GET /orders → 200
       (nothing told the API)
10:10  GET /orders → 401
       invalid_token (expired)
```

**මෙය වැඩ කරන හැටි**

- **Call එකක් නැහැ කියන්නේ ආරංචියක් නැහැ:** API එක කවදාවත් Shop Accounts ගෙන් අහන්නේ නැහැ, ඒ නිසා Ana sign out වුණාද, password එක මාරු කළාද, අයිතිවාසිකම් නැති වුණාද කියලා ඒකට දැනගන්න බැහැ.
- **ප්‍රධාන විසඳුම කෙටි ආයු කාලය:** servers කෙටි කාලෙකට වලංගු tokens දෙන්න ඕනේ (SHOULD) (OAuth 2.1 §7.1.3.5), අලුත් ඒවා ගන්න refresh token එකක් එක්ක (ඒකටම module එකක්).
- **Denylist එකක්:** jti values වල list එකක්, හැම token එකකම exp එක වෙනකම් විතරක් තියාගෙන, එවෙලේම revoke කරන්න පුළුවන්, හැබැයි හැම request එකකටම lookup එකක් ආයෙත් එනවා.
- **නැත්නම් JWT එකක් පාවිච්චි කරන්න එපා:** එවෙලේම sign out වෙන්න ඕනේ නම්, තියෙන්නේ එක server එකක් නම්, session cookie එකක් නැත්නම් opaque token එකක් ලේසියි. JWTs වලින් වාසි වෙන්නේ services ගොඩක් තනියම tokens check කරනවා නම්.

**උදාහරණය**

_API එකට කවදාවත් ආරංචි නොවෙන sign-out එකක්_

```
10:00  token එක දුන්නා, exp 10:10
10:03  Ana Shop Accounts එකෙන් sign out වෙනවා
10:05  GET /orders → 200
       (API එකට කවුරුත් කිව්වේ නැහැ)
10:10  GET /orders → 401
       invalid_token (expire වුණා)
```

_Words to know:_ Token revocation, Denylist, Stateless · _Message:_ 401: the token expired

---

## Scenarios

## Scenario: alg: none · alg: none

A careless API lets the token choose how it’s checked. An attacker’s token says “don’t check me”, and gets in.

පරිස්සමක් නැති API එකක් check කරන විදිහ token එකට තෝරන්න දෙනවා. Attacker ගේ token එකේ “මාව check කරන්න එපා” කියලා තියෙනවා, ඒක ඇතුළට යනවා.

### 1. The token that checks itself · තමන්වම check කරගන්න token එක

**Watch:** This version of the Orders API reads alg from the token and does what it says. An attacker writes their own token: a header with “alg: none”, a payload that says “sub 24400320 · orders:write”, and a signature that’s “empty”. The API skips the check and lets them cancel an order (“no check · 200 OK”).

**බලන්න:** Orders API එකේ මේ version එක token එකෙන් alg කියවලා ඒක කියන දේ කරනවා. Attacker කෙනෙක් තමන්ගේම token එකක් ලියනවා: “alg: none” තියෙන header එකක්, “sub 24400320 · orders:write” කියන payload එකක්, “හිස්” signature එකක්. API එක check එක මඟ ඇරලා එයාට order එකක් cancel කරන්න දෙනවා (“check නැහැ · 200 OK”).

#### Beginner

**In simple words**

The ticket says “please don’t look at my stamp”, and the person at the door didn’t look.

**Like in real life**

A visitor’s badge that says “no need to check me”.

**සරලව කිව්වොත්**

Ticket එකේ තියෙනවා “කරුණාකරලා මගේ stamp එක බලන්න එපා” කියලා, දොර ළඟ හිටපු කෙනා බැලුවේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“මාව check කරන්න ඕනේ නැහැ” කියලා ලියපු visitor badge එකක් වගේ.

#### Advanced

**How it works**

- **The header is written by whoever made the token:** it can’t be trusted to choose the check.
- **The rules:** implementations MUST NOT accept unsigned tokens by default (RFC 7518 §3.6), and an API MUST reject an access token with alg: none (RFC 9068 §4).
- **A relative (RFC 8725 §2.1):** changing RS256 to HS256, so that the public key gets used as the secret.
- **One fix covers both (§3.1):** the API lists the algorithms it accepts, and each key works with exactly one.

**Example**

_Who chooses the check?_

```
// Wrong: the token's own header chooses the check
if (header.alg === "none") return payload;

// Right: the API chooses
await jwtVerify(token, keys, { algorithms: ["ES256"] });
```

**මෙය වැඩ කරන හැටි**

- **Header එක ලියන්නේ token එක හදපු කෙනා:** ඒ නිසා check කරන විදිහ තෝරන්න ඒක විශ්වාස කරන්න බැහැ.
- **නීති:** implementations අත්සන් නොකරපු tokens default විදිහට පිළිගන්නම බැහැ (MUST NOT) (RFC 7518 §3.6), alg: none තියෙන access token එකක් API එක ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST) (RFC 9068 §4).
- **මේ වගේම තව එකක් (RFC 8725 §2.1):** RS256 කියන එක HS256 කරනවා, එතකොට public key එක secret එක විදිහට පාවිච්චි වෙනවා.
- **එක විසඳුමකින් දෙකම හරි (§3.1):** පිළිගන්න algorithms API එක list කරනවා, හැම key එකක්ම වැඩ කරන්නේ එකක් එක්ක විතරයි.

**උදාහරණය**

_Check කරන විදිහ තෝරන්නේ කවුද?_

```
// Wrong: the token's own header chooses the check
if (header.alg === "none") return payload;

// Right: the API chooses
await jwtVerify(token, keys, { algorithms: ["ES256"] });
```

_Words to know:_ Header, Signature verification · _Message:_ Cancel an order, with a token nobody signed

---

## Scenario: A guessable secret · අනුමාන කරන්න පුළුවන් secret එකක්

The shop signs tokens with a short shared secret. An attacker guesses it at home, and signs a token as Ana.

කඩේ tokens අත්සන් කරන්නේ කෙටි shared secret එකකින්. Attacker කෙනෙක් ගෙදර ඉඳන් ඒක අනුමාන කරලා Ana විදිහට token එකක් අත්සන් කරනවා.

### 1. Cracked at home · ගෙදර ඉඳන් හොයාගන්නවා

**Watch:** This version of the shop signs with HS256 and a short secret. The attacker is an ordinary customer with a real token of their own. At home, without calling anyone, they try secrets until one makes the same signature (“secret found: shop2026”). They sign a token as Ana (“sub 24400320”, “signature ✓”), and the API accepts it (“can’t tell · 200 OK”).

**බලන්න:** කඩේ මේ version එක අත්සන් කරන්නේ HS256 සහ කෙටි secret එකකින්. Attacker කියන්නේ තමන්ගේම ඇත්ත token එකක් තියෙන සාමාන්‍ය customer කෙනෙක්. එයා ගෙදර ඉඳන්, කාටවත් call කරන්නේ නැතුව, එකම signature එක හැදෙනකම් secrets try කරනවා (“secret හම්බවුණා: shop2026”). එයා Ana විදිහට token එකක් අත්සන් කරනවා (“sub 24400320”, “signature ✓”), API එක ඒක පිළිගන්නවා (“වෙනස පේන්නේ නැහැ · 200 OK”).

#### Beginner

**In simple words**

The office’s stamp was a potato with a star cut into it. Someone at home looked at their own ticket and carved the same potato.

**Like in real life**

A lock you can take home and try every combination on.

**සරලව කිව්වොත්**

Office එකේ stamp එක තරුවක් කපපු අල ගෙඩියක්. ගෙදර හිටපු කෙනෙක් තමන්ගේ ticket එක දිහා බලලා ඒ වගේම අල ගෙඩියක් කපාගත්තා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර අරන් ගිහින් හැම අංකයක්ම try කරන්න පුළුවන් ඉබ්බෙක් වගේ.

#### Advanced

**How it works**

- **One token is enough to test guesses against:** it happens offline, with no rate limit and nothing in the logs (RFC 8725 §2.2).
- **Use a real key:** passwords a person can remember MUST NOT be used as an HS256 key (§3.5). It MUST be at least 256 bits (RFC 7518 §3.2), from a random generator.
- **Or use a key pair:** then there’s no shared secret to guess.
- **If a secret leaks:** change it: every token signed with the old one becomes worthless.

**Example**

_A weak secret, and a strong one_

```
// Wrong: a person could think of it, so a computer can guess it
const secret = "shop2026";

// Right: 256 random bits
const secret = crypto.randomBytes(32);
```

**මෙය වැඩ කරන හැටි**

- **අනුමාන test කරන්න එක token එකක් ඇති:** offline, rate limit එකක් නැතුව, logs වල මුකුත් නැතුව (RFC 8725 §2.2).
- **ඇත්ත key එකක් පාවිච්චි කරන්න:** මිනිහෙක්ට මතක තියාගන්න පුළුවන් passwords HS256 key එකක් විදිහට පාවිච්චි කරන්නම බැහැ (MUST NOT) (§3.5). ඒක random generator එකකින් ගත්තු, අඩුම ගානේ bits 256 ක් වෙන්න ඕනේ (MUST) (RFC 7518 §3.2).
- **නැත්නම් key pair එකක් පාවිච්චි කරන්න:** එතකොට අනුමාන කරන්න shared secret එකක් නැහැ.
- **Secret එකක් leak වුණොත්:** ඒක මාරු කරන්න: පරණ එකෙන් අත්සන් කරපු හැම token එකක්ම වැඩක් නැති වෙනවා.

**උදාහරණය**

_දුර්වල secret එකකුයි, ශක්තිමත් එකකුයි_

```
// Wrong: a person could think of it, so a computer can guess it
const secret = "shop2026";

// Right: 256 random bits
const secret = crypto.randomBytes(32);
```

_Words to know:_ Shared secret (HS256), Public key · _Message:_ GET /orders, with a forged token

---

## Parts of the scene

### Price Tracker server (tracker)

|                   | English                                                                                                                                           | සිංහල                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | OAuth client                                                                                                                                      | OAuth client                                                                                                                      |
| Simple summary    | The helper that carries the ticket.                                                                                                               | Ticket එක අරන් යන උදව්කාරයා.                                                                                                        |
| Like in real life | Like a friend who takes your train ticket to the gate for you.                                                                                    | ඔයාගේ train ticket එක ඔයා වෙනුවෙන් gate එකට ගෙනියන යාළුවෙක් වගේ.                                                                       |
| What it does      | Gets a ticket from the office; Shows it at the door                                                                                               | Office එකෙන් ticket එකක් ගන්නවා; ඒක දොර ළඟ පෙන්නනවා                                                                                   |
| Talks to          | Shop Accounts; Orders API                                                                                                                         | Shop Accounts; Orders API                                                                                                         |
| Technical summary | The OAuth client: gets the token, sends it as a Bearer token, and treats it as opaque.                                                            | OAuth client එක: token එක අරගෙන, Bearer token එකක් විදිහට යවනවා, ඇතුළ බලන්නේ නැහැ.                                                     |
| How it works      | It gets an access token from /token, keeps it on the server, and adds it to each call in the Authorization header. It doesn’t read what’s inside. | ඒක /token එකෙන් access token එකක් අරගෙන, server එකේ තියාගෙන, හැම call එකකම Authorization header එකට දානවා. ඇතුළේ තියෙන දේ කියවන්නේ නැහැ. |
| Responsibilities  | Get tokens; Send them to the right API; Keep them safe                                                                                            | Tokens ගන්නවා; හරි API එකට යවනවා; ආරක්ෂිතව තියාගන්නවා                                                                                   |
| Inputs            | Access tokens                                                                                                                                     | Access tokens                                                                                                                     |
| Outputs           | API calls with a Bearer token                                                                                                                     | Bearer token එකක් එක්ක API calls                                                                                                    |
| Examples          | Authorization: Bearer eyJ0eXAi…                                                                                                                   | Authorization: Bearer eyJ0eXAi…                                                                                                   |
| Advantages        | Works the same with a JWT or an opaque token                                                                                                      | JWT එකක් වුණත් opaque token එකක් වුණත් එකම විදිහට වැඩ                                                                                     |
| Limitations       | Whoever steals its token can use it until it expires                                                                                              | ඒකේ token එක හොරකම් කරන කෙනෙක්ට expire වෙනකම් පාවිච්චි කරන්න පුළුවන්                                                                        |
| Technologies      | Any HTTP client                                                                                                                                   |                                                                                                                                   |

### Shop Accounts (accounts)

|                   | English                                                                                                                                                                             | සිංහල                                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Issuer                                                                                                                                                                              | Issuer                                                                                                                                                          |
| Simple summary    | The office that writes and stamps tickets.                                                                                                                                          | Tickets ලියලා stamp ගහන office එක.                                                                                                                               |
| Like in real life | Like a ticket office with its own special stamp.                                                                                                                                    | තමන්ගේම විශේෂ stamp එකක් තියෙන ticket office එකක් වගේ.                                                                                                               |
| What it does      | Writes the ticket; Stamps it; Shows everyone what its stamp looks like                                                                                                              | Ticket එක ලියනවා; Stamp එක ගහනවා; තමන්ගේ stamp එක මොන වගේද කියලා හැමෝටම පෙන්නනවා                                                                                    |
| Talks to          | Price Tracker server; Orders API                                                                                                                                                    | Price Tracker server; Orders API                                                                                                                                |
| Technical summary | The issuer: holds the private key, signs JWTs and publishes the public keys.                                                                                                        | Issuer: private key එක තියාගෙන, JWTs අත්සන් කරලා, public keys publish කරනවා.                                                                                       |
| How it works      | It writes the header and the claims, signs them with its private key, and publishes the matching public key at its jwks_uri. Once a token is issued, it isn’t asked about it again. | ඒක header එකයි claims ටයි ලියලා, private key එකෙන් අත්සන් කරලා, ගැළපෙන public key එක jwks_uri එකේ publish කරනවා. Token එකක් දුන්නට පස්සේ ඒ ගැන ආයෙත් කවුරුත් ඒකෙන් අහන්නේ නැහැ. |
| Responsibilities  | Protect the private key; Issue short-lived tokens; Publish the public keys; Change keys from time to time                                                                           | Private key එක ආරක්ෂා කරනවා; කෙටි කාලෙකට වලංගු tokens දෙනවා; Public keys publish කරනවා; ඉඳලා හිටලා keys මාරු කරනවා                                                   |
| Inputs            | Token requests; Introspection requests (opaque tokens)                                                                                                                              | Token requests; Introspection requests (opaque tokens)                                                                                                          |
| Outputs           | Signed JWTs; A JWK Set                                                                                                                                                              | Signed JWTs; JWK Set එකක්                                                                                                                                        |
| Examples          | private key · never leaves; keys: 2026-12 + 2027-01                                                                                                                                 | private key · එළියට යන්නේ නැහැ; keys: 2026-12 + 2027-01                                                                                                           |
| Advantages        | APIs don’t have to call it for every request                                                                                                                                        | හැම request එකකටම APIs ඒකට call කරන්න ඕනේ නැහැ                                                                                                                   |
| Limitations       | Can’t take back a JWT it has issued                                                                                                                                                 | දීපු JWT එකක් ආපහු ගන්න බැහැ                                                                                                                                         |
| Technologies      | Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito                                                                                                                           |                                                                                                                                                                 |

### Orders API (api)

|                   | English                                                                                                                                                                   | සිංහල                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Resource server                                                                                                                                                           | Resource server                                                                                                                                                    |
| Simple summary    | The door where tickets are checked.                                                                                                                                       | Tickets check කරන දොර.                                                                                                                                             |
| Like in real life | Like a ticket inspector who knows the office’s stamp by heart.                                                                                                            | Office එකේ stamp එක කටපාඩම් ticket inspector කෙනෙක් වගේ.                                                                                                             |
| What it does      | Checks the stamp; Reads the ticket; Says yes or no                                                                                                                        | Stamp එක check කරනවා; Ticket එක කියවනවා; ඔව් නැත්නම් නැහැ කියනවා                                                                                                        |
| Talks to          | Price Tracker server; Shop Accounts                                                                                                                                       | Price Tracker server; Shop Accounts                                                                                                                                |
| Technical summary | The resource server: verifies the signature and the claims on every request.                                                                                              | Resource server එක: හැම request එකකදීම signature එකයි claims ටයි verify කරනවා.                                                                                        |
| How it works      | It keeps the issuer’s public keys in memory, picks one by kid, checks the signature with an algorithm it has chosen itself, and then checks typ, iss, aud, exp and scope. | ඒක issuer ගේ public keys memory එකේ තියාගෙන, kid එකෙන් එකක් තෝරලා, තමන්ම තෝරපු algorithm එකකින් signature එක check කරලා, ඊට පස්සේ typ, iss, aud, exp සහ scope check කරනවා. |
| Responsibilities  | Verify every token; Accept only the algorithms it lists; Refuse tokens meant for someone else                                                                             | හැම token එකක්ම verify කරනවා; තමන් list කරපු algorithms විතරක් පිළිගන්නවා; වෙන කෙනෙක්ට හදපු tokens ප්‍රතික්ෂේප කරනවා                                                            |
| Inputs            | Requests with a JWT; The issuer’s public keys                                                                                                                             | JWT එකක් එක්ක requests; Issuer ගේ public keys                                                                                                                        |
| Outputs           | Orders; 401 and 403 errors                                                                                                                                                | Orders; 401 සහ 403 errors                                                                                                                                          |
| Examples          | kid 2026-12 · signature ✓; 401 · invalid_token                                                                                                                            | kid 2026-12 · signature ✓; 401 · invalid_token                                                                                                                     |
| Advantages        | No network call per request; Works even if Shop Accounts is down                                                                                                          | හැම request එකකටම network call එකක් නැහැ; Shop Accounts down වුණත් වැඩ                                                                                                |
| Limitations       | Doesn’t hear about sign-outs                                                                                                                                              | Sign-outs ගැන ආරංචි වෙන්නේ නැහැ                                                                                                                                      |
| Technologies      | jose (JavaScript), java-jwt, Spring Security, PyJWT, Microsoft.IdentityModel (.NET)                                                                                       |                                                                                                                                                                    |

### Header (header)

|                   | English                                                                                                                                                              | සිංහල                                                                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Part 1 of the token                                                                                                                                                  | Token එකේ 1 වෙනි කොටස                                                                                                                               |
| Simple summary    | The piece that says what kind of stamp this is.                                                                                                                      | මොන වගේ stamp එකක්ද කියලා කියන කෑල්ල.                                                                                                                  |
| Like in real life | Like the label on a parcel that says how it was sealed.                                                                                                              | Parcel එකක් සීල් කරපු විදිහ කියන label එක වගේ.                                                                                                            |
| What it does      | Says which stamp was used                                                                                                                                            | මොන stamp එකද පාවිච්චි කළේ කියලා කියනවා                                                                                                                 |
| Talks to          | Payload                                                                                                                                                              | Payload                                                                                                                                            |
| Technical summary | A JSON object with alg, kid and typ, base64url-encoded. The signature covers it, but it’s read before that’s checked.                                                | alg, kid සහ typ තියෙන, base64url කරපු JSON object එකක්. Signature එකෙන් ආවරණය වෙනවා, හැබැයි ඒක check කරන්න කලින් කියවනවා.                                   |
| How it works      | The API reads kid to find the right key and typ to see what kind of token it is. It compares alg with the algorithms it allows, and never lets it choose on its own. | API එක හරි key එක හොයන්න kid එකයි, මොන වගේ token එකක්ද බලන්න typ එකයි කියවනවා. alg එක තමන් ඉඩ දෙන algorithms එක්ක සසඳනවා, කවදාවත් ඒකට තනියම තෝරන්න දෙන්නේ නැහැ. |
| Responsibilities  | Name the algorithm (alg); Name the key (kid); Name the type (typ)                                                                                                    | Algorithm එක කියනවා (alg); Key එක කියනවා (kid); වර්ගය කියනවා (typ)                                                                                     |
| Inputs            | The issuer’s choices                                                                                                                                                 | Issuer ගේ තේරීම්                                                                                                                                     |
| Outputs           | Hints for the API                                                                                                                                                    | API එකට ඉඟි                                                                                                                                         |
| Examples          | {"typ":"at+jwt","alg":"ES256","kid":"2026-12"}                                                                                                                       | {"typ":"at+jwt","alg":"ES256","kid":"2026-12"}                                                                                                     |
| Advantages        | Lets keys and algorithms change over time                                                                                                                            | කාලයත් එක්ක keys සහ algorithms වෙනස් කරන්න පුළුවන්                                                                                                        |
| Limitations       | Anyone can write one, so it can’t be trusted until it’s checked                                                                                                      | ඕනම කෙනෙක්ට එකක් ලියන්න පුළුවන්, ඒ නිසා check කරනකම් විශ්වාස කරන්න බැහැ                                                                                        |
| Technologies      | JOSE header (RFC 7515)                                                                                                                                               |                                                                                                                                                    |

### Payload (payload)

|                   | English                                                                                                                                                        | සිංහල                                                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Part 2 of the token                                                                                                                                            | Token එකේ 2 වෙනි කොටස                                                                                                                                            |
| Simple summary    | The piece that says who you are and what you may do.                                                                                                           | ඔයා කවුද, ඔයාට මොනවා කරන්න පුළුවන්ද කියලා කියන කෑල්ල.                                                                                                                   |
| Like in real life | Like the writing on a postcard: anyone can read it.                                                                                                            | Postcard එකක අකුරු වගේ: ඕනම කෙනෙක්ට කියවන්න පුළුවන්.                                                                                                                    |
| What it does      | Says who the ticket is for; Says what it allows, and until when                                                                                                | Ticket එක කාටද කියලා කියනවා; මොනවට ඉඩ දෙනවද, කවදා වෙනකම්ද කියලා කියනවා                                                                                               |
| Talks to          | Header; Signature                                                                                                                                              | Header; Signature                                                                                                                                               |
| Technical summary | The claims, as a JSON object, base64url-encoded: readable by anyone.                                                                                           | JSON object එකක් විදිහට, base64url කරපු claims: ඕනම කෙනෙක්ට කියවන්න පුළුවන්.                                                                                              |
| How it works      | Each claim is a name and a value. Some names are registered (iss, sub, aud, exp, iat, jti); others belong to a profile or an app, such as scope and client_id. | හැම claim එකක්ම නමක් සහ value එකක්. සමහර නම් register කරලා තියෙනවා (iss, sub, aud, exp, iat, jti); අනිත් ඒවා profile එකකට නැත්නම් app එකකට අයිතියි, scope සහ client_id වගේ. |
| Responsibilities  | Say who it’s about (sub); Say who it’s for (aud); Say when it ends (exp)                                                                                       | කා ගැනද කියනවා (sub); කාටද කියනවා (aud); ඉවර වෙන්නේ කවදද කියනවා (exp)                                                                                               |
| Inputs            | What the issuer knows                                                                                                                                          | Issuer දන්න දේ                                                                                                                                                   |
| Outputs           | Claims for the API                                                                                                                                             | API එකට claims                                                                                                                                                  |
| Examples          | sub 24400320 · orders:read                                                                                                                                     | sub 24400320 · orders:read                                                                                                                                      |
| Advantages        | The API needs no lookup to know who and what                                                                                                                   | කවුද, මොනවද කියලා දැනගන්න API එකට lookup එකක් ඕනේ නැහැ                                                                                                              |
| Limitations       | Not secret; Can be out of date before it expires                                                                                                               | රහසක් නෙවෙයි; Expire වෙන්න කලින් පරණ වෙන්න පුළුවන්                                                                                                                       |
| Technologies      | JWT claims set (RFC 7519)                                                                                                                                      |                                                                                                                                                                 |

### Signature (signature)

|                   | English                                                                                                                             | සිංහල                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Part 3 of the token                                                                                                                 | Token එකේ 3 වෙනි කොටස                                                                                                      |
| Simple summary    | The stamp that shows the ticket is real.                                                                                            | Ticket එක ඇත්ත කියලා පෙන්නන stamp එක.                                                                                        |
| Like in real life | Like a wax seal that breaks if anyone changes the letter.                                                                           | ලියුම වෙනස් කළොත් කැඩෙන ඉටි මුද්‍රාවක් වගේ.                                                                                       |
| What it does      | Shows who wrote the ticket; Shows nobody changed it                                                                                 | Ticket එක ලිව්වේ කවුද කියලා පෙන්නනවා; කවුරුත් ඒක වෙනස් කළේ නැහැ කියලා පෙන්නනවා                                                       |
| Talks to          | Payload                                                                                                                             | Payload                                                                                                                   |
| Technical summary | Proof that the issuer wrote the first two parts and nobody changed them since.                                                      | මුල් කොටස් දෙක ලිව්වේ issuer, ඊට පස්සේ කවුරුත් වෙනස් කළේ නැහැ කියන එකට සාක්ෂිය.                                                        |
| How it works      | It’s computed over the encoded header and payload with the issuer’s key. Change one character of either, and it no longer verifies. | Encode කරපු header එකයි payload එකයි උඩ, issuer ගේ key එකෙන් ඒක හදනවා. දෙකෙන් එකක එක අකුරක් වෙනස් කළොත්, ඒක තවත් verify වෙන්නේ නැහැ. |
| Responsibilities  | Prove who issued it; Prove it wasn’t changed                                                                                        | දුන්නේ කවුද කියලා ඔප්පු කරනවා; වෙනස් කරලා නැහැ කියලා ඔප්පු කරනවා                                                                    |
| Inputs            | The header and the payload; A private key (or a shared secret)                                                                      | Header එකයි payload එකයි; Private key එකක් (නැත්නම් shared secret එකක්)                                                         |
| Outputs           | 64 bytes, for ES256                                                                                                                 | ES256 වලට bytes 64 ක්                                                                                                      |
| Examples          | signed: ES256; doesn’t match ✗                                                                                                      | අත්සන් කළා: ES256; ගැළපෙන්නේ නැහැ ✗                                                                                          |
| Advantages        | Can be checked without asking the issuer                                                                                            | Issuer ගෙන් අහන්නේ නැතුව check කරන්න පුළුවන්                                                                                     |
| Limitations       | Doesn’t hide the content; Doesn’t stop a copied token being used                                                                    | ඇතුළේ තියෙන දේ හංගන්නේ නැහැ; Copy කරපු token එකක් පාවිච්චි කරන එක නවත්තන්නේ නැහැ                                                    |
| Technologies      | ES256, RS256, HS256                                                                                                                 |                                                                                                                           |

### Attacker (attacker)

|                   | English                                                                                                                  | සිංහල                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Attacker                                                                                                                 | Attacker                                                                                                                       |
| Simple summary    | Someone trying to get in with a made-up ticket.                                                                          | බොරුවට හදපු ticket එකකින් ඇතුළට යන්න හදන කෙනෙක්.                                                                                      |
| Like in real life | Like a person drawing their own train ticket at home.                                                                    | ගෙදර ඉඳන් තමන්ගේම train ticket එකක් අඳින කෙනෙක් වගේ.                                                                                |
| What it does      | Makes up tickets; Hopes nobody checks them properly                                                                      | බොරු tickets හදනවා; කවුරුත් හරියට check කරන්නේ නැහැ කියලා බලාපොරොත්තු වෙනවා                                                             |
| Talks to          | Orders API                                                                                                               | Orders API                                                                                                                     |
| Technical summary | Forges tokens, using a careless check or a weak secret.                                                                  | පරිස්සමක් නැති check එකකින් නැත්නම් දුර්වල secret එකකින් බොරු tokens හදනවා.                                                                 |
| How it works      | It knows the format, which is public, and only needs the API to skip the signature check, or the secret to be guessable. | Format එක public නිසා ඒක දන්නවා. ඕනේ වෙන්නේ API එක signature check එක මඟ අරින එක, නැත්නම් secret එක අනුමාන කරන්න පුළුවන් එකක් වෙන එක විතරයි. |
| Responsibilities  | Write tokens that look right                                                                                             | හරි වගේ පේන tokens ලියනවා                                                                                                        |
| Inputs            | The public JWT format; A real token of its own                                                                           | Public JWT format එක; තමන්ගේම ඇත්ත token එකක්                                                                                     |
| Outputs           | Forged tokens                                                                                                            | බොරු tokens                                                                                                                     |
| Examples          | alg: none; secret found: shop2026                                                                                        | alg: none; secret හම්බවුණා: shop2026                                                                                             |
| Advantages        | None: it’s here to show what the checks stop                                                                             | කිසිවක් නැහැ: checks නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ                                                                                   |
| Limitations       | Gets nowhere against a proper check and a strong key                                                                     | හරි check එකකුයි ශක්තිමත් key එකකුයි තියෙනවා නම් මුකුත් කරන්න බැහැ                                                                           |
| Technologies      | Anything that can send HTTP requests                                                                                     |                                                                                                                                |

## Words to know

| Term                   | English                                                                         | සිංහල                                                                                |
| ---------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| JWT                    | JSON Web Token: a compact, signed token that carries facts (claims) as JSON.    | JSON Web Token: විස්තර (claims) JSON විදිහට අරන් එන, අත්සන් කරපු කෙටි token එකක්.             |
| Opaque token           | A token that’s only a random reference; its issuer must be asked what it means. | Random reference එකක් විතරක් වෙන token එකක්; තේරුම දැනගන්න ඒක දීපු කෙනාගෙන් අහන්න ඕනේ.        |
| Token introspection    | Asking the authorization server whether a token is good and what it allows.     | Token එකක් හොඳද, මොනවට ඉඩ දෙනවද කියලා authorization server එකෙන් අහන එක.               |
| Header                 | A JWT’s first part: how it’s signed (alg), with which key (kid), and its type.  | JWT එකක පළවෙනි කොටස: අත්සන් කරපු විදිහ (alg), මොන key එකෙන්ද (kid), සහ වර්ගය.               |
| Payload                | A JWT’s second part: its claims, readable by anyone.                            | JWT එකක දෙවෙනි කොටස: ඕනම කෙනෙක්ට කියවන්න පුළුවන් claims.                                   |
| Signature              | A JWT’s third part: proof of who wrote it and that nobody changed it.           | JWT එකක තුන්වෙනි කොටස: ලිව්වේ කවුද, කවුරුත් වෙනස් කළේ නැහැ කියන එකට සාක්ෂිය.                     |
| Base64url              | A way to write any data with letters, digits, - and _, safe in URLs.            | අකුරු, ඉලක්කම්, - සහ _ වලින් ඕනම data එකක් ලියන, URLs වල ප්‍රශ්නයක් නැති විදිහක්.                  |
| Encoding               | Writing data in another form that anyone can turn back. It hides nothing.       | ඕනම කෙනෙක්ට ආපහු හරවන්න පුළුවන් වෙන විදිහකට data ලියන එක. ඒකෙන් මුකුත් හංගන්නේ නැහැ.              |
| Encryption             | Hiding data so that only someone with the right key can read it.                | හරි key එක තියෙන කෙනෙක්ට විතරක් කියවන්න පුළුවන් වෙන්න data හංගන එක.                            |
| Private key            | The half of a key pair that signs. Only its owner has it.                       | Key pair එකක අත්සන් කරන භාගය. ඒක තියෙන්නේ අයිතිකාරයා ළඟ විතරයි.                             |
| Public key             | The half of a key pair that checks signatures. Anyone may have it.              | Key pair එකක signatures check කරන භාගය. ඕනම කෙනෙක්ට තියාගන්න පුළුවන්.                     |
| Shared secret (HS256)  | One key that both signs and checks, so whoever can check can also forge.        | අත්සන් කරන්නත් check කරන්නත් එකම key එක, ඒ නිසා check කරන්න පුළුවන් කෙනෙක්ට බොරු ඒවාත් හදන්න පුළුවන්. |
| Key ID (kid)           | A name in the header for the key that signed the token.                         | Token එක අත්සන් කරපු key එකට header එකේ තියෙන නම.                                       |
| Signature verification | Checking that a signature fits the token’s text and the issuer’s key.           | Signature එකක් token එකේ text එකටයි issuer ගේ key එකටයි ගැළපෙනවද කියලා check කරන එක.    |
| Registered claims      | Claim names the JWT standard defines: iss, sub, aud, exp, nbf, iat and jti.     | JWT standard එකේ තියෙන claim නම්: iss, sub, aud, exp, nbf, iat සහ jti.                |
| Explicit typing (typ)  | Saying what kind of JWT this is, so that one kind can’t pass for another.       | මේ මොන වර්ගයේ JWT එකක්ද කියලා කියන එක, එතකොට එක වර්ගයකට තව එකක් වෙන්න බැහැ.                |
| Key rotation           | Changing the signing key regularly, with both keys accepted for a while.        | අත්සන් කරන key එක නිතර මාරු කරන එක, ටික කාලෙකට දෙකම පිළිගන්නවා.                             |
| Token revocation       | Making a token stop working before it expires.                                  | Token එකක් expire වෙන්න කලින් නවත්තන එක.                                                 |
| Denylist               | A list of tokens to refuse even though they haven’t expired.                    | Expire වෙලා නැති වුණත් ප්‍රතික්ෂේප කරන්න ඕන tokens වල list එකක්.                            |
| Stateless              | Needing nothing stored between requests: the token brings everything.           | Requests අතර මුකුත් තියාගන්න ඕනේ නැති එක: token එක ඔක්කොම අරන් එනවා.                        |

## Message captions

| Message        | English                                      | සිංහල                                              |
| -------------- | -------------------------------------------- | ------------------------------------------------- |
| opaque-call    | GET /orders, with an opaque token            | GET /orders, opaque token එකක් එක්ක                 |
| introspect     | POST /introspect: what does this token mean? | POST /introspect: මේ token එකෙන් කියන්නේ මොකක්ද?      |
| introspect-200 | It’s Ana’s, and it may read orders           | ඒක Ana ගේ, orders කියවන්න පුළුවන්                      |
| orders-200     | The orders                                   | Orders ටික                                         |
| jwt-call       | GET /orders, with a JWT                      | GET /orders, JWT එකක් එක්ක                          |
| token-issued   | The new access token, a JWT                  | අලුත් access token එක, JWT එකක්                      |
| decoded        | The header and the payload, decoded          | Header එකයි payload එකයි, decode කරලා               |
| signing-input  | The text that gets signed                    | අත්සන් කරන text එක                                  |
| jwks-request   | GET the public keys                          | Public keys GET කරනවා                             |
| jwks-response  | The public keys (a JWK Set)                  | Public keys (JWK Set එකක්)                         |
| edited-call    | GET /orders, with an edited JWT              | GET /orders, වෙනස් කරපු JWT එකක් එක්ක                 |
| 401-invalid    | 401: the signature doesn’t match             | 401: signature එක ගැළපෙන්නේ නැහැ                   |
| token-new-key  | A token signed with the new key              | අලුත් key එකෙන් අත්සන් කරපු token එකක්                   |
| new-key-call   | GET /orders, with a token from the new key   | GET /orders, අලුත් key එකේ token එකක් එක්ක            |
| jwks-two       | Both public keys                             | Public keys දෙකම                                  |
| 401-expired    | 401: the token expired                       | 401: token එක expire වුණා                          |
| none-call      | Cancel an order, with a token nobody signed  | කවුරුත් අත්සන් නොකරපු token එකකින් order එකක් cancel කරනවා |
| cancelled-200  | Order 1042 is cancelled                      | Order 1042 cancel වුණා                             |
| forged-call    | GET /orders, with a forged token             | GET /orders, බොරු token එකක් එක්ක                    |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                     | සිංහල                         |
| ------------- | --------------------------- | ---------------------------- |
| opaque        | token: 8xLOxBtZp8 · ?       | token: 8xLOxBtZp8 · ?        |
| asks          | asks on every call          | හැම call එකකම අහනවා          |
| checked-here  | checked here · no call      | මෙතනම බැලුවා · call නැහැ      |
| header        | alg ES256 · kid 2026-12     | alg ES256 · kid 2026-12      |
| payload       | sub 24400320 · orders:read  | sub 24400320 · orders:read   |
| signature     | 64 bytes of proof           | bytes 64 ක සාක්ෂියක්            |
| readable      | anyone can read this        | කාටත් පේනවා                   |
| proves        | proves, doesn’t hide        | ඔප්පු කරනවා, හංගන්නේ නැහැ       |
| private-key   | private key · never leaves  | private key · එළියට යන්නේ නැහැ |
| signed        | signed: ES256               | අත්සන් කළා: ES256              |
| keys-cached   | keys cached                 | keys තියාගත්තා                 |
| sig-ok        | kid 2026-12 · signature ✓   | kid 2026-12 · signature ✓    |
| edited        | orders:write                | orders:write                 |
| mismatch      | doesn’t match ✗             | ගැළපෙන්නේ නැහැ ✗              |
| refused       | 401 · invalid_token         | 401 · invalid_token          |
| typ           | typ at+jwt ✓                | typ at+jwt ✓                 |
| iss-aud       | iss ✓ · aud ✓               | iss ✓ · aud ✓                |
| exp           | exp ✓ · 10 min left         | exp ✓ · තව විනාඩි 10           |
| scope         | scope orders:read ✓         | scope orders:read ✓          |
| two-keys      | keys: 2026-12 + 2027-01     | keys: 2026-12 + 2027-01      |
| new-kid       | kid 2027-01                 | kid 2027-01                  |
| unknown-kid   | kid 2027-01 · unknown       | kid 2027-01 · දන්නේ නැහැ      |
| refreshed     | keys refreshed              | keys අලුත් කළා                 |
| old-kid       | kid 2026-12                 | kid 2026-12                  |
| old-ok        | old key · still ✓           | පරණ key · තාම ✓              |
| signed-out    | 10:03 · signed out          | 10:03 · sign out වුණා         |
| still-valid   | 10:05 · still valid         | 10:05 · තාම වලංගුයි            |
| expired       | 10:10 · expired             | 10:10 · expire වුණා           |
| denylist      | denylist: jti 5f1c…         | denylist: jti 5f1c…          |
| alg-none      | alg: none                   | alg: none                    |
| forged-claims | sub 24400320 · orders:write | sub 24400320 · orders:write  |
| empty         | empty                       | හිස්                           |
| no-check      | no check · 200 OK           | check නැහැ · 200 OK          |
| cracked       | secret found: shop2026      | secret හම්බවුණා: shop2026      |
| as-ana        | sub 24400320                | sub 24400320                 |
| sig-forged    | signature ✓                 | signature ✓                  |
| cant-tell     | can’t tell · 200 OK         | වෙනස පේන්නේ නැහැ · 200 OK     |
