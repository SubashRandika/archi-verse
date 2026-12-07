# OpenID Connect (OIDC) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/openid-connect/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [openid-connect.md](openid-connect.md).

---

## Main path

## Who signed in? · Sign in වුණේ කවුද?

### 1. OAuth says what, OIDC says who · OAuth වලින් “මොනවද”, OIDC වලින් “කවුද”

**Watch:** Ana opens Price Tracker, and the server doesn’t know who it is (“signed in? who?”). It can call the Orders API with an access token from the OAuth 2.0 module (“access token · for this API”), but that token doesn’t say who is at the page. Then the two OpenID Connect roles appear: Shop Accounts (“OpenID Provider · says who”) and the server (“Relying Party · asks who”).

**බලන්න:** Ana Price Tracker open කරනවා, server එක දන්නේ නැහැ මේ කවුද කියලා (“sign in ද? කවුද?”). OAuth 2.0 module එකේ access token එකකින් ඒකට Orders API එකට call කරන්න පුළුවන් (“access token · මේ API එකට”), හැබැයි page එකේ ඉන්නේ කවුද කියලා ඒ token එකෙන් කියන්නේ නැහැ. ඊට පස්සේ OpenID Connect roles දෙක පේනවා: Shop Accounts (“OpenID Provider · කවුද කියනවා”) සහ server එක (“Relying Party · කවුද අහනවා”).

#### Beginner

**In simple words**

Price Tracker can already look at orders, but it doesn’t know who you are. A key to a locker doesn’t say whose hand it’s in. So the shop’s front desk also gives Price Tracker a signed name card: “This is Ana. She just showed me who she is.”

**Like in real life**

A hotel room card opens doors, but the reception’s guest list says who’s staying.

**සරලව කිව්වොත්**

Price Tracker ට දැනටමත් orders බලන්න පුළුවන්, හැබැයි ඔයා කවුද කියලා ඒක දන්නේ නැහැ. Locker එකක යතුරකින් කියන්නේ නැහැ ඒක කාගේ අතේද තියෙන්නේ කියලා. ඒ නිසා කඩේ front desk එක Price Tracker ට අත්සන් කරපු name card එකකුත් දෙනවා: “මේ Ana. එයා කවුද කියලා දැන් මට පෙන්නුවා.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Hotel room card එකකින් දොරවල් ඇරෙනවා, හැබැයි නැවතිලා ඉන්නේ කවුද කියලා තියෙන්නේ reception එකේ guest list එකේ.

#### Advanced

**How it works**

- **OpenID Connect is an identity layer on top of OAuth 2.0 (Core §1.3)::** the Relying Party (RP, the client) asks the OpenID Provider (OP, the authorization server) to authenticate the user, and gets an ID token with claims about that sign-in, usually with an access token.
- **Ask for it with scope=openid::** OpenID Connect requests MUST contain it (§3.1.2.1).
- **An access token isn’t a sign-in.:** It’s meant for an API, may not say who the user is, and might have been issued to another app. Treating “I got a token” as “the user logged in” is the classic OAuth mistake that OpenID Connect fixes.
- **Not always needed::** RFC 10017 §7.1: a first-party app can use OpenID Connect to sign in and then a plain session cookie, without access tokens between its own front end and back end.

**Example**

_Two tokens, two jobs_

```
OAuth 2.0:      access token → Orders API     (what it may do)
OpenID Connect: ID token     → Price Tracker  (who signed in, and when)
```

**මෙය වැඩ කරන හැටි**

- **OpenID Connect කියන්නේ OAuth 2.0 උඩින් තියෙන identity layer එකක් (Core §1.3)::** Relying Party එක (RP, client එක) user ව authenticate කරන්න කියලා OpenID Provider ගෙන් (OP, authorization server එක) ඉල්ලනවා. ඒ sign-in එක ගැන claims තියෙන ID token එකක් ලැබෙනවා, බොහෝ විට access token එකකුත් එක්ක.
- **ඒක ඉල්ලන්නේ scope=openid එකෙන්::** OpenID Connect requests වල ඒක තියෙන්නම ඕනේ (MUST) (§3.1.2.1).
- **Access token එකක් කියන්නේ sign-in එකක් නෙවෙයි.:** ඒක හදලා තියෙන්නේ API එකකට, user කවුද කියලා ඒකේ නැති වෙන්න පුළුවන්, වෙන app එකකට දීපු එකක් වෙන්නත් පුළුවන්. “මට token එකක් ලැබුණා” කියන එක “user login වුණා” කියලා හිතන එක තමයි OpenID Connect හදන පරණ OAuth වැරැද්ද.
- **හැම වෙලේම ඕනේ නැහැ::** RFC 10017 §7.1: first-party app එකකට OpenID Connect වලින් sign in වෙලා, ඊට පස්සේ සාමාන්‍ය session cookie එකක් පාවිච්චි කරන්න පුළුවන්, තමන්ගේම front end එකයි back end එකයි අතර access tokens නැතුව.

**උදාහරණය**

_Tokens දෙකක්, වැඩ දෙකක්_

```
OAuth 2.0:      access token → Orders API     (කරන්න පුළුවන් දේ)
OpenID Connect: ID token     → Price Tracker  (sign in වුණේ කවුද, කවදද)
```

_Words to know:_ OpenID Connect, OpenID Provider, Relying Party, ID token · _Message:_ GET /orders, with an access token

---

### 2. Discovery · Discovery

**Watch:** Price Tracker’s server fetches Shop Accounts’ configuration from /.well-known/openid-configuration; Shop Accounts shows its name (“issuer: accounts.shop.example”). Then the server fetches its public keys from jwks_uri and keeps both (“endpoints + keys cached”).

**බලන්න:** Price Tracker ගේ server එක Shop Accounts ගේ configuration එක /.well-known/openid-configuration එකෙන් ගන්නවා; Shop Accounts ඒකේ නම පෙන්නනවා (“issuer: accounts.shop.example”). ඊට පස්සේ server එක jwks_uri එකෙන් public keys අරගෙන දෙකම තියාගන්නවා (“endpoints + keys තියාගත්තා”).

#### Beginner

**In simple words**

Before anyone signs in, Price Tracker reads the front desk’s notice board: where to send people to log in, where to swap tickets, and what the desk’s stamp looks like, so it can spot fake name cards later.

**Like in real life**

Checking a bank’s real website for its phone number, instead of trusting a number in an email.

**සරලව කිව්වොත්**

කවුරුත් sign in වෙන්න කලින්, Price Tracker front desk එකේ notice board එක කියවනවා: login වෙන්න කට්ටිය යවන්නේ කොහෙටද, tickets මාරු කරන්නේ කොහෙද, desk එකේ stamp එක මොන වගේද කියලා. එතකොට පස්සේ බොරු name cards අඳුනගන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Email එකක තියෙන number එකක් විශ්වාස කරන්නේ නැතුව, bank එකේ ඇත්ත website එකෙන් phone number එක බලනවා වගේ.

#### Advanced

**How it works**

- **The configuration:** lives at the issuer URL + /.well-known/openid-configuration (Discovery §4). It lists the issuer, authorization_endpoint, token_endpoint, userinfo_endpoint, jwks_uri, and the supported scopes and algorithms (§3).
- **Its issuer MUST be identical:** to the URL it was fetched from, and to the iss in every ID token (§4.3).
- **jwks_uri:** returns the provider’s public signing keys (a JWK Set), each with a kid. Providers rotate keys; clients cache the set and fetch it again when a token names a kid they don’t know.
- **Libraries do this for you:** (openid-client, Spring Security, ASP.NET Core): you configure the issuer URL and they read the rest.

**Example**

_Shop Accounts’ configuration_

```http
GET /.well-known/openid-configuration HTTP/1.1
Host: accounts.shop.example

HTTP/1.1 200 OK
Content-Type: application/json

{"issuer": "https://accounts.shop.example",
 "authorization_endpoint": "https://accounts.shop.example/authorize",
 "token_endpoint": "https://accounts.shop.example/token",
 "userinfo_endpoint": "https://accounts.shop.example/userinfo",
 "jwks_uri": "https://accounts.shop.example/jwks",
 "end_session_endpoint": "https://accounts.shop.example/logout",
 "scopes_supported": ["openid", "profile", "email"],
 "id_token_signing_alg_values_supported": ["RS256"]}
```

**මෙය වැඩ කරන හැටි**

- **Configuration එක:** තියෙන්නේ issuer URL එක + /.well-known/openid-configuration වල (Discovery §4). ඒකේ issuer, authorization_endpoint, token_endpoint, userinfo_endpoint, jwks_uri, සහ support කරන scopes සහ algorithms තියෙනවා (§3).
- **ඒකේ issuer එක හරියටම එකම වෙන්න ඕනේ (MUST):** ඒක ගත්තු URL එකටයි, හැම ID token එකකම iss එකටයි (§4.3).
- **jwks_uri:** එකෙන් provider ගේ public signing keys එනවා (JWK Set එකක්), හැම එකකටම kid එකක් එක්ක. Providers ලා keys මාරු කරනවා; clients ඒ set එක cache කරගෙන, තමන් නොදන්න kid එකක් token එකක තිබ්බොත් ආයෙත් ගන්නවා.
- **Libraries ඔයා වෙනුවෙන් මේක කරනවා:** (openid-client, Spring Security, ASP.NET Core): ඔයා issuer URL එක දෙනවා, ඉතුරු ටික ඒවා කියවගන්නවා.

**උදාහරණය**

_Shop Accounts ගේ configuration එක_

```http
GET /.well-known/openid-configuration HTTP/1.1
Host: accounts.shop.example

HTTP/1.1 200 OK
Content-Type: application/json

{"issuer": "https://accounts.shop.example",
 "authorization_endpoint": "https://accounts.shop.example/authorize",
 "token_endpoint": "https://accounts.shop.example/token",
 "userinfo_endpoint": "https://accounts.shop.example/userinfo",
 "jwks_uri": "https://accounts.shop.example/jwks",
 "end_session_endpoint": "https://accounts.shop.example/logout",
 "scopes_supported": ["openid", "profile", "email"],
 "id_token_signing_alg_values_supported": ["RS256"]}
```

_Words to know:_ Discovery, Issuer, JWKS · _Message:_ Shop Accounts’ configuration

---

## Signing in · Sign in වෙනවා

### 3. The authentication request · Authentication request එක

**Watch:** Ana clicks “Sign in with Shop Accounts”. The server makes a nonce, a state and a PKCE verifier, saves them for her browser (“nonce + state saved”), and redirects the tab to /authorize with scope=openid profile email. She logs in and allows it (“login ✓ · allow profile, email”).

**බලන්න:** Ana “Sign in with Shop Accounts” click කරනවා. Server එක nonce එකක්, state එකක් සහ PKCE verifier එකක් හදලා, එයාගේ browser එකට අදාළව තියාගන්නවා (“nonce + state තියාගත්තා”), tab එක scope=openid profile email එක්ක /authorize එකට redirect කරනවා. එයා login වෙලා ඉඩ දෙනවා (“login ✓ · profile, email ට ඉඩ”).

#### Beginner

**In simple words**

Price Tracker sends you to the front desk with a note: “Please tell me who this is, and their name and email.” It also writes a secret number on the note and remembers it, so it can tell later that the name card was made for this visit.

**Like in real life**

A numbered cloakroom tag: the coat you get back must have your number.

**සරලව කිව්වොත්**

Price Tracker ඔයාව note එකක් එක්ක front desk එකට යවනවා: “මේ කවුද, එයාගේ නමයි email එකයි මොනවද කියලා මට කියන්න.” ඒ note එකේ රහස් අංකයකුත් ලියලා ඒක මතක තියාගන්නවා. එතකොට පස්සේ දැනගන්න පුළුවන් name card එක හැදුවේ මේ visit එකටමද කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අංකයක් තියෙන cloakroom tag එකක් වගේ: ආපහු ලැබෙන coat එකේ ඔයාගේ අංකය තියෙන්න ඕනේ.

#### Advanced

**How it works**

- **The same authorization code flow as OAuth (Core §3.1.2.1),:** plus openid in the scope. profile and email ask for those claims (§5.4).
- **nonce (§2, §15.5.2)::** a random value bound to the browser session, for example the hash of a value in an HttpOnly cookie. The provider copies it into the ID token, and the RP checks it, so a token from another sign-in can’t be replayed. It also protects against CSRF (RFC 9700 §2.1).
- **state and PKCE:** work as in the OAuth 2.0 module; RFC 9700 §2.1.1 recommends PKCE for confidential clients too.
- **Useful extras::** prompt=login (log in again), prompt=none (no screens: fail if not already signed in) and max_age (how old the login may be; auth_time then comes back in the ID token).

**Example**

_The authentication request_

```http
GET /authorize?response_type=code
    &client_id=price-tracker
    &redirect_uri=https%3A%2F%2Fpricetracker.example%2Fauth%2Fcallback
    &scope=openid%20profile%20email
    &state=lOoLduz6MJcCdobU-Mrtig
    &nonce=yN82JNFMtZCX7_MAPvh08g
    &code_challenge=…&code_challenge_method=S256 HTTP/1.1
Host: accounts.shop.example
```

**මෙය වැඩ කරන හැටි**

- **OAuth වල authorization code flow එකමයි (Core §3.1.2.1),:** scope එකට openid එකතු වෙනවා. profile සහ email වලින් ඒ claims ඉල්ලනවා (§5.4).
- **nonce (§2, §15.5.2)::** browser session එකට බැඳුණු random value එකක්, උදාහරණයක් විදිහට HttpOnly cookie එකක තියෙන value එකක hash එක. Provider ඒක ID token එකට copy කරනවා, RP එක ඒක check කරනවා, ඒ නිසා වෙන sign-in එකක token එකක් replay කරන්න බැහැ. CSRF වලිනුත් ආරක්ෂා කරනවා (RFC 9700 §2.1).
- **state සහ PKCE:** වැඩ කරන්නේ OAuth 2.0 module එකේ වගේමයි; RFC 9700 §2.1.1 confidential clients වලටත් PKCE නිර්දේශ කරනවා.
- **ප්‍රයෝජනවත් තව දේවල්::** prompt=login (ආයෙත් login වෙන්න), prompt=none (screens නැහැ: දැනටමත් sign in වෙලා නැත්නම් fail වෙනවා) සහ max_age (login එක කොච්චර පරණ වෙන්න පුළුවන්ද; එතකොට auth_time එක ID token එකේ එනවා).

**උදාහරණය**

_Authentication request එක_

```http
GET /authorize?response_type=code
    &client_id=price-tracker
    &redirect_uri=https%3A%2F%2Fpricetracker.example%2Fauth%2Fcallback
    &scope=openid%20profile%20email
    &state=lOoLduz6MJcCdobU-Mrtig
    &nonce=yN82JNFMtZCX7_MAPvh08g
    &code_challenge=…&code_challenge_method=S256 HTTP/1.1
Host: accounts.shop.example
```

_Words to know:_ openid scope, Nonce · _Message:_ GET /authorize, with scope=openid and a nonce

---

### 4. Code for tokens · Code එක tokens වලට

**Watch:** Shop Accounts redirects the tab back to /auth/callback with a code. The server checks the state (“state ✓”), then swaps the code at /token with its client secret and PKCE verifier. The answer now carries an ID token next to the access token (“id_token + access_token”).

**බලන්න:** Shop Accounts tab එක code එකක් එක්ක ආපහු /auth/callback එකට redirect කරනවා. Server එක state එක check කරනවා (“state ✓”), ඊට පස්සේ client secret එකයි PKCE verifier එකයි එක්ක /token එකේ code එක මාරු කරනවා. උත්තරේ දැන් access token එක ළඟ ID token එකකුත් තියෙනවා (“id_token + access_token”).

#### Beginner

**In simple words**

You come back with a claim ticket. Price Tracker takes it to the desk, and this time it gets two things: the pass, and the signed name card.

**Like in real life**

At a conference desk you get both a badge with your name and a ticket for the workshops.

**සරලව කිව්වොත්**

ඔයා claim ticket එකක් එක්ක ආපහු එනවා. Price Tracker ඒක desk එකට ගෙනියනවා, මේ පාර දේවල් දෙකක් ලැබෙනවා: pass එක, සහ අත්සන් කරපු name card එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Conference එකක desk එකෙන් ඔයාගේ නම තියෙන badge එකකුයි, workshops වලට ticket එකකුයි දෙකම ලැබෙනවා වගේ.

#### Advanced

**How it works**

- **The token request:** is the OAuth one (RFC 6749 §4.1.3), with client authentication.
- **The token response:** adds id_token (Core §3.1.3.3), a JWT signed by the provider.
- **The ID token is for the RP only::** its aud is the RP’s client_id. It isn’t sent to APIs (scenario “The ID token sent to the API”).
- **Its exp isn’t the end of the session (§2)::** it only limits how long the token may be accepted for signing in. The RP keeps its own session (step 7).

**Example**

_The token response_

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"access_token": "at_Lp4…", "token_type": "Bearer", "expires_in": 600,
 "id_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjIwMjYtMTEifQ.eyJpc3Mi…"}
```

**මෙය වැඩ කරන හැටි**

- **Token request එක:** OAuth එකේ එකමයි (RFC 6749 §4.1.3), client authentication එක්ක.
- **Token response එකට:** id_token එකතු වෙනවා (Core §3.1.3.3), provider අත්සන් කරපු JWT එකක්.
- **ID token එක RP එකට විතරයි::** ඒකේ aud එක RP එකේ client_id එක. ඒක APIs වලට යවන්නේ නැහැ (scenario “ID token එක API එකට යවනවා”).
- **ඒකේ exp එක session එකේ අවසානය නෙවෙයි (§2)::** sign in වෙන්න ඒ token එක කොච්චර වෙලා පිළිගන්නවද කියන එක විතරයි ඒකෙන් සීමා වෙන්නේ. RP එක තමන්ගේම session එකක් තියාගන්නවා (පියවර 7).

**උදාහරණය**

_Token response එක_

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"access_token": "at_Lp4…", "token_type": "Bearer", "expires_in": 600,
 "id_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjIwMjYtMTEifQ.eyJpc3Mi…"}
```

_Words to know:_ Token response (OIDC) · _Message:_ An access token and an ID token

---

### 5. Validate the ID token · ID token එක validate කරනවා

**Watch:** The server checks the ID token it just received, one rule at a time: “iss ✓ · aud ✓”, then “exp ✓ · nonce ✓”, then “signature ✓ (kid 2026-11)”. Everything fits, so the server knows who signed in (“ID token valid · sub 24400320”).

**බලන්න:** Server එක දැන් ලැබුණු ID token එක එක rule එක ගානේ check කරනවා: “iss ✓ · aud ✓”, ඊට පස්සේ “exp ✓ · nonce ✓”, ඊට පස්සේ “signature ✓ (kid 2026-11)”. ඔක්කොම හරි, ඒ නිසා sign in වුණේ කවුද කියලා server එක දන්නවා (“ID token හරි · sub 24400320”).

#### Beginner

**In simple words**

Before believing the name card, Price Tracker checks it: made by the right desk, made for Price Tracker, not too old, carrying the secret number from the note, and stamped with the desk’s real stamp. Only then does it believe it’s you.

**Like in real life**

A shop checks a banknote’s watermark before taking it.

**සරලව කිව්වොත්**

Name card එක විශ්වාස කරන්න කලින් Price Tracker ඒක check කරනවා: හැදුවේ හරි desk එකද, Price Tracker ටමද හැදුවේ, පරණ වැඩිද, note එකේ රහස් අංකය තියෙනවද, desk එකේ ඇත්ත stamp එක ගහලද කියලා. ඊට පස්සේ විතරයි ඒ ඔයා කියලා විශ්වාස කරන්නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩයක් නෝට්ටුවක් ගන්න කලින් ඒකේ watermark එක බලනවා වගේ.

#### Advanced

**How it works**

- **iss:** MUST exactly match the issuer from Discovery (Core §3.1.3.7).
- **aud:** MUST contain the RP’s client_id; a token with extra audiences the RP doesn’t trust MUST be rejected.
- **exp::** the current time MUST be before it. A few minutes’ leeway for clock differences is allowed (§2).
- **nonce::** if one was sent, it MUST be present and the same.
- **The signature:** is checked with the key whose kid matches, from the issuer’s JWKS. A nuance: an ID token received straight from the token endpoint over TLS MAY be trusted without this check; any other MUST be checked, and libraries usually check every one.
- **auth_time and acr:** say when and how the user logged in, for apps that need a recent or strong login.

**Example**

_The checks, claim by claim_

```
header  {"alg": "RS256", "kid": "2026-11"}   → key 2026-11 from /jwks
iss     https://accounts.shop.example        = issuer from Discovery ✓
aud     price-tracker                        = our client_id ✓
exp     1796551800 (10:10 UTC)               > now (10:00 UTC) ✓
nonce   yN82JNFMtZCX7_MAPvh08g               = the one we sent ✓
sub     24400320                             → this is the user
```

**මෙය වැඩ කරන හැටි**

- **iss:** Discovery එකේ issuer එකට හරියටම ගැළපෙන්න ඕනේ (MUST) (Core §3.1.3.7).
- **aud:** එකේ RP එකේ client_id එක තියෙන්නම ඕනේ (MUST); RP එක විශ්වාස නොකරන වෙනත් audiences තියෙන token එකක් ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST).
- **exp::** දැන් වෙලාව ඊට කලින් වෙන්න ඕනේ (MUST). ඔරලෝසු වල වෙනස්කම් වලට විනාඩි කීපයක ඉඩක් දෙන්න පුළුවන් (§2).
- **nonce::** එකක් යැව්වා නම්, ඒක තියෙන්නම ඕනේ, ඒකම වෙන්නත් ඕනේ (MUST).
- **Signature එක:** check කරන්නේ issuer ගේ JWKS එකේ kid එක ගැළපෙන key එකෙන්. පොඩි දෙයක්: token endpoint එකෙන් TLS හරහා කෙලින්ම ලැබුණු ID token එකක් මේ check එක නැතුව විශ්වාස කරන්න පුළුවන් (MAY); අනිත් ඕනම එකක් check කරන්නම ඕනේ (MUST), libraries සාමාන්‍යයෙන් හැම එකක්ම check කරනවා.
- **auth_time සහ acr:** වලින් user login වුණේ කවදද, කොහොමද කියලා කියනවා, අලුත් නැත්නම් ශක්තිමත් login එකක් ඕන apps වලට.

**උදාහරණය**

_Checks ටික, claim එකින් එක_

```
header  {"alg": "RS256", "kid": "2026-11"}   → /jwks එකේ key 2026-11
iss     https://accounts.shop.example        = Discovery එකේ issuer ✓
aud     price-tracker                        = අපේ client_id ✓
exp     1796551800 (10:10 UTC)               > දැන් (10:00 UTC) ✓
nonce   yN82JNFMtZCX7_MAPvh08g               = අපි යැව්ව එක ✓
sub     24400320                             → මේ තමයි user
```

_Words to know:_ ID token validation, Claim · _Message:_ The ID token, decoded

---

### 6. UserInfo · UserInfo

**Watch:** The server calls GET /userinfo with the access token. Shop Accounts answers with Ana’s details, and the server checks that their sub is the ID token’s (“sub matches ✓ · Ana Perera”).

**බලන්න:** Server එක access token එක එක්ක GET /userinfo call කරනවා. Shop Accounts Ana ගේ විස්තර එක්ක උත්තර දෙනවා, server එක ඒවායේ sub එක ID token එකේ එකමද කියලා check කරනවා (“sub ගැළපෙනවා ✓ · Ana Perera”).

#### Beginner

**In simple words**

The name card only says which person you are. For your name and email, Price Tracker asks the desk once more, showing its pass, and the desk reads them out from your details.

**Like in real life**

Your library card number proves it’s you; the librarian looks up your name and address from it.

**සරලව කිව්වොත්**

Name card එකෙන් කියන්නේ ඔයා මොන කෙනාද කියලා විතරයි. ඔයාගේ නමයි email එකයි දැනගන්න, Price Tracker pass එක පෙන්නලා desk එකෙන් ආයෙත් අහනවා, desk එක ඔයාගේ විස්තර වලින් ඒවා කියවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Library card number එකෙන් ඒ ඔයා කියලා ඔප්පු වෙනවා; librarian ඒකෙන් ඔයාගේ නමයි address එකයි හොයනවා.

#### Advanced

**How it works**

- **UserInfo is an OAuth-protected resource (Core §5.3)::** a GET with Authorization: Bearer, over TLS.
- **Which claims:** depends on the scopes (§5.4): profile (name, picture, locale, …), email (email, email_verified), address, phone. In the code flow they come from UserInfo; providers may also put some into the ID token.
- **The sub MUST match:** the ID token’s; if it doesn’t, the response MUST NOT be used (§5.3.2).
- **email_verified:** says whether the provider checked the address. It matters in the scenario “Matching accounts by email”.

**Example**

_Asking for Ana’s claims_

```http
GET /userinfo HTTP/1.1
Host: accounts.shop.example
Authorization: Bearer at_Lp4…

HTTP/1.1 200 OK
Content-Type: application/json

{"sub": "24400320", "name": "Ana Perera", "email": "ana@example.com",
 "email_verified": true, "locale": "en"}
```

**මෙය වැඩ කරන හැටි**

- **UserInfo කියන්නේ OAuth වලින් ආරක්ෂා කරපු resource එකක් (Core §5.3)::** TLS හරහා, Authorization: Bearer එක්ක GET එකක්.
- **මොන claims ද:** කියන එක scopes මත තීරණය වෙනවා (§5.4): profile (name, picture, locale, …), email (email, email_verified), address, phone. Code flow එකේ ඒවා එන්නේ UserInfo එකෙන්; providers ලාට සමහර ඒවා ID token එකටත් දාන්න පුළුවන්.
- **sub එක ID token එකේ එකට ගැළපෙන්නම ඕනේ (MUST);:** නැත්නම් response එක පාවිච්චි කරන්න බැහැ (MUST NOT) (§5.3.2).
- **email_verified:** එකෙන් කියනවා provider ඒ address එක check කළාද කියලා. “Email එකෙන් accounts ගළපනවා” scenario එකේදී ඒක වැදගත් වෙනවා.

**උදාහරණය**

_Ana ගේ claims ඉල්ලනවා_

```http
GET /userinfo HTTP/1.1
Host: accounts.shop.example
Authorization: Bearer at_Lp4…

HTTP/1.1 200 OK
Content-Type: application/json

{"sub": "24400320", "name": "Ana Perera", "email": "ana@example.com",
 "email_verified": true, "locale": "en"}
```

_Words to know:_ UserInfo endpoint, Standard claims · _Message:_ Ana’s claims

---

## Accounts and sessions · Accounts සහ sessions

### 7. Who is this user? · මේ user කවුද?

**Watch:** The server looks for Ana in the Users DB by iss + sub, doesn’t find her, and adds her (“new user · iss + sub 24400320”). It gives her browser its own session cookie (“signed in · session cookie”). Later she signs in through Other Login, with the same email. The server looks up Other Login’s iss + sub, and that’s someone new (“same email · different user”).

**බලන්න:** Server එක Users DB එකේ iss + sub වලින් Ana ව හොයනවා, හම්බවෙන්නේ නැහැ, ඒ නිසා එයාව එකතු කරනවා (“අලුත් user · sub 24400320”). එයාගේ browser එකට තමන්ගේම session cookie එකක් දෙනවා (“sign in වුණා · session cookie”). පස්සේ එයා එකම email එකෙන් Other Login හරහා sign in වෙනවා. Server එක Other Login ගේ iss + sub හොයනවා, ඒ අලුත් කෙනෙක් (“එකම email · වෙනස් user”).

#### Beginner

**In simple words**

Price Tracker writes you down as “the person the shop’s desk calls number 24400320”, not by your email, because emails can change hands. If you come in through a different desk, that’s a new visitor, until you connect the two yourself.

**Like in real life**

A school knows you by your student number, not by your name; two children can share a name.

**සරලව කිව්වොත්**

Price Tracker ඔයාව ලියාගන්නේ “කඩේ desk එක 24400320 කියන කෙනා” කියලා, ඔයාගේ email එකෙන් නෙවෙයි, මොකද emails අතින් අතට යන්න පුළුවන්. ඔයා වෙන desk එකකින් ආවොත්, දෙක ඔයාම එකතු කරනකම් ඒ අලුත් visitor කෙනෙක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්කෝලේ ඔයාව දන්නේ student number එකෙන්, නමෙන් නෙවෙයි; ළමයි දෙන්නෙක්ට එකම නම තියෙන්න පුළුවන්.

#### Advanced

**How it works**

- **iss + sub together are the only stable identifier (Core §5.7).:** sub is unique and never reassigned within its issuer (§2); emails, phone numbers and usernames can change or be reused, and MUST NOT be used as unique identifiers.
- **Linking providers:** (Ana using Other Login too) is a separate, deliberate step: while she’s signed in, she signs in with the second provider, and the RP stores both pairs.
- **The RP’s own session::** after the sign-in, the server sets an HttpOnly, Secure, SameSite session cookie and keeps the tokens on the server (RFC 10017 §6.1.2.4, the BFF pattern). The ID token’s exp doesn’t end this session.

**Example**

_Logins keyed by issuer and subject_

```sql
CREATE TABLE user_logins (
  issuer   text NOT NULL,      -- https://accounts.shop.example
  subject  text NOT NULL,      -- 24400320
  user_id  bigint NOT NULL REFERENCES users(id),
  PRIMARY KEY (issuer, subject)
);
```

**මෙය වැඩ කරන හැටි**

- **iss + sub දෙකම එකට තමයි එකම ස්ථාවර identifier එක (Core §5.7).:** sub එක ඒකේ issuer ඇතුළේ unique, කවදාවත් වෙන කෙනෙක්ට දෙන්නේ නැහැ (§2); emails, phone numbers සහ usernames වෙනස් වෙන්න, ආයෙත් පාවිච්චි වෙන්න පුළුවන්, ඒවා unique identifiers විදිහට පාවිච්චි කරන්නම බැහැ (MUST NOT).
- **Providers ලා link කරන එක:** (Ana Other Login එකත් පාවිච්චි කරන එක) වෙනම, හිතලා කරන පියවරක්: sign in වෙලා ඉන්න ගමන් එයා දෙවෙනි provider ගෙනුත් sign in වෙනවා, RP එක pairs දෙකම තියාගන්නවා.
- **RP එකේම session එක::** sign in වුණාට පස්සේ server එක HttpOnly, Secure, SameSite session cookie එකක් set කරලා tokens server එකේ තියාගන්නවා (RFC 10017 §6.1.2.4, BFF pattern එක). ID token එකේ exp එකෙන් මේ session එක ඉවර වෙන්නේ නැහැ.

**උදාහරණය**

_Issuer සහ subject වලින් logins_

```sql
CREATE TABLE user_logins (
  issuer   text NOT NULL,      -- https://accounts.shop.example
  subject  text NOT NULL,      -- 24400320
  user_id  bigint NOT NULL REFERENCES users(id),
  PRIMARY KEY (issuer, subject)
);
```

_Words to know:_ Subject (sub), Account linking, RP session · _Message:_ Look up by issuer and subject

---

### 8. Signing out, both ways · Sign out වෙන විදි දෙක

**Watch:** Ana clicks “Sign out”. The server ends its session and redirects the tab to Shop Accounts, which ends its own session too (“signed out at Shop Accounts”) and sends her back. Another day she’s signed in again (“signed in again”), and signs out on the shop’s own site. Shop Accounts sends Price Tracker’s server a logout token, and the server ends her session (“logout token ✓ · session ended”).

**බලන්න:** Ana “Sign out” click කරනවා. Server එක තමන්ගේ session එක ඉවර කරලා tab එක Shop Accounts ට redirect කරනවා, ඒකත් තමන්ගේ session එක ඉවර කරලා (“Shop Accounts sign out වුණා”) එයාව ආපහු යවනවා. වෙන දවසක එයා ආයෙත් sign in වෙලා (“ආයෙත් sign in වුණා”), කඩේම site එකෙන් sign out වෙනවා. Shop Accounts Price Tracker ගේ server එකට logout token එකක් යවනවා, server එක එයාගේ session එක ඉවර කරනවා (“logout token ✓ · session ඉවරයි”).

#### Beginner

**In simple words**

Signing out of Price Tracker also tells the front desk you’ve gone home. And if you tell the desk first, the desk phones Price Tracker so it forgets you too.

**Like in real life**

Handing your visitor badge back at reception, which also tells the office you visited.

**සරලව කිව්වොත්**

Price Tracker එකෙන් sign out වෙද්දී, ඔයා ගෙදර ගියා කියලා front desk එකටත් කියනවා. ඔයා මුලින්ම desk එකට කිව්වොත්, desk එක Price Tracker ට call කරලා ඔයාව අමතක කරන්න කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Visitor badge එක reception එකට ආපහු දෙනවා වගේ, එතකොට ඔයා ගිය office එකටත් ඒක දැනගන්න ලැබෙනවා.

#### Advanced

**How it works**

- **Two sessions::** the RP’s and the provider’s. Ending only the RP’s leaves Ana signed in at Shop Accounts, so the next “Sign in” finishes without a password.
- **RP-initiated logout (RP-Initiated Logout §2)::** redirect to end_session_endpoint with id_token_hint (RECOMMENDED), post_logout_redirect_uri (registered in advance) and state.
- **Back-channel logout (Back-Channel Logout §2)::** the provider POSTs a logout token to the RP’s registered URI. It’s a signed JWT with iss, aud, iat, exp, jti, an events claim, and sub or sid (or both). It MUST NOT contain a nonce, so it can’t pass as an ID token. The RP validates it and ends the matching sessions.
- **Front-channel logout:** (hidden iframes) relies on third-party cookies, which browsers increasingly block; back-channel works server to server.

**Example**

_Both logouts_

```http
HTTP/1.1 302 Found
Location: https://accounts.shop.example/logout?id_token_hint=eyJhbGciOi…
  &post_logout_redirect_uri=https%3A%2F%2Fpricetracker.example%2F&state=…

POST /auth/backchannel-logout HTTP/1.1
Host: pricetracker.example
Content-Type: application/x-www-form-urlencoded

logout_token=eyJhbGciOi…
(payload: {"iss": "https://accounts.shop.example", "aud": "price-tracker",
 "sub": "24400320", "events": {"http://schemas.openid.net/event/backchannel-logout": {}}, …})
```

**මෙය වැඩ කරන හැටි**

- **Sessions දෙකක්::** RP එකේ එකයි provider ගේ එකයි. RP එකේ එක විතරක් ඉවර කළොත් Ana තාමත් Shop Accounts එකේ sign in වෙලා, ඒ නිසා ඊළඟ “Sign in” එක password එකක් නැතුව ඉවර වෙනවා.
- **RP-initiated logout (RP-Initiated Logout §2)::** id_token_hint (RECOMMENDED), post_logout_redirect_uri (කලින් register කරපු) සහ state එක්ක end_session_endpoint එකට redirect කරනවා.
- **Back-channel logout (Back-Channel Logout §2)::** provider RP එකේ register කරපු URI එකට logout token එකක් POST කරනවා. ඒක iss, aud, iat, exp, jti, events claim එකක්, සහ sub නැත්නම් sid (නැත්නම් දෙකම) තියෙන signed JWT එකක්. ඒකේ nonce එකක් තියෙන්න බැහැ (MUST NOT), ඒ නිසා ඒක ID token එකක් විදිහට පෙන්නන්න බැහැ. RP එක ඒක validate කරලා ගැළපෙන sessions ඉවර කරනවා.
- **Front-channel logout:** (hidden iframes) රඳා පවතින්නේ third-party cookies මත, browsers දැන් දැන් ඒවා block කරනවා; back-channel වැඩ කරන්නේ server එකෙන් server එකට.

**උදාහරණය**

_Logouts දෙකම_

```http
HTTP/1.1 302 Found
Location: https://accounts.shop.example/logout?id_token_hint=eyJhbGciOi…
  &post_logout_redirect_uri=https%3A%2F%2Fpricetracker.example%2F&state=…

POST /auth/backchannel-logout HTTP/1.1
Host: pricetracker.example
Content-Type: application/x-www-form-urlencoded

logout_token=eyJhbGciOi…
(payload: {"iss": "https://accounts.shop.example", "aud": "price-tracker",
 "sub": "24400320", "events": {"http://schemas.openid.net/event/backchannel-logout": {}}, …})
```

_Words to know:_ RP-initiated logout, Back-channel logout, Logout token · _Message:_ POST a logout token to Price Tracker

---

## Scenarios

## Scenario: Matching accounts by email · Email එකෙන් accounts ගළපනවා

Price Tracker looks users up by email. A stranger signs in through another provider with Ana’s unverified address, and gets Ana’s account.

Price Tracker users ලා හොයන්නේ email එකෙන්. නාඳුනන කෙනෙක් Ana ගේ verify නොකරපු address එකෙන් වෙන provider කෙනෙක් හරහා sign in වෙලා Ana ගේ account එක ගන්නවා.

### 1. Someone else gets Ana’s account · වෙන කෙනෙක්ට Ana ගේ account එක ලැබෙනවා

**Watch:** This version of Price Tracker looks people up by email. A stranger signs in through Other Login, where they signed up with Ana’s address without proving it’s theirs (“email not verified”). The server searches the Users DB for that email, finds Ana’s account and signs the stranger in as her (“matched by email · Ana’s account”).

**බලන්න:** Price Tracker ගේ මේ version එක කට්ටිය හොයන්නේ email එකෙන්. නාඳුනන කෙනෙක් Other Login හරහා sign in වෙනවා, එයා එතන sign up වුණේ Ana ගේ address එකෙන්, ඒක තමන්ගේ කියලා ඔප්පු නොකර (“email එක verify කරලා නැහැ”). Server එක ඒ email එක Users DB එකේ හොයලා, Ana ගේ account එක හොයාගෙන, නාඳුනන කෙනාව Ana විදිහට sign in කරනවා (“email එකෙන් · Ana ගේ account”).

#### Beginner

**In simple words**

Price Tracker let someone in because the name card from another desk had Ana’s email written on it. That desk never checked the email was really theirs.

**Like in real life**

Giving a parcel to anyone who says the right name, without looking at their ID.

**සරලව කිව්වොත්**

වෙන desk එකක name card එකේ Ana ගේ email එක ලියලා තිබ්බ නිසා Price Tracker කෙනෙක්ව ඇතුළට ගත්තා. ඒ email එක ඇත්තටම එයාගේද කියලා ඒ desk එක කවදාවත් check කළේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ID එක බලන්නේ නැතුව, හරි නම කියන ඕනම කෙනෙක්ට parcel එකක් දෙනවා වගේ.

#### Advanced

**How it works**

- **Emails MUST NOT be used as unique identifiers (Core §5.7);:** only iss + sub are stable. Real account takeovers have happened this way, when apps trusted unverified email claims.
- **Key accounts by iss + sub,:** and never link accounts automatically by email.
- **If you do link,:** require email_verified: true from a provider you trust for that domain, and make the user sign in to the existing account first.

**Example**

_The wrong lookup, and the right one_

```sql
-- Wrong: anyone who can get this email onto an ID token becomes Ana
SELECT id FROM users WHERE email = 'ana@example.com';

-- Right: only Shop Accounts' user 24400320 is Ana
SELECT user_id FROM user_logins
 WHERE issuer = 'https://accounts.shop.example' AND subject = '24400320';
```

**මෙය වැඩ කරන හැටි**

- **Emails unique identifiers විදිහට පාවිච්චි කරන්නම බැහැ (MUST NOT) (Core §5.7);:** ස්ථාවර iss + sub විතරයි. Verify නොකරපු email claims apps විශ්වාස කරපු නිසා ඇත්තටම accounts හොරකම් වෙලා තියෙනවා.
- **Accounts තියාගන්න iss + sub වලින්,:** කවදාවත් email එකෙන් ඉබේම accounts link කරන්න එපා.
- **Link කරනවා නම්,:** ඒ domain එකට ඔයා විශ්වාස කරන provider කෙනෙක්ගෙන් email_verified: true තියෙන්න ඕනේ, user මුලින්ම තියෙන account එකට sign in වෙන්නත් ඕනේ.

**උදාහරණය**

_වැරදි lookup එකයි, හරි එකයි_

```sql
-- Wrong: anyone who can get this email onto an ID token becomes Ana
SELECT id FROM users WHERE email = 'ana@example.com';

-- Right: only Shop Accounts' user 24400320 is Ana
SELECT user_id FROM user_logins
 WHERE issuer = 'https://accounts.shop.example' AND subject = '24400320';
```

_Words to know:_ Subject (sub), Account linking · _Message:_ An ID token with Ana’s email, not verified

---

## Scenario: The ID token sent to the API · ID token එක API එකට යවනවා

A browser-only version sends its ID token to the Orders API. It’s genuine but meant for Price Tracker, so the API refuses it.

Browser එකේ විතරක් run වෙන version එකක් ID token එක Orders API එකට යවනවා. ඒක ඇත්ත එකක්, හැබැයි Price Tracker ට හදපු එකක්, ඒ නිසා API එක ප්‍රතික්ෂේප කරනවා.

### 1. The API refuses it · API එක ඒක ප්‍රතික්ෂේප කරනවා

**Watch:** A browser-only version of Price Tracker sends its ID token to the Orders API. The token is genuine, but it was made for Price Tracker, so the API refuses it (“aud = price-tracker · not me”) and answers 401.

**බලන්න:** Browser එකේ විතරක් run වෙන Price Tracker version එකක් ID token එක Orders API එකට යවනවා. Token එක ඇත්ත එකක්, හැබැයි හැදුවේ Price Tracker ට, ඒ නිසා API එක ඒක ප්‍රතික්ෂේප කරලා (“aud = price-tracker · මට නෙවෙයි”) 401 කියනවා.

#### Beginner

**In simple words**

Price Tracker showed its name card at the orders counter instead of its pass. The name card says who you are, but it was made for Price Tracker, so the counter says no.

**Like in real life**

Showing your passport at the cinema: it’s really yours, but it isn’t a ticket.

**සරලව කිව්වොත්**

Price Tracker orders counter එකේදී pass එක වෙනුවට name card එක පෙන්නුවා. Name card එකෙන් ඔයා කවුද කියලා කියනවා, හැබැයි ඒක හැදුවේ Price Tracker ට, ඒ නිසා counter එක බැහැ කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cinema එකේ passport එක පෙන්නනවා වගේ: ඒක ඇත්තටම ඔයාගේ, හැබැයි ඒක ticket එකක් නෙවෙයි.

#### Advanced

**How it works**

- **The ID token is for the RP:** (aud = client_id, Core §2); APIs take access tokens.
- **Why APIs MUST check the audience (RFC 9700 §2.3)::** an API that checks only the signature and iss would accept this token, and any other token from the same provider.
- **The fix::** send the access token to APIs, and use the ID token only to sign the user in.

**Example**

_The wrong token_

```http
GET /orders HTTP/1.1
Host: api.shop.example
Authorization: Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6IjIwMjYtMTEifQ.eyJpc3Mi…

HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer error="invalid_token",
  error_description="The token is not for this API"
```

**මෙය වැඩ කරන හැටි**

- **ID token එක RP එකට:** (aud = client_id, Core §2); APIs ගන්නේ access tokens.
- **APIs audience එක check කරන්නම ඕනේ ඇයි (MUST) (RFC 9700 §2.3)::** signature එකයි iss එකයි විතරක් check කරන API එකක් මේ token එකත්, ඒ provider ගේ වෙන ඕනම token එකකුත් පිළිගන්නවා.
- **විසඳුම::** APIs වලට access token එක යවන්න, ID token එක user ව sign in කරන්න විතරක් පාවිච්චි කරන්න.

**උදාහරණය**

_වැරදි token එක_

```http
GET /orders HTTP/1.1
Host: api.shop.example
Authorization: Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6IjIwMjYtMTEifQ.eyJpc3Mi…

HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer error="invalid_token",
  error_description="The token is not for this API"
```

_Words to know:_ ID token, Claim · _Message:_ GET /orders, with the ID token

---

## Parts of the scene

### Price Tracker page (browser)

|                   | English                                                                                                                                                                     | සිංහල                                                                                                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                     | Browser                                                                                                                                                                    |
| Simple summary    | The Price Tracker app, open in your browser.                                                                                                                                | ඔයාගේ browser එකේ open කරලා තියෙන Price Tracker app එක.                                                                                                                     |
| Like in real life | Like the shop window you look through.                                                                                                                                      | ඔයා ඇතුළ බලන කඩේ ජනේලය වගේ.                                                                                                                                                 |
| What it does      | Has the “Sign in” button; Takes you to the front desk and back                                                                                                              | “Sign in” button එක තියෙනවා; ඔයාව front desk එකට එක්කන් ගිහින් ආපහු එනවා                                                                                                          |
| Talks to          | Price Tracker server; Shop Accounts; Other Login                                                                                                                            | Price Tracker server; Shop Accounts; Other Login                                                                                                                           |
| Technical summary | The front end. Its tab is redirected to the provider and back, and it holds only the Relying Party’s session cookie.                                                        | Front end එක. ඒකේ tab එක provider ට redirect වෙලා ආපහු එනවා, ඒක ළඟ තියෙන්නේ Relying Party එකේ session cookie එක විතරයි.                                                         |
| How it works      | It follows redirects: to the server’s /auth/login, on to the provider’s /authorize, back to /auth/callback. The server’s cookies travel with it; the tokens never reach it. | ඒක redirects පස්සේ යනවා: server එකේ /auth/login එකට, එතනින් provider ගේ /authorize එකට, ආපහු /auth/callback එකට. Server එකේ cookies ඒකත් එක්ක යනවා; tokens කවදාවත් ඒකට එන්නේ නැහැ. |
| Responsibilities  | Start the sign-in and the sign-out; Carry the redirects; Keep the session cookie                                                                                            | Sign-in සහ sign-out පටන් ගන්නවා; Redirects ගෙනියනවා; Session cookie එක තියාගන්නවා                                                                                               |
| Inputs            | Redirects; The session cookie                                                                                                                                               | Redirects; Session cookie එක                                                                                                                                               |
| Outputs           | Requests to the server, with the cookie; The login at the provider                                                                                                          | Cookie එක එක්ක server එකට requests; Provider ළඟ login එක                                                                                                                    |
| Examples          | signed in · session cookie                                                                                                                                                  | sign in වුණා · session cookie                                                                                                                                               |
| Advantages        | No token in the browser to steal; The app never sees the shop password                                                                                                      | Browser එකේ හොරකම් කරන්න token එකක් නැහැ; App එක කවදාවත් කඩේ password එක දකින්නේ නැහැ                                                                                            |
| Limitations       | Signing in leaves the app for a moment, through redirects                                                                                                                   | Sign in වෙද්දී redirects නිසා ටිකකට app එකෙන් එළියට යනවා                                                                                                                         |
| Technologies      | Any browser                                                                                                                                                                 |                                                                                                                                                                            |

### Shop Accounts (accounts)

|                   | English                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | OpenID Provider                                                                                                                                                                                            | OpenID Provider                                                                                                                                                                               |
| Simple summary    | The shop’s front desk, which knows who you are.                                                                                                                                                            | ඔයා කවුද කියලා දන්න, කඩේ front desk එක.                                                                                                                                                          |
| Like in real life | Like a reception that checks your ID and writes you a name card.                                                                                                                                           | ඔයාගේ ID එක බලලා name card එකක් ලියලා දෙන reception එකක් වගේ.                                                                                                                                    |
| What it does      | Checks who you are; Writes signed name cards; Reads out your name and email                                                                                                                                | ඔයා කවුද කියලා check කරනවා; අත්සන් කරපු name cards ලියනවා; ඔයාගේ නමයි email එකයි කියනවා                                                                                                                |
| Talks to          | Price Tracker page; Price Tracker server                                                                                                                                                                   | Price Tracker page; Price Tracker server                                                                                                                                                      |
| Technical summary | The OpenID Provider: Discovery, login, ID tokens, UserInfo, JWKS and logout.                                                                                                                               | OpenID Provider එක: Discovery, login, ID tokens, UserInfo, JWKS සහ logout.                                                                                                                    |
| How it works      | It’s an OAuth 2.0 authorization server that also understands scope=openid. It logs the user in, copies the nonce into an ID token, signs it with its private key and publishes the public key at jwks_uri. | ඒක scope=openid තේරෙන OAuth 2.0 authorization server එකක්. ඒක user ව login කරලා, nonce එක ID token එකකට copy කරලා, තමන්ගේ private key එකෙන් අත්සන් කරලා, public key එක jwks_uri එකේ publish කරනවා. |
| Responsibilities  | Authenticate the user; Issue signed ID tokens; Publish its configuration and keys; Answer UserInfo requests; Tell Relying Parties about a logout                                                           | User ව authenticate කරනවා; Signed ID tokens දෙනවා; ඒකේ configuration එකයි keys ටයි publish කරනවා; UserInfo requests වලට උත්තර දෙනවා; Logout එකක් ගැන Relying Parties ට කියනවා                      |
| Inputs            | Authentication and token requests; Logout requests                                                                                                                                                         | Authentication සහ token requests; Logout requests                                                                                                                                             |
| Outputs           | ID tokens and access tokens; Claims about the user; Logout tokens                                                                                                                                          | ID tokens සහ access tokens; User ගැන claims; Logout tokens                                                                                                                                    |
| Examples          | issuer: accounts.shop.example; login ✓ · allow profile, email                                                                                                                                              | issuer: accounts.shop.example; login ✓ · profile, email ට ඉඩ                                                                                                                                  |
| Advantages        | One login, and one place for multi-factor checks, for many apps; Apps never handle passwords                                                                                                               | Apps ගොඩකට එක login එකයි, multi-factor checks එක තැනකයි; Apps කවදාවත් passwords අල්ලන්නේ නැහැ                                                                                                      |
| Limitations       | If it’s down, nobody can sign in; It knows which apps you use                                                                                                                                              | ඒක down නම් කාටවත් sign in වෙන්න බැහැ; ඔයා පාවිච්චි කරන apps මොනවද කියලා ඒක දන්නවා                                                                                                                    |
| Technologies      | Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito, Google Identity                                                                                                                                 |                                                                                                                                                                                               |

### Price Tracker server (server)

|                   | English                                                                                                                                                                                                                            | සිංහල                                                                                                                                                                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Relying Party                                                                                                                                                                                                                      | Relying Party                                                                                                                                                                                                                                        |
| Simple summary    | Price Tracker’s back office, which checks the name card and remembers you.                                                                                                                                                         | Name card එක check කරලා ඔයාව මතක තියාගන්න, Price Tracker ගේ back office එක.                                                                                                                                                                            |
| Like in real life | Like an office that trusts the reception’s name cards, after a good look.                                                                                                                                                          | හොඳට බලලා reception එකේ name cards විශ්වාස කරන office එකක් වගේ.                                                                                                                                                                                         |
| What it does      | Checks the name card; Remembers who you are; Forgets you when you sign out                                                                                                                                                         | Name card එක check කරනවා; ඔයා කවුද කියලා මතක තියාගන්නවා; ඔයා sign out වුණාම ඔයාව අමතක කරනවා                                                                                                                                                               |
| Talks to          | Price Tracker page; Shop Accounts; Users DB; Other Login                                                                                                                                                                           | Price Tracker page; Shop Accounts; Users DB; Other Login                                                                                                                                                                                             |
| Technical summary | The Relying Party: a confidential client that runs the sign-in, validates ID tokens, calls UserInfo, stores users by iss + sub, keeps the session and handles logout.                                                              | Relying Party එක: sign-in එක run කරලා, ID tokens validate කරලා, UserInfo call කරලා, users ලා iss + sub වලින් තියාගෙන, session එක තියාගෙන, logout කරන confidential client එකක්.                                                                            |
| How it works      | It reads the provider’s configuration, saves a nonce, state and PKCE verifier for each sign-in, swaps the code at /token with its client secret, checks the ID token’s claims and signature, and then sets its own session cookie. | ඒක provider ගේ configuration එක කියවනවා, හැම sign-in එකකටම nonce එකක්, state එකක් සහ PKCE verifier එකක් තියාගන්නවා, client secret එක එක්ක /token එකේ code එක මාරු කරනවා, ID token එකේ claims සහ signature එක check කරලා, තමන්ගේම session cookie එක set කරනවා. |
| Responsibilities  | Start the sign-in, with a nonce and state; Validate the ID token; Find or create the user; Keep and end its own session                                                                                                            | nonce සහ state එක්ක sign-in එක පටන් ගන්නවා; ID token එක validate කරනවා; User ව හොයනවා, නැත්නම් හදනවා; තමන්ගේම session එක තියාගෙන, ඉවර කරනවා                                                                                                                 |
| Inputs            | The authorization code; ID tokens and claims; Logout tokens                                                                                                                                                                        | Authorization code එක; ID tokens සහ claims; Logout tokens                                                                                                                                                                                            |
| Outputs           | Authentication, token and UserInfo requests; A session cookie                                                                                                                                                                      | Authentication, token සහ UserInfo requests; Session cookie එකක්                                                                                                                                                                                       |
| Examples          | nonce + state saved; ID token valid · sub 24400320                                                                                                                                                                                 | nonce + state තියාගත්තා; ID token හරි · sub 24400320                                                                                                                                                                                                    |
| Advantages        | Keeps the secret and the tokens on the server; Stores no passwords                                                                                                                                                                 | Secret එකයි tokens ටයි server එකේම තියෙනවා; Passwords තියාගන්නේ නැහැ                                                                                                                                                                                      |
| Limitations       | Every check matters: skipping one can let someone else in                                                                                                                                                                          | හැම check එකක්ම වැදගත්: එකක් මඟ ඇරියොත් වෙන කෙනෙක් ඇතුළට එන්න පුළුවන්                                                                                                                                                                                           |
| Technologies      | openid-client (Node), Auth.js, Spring Security, ASP.NET Core OpenIdConnect, Authlib (Python)                                                                                                                                       |                                                                                                                                                                                                                                                      |

### Orders API (api)

|                   | English                                                                                                                                              | සිංහල                                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Resource server                                                                                                                                      | Resource server                                                                                                                                                 |
| Simple summary    | The counter with your orders, which takes passes, not name cards.                                                                                    | ඔයාගේ orders තියෙන counter එක. ඒක ගන්නේ passes, name cards නෙවෙයි.                                                                                                 |
| Like in real life | Like a cinema door that wants a ticket, not a passport.                                                                                              | Passport එකක් නෙවෙයි, ticket එකක් ඉල්ලන cinema දොරක් වගේ.                                                                                                            |
| What it does      | Checks the pass; Says no to name cards                                                                                                               | Pass එක check කරනවා; Name cards වලට බැහැ කියනවා                                                                                                                  |
| Talks to          | Price Tracker server                                                                                                                                 | Price Tracker server                                                                                                                                            |
| Technical summary | A resource server that accepts access tokens meant for it and refuses ID tokens.                                                                     | තමන්ට හදපු access tokens පිළිගන්න, ID tokens ප්‍රතික්ෂේප කරන resource server එකක්.                                                                                       |
| How it works      | It checks each Bearer token’s validity, expiry, scope and audience. An ID token fails the audience check, because its aud is the client’s client_id. | ඒක හැම Bearer token එකකම වලංගුභාවය, expiry, scope සහ audience check කරනවා. ID token එකක් audience check එකෙන් fail වෙනවා, මොකද ඒකේ aud එක client එකේ client_id එක. |
| Responsibilities  | Validate access tokens; Refuse tokens meant for someone else                                                                                         | Access tokens validate කරනවා; වෙන කෙනෙක්ට හදපු tokens ප්‍රතික්ෂේප කරනවා                                                                                              |
| Inputs            | Requests with a Bearer token                                                                                                                         | Bearer token එකක් එක්ක requests                                                                                                                                   |
| Outputs           | Orders; 401 errors                                                                                                                                   | Orders; 401 errors                                                                                                                                              |
| Examples          | access token · for this API; aud = price-tracker · not me                                                                                            | access token · මේ API එකට; aud = price-tracker · මට නෙවෙයි                                                                                                       |
| Advantages        | Doesn’t need to know how the user signed in                                                                                                          | User sign in වුණේ කොහොමද කියලා දැනගන්න ඕනේ නැහැ                                                                                                                    |
| Limitations       | Without an audience check, it would accept the wrong tokens                                                                                          | Audience check එකක් නැත්නම් වැරදි tokens පිළිගන්නවා                                                                                                                    |
| Technologies      | Any HTTP API with token validation                                                                                                                   |                                                                                                                                                                 |

### Users DB (db)

|                   | English                                                                                                                                    | සිංහල                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                   | Database                                                                                                                                                                |
| Simple summary    | Price Tracker’s list of the people it knows.                                                                                               | Price Tracker දන්න කට්ටියගේ list එක.                                                                                                                                       |
| Like in real life | Like a school’s list of student numbers.                                                                                                   | ඉස්කෝලෙක student numbers list එකක් වගේ.                                                                                                                                   |
| What it does      | Remembers each person’s number from each desk                                                                                              | හැම desk එකකින්ම හැම කෙනෙක්ගෙම number එක මතක තියාගන්නවා                                                                                                                      |
| Talks to          | Price Tracker server                                                                                                                       | Price Tracker server                                                                                                                                                    |
| Technical summary | Users, and their logins keyed by (issuer, subject).                                                                                        | Users ලා, සහ (issuer, subject) වලින් තියෙන එයාලගේ logins.                                                                                                                  |
| How it works      | Each row of user_logins joins one provider’s iss + sub to one of Price Tracker’s own users. A user with two linked providers has two rows. | user_logins එකේ හැම row එකක්ම එක provider කෙනෙක්ගේ iss + sub එකක් Price Tracker ගේ එක user කෙනෙක්ට සම්බන්ධ කරනවා. Link කරපු providers දෙන්නෙක් ඉන්න user කෙනෙක්ට rows දෙකක් තියෙනවා. |
| Responsibilities  | Keep each login unique; Join logins to users                                                                                               | හැම login එකක්ම unique කරලා තියනවා; Logins users ලාට සම්බන්ධ කරනවා                                                                                                          |
| Inputs            | Lookups by issuer and subject                                                                                                              | Issuer සහ subject වලින් lookups                                                                                                                                           |
| Outputs           | The user’s id, or nothing                                                                                                                  | User ගේ id එක, නැත්නම් මුකුත් නැහැ                                                                                                                                           |
| Examples          | new user · iss + sub 24400320; same email · different user                                                                                 | අලුත් user · sub 24400320; එකම email · වෙනස් user                                                                                                                          |
| Advantages        | A changed email doesn’t lock anyone out; No passwords to leak                                                                              | Email එක වෙනස් වුණාට කවුරුත් එළියට වැටෙන්නේ නැහැ; Leak වෙන්න passwords නැහැ                                                                                                     |
| Limitations       | Moving to another provider means linking everyone again                                                                                    | වෙන provider කෙනෙක්ට මාරු වෙනවා නම් හැමෝම ආයෙත් link කරන්න ඕනේ                                                                                                               |
| Technologies      | PostgreSQL, MySQL, Any database                                                                                                            |                                                                                                                                                                         |

### Other Login (other)

|                   | English                                                                                                                                                          | සිංහල                                                                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Another OpenID Provider                                                                                                                                          | තවත් OpenID Provider එකක්                                                                                                                              |
| Simple summary    | Another front desk you could sign in with.                                                                                                                       | ඔයාට sign in වෙන්න පුළුවන් තවත් front desk එකක්.                                                                                                           |
| Like in real life | Like a second club that gives out its own member numbers.                                                                                                        | තමන්ගේම member numbers දෙන දෙවෙනි club එකක් වගේ.                                                                                                        |
| What it does      | Writes its own name cards                                                                                                                                        | තමන්ගේම name cards ලියනවා                                                                                                                              |
| Talks to          | Price Tracker page; Price Tracker server                                                                                                                         | Price Tracker page; Price Tracker server                                                                                                             |
| Technical summary | A second OpenID Provider with its own iss; its sub values mean nothing at Shop Accounts.                                                                         | තමන්ගේම iss එකක් තියෙන දෙවෙනි OpenID Provider එකක්; ඒකේ sub values වලට Shop Accounts එකේ තේරුමක් නැහැ.                                                      |
| How it works      | It speaks the same protocol, with its own issuer, keys and users. The same person gets a different sub here, and it decides for itself whether to verify emails. | ඒක කතා කරන්නේ එකම protocol එක, තමන්ගේම issuer, keys සහ users ලා එක්ක. එකම කෙනාට මෙතන වෙනස් sub එකක් ලැබෙනවා, emails verify කරනවද කියලා ඒක තීරණය කරන්නේ තමන්ම. |
| Responsibilities  | Authenticate its own users; Issue its own ID tokens                                                                                                              | තමන්ගේම users ලා authenticate කරනවා; තමන්ගේම ID tokens දෙනවා                                                                                           |
| Inputs            | Authentication and token requests                                                                                                                                | Authentication සහ token requests                                                                                                                     |
| Outputs           | ID tokens with its own iss and sub                                                                                                                               | තමන්ගේම iss සහ sub තියෙන ID tokens                                                                                                                     |
| Examples          | email not verified                                                                                                                                               | email එක verify කරලා නැහැ                                                                                                                            |
| Advantages        | Gives people a choice of login                                                                                                                                   | කට්ටියට login වෙන විදිහ තෝරගන්න පුළුවන්                                                                                                                      |
| Limitations       | Its claims are only as good as its own checks                                                                                                                    | ඒකේ claims හොඳ ඒක කරන checks තරමට විතරයි                                                                                                               |
| Technologies      | Any OpenID Provider                                                                                                                                              |                                                                                                                                                      |

## Words to know

| Term                  | English                                                                                            | සිංහල                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| OpenID Connect        | A standard on top of OAuth 2.0 that tells an app who signed in.                                    | Sign in වුණේ කවුද කියලා app එකකට කියන, OAuth 2.0 උඩින් තියෙන standard එකක්.                                    |
| OpenID Provider       | The server that signs users in and issues ID tokens: here, Shop Accounts.                          | Users ලා sign in කරලා ID tokens දෙන server එක: මෙතන, Shop Accounts.                                    |
| Relying Party         | The app that relies on the provider to say who the user is: here, Price Tracker.                   | User කවුද කියලා දැනගන්න provider ව විශ්වාස කරන app එක: මෙතන, Price Tracker.                                 |
| ID token              | A signed token for the app, saying who signed in, when and at which provider.                      | Sign in වුණේ කවුද, කවදද, මොන provider ගෙන්ද කියලා app එකට කියන signed token එකක්.                            |
| Discovery             | Reading a provider’s endpoints and settings from /.well-known/openid-configuration.                | Provider කෙනෙක්ගේ endpoints සහ settings /.well-known/openid-configuration එකෙන් කියවන එක.                 |
| Issuer                | The URL that names a provider; it’s the iss claim in its ID tokens.                                | Provider කෙනෙක්ව නම් කරන URL එක; ඒකේ ID tokens වල iss claim එක ඒකයි.                                      |
| JWKS                  | JSON Web Key Set: a provider’s public keys, for checking its signatures.                           | JSON Web Key Set: signatures check කරන්න, provider කෙනෙක්ගේ public keys.                                 |
| openid scope          | The scope that turns an OAuth request into an OpenID Connect sign-in.                              | OAuth request එකක් OpenID Connect sign-in එකක් කරන scope එක.                                             |
| Nonce                 | A one-time random value that comes back inside the ID token, proving it was made for this sign-in. | ID token එක ඇතුළේ ආපහු එන, එක පාරක් පාවිච්චි කරන random value එකක්; ඒක හැදුවේ මේ sign-in එකටමයි කියලා ඔප්පු කරනවා. |
| Token response (OIDC) | OAuth’s answer from /token, with an id_token added.                                                | /token එකෙන් එන OAuth උත්තරේ, id_token එකකුත් එකතු කරලා.                                                    |
| ID token validation   | Checking iss, aud, exp, nonce and the signature before trusting an ID token.                       | ID token එකක් විශ්වාස කරන්න කලින් iss, aud, exp, nonce සහ signature එක check කරන එක.                         |
| Claim                 | One statement about the user or the token, such as sub, email or exp.                              | User ගැන නැත්නම් token එක ගැන කියන එක දෙයක්, sub, email, exp වගේ.                                          |
| UserInfo endpoint     | The provider’s URL that returns claims about the user, for an access token.                        | Access token එකකට, user ගැන claims දෙන provider ගේ URL එක.                                             |
| Standard claims       | The claim names OpenID Connect defines, such as name, email and picture.                           | OpenID Connect නම් කරලා තියෙන claims, name, email, picture වගේ.                                          |
| Subject (sub)         | The provider’s own identifier for a user; it’s never given to anyone else.                         | User කෙනෙක්ට provider දෙන තමන්ගේම identifier එක; ඒක කවදාවත් වෙන කෙනෙක්ට දෙන්නේ නැහැ.                        |
| Account linking       | Connecting logins from two providers to one account, on purpose.                                   | Providers දෙන්නෙක්ගේ logins, හිතලාම, එක account එකකට සම්බන්ධ කරන එක.                                        |
| RP session            | The app’s own sign-in, usually a cookie, separate from the provider’s.                             | Provider ගේ එකෙන් වෙන් වුණ, app එකේම sign-in එක, සාමාන්‍යයෙන් cookie එකක්.                                   |
| RP-initiated logout   | The app sends the browser to the provider to sign out there too.                                   | App එක browser එක provider ට යවලා එතනිනුත් sign out කරන එක.                                               |
| Back-channel logout   | The provider tells the app’s server directly that a user signed out.                               | User කෙනෙක් sign out වුණා කියලා provider කෙලින්ම app එකේ server එකට කියන එක.                                 |
| Logout token          | The signed token a provider sends in a back-channel logout.                                        | Back-channel logout එකකදී provider යවන signed token එක.                                                 |

## Message captions

| Message                 | English                                              | සිංහල                                                    |
| ----------------------- | ---------------------------------------------------- | ------------------------------------------------------- |
| open-app                | Ana opens Price Tracker                              | Ana Price Tracker open කරනවා                            |
| orders-token            | GET /orders, with an access token                    | GET /orders, access token එකක් එක්ක                       |
| orders-200              | The orders, but not who is asking                    | Orders, හැබැයි ඉල්ලන්නේ කවුද කියලා නැහැ                      |
| discovery-request       | GET the provider’s configuration                     | Provider ගේ configuration එක GET කරනවා                  |
| discovery-response      | Shop Accounts’ configuration                         | Shop Accounts ගේ configuration එක                       |
| jwks-request            | GET the provider’s public keys                       | Provider ගේ public keys GET කරනවා                       |
| jwks-response           | The public keys (a JWK Set)                          | Public keys (JWK Set එකක්)                               |
| login-click             | “Sign in with Shop Accounts”                         | “Sign in with Shop Accounts”                            |
| redirect-authorize      | 302 to Shop Accounts, with a login cookie            | 302 Shop Accounts ට, login cookie එකක් එක්ක               |
| authorize-request       | GET /authorize, with scope=openid and a nonce        | GET /authorize, scope=openid සහ nonce එකක් එක්ක           |
| login-page              | The login and consent page                           | Login සහ consent page එක                                |
| login-allow             | Ana logs in and allows it                            | Ana login වෙලා ඉඩ දෙනවා                                 |
| redirect-code           | 302 back to /auth/callback, with the code and state  | 302 ආපහු /auth/callback එකට, code එකයි state එකයි එක්ක      |
| callback                | The code and state reach the server                  | Code එකයි state එකයි server එකට එනවා                      |
| token-request           | POST /token, with the code, secret and PKCE verifier | POST /token, code එක, secret එක සහ PKCE verifier එක එක්ක |
| token-response          | An access token and an ID token                      | Access token එකක් සහ ID token එකක්                        |
| id-token                | The ID token, decoded                                | ID token එක, decode කරලා                                |
| userinfo-request        | GET /userinfo, with the access token                 | GET /userinfo, access token එක එක්ක                      |
| userinfo-response       | Ana’s claims                                         | Ana ගේ claims                                           |
| find-user               | Look up by issuer and subject                        | Issuer සහ subject වලින් හොයනවා                            |
| no-user                 | Not found: a new user                                | හම්බවුණේ නැහැ: අලුත් user කෙනෙක්                             |
| add-user                | Add Ana and her login                                | Ana වයි එයාගේ login එකයි එකතු කරනවා                        |
| set-cookie              | Set-Cookie: Price Tracker’s own session              | Set-Cookie: Price Tracker ගේම session එක                |
| other-login             | Sign in with Other Login                             | Other Login එකෙන් sign in වෙනවා                          |
| other-redirect          | 302 back to Price Tracker, with Other Login’s code   | 302 ආපහු Price Tracker ට, Other Login ගේ code එක එක්ක     |
| other-callback          | Other Login’s code reaches the server                | Other Login ගේ code එක server එකට එනවා                  |
| other-token-request     | POST /token, at Other Login                          | POST /token, Other Login එකේ                            |
| other-token-response    | Other Login’s ID token: same email, its own sub      | Other Login ගේ ID token එක: එකම email, ඒකේම sub එකක්     |
| find-other              | Look up Other Login’s issuer and subject             | Other Login ගේ issuer සහ subject හොයනවා                 |
| logout-click            | Ana clicks “Sign out”                                | Ana “Sign out” click කරනවා                              |
| redirect-logout         | 302 to Shop Accounts’ /logout; the cookie is cleared | 302 Shop Accounts ගේ /logout එකට; cookie එක මකනවා       |
| end-session             | GET /logout, with id_token_hint                      | GET /logout, id_token_hint එක්ක                          |
| redirect-home           | 302 back to Price Tracker                            | 302 ආපහු Price Tracker ට                                 |
| shop-logout             | Ana signs out on the shop’s own site                 | Ana කඩේම site එකෙන් sign out වෙනවා                       |
| logout-token            | POST a logout token to Price Tracker                 | Price Tracker ට logout token එකක් POST කරනවා             |
| logout-200              | 200: session ended                                   | 200: session එක ඉවරයි                                    |
| stranger-login          | A stranger signs in at Other Login                   | නාඳුනන කෙනෙක් Other Login එකෙන් sign in වෙනවා              |
| stranger-token-response | An ID token with Ana’s email, not verified           | Ana ගේ email එක තියෙන ID token එකක්, verify කරලා නැහැ     |
| find-by-email           | Look up by email (the mistake)                       | Email එකෙන් හොයනවා (වැරැද්ද)                              |
| anas-row                | Found: Ana’s account                                 | හම්බවුණා: Ana ගේ account එක                               |
| stranger-cookie         | A session as Ana, for the stranger                   | නාඳුනන කෙනාට Ana විදිහට session එකක්                        |
| id-token-bearer         | GET /orders, with the ID token                       | GET /orders, ID token එක එක්ක                            |
| 401-audience            | 401: invalid_token                                   | 401: invalid_token                                      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                          | සිංහල                           |
| --------------- | -------------------------------- | ------------------------------ |
| who             | signed in? who?                  | sign in ද? කවුද?                |
| for-this-api    | access token · for this API      | access token · මේ API එකට      |
| role-op         | OpenID Provider · says who       | OpenID Provider · කවුද කියනවා    |
| role-rp         | Relying Party · asks who         | Relying Party · කවුද අහනවා      |
| issuer          | issuer: accounts.shop.example    | issuer: accounts.shop.example  |
| cached          | endpoints + keys cached          | endpoints + keys තියාගත්තා       |
| saved           | nonce + state saved              | nonce + state තියාගත්තා          |
| consent         | login ✓ · allow profile, email   | login ✓ · profile, email ට ඉඩ  |
| state-ok        | state ✓                          | state ✓                        |
| tokens          | id_token + access_token          | id_token + access_token        |
| iss-aud         | iss ✓ · aud ✓                    | iss ✓ · aud ✓                  |
| exp-nonce       | exp ✓ · nonce ✓                  | exp ✓ · nonce ✓                |
| signature       | signature ✓ (kid 2026-11)        | signature ✓ (kid 2026-11)      |
| valid           | ID token valid · sub 24400320    | ID token හරි · sub 24400320     |
| sub-matches     | sub matches ✓ · Ana Perera       | sub ගැළපෙනවා ✓ · Ana Perera    |
| new-user        | new user · iss + sub 24400320    | අලුත් user · sub 24400320        |
| signed-in       | signed in · session cookie       | sign in වුණා · session cookie   |
| different-user  | same email · different user      | එකම email · වෙනස් user          |
| op-signed-out   | signed out at Shop Accounts      | Shop Accounts sign out වුණා     |
| signed-in-again | signed in again                  | ආයෙත් sign in වුණා               |
| logout-token-ok | logout token ✓ · session ended   | logout token ✓ · session ඉවරයි  |
| unverified      | email not verified               | email එක verify කරලා නැහැ      |
| by-email        | matched by email · Ana’s account | email එකෙන් · Ana ගේ account    |
| wrong-aud       | aud = price-tracker · not me     | aud = price-tracker · මට නෙවෙයි |
