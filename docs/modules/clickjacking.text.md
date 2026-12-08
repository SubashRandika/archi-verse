# Clickjacking module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/clickjacking/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [clickjacking.md](clickjacking.md).

---

## Main path

## The trick · රැවටිල්ල

### 1. A page inside a page · Page එකක් ඇතුළේ page එකක්

**Watch:** Ana opens her friend’s page (“a lamp blog”). It has a frame, and the frame fetches the shop’s page (“shows the shop”). Then Ana opens the trick page. It can do the same (“me too!”).

**බලන්න:** Ana යාළුවාගේ page එක open කරනවා (“lamp blog එකක්”). ඒකේ frame එකක් තියෙනවා, ඒ frame එක shop එකේ page එක ගේනවා (“shop එක පේනවා”). ඊට පස්සේ Ana රවට්ටන page එක open කරනවා. ඒකටත් ඒකම කරන්න පුළුවන් (“මටත් පුළුවන්!”).

#### Beginner

**In simple words**

Ana’s friend makes a scrapbook. She cuts a little window in a page, and puts a postcard from the shop behind it. Now you can see the postcard in her scrapbook! But it’s still the shop’s postcard.

**Like in real life**

A shop window. You’re in the street, but you see into the shop.

**සරලව කිව්වොත්**

Ana ගේ යාළුවා scrapbook එකක් හදනවා. පිටුවක පොඩි ජනේලයක් කපලා, ඒකට පිටිපස්සෙන් shop එකේ postcard එකක් තියනවා. දැන් එයාගේ scrapbook එකේ postcard එක පේනවා! හැබැයි ඒක තාම shop එකේ postcard එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේක වීදුරු ජනේලයක් වගේ. ඔයා ඉන්නේ පාරේ, හැබැයි කඩේ ඇතුළ පේනවා.

#### Advanced

**How it works**

- **An iframe shows a whole page inside another one:** maps, videos and payment forms often work like that.
- **The inner page is real and alive:** its own scripts run, its buttons work, and it talks to its own server.
- **The outer page can’t look inside:** they have different origins, so the same-origin policy keeps them apart (the CORS module).
- **But it decides how the frame looks:** how big it is, where it is, and whether you can see it at all.
- **By default, anyone may frame your page:** unless you say no (MDN).

**Example**

_A page with a frame_

```
<h1>My favourite lamp</h1>

<iframe
  src="https://shop.example/lamp">
</iframe>
```

**මෙය වැඩ කරන හැටි**

- **iframe එකක් මුළු page එකක්ම තව එකක් ඇතුළේ පෙන්නනවා:** maps, videos, payment forms ගොඩක් වෙලාවට වැඩ කරන්නේ මෙහෙමයි.
- **ඇතුළේ තියෙන page එක ඇත්ත එකක්:** ඒකේ scripts run වෙනවා, buttons වැඩ, ඒක තමන්ගේම server එකත් එක්ක කතා කරනවා.
- **එළියේ page එකට ඇතුළ බලන්න බැහැ:** origins දෙකක් නිසා same-origin policy එක ඒවා වෙන් කරනවා (CORS module එක).
- **හැබැයි frame එක පේන විදිහ තීරණය කරන්නේ ඒක:** කොච්චර ලොකුද, කොහෙද තියෙන්නේ, පේනවද නැද්ද කියලා.
- **සාමාන්‍යයෙන් ඕනම කෙනෙක්ට ඔයාගේ page එක frame කරන්න පුළුවන්:** ඔයා බැහැ කිව්වේ නැත්නම් (MDN).

**උදාහරණය**

_Frame එකක් තියෙන page එකක්_

```
<h1>My favourite lamp</h1>

<iframe
  src="https://shop.example/lamp">
</iframe>
```

_Words to know:_ Frame (iframe) · _Message:_ The page has a frame: show the shop here

---

### 2. The paper underneath · යටින් තියෙන කොළේ

**Watch:** The trick page shows a nice button (“win a balloon!”). It has also loaded the shop’s page, and made it invisible (“you can’t see me”). Ana clicks on the balloon. The click goes right through to the shop’s button (“clicked: Order”), and the shop gets an order (“lamp ordered!”).

**බලන්න:** රවට්ටන page එකේ ලස්සන button එකක් (“balloon එකක් දිනන්න!”). ඒක shop එකේ page එකත් ගෙනල්ලා, නොපෙනෙන්න හදලා (“මාව පේන්නේ නැහැ”). Ana balloon එක click කරනවා. Click එක කෙලින්ම shop එකේ button එකට යනවා (“click වුණේ: Order”), shop එකට order එකක් එනවා (“lamp එක order වුණා!”).

#### Beginner

**In simple words**

A stranger gives Ana a birthday card: “Write your name here!” But under the card there’s a special paper that copies, and under that a letter: “I want ten lamps.” Ana sees only the card. She writes her name, and now it’s on the letter too.

**Like in real life**

You press hard with your pen, and the writing is on the next page of your notebook as well.

**සරලව කිව්වොත්**

නාඳුනන කෙනෙක් Ana ට birthday card එකක් දෙනවා: “මෙතන ඔයාගේ නම ලියන්න!” හැබැයි card එකට යටින් copy වෙන කොළයක් තියෙනවා, ඒකට යටින් ලියුමක්: “මට lamps දහයක් ඕනේ.” Ana ට පේන්නේ card එක විතරයි. එයා නම ලියනවා, දැන් ඒක ලියුමෙත් තියෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පෑන තද කරලා ලිව්වම, පොතේ ඊළඟ පිටුවෙත් ඒක පේනවා වගේ.

#### Advanced

**How it works**

- **Two layers:** the trick page puts the shop’s real page into a frame, makes it see-through, and lays it exactly over its own button. Ana sees the lower layer and clicks on the upper one.
- **Nothing was broken into:** there’s no bug in the shop’s code and no foreign script in its page.
- **Everything that takes one click is at risk:** ordering, deleting, following, or giving an app access. That’s why OAuth sign-in pages must protect themselves (RFC 9700).
- **It’s also called UI redressing:** the attacker dresses your page up as something else.

**Example**

_One click, three views_

```
Ana sees → Win a balloon!
She clicks → Order
The shop gets → POST /order
```

**මෙය වැඩ කරන හැටි**

- **තට්ටු දෙකක්:** රවට්ටන page එක shop එකේ ඇත්ත page එක frame එකකට දාලා, විනිවිද පේන්න හදලා, හරියටම තමන්ගේ button එක උඩින් තියනවා. Ana ට පේන්නේ යට තට්ටුව, click වෙන්නේ උඩ එක.
- **මුකුත් කඩලා නැහැ:** shop එකේ code එකේ bug එකක් නැහැ, page එකේ පිට script එකක් නැහැ.
- **එක click එකකින් වෙන හැමදේම අවදානම්:** order කරන එක, delete කරන එක, follow කරන එක, app එකකට access දෙන එක. ඒ නිසා OAuth sign-in pages අනිවාර්යෙන්ම ආරක්ෂා වෙන්න ඕනේ (RFC 9700).
- **මේකට UI redressing කියලත් කියනවා:** attacker ඔයාගේ page එකට වෙන ඇඳුමක් අන්දනවා.

**උදාහරණය**

_එක click එකක්, පැති තුනක්_

```
Ana ට පේන්නේ → Win a balloon!
Click වෙන්නේ → Order
Shop එකට එන්නේ → POST /order
```

_Words to know:_ Clickjacking · _Message:_ The shop’s page: anyone may frame it

---

### 3. Why the shop believes it · Shop එක විශ්වාස කරන්නේ ඇයි

**Watch:** The order arrives, and the shop checks it carefully. Is it Ana? (“cookie: Ana ✓”) Does it have the secret token? (“token ✓”) Did it come from the shop’s own page? (“own page ✓”) Everything’s fine, so it sends the lamp (“lamp ordered!”).

**බලන්න:** Order එක එනවා, shop එක ඒක හොඳට check කරනවා. මේ Ana ද? (“cookie: Ana ✓”) රහස් token එක තියෙනවද? (“token ✓”) ආවේ shop එකේම page එකෙන්ද? (“අපේම page එක ✓”) ඔක්කොම හරි, ඒ නිසා lamp එක යවනවා (“lamp එක order වුණා!”).

#### Beginner

**In simple words**

The shop looks at the letter. Is Ana’s sticker on it? Yes. Is it her own writing? Yes. Is it our paper? Yes! “Then it’s all right.” Everything on it is real. Only Ana doesn’t know about it.

**Like in real life**

The bank checks your signature. But it can’t know what was lying on top when you signed.

**සරලව කිව්වොත්**

Shop එක ලියුම බලනවා. Ana ගේ sticker එක තියෙනවද? ඔව්. එයාගේම අකුරුද? ඔව්. අපේ කොළයක්ද? ඔව්! “එහෙනම් හරි.” ඒකේ තියෙන හැමදේම ඇත්ත. ඒ ගැන දන්නේ නැත්තේ Ana විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bank එක ඔයාගේ signature එක බලනවා. හැබැයි sign කරද්දී උඩින් තිබුණේ මොකක්ද කියලා දන්නේ නැහැ.

#### Advanced

**How it works**

- **A CSRF token doesn’t help:** the form in the frame is the shop’s own, so it has the right token.
- **Checking where it came from doesn’t help either:** the browser says Sec-Fetch-Site: same-origin, because the shop’s own page sent it.
- **The difference from CSRF:** there, the request is forged. Here the request is real, and only Ana’s intention is forged.
- **The trick page can’t read anything:** it doesn’t have to.
- **It needs Ana to be signed in, inside the frame:** here the cookie has SameSite=None, so it’s sent (step 6).

**Example**

_What the shop sees_

```http
POST /order HTTP/1.1
Host: shop.example
Origin: https://shop.example
Sec-Fetch-Site: same-origin
Cookie: session=8f3a…

token=k7Qp…&lamps=1
```

**මෙය වැඩ කරන හැටි**

- **CSRF token එකකින් වැඩක් නැහැ:** frame එකේ තියෙන form එක shop එකේම එකක්, ඒ නිසා ඒකේ හරි token එක තියෙනවා.
- **ආවේ කොහෙන්ද කියලා බැලුවත් වැඩක් නැහැ:** ඒක යැව්වේ shop එකේම page එක නිසා, browser එක කියන්නේ Sec-Fetch-Site: same-origin කියලා.
- **CSRF එක්ක වෙනස:** එතන request එක බොරු. මෙතන request එක ඇත්ත, බොරු Ana ගේ අදහස විතරයි.
- **රවට්ටන page එකට මුකුත් කියවන්න බැහැ:** ඒකට ඕනෙත් නැහැ.
- **Frame එක ඇතුළේ Ana sign in වෙලා ඉන්න ඕනේ:** මෙතන cookie එක SameSite=None, ඒ නිසා ඒක යනවා (පියවර 6).

**උදාහරණය**

_Shop එකට පේන දේ_

```http
POST /order HTTP/1.1
Host: shop.example
Origin: https://shop.example
Sec-Fetch-Site: same-origin
Cookie: session=8f3a…

token=k7Qp…&lamps=1
```

_Words to know:_ CSRF token · _Message:_ The order, from the shop’s own page

---

## Not in your frame · ඔයාගේ frame එකේ නෙවෙයි

### 4. In nobody’s frame · කාගෙවත් frame එකක නෙවෙයි

**Watch:** The shop now sends one more line with its page (“in nobody’s frame”). The trick page loads the shop again. The page arrives, but the browser doesn’t show it (“stays empty”). Ana clicks on the balloon, and that’s all she clicks on (“just a balloon”).

**බලන්න:** Shop එක දැන් page එකත් එක්ක තව පේළියක් යවනවා (“frame කරන්න බැහැ”). රවට්ටන page එක ආයෙත් shop එක ගේනවා. Page එක එනවා, හැබැයි browser එක ඒක පෙන්නන්නේ නැහැ (“හිස්”). Ana balloon එක click කරනවා, click වෙන්නේ ඒක විතරයි (“balloon එක විතරයි”).

#### Beginner

**In simple words**

The shop buys magic paper. As soon as something’s lying on top of it, all the writing disappears! The stranger puts his card on it. Ana writes her name, but underneath there’s nothing left to sign.

**Like in real life**

A snail. Touch it, and it goes into its house.

**සරලව කිව්වොත්**

Shop එක magic කොළ ගන්නවා. ඒවා උඩින් මොනවාහරි තිබ්බ ගමන් අකුරු ඔක්කොම නැති වෙනවා! නාඳුනන කෙනා card එක උඩින් තියනවා. Ana නම ලියනවා, හැබැයි යට කොළේ sign කරන්න මුකුත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගොළුබෙල්ලෙක් වගේ. ඇල්ලුවොත් කටුව ඇතුළට යනවා.

#### Advanced

**How it works**

- **One response header:** Content-Security-Policy: frame-ancestors 'none'. The page says who may frame it, and the browser obeys.
- **MDN and OWASP recommend 'none':** unless somebody really has to frame your page.
- **Only as a header:** in a meta tag, it’s ignored. And default-src doesn’t cover it.
- **On every HTML page:** not only on the home page.
- **The shop still gets the request:** as with CORS. The browser just doesn’t show the answer. So a GET must never change anything.

**Example**

_Nobody may frame this page_

```http
HTTP/1.1 200 OK
Content-Type: text/html
Content-Security-Policy:
  frame-ancestors 'none'
```

**මෙය වැඩ කරන හැටි**

- **එක response header එකක්:** Content-Security-Policy: frame-ancestors 'none'. Frame කරන්න පුළුවන් කාටද කියලා page එක කියනවා, browser එක ඒක අහනවා.
- **MDN සහ OWASP කියන්නේ 'none' දාන්න:** කාටහරි ඇත්තටම frame කරන්න ඕන නැත්නම්.
- **Header එකක් විදිහට විතරයි:** meta tag එකක තිබ්බොත් ගණන් ගන්නේ නැහැ. default-src එකෙන් මේක වෙන්නෙත් නැහැ.
- **හැම HTML page එකකම:** home page එකේ විතරක් නෙවෙයි.
- **Shop එකට request එක තාම එනවා:** CORS වල වගේම. Browser එක උත්තරේ පෙන්නන්නේ නැහැ, එච්චරයි. ඒ නිසා GET එකකින් කවදාවත් මුකුත් වෙනස් වෙන්න බැහැ.

**උදාහරණය**

_මේ page එක කාටවත් frame කරන්න බැහැ_

```http
HTTP/1.1 200 OK
Content-Type: text/html
Content-Security-Policy:
  frame-ancestors 'none'
```

_Words to know:_ frame-ancestors · _Message:_ The shop’s page: nobody may frame it

---

### 5. Only with friends · යාළුවෝ එක්ක විතරයි

**Watch:** The friend’s blog should still show the lamp. So the shop allows itself and that page (“me + friend”). On the friend’s page, the frame is filled (“shows the shop”). On the trick page, it isn’t (“stays empty”).

**බලන්න:** යාළුවාගේ blog එකේ lamp එක තාම පේන්න ඕනේ. ඒ නිසා shop එක තමන්ටයි ඒ page එකටයි ඉඩ දෙනවා (“මමයි යාළුවායි”). යාළුවාගේ page එකේ frame එක පිරිලා (“shop එක පේනවා”). රවට්ටන page එකේ නැහැ (“හිස්”).

#### Beginner

**In simple words**

But now the postcard in the scrapbook is empty too! So the shop tells its magic paper: “With Ana’s friend, you may keep your writing.” With the stranger, it still disappears.

**Like in real life**

A dog that barks at everyone except your family.

**සරලව කිව්වොත්**

හැබැයි දැන් scrapbook එකේ postcard එකත් හිස්! ඒ නිසා shop එක magic කොළේට කියනවා: “Ana ගේ යාළුවා ළඟදී අකුරු තියාගන්න.” නාඳුනන කෙනා ළඟදී තාම නැති වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පවුලේ අයට ඇරෙන්න හැමෝටම බුරන බල්ලෙක් වගේ.

#### Advanced

**How it works**

- **A list of whole origins:** frame-ancestors 'self' https://friend.example. 'self' means your own origin, not your subdomains.
- **Every page around it is checked:** if the friend’s page is itself inside a stranger’s, the frame stays empty (MDN).
- **A friend on the list could trick Ana too:** so keep it short.
- **X-Frame-Options is the older header:** it knows only DENY and SAMEORIGIN. If both are there, frame-ancestors counts.
- **ALLOW-FROM is dead:** browsers ignore the whole header, and the page is open to everyone.

**Example**

_The shop itself, and a friend_

```http
Content-Security-Policy:
  frame-ancestors 'self'
    https://friend.example
```

**මෙය වැඩ කරන හැටි**

- **සම්පූර්ණ origins list එකක්:** frame-ancestors 'self' https://friend.example. 'self' කියන්නේ ඔයාගේම origin එක, subdomains නෙවෙයි.
- **වටේ තියෙන හැම page එකක්ම බලනවා:** යාළුවාගේ page එකත් නාඳුනන කෙනෙක්ගේ එකක් ඇතුළේ නම්, frame එක හිස් (MDN).
- **List එකේ ඉන්න යාළුවෙක්ටත් Ana ව රවට්ටන්න පුළුවන්:** ඒ නිසා list එක පොඩියට තියන්න.
- **X-Frame-Options කියන්නේ පරණ header එක:** ඒක දන්නේ DENY සහ SAMEORIGIN විතරයි. දෙකම තියෙනවා නම්, ගණන් ගන්නේ frame-ancestors.
- **ALLOW-FROM දැන් වැඩ නැහැ:** browsers මුළු header එකම ගණන් ගන්නේ නැහැ, page එක හැමෝටම ඇරිලා.

**උදාහරණය**

_Shop එකයි යාළුවෙකුයි_

```http
Content-Security-Policy:
  frame-ancestors 'self'
    https://friend.example
```

_Words to know:_ Ancestor, X-Frame-Options · _Message:_ The shop’s page: itself and a friend may frame it

---

### 6. The sticker stays at home · Sticker එක ගෙදර

**Watch:** On one page, the shop forgot the header (“header forgotten”). But its cookie now has a rule. So the trick page can load the shop, but Ana’s cookie doesn’t go along (“not signed in”). Ana clicks on the balloon, the order reaches the shop, and the shop doesn’t know who it’s from (“who is this?”).

**බලන්න:** එක page එකක shop එකට header එක අමතක වෙලා (“header එක අමතකයි”). හැබැයි දැන් cookie එකට නීතියක් තියෙනවා. ඒ නිසා රවට්ටන page එකට shop එක ගේන්න පුළුවන්, හැබැයි Ana ගේ cookie එක යන්නේ නැහැ (“sign in වෙලා නැහැ”). Ana balloon එක click කරනවා, order එක shop එකට එනවා, කාගෙන්ද කියලා shop එක දන්නේ නැහැ (“මේ කවුද?”).

#### Beginner

**In simple words**

The shop only takes letters with Ana’s sticker on them. At home, Ana sticks one on everything. But at a stranger’s table, the stickers stay in the drawer. So the letter underneath has none, and the shop throws it away.

**Like in real life**

You leave your house key at home when you go to the swimming pool.

**සරලව කිව්වොත්**

Shop එක ගන්නේ Ana ගේ sticker එක තියෙන ලියුම් විතරයි. ගෙදරදී Ana හැමදේකම එකක් අලවනවා. හැබැයි නාඳුනන කෙනෙක්ගේ මේසේදී stickers තියෙන්නේ ගෙදර ලාච්චුවේ. ඒ නිසා යට තියෙන ලියුමේ එකක් නැහැ, shop එක ඒක විසි කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Swimming pool එකට යද්දී ගෙදර යතුර ගෙදරම තියලා යනවා වගේ.

#### Advanced

**How it works**

- **SameSite=Lax or Strict:** when another site’s page shows yours in a frame, the cookie isn’t sent. So the frame isn’t signed in, and there’s nothing worth clicking.
- **It’s a second lock, not the first:** MDN calls it a “partial mitigation”. The page is still shown.
- **It doesn’t help against your own subdomains:** they’re the same site, so the cookie is sent.
- **It doesn’t help where nobody has to sign in:** there’s no cookie to hold back.
- **Set it yourself:** not every browser does it for you (the CSRF module).

**Example**

_A cookie that stays at home_

```http
Set-Cookie: session=8f3a…;
  Secure; HttpOnly; SameSite=Lax
```

**මෙය වැඩ කරන හැටි**

- **SameSite=Lax හෝ Strict:** වෙන site එකක page එකක් ඔයාගේ එක frame එකක පෙන්නුවොත්, cookie එක යන්නේ නැහැ. ඒ නිසා frame එකේ sign in වෙලා නැහැ, click කරන්න වටින දෙයක් නැහැ.
- **ඒක දෙවෙනි lock එක, පළවෙනි එක නෙවෙයි:** MDN කියන්නේ “partial mitigation” එකක් කියලා. Page එක තාම පේනවා.
- **ඔයාගේම subdomains වලින් ආරක්ෂා වෙන්නේ නැහැ:** ඒවා එකම site එක, ඒ නිසා cookie එක යනවා.
- **Sign in ඕන නැති තැන් වලට වැඩක් නැහැ:** නවත්තගන්න cookie එකක් නැහැනේ.
- **ඔයාම දාන්න:** හැම browser එකක්ම ඔයා වෙනුවෙන් දාන්නේ නැහැ (CSRF module එක).

**උදාහරණය**

_ගෙදර ඉන්න cookie එකක්_

```http
Set-Cookie: session=8f3a…;
  Secure; HttpOnly; SameSite=Lax
```

_Words to know:_ SameSite · _Message:_ The order, without the cookie

---

## In a real app · ඇත්ත app එකක

### 7. When it has to be in a frame · Frame එකක තියෙන්නම ඕන නම්

**Watch:** The shop makes a little button that everybody may put on their page (“Buy button”), even the trick page. Ana clicks on the balloon, and so on the hidden button. But it doesn’t order anything. It opens the shop’s own window (“order a lamp?”). Ana says no (“no order”).

**බලන්න:** හැමෝටම තමන්ගේ page එකේ දාන්න පුළුවන් පොඩි button එකක් shop එක හදනවා (“Buy button එක”), රවට්ටන page එකටත් පුළුවන්. Ana balloon එක click කරනවා, ඒ කියන්නේ හැංගිලා තියෙන button එක. හැබැයි ඒකෙන් මුකුත් order වෙන්නේ නැහැ. Shop එකේම window එකක් open වෙනවා (“lamp එකක් ඕනෙද?”). Ana එපා කියනවා (“order එකක් නැහැ”).

#### Beginner

**In simple words**

Some papers have to lie in other people’s books. So the shop doesn’t write “I want a lamp” on them any more. It writes: “Please ask me!” Then the shop comes to Ana’s door: “Do you want a lamp?” “No!”

**Like in real life**

The doorbell. Anybody may press it, but the door isn’t open yet.

**සරලව කිව්වොත්**

සමහර කොළ අනිත් අයගේ පොත් වල තියෙන්නම ඕනේ. ඒ නිසා shop එක දැන් ඒවායේ “මට lamp එකක් ඕනේ” කියලා ලියන්නේ නැහැ. ලියන්නේ: “මගෙන් අහන්න!” එතකොට shop එක Ana ගේ දොර ළඟට එනවා: “ඔයාට lamp එකක් ඕනෙද?” “එපා!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දොරේ bell එක වගේ. ඕනම කෙනෙක්ට ගහන්න පුළුවන්, හැබැයි දොර තාම වහලා.

#### Advanced

**How it works**

- **If everyone may frame it, assume that the click is stolen:** so nothing that matters may happen with one click.
- **Confirm in a window of your own:** it shows what will happen and can’t be framed. Payment buttons and sign-in pages work like that.
- **For big things, ask for more:** a passkey, or the password again, checked on the server (OWASP).
- **A confirm() box inside the frame is weaker:** browsers can leave it out (OWASP).
- **Split it:** the button gets its own small page that may be framed. All other pages keep 'none'.

**Example**

_One page to frame, one to confirm_

```
/buy-button
  frame-ancestors *
  → opens /confirm

/confirm
  frame-ancestors 'none'
  → “Order 1 lamp for 25?”
```

**මෙය වැඩ කරන හැටි**

- **හැමෝටම frame කරන්න පුළුවන් නම්, click එක හොරකම් කරපු එකක් කියලා හිතන්න:** ඒ නිසා එක click එකකින් වැදගත් දෙයක් වෙන්න දෙන්න එපා.
- **ඔයාගේම window එකක අහන්න:** වෙන්න යන දේ ඒකේ පේනවා, ඒක frame කරන්න බැහැ. Payment buttons, sign-in pages වැඩ කරන්නේ මෙහෙමයි.
- **ලොකු දේවල් වලට තව දෙයක් ඉල්ලන්න:** passkey එකක්, නැත්නම් ආයෙත් password එක, server එකෙන් check කරලා (OWASP).
- **Frame එක ඇතුළේ confirm() box එකක් ඊට වඩා දුර්වලයි:** browsers වලට ඒක නොපෙන්නා ඉන්න පුළුවන් (OWASP).
- **වෙන් කරන්න:** button එකට frame කරන්න පුළුවන් පොඩි page එකක්. අනිත් pages ඔක්කොටම 'none'.

**උදාහරණය**

_Frame කරන්න එකක්, අහන්න එකක්_

```
/buy-button
  frame-ancestors *
  → /confirm open කරනවා

/confirm
  frame-ancestors 'none'
  → “Lamp එකක් 25ට ඕනෙද?”
```

_Words to know:_ Top-level window · _Message:_ Order a lamp? (nobody may frame this)

---

### 8. In a Next.js app · Next.js app එකකදී

**Watch:** The shop sends the header with every page (“on every page ✓”). Ana visits the shop herself, and everything’s as before (“shop: works ✓”). Then she opens the trick page, and its frame has nothing in it (“stays empty”).

**බලන්න:** Shop එක හැම page එකක් එක්කම header එක යවනවා (“හැම page එකකම ✓”). Ana shop එකට කෙලින්ම යනවා, ඔක්කොම කලින් වගේමයි (“shop එක: වැඩ ✓”). ඊට පස්සේ එයා රවට්ටන page එක open කරනවා, ඒකේ frame එකේ මුකුත් නැහැ (“හිස්”).

#### Beginner

**In simple words**

The shop doesn’t do magic on each letter by hand. It just buys a big box of magic paper. Now nobody can forget it.

**Like in real life**

Cars that switch their lights on by themselves.

**සරලව කිව්වොත්**

Shop එක එක එක ලියුමට අතින් magic කරන්නේ නැහැ. Magic කොළ ලොකු පෙට්ටියක් ගන්නවා. දැන් කාටවත් අමතක වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lights තමන්ම පත්තු වෙන cars වගේ.

#### Advanced

**How it works**

- **In next.config.js:** headers() adds it to every page.
- **If you already have a CSP:** add frame-ancestors to it there (the CSP module).
- **A static export has no server:** so headers() doesn’t work (Next.js). The host has to send it: a CDN, nginx, Vercel. archi-verse is such a site.
- **Try it out:** put your page into a frame on another origin. The frame stays empty, and the console says why.
- **Test it:** one automatic test that reads the header will notice if it ever goes missing.

**Example**

_On every page_

```
// next.config.js
async headers() {
  return [{
    source: "/(.*)",
    headers: [{
      key:
        "Content-Security-Policy",
      value:
        "frame-ancestors 'none'",
    }],
  }];
}
```

**මෙය වැඩ කරන හැටි**

- **next.config.js එකේ:** headers() එකෙන් හැම page එකකටම දානවා.
- **දැනටමත් CSP එකක් තියෙනවා නම්:** frame-ancestors එකටම දාන්න (CSP module එක).
- **Static export එකකට server එකක් නැහැ:** ඒ නිසා headers() වැඩ නැහැ (Next.js). ඒක යවන්න ඕනේ host එක: CDN එකක්, nginx, Vercel. archi-verse එහෙම site එකක්.
- **Try කරලා බලන්න:** ඔයාගේ page එක වෙන origin එකක frame එකකට දාන්න. Frame එක හිස්, ඇයි කියලා console එකේ තියෙනවා.
- **Test කරන්න:** header එක බලන automatic test එකකින්, ඒක නැති වුණොත් දැනගන්න පුළුවන්.

**උදාහරණය**

_හැම page එකකම_

```
// next.config.js
async headers() {
  return [{
    source: "/(.*)",
    headers: [{
      key:
        "Content-Security-Policy",
      value:
        "frame-ancestors 'none'",
    }],
  }];
}
```

_Words to know:_ frame-ancestors · _Message:_ The shop’s page: nobody may frame it

---

## Scenarios

## Scenario: The letter that guards itself · තමන්වම බලාගන්න ලියුම

The shop uses a script to break out of frames. The trick page’s frame simply doesn’t allow scripts.

Frames වලින් එළියට පනින්න shop එක script එකක් දානවා. රවට්ටන page එකේ frame එක scripts වලට ඉඩ දෙන්නේම නැහැ.

### 1. The guard falls asleep · මුරකාරයා නිදාගන්නවා

**Watch:** Instead of the header, the shop puts a script into its page (“a script guards it”). It’s meant to break out of any frame. But the trick page’s frame doesn’t allow scripts (“scripts: off”). The guard never wakes up, Ana clicks on the balloon, and the order goes out (“lamp ordered!”). The shop uses the header after all (“in nobody’s frame”), and the frame is empty (“stays empty”).

**බලන්න:** Header එක වෙනුවට shop එක page එකට script එකක් දානවා (“මුරට script එකක්”). ඕනම frame එකකින් එළියට පනින්නයි ඒක තියෙන්නේ. හැබැයි රවට්ටන page එකේ frame එක scripts වලට ඉඩ දෙන්නේ නැහැ (“scripts: off”). මුරකාරයා ඇහැරෙන්නේ නැහැ, Ana balloon එක click කරනවා, order එක යනවා (“lamp එක order වුණා!”). අන්තිමට shop එක header එකම දානවා (“frame කරන්න බැහැ”), frame එකේ මුකුත් නැහැ (“හිස්”).

#### Beginner

**In simple words**

The letter has a tiny guard on it. “If anyone puts a card on me, I’ll shout!” But the stranger sings him a lullaby, and the guard falls asleep. Magic paper doesn’t need a guard. It can’t fall asleep.

**Like in real life**

An alarm clock whose plug anyone can pull.

**සරලව කිව්වොත්**

ලියුමේ පොඩි මුරකාරයෙක් ඉන්නවා. “කවුරුහරි මගේ උඩින් card එකක් තිබ්බොත්, මම කෑගහනවා!” හැබැයි නාඳුනන කෙනා නැළවිලි ගීයක් කියනවා, මුරකාරයාට නින්ද යනවා. Magic කොළේට මුරකාරයෙක් ඕනේ නැහැ. ඒකට නින්ද යන්නේ නැහැනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඕනම කෙනෙක්ට plug එක ගලවන්න පුළුවන් alarm clock එකක් වගේ.

#### Advanced

**How it works**

- **This is called frame busting:** a script that notices the frame and breaks out of it.
- **It only works if it runs:** the outer page decides that. A frame’s sandbox can switch scripts off and still allow forms.
- **Even without a sandbox:** Chromium didn’t let the framed page move the outer one by itself.
- **OWASP keeps such a script:** only for very old browsers.

**Example**

_Who decides?_

```
✗ a script: the outer page
✓ frame-ancestors: your page
```

**මෙය වැඩ කරන හැටි**

- **මේකට කියන්නේ frame busting:** frame එකක ඉන්නවා කියලා දැකලා, ඒකෙන් එළියට පනින script එකක්.
- **වැඩ කරන්නේ run වුණොත් විතරයි:** ඒක තීරණය කරන්නේ එළියේ page එක. Frame එකක sandbox එකෙන් scripts off කරලා, forms වලට ඉඩ දෙන්න පුළුවන්.
- **Sandbox එකක් නැති වුණත්:** frame එකේ page එකට එළියේ එක තනියම මාරු කරන්න Chromium ඉඩ දුන්නේ නැහැ.
- **OWASP මේ වගේ script එකක් තියාගන්නේ:** ගොඩක් පරණ browsers වලට විතරයි.

**උදාහරණය**

_තීරණය කරන්නේ කවුද?_

```
✗ script එකක්: එළියේ page එක
✓ frame-ancestors: ඔයාගේ page එක
```

_Words to know:_ Frame busting, Sandbox · _Message:_ The shop’s page, with a script as a guard

---

## Scenario: No frame at all · Frame එකක්වත් නැහැ

Two windows and a double click: a trick that the framing headers can’t stop. The shop has to ask Ana.

Windows දෙකකුයි double click එකකුයි: framing headers වලට නවත්තන්න බැරි රැවටිල්ලක්. Shop එක Ana ගෙන් අහන්න ඕනේ.

### 1. Two quick clicks · ඉක්මන් clicks දෙකක්

**Watch:** The trick page wants two clicks (“double-click!”). Behind it, the shop’s real page is already open in a window of its own, with Ana signed in (“shop: behind it”). The first click makes the trick page disappear (“gone!”). The second lands on the shop’s button (“lamp ordered!”). From now on, the shop asks for Ana’s passkey before it orders (“asks Ana first”).

**බලන්න:** රවට්ටන page එක clicks දෙකක් ඉල්ලනවා (“double-click කරන්න!”). ඒකට පිටිපස්සෙන් shop එකේ ඇත්ත page එක, Ana sign in වෙලා, වෙනම window එකක open වෙලා (“shop එක: පිටිපස්සේ”). පළවෙනි click එකෙන් රවට්ටන page එක නැති වෙනවා (“ගියා!”). දෙවෙනි එක වදින්නේ shop එකේ button එකට (“lamp එක order වුණා!”). මෙතනින් පස්සේ, order කරන්න කලින් shop එක Ana ගේ passkey එක ඉල්ලනවා (“Ana ගෙන් අහනවා”).

#### Beginner

**In simple words**

“Tap this card twice, quickly!” says the stranger. Ana taps once, and whoosh, he pulls the card away. Her second tap lands on the letter that was behind it.

**Like in real life**

Somebody pulls the chair away just as you sit down.

**සරලව කිව්වොත්**

“මේ card එකට ඉක්මනට දෙපාරක් තට්ටු කරන්න!” නාඳුනන කෙනා කියනවා. Ana එක පාරක් තට්ටු කරනවා, එකපාරටම එයා card එක අදිනවා. දෙවෙනි පාර වදින්නේ පිටිපස්සේ තිබුණ ලියුමට.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා වාඩි වෙන වෙලාවටම කවුරුහරි පුටුව අදිනවා වගේ.

#### Advanced

**How it works**

- **This is DoubleClickjacking (Paulos Yibelo, 2024):** there are two windows and no frame, so frame-ancestors and X-Frame-Options can’t help.
- **Lax cookies don’t help either:** the shop’s page is opened in the normal way, so the cookie goes along.
- **The fix (OWASP):** for things that matter, show what’s about to happen, and have Ana confirm it properly, for example with a passkey that the server checks.
- **Buttons that stay off until the mouse moves:** that’s extra protection, and not enough alone.

**Example**

_Two windows, no frame_

```
✗ frame-ancestors, X-Frame-Options
✓ a passkey before the order
```

**මෙය වැඩ කරන හැටි**

- **මේකට කියන්නේ DoubleClickjacking (Paulos Yibelo, 2024):** windows දෙකක් තියෙනවා, frame එකක් නැහැ, ඒ නිසා frame-ancestors, X-Frame-Options වලින් වැඩක් නැහැ.
- **Lax cookies වලිනුත් වැඩක් නැහැ:** shop එකේ page එක සාමාන්‍ය විදිහට open වෙන නිසා, cookie එකත් යනවා.
- **විසඳුම (OWASP):** වැදගත් දේවල් වලට, වෙන්න යන දේ පෙන්නලා, Ana ගෙන් හරියට අහන්න, server එක check කරන passkey එකකින් වගේ.
- **Mouse එක හෙල්ලෙනකම් off වෙලා තියෙන buttons:** ඒක අමතර ආරක්ෂාවක්, ඒක විතරක් මදි.

**උදාහරණය**

_Windows දෙකක්, frame එකක් නැහැ_

```
✗ frame-ancestors, X-Frame-Options
✓ order එකට කලින් passkey එකක්
```

_Words to know:_ DoubleClickjacking, Top-level window · _Message:_ The second click: an order

---

## Parts of the scene

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                                                                        | සිංහල                                                                                                                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                                                                                                        | Browser                                                                                                                                                                                                                    |
| Simple summary    | Ana’s hand, with the pen.                                                                                                                                                                                                                                      | පෑන අල්ලන් ඉන්න Ana ගේ අත.                                                                                                                                                                                                    |
| Like in real life | Like a pen: it writes on whatever lies under it.                                                                                                                                                                                                               | පෑනක් වගේ: යටින් තියෙන ඕනම දෙයක ලියනවා.                                                                                                                                                                                         |
| What it does      | Shows Ana the pages; Clicks where Ana clicks                                                                                                                                                                                                                   | Ana ට pages පෙන්නනවා; Ana click කරන තැන click කරනවා                                                                                                                                                                         |
| Talks to          | Trick page; Friend’s page; Shop                                                                                                                                                                                                                                | Trick page; Friend’s page; Shop                                                                                                                                                                                            |
| Technical summary | Shows pages and frames, sends each click to whatever is on top, and obeys frame-ancestors.                                                                                                                                                                     | Pages සහ frames පෙන්නනවා, හැම click එකක්ම උඩින්ම තියෙන දේට යවනවා, frame-ancestors අහනවා.                                                                                                                                        |
| How it works      | When a page has a frame, the browser fetches the framed page, reads its headers, and compares frame-ancestors with every page around it. If one doesn’t fit, the frame stays empty. A click goes to the topmost thing under the mouse, even if it’s invisible. | Page එකක frame එකක් තියෙනවා නම්, browser එක ඒ page එක ගෙනල්ලා, headers කියවලා, වටේ තියෙන හැම page එකක්ම frame-ancestors එක්ක බලනවා. එකක් හරි ගැළපෙන්නේ නැත්නම් frame එක හිස්. Click එකක් යන්නේ mouse එක යට උඩින්ම තියෙන දේට, ඒක පේන්නේ නැති වුණත්. |
| Responsibilities  | Check who may frame a page; Keep the outer and inner page apart; Hold back cookies, if SameSite says so                                                                                                                                                        | Page එකක් frame කරන්න පුළුවන් කාටද කියලා බලනවා; එළියේ page එකයි ඇතුළේ එකයි වෙන් කරනවා; SameSite කියනවා නම් cookies තියාගන්නවා                                                                                                             |
| Inputs            | Pages and their headers; Ana’s clicks                                                                                                                                                                                                                          | Pages සහ ඒවායේ headers; Ana ගේ clicks                                                                                                                                                                                      |
| Outputs           | Requests; Filled or empty frames                                                                                                                                                                                                                               | Requests; පිරුණු හෝ හිස් frames                                                                                                                                                                                                 |
| Examples          | order a lamp?; shop: works ✓                                                                                                                                                                                                                                   | lamp එකක් ඕනෙද?; shop එක: වැඩ ✓                                                                                                                                                                                             |
| Advantages        | Enforces the header, whatever the outer page does                                                                                                                                                                                                              | එළියේ page එක මොනවා කළත් header එක බලාත්මක කරනවා                                                                                                                                                                              |
| Limitations       | Can’t know what Ana meant to click on                                                                                                                                                                                                                          | Ana ට ඇත්තටම click කරන්න ඕන වුණේ මොකක්ද කියලා දන්නේ නැහැ                                                                                                                                                                         |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                                                                                                  |                                                                                                                                                                                                                            |

### Trick page (trick)

|                   | English                                                                                                                                                                           | සිංහල                                                                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Document (other.example)                                                                                                                                                          | Document (other.example)                                                                                                                                    |
| Simple summary    | The stranger’s birthday card.                                                                                                                                                     | නාඳුනන කෙනාගේ birthday card එක.                                                                                                                              |
| Like in real life | Like a wrapped present with something else inside.                                                                                                                                | ඇතුළේ වෙන දෙයක් තියෙන, ලස්සනට ඔතපු තෑග්ගක් වගේ.                                                                                                                    |
| What it does      | Looks nice; Hides what’s underneath                                                                                                                                               | ලස්සනට පේනවා; යට තියෙන දේ හංගනවා                                                                                                                              |
| Talks to          | Ana’s browser; Shop, in a frame                                                                                                                                                   | Ana’s browser; Shop, in a frame                                                                                                                             |
| Technical summary | Shows Ana a harmless button, with somebody else’s page lying invisibly over it.                                                                                                   | Ana ට හානියක් නැති button එකක් පෙන්නනවා, ඒක උඩින් වෙන කෙනෙක්ගේ page එකක් නොපෙනී තියෙනවා.                                                                               |
| How it works      | It frames a real page of another site and makes it see-through. It can’t read that page or press its buttons. So it needs a real click from Ana, and gives her a reason to click. | වෙන site එකක ඇත්ත page එකක් frame කරලා, විනිවිද පේන්න හදනවා. ඒ page එක කියවන්නවත්, buttons ඔබන්නවත් ඒකට බැහැ. ඒ නිසා Ana ගෙන් ඇත්ත click එකක් ඕනේ, click කරන්න හේතුවක් දෙනවා. |
| Responsibilities  | None: it doesn’t belong to the shop                                                                                                                                               | මුකුත් නැහැ: මේක shop එකේ නෙවෙයි                                                                                                                                |
| Inputs            | A page that may be framed                                                                                                                                                         | Frame කරන්න පුළුවන් page එකක්                                                                                                                                    |
| Outputs           | A click that Ana didn’t mean                                                                                                                                                      | Ana ට ඕන නොවුණ click එකක්                                                                                                                                     |
| Examples          | win a balloon!; just a balloon                                                                                                                                                    | balloon එකක් දිනන්න!; balloon එක විතරයි                                                                                                                          |
| Advantages        | Needs no bug in the other site                                                                                                                                                    | අනිත් site එකේ bug එකක් ඕනේ නැහැ                                                                                                                               |
| Limitations       | One header stops it                                                                                                                                                               | එක header එකකින් නවතිනවා                                                                                                                                       |
| Technologies      | Any web page                                                                                                                                                                      |                                                                                                                                                             |

### Friend’s page (friend)

|                   | English                                                                                                                                    | සිංහල                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Kind              | Document (friend.example)                                                                                                                  | Document (friend.example)                                                                                             |
| Simple summary    | The scrapbook with a window.                                                                                                               | ජනේලයක් තියෙන scrapbook එක.                                                                                             |
| Like in real life | Like a picture frame on your friend’s wall.                                                                                                | යාළුවාගේ බිත්තියේ එල්ලලා තියෙන පින්තූර රාමුවක් වගේ.                                                                              |
| What it does      | Shows the shop’s postcard; Doesn’t hide anything                                                                                           | Shop එකේ postcard එක පෙන්නනවා; මුකුත් හංගන්නේ නැහැ                                                                         |
| Talks to          | Ana’s browser; Shop, in a frame                                                                                                            | Ana’s browser; Shop, in a frame                                                                                       |
| Technical summary | Frames the shop’s page openly, because the shop allows it.                                                                                 | Shop එක ඉඩ දෙන නිසා, shop එකේ page එක පේන්නම frame කරනවා.                                                               |
| How it works      | It uses the same iframe as the trick page. To the browser, the only difference is its origin, which the shop has put into frame-ancestors. | පාවිච්චි කරන්නේ රවට්ටන page එකේ වගේම iframe එකක්. Browser එකට පේන වෙනස origin එක විතරයි, shop එක ඒක frame-ancestors එකට දාලා. |
| Responsibilities  | Show the frame visibly; Be worth the shop’s trust                                                                                          | Frame එක පේන්න තියනවා; Shop එකේ විශ්වාසය රකිනවා                                                                            |
| Inputs            | The shop’s page                                                                                                                            | Shop එකේ page එක                                                                                                      |
| Outputs           | A page with the shop in it                                                                                                                 | Shop එකත් තියෙන page එකක්                                                                                                |
| Examples          | a lamp blog                                                                                                                                | lamp blog එකක්                                                                                                         |
| Advantages        | Visitors see the lamp without leaving                                                                                                      | එතනින් යන්නේ නැතුවම lamp එක බලන්න පුළුවන්                                                                                     |
| Limitations       | If it’s hacked, it can trick the shop’s visitors                                                                                           | ඒක hack වුණොත්, shop එකේ අයව රවට්ටන්න පුළුවන්                                                                                |
| Technologies      | Blogs, Partner sites, Dashboards                                                                                                           |                                                                                                                       |

### Shop, in a frame (frame)

|                   | English                                                                                                                                                                                                  | සිංහල                                                                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Frame (iframe)                                                                                                                                                                                           | Frame (iframe)                                                                                                                                                                         |
| Simple summary    | The letter underneath.                                                                                                                                                                                   | යටින් තියෙන ලියුම.                                                                                                                                                                          |
| Like in real life | Like a postcard behind a window in a page.                                                                                                                                                               | පිටුවක ජනේලයකට පිටිපස්සෙන් තියෙන postcard එකක් වගේ.                                                                                                                                            |
| What it does      | Shows the shop in another page; Takes the click, seen or unseen                                                                                                                                          | වෙන page එකක shop එක පෙන්නනවා; පෙනුණත් නැතත් click එක ගන්නවා                                                                                                                                |
| Talks to          | Trick page; Friend’s page; Shop                                                                                                                                                                          | Trick page; Friend’s page; Shop                                                                                                                                                        |
| Technical summary | The shop’s real page, loaded inside another one. It works as always, and can’t tell whether Ana sees it.                                                                                                 | තව page එකක් ඇතුළට ගෙනාපු, shop එකේ ඇත්ත page එක. හැමදාම වගේ වැඩ කරනවා, Ana ට පේනවද කියලා දන්නේ නැහැ.                                                                                        |
| How it works      | It’s a page with a server, scripts and, perhaps, a signed-in user. Its requests come from the shop’s own origin, so they pass every CSRF check. Only the headers it came with decide whether it’s shown. | Server එකක්, scripts, සමහරවිට sign in වුණ කෙනෙක් ඉන්න page එකක්. ඒකේ requests එන්නේ shop එකේම origin එකෙන්, ඒ නිසා CSRF checks ඔක්කොම pass. පෙන්නනවද නැද්ද තීරණය වෙන්නේ ඒකත් එක්ක ආපු headers වලින් විතරයි. |
| Responsibilities  | Do nothing that matters with a single click                                                                                                                                                              | එක click එකකින් වැදගත් දෙයක් කරන්නේ නැහැ                                                                                                                                                    |
| Inputs            | The shop’s page; Clicks                                                                                                                                                                                  | Shop එකේ page එක; Clicks                                                                                                                                                               |
| Outputs           | Real requests to the shop                                                                                                                                                                                | Shop එකට යන ඇත්ත requests                                                                                                                                                               |
| Examples          | shows the shop; stays empty                                                                                                                                                                              | shop එක පේනවා; හිස්                                                                                                                                                                      |
| Advantages        | Useful: one site’s service inside another                                                                                                                                                                | ප්‍රයෝජනවත්: එක site එකක service එක තව එකක් ඇතුළේ                                                                                                                                          |
| Limitations       | The outer page decides how it looks                                                                                                                                                                      | පේන විදිහ තීරණය කරන්නේ එළියේ page එක                                                                                                                                                        |
| Technologies      | iframe, Payment buttons, Maps, Video players                                                                                                                                                             |                                                                                                                                                                                        |

### Shop (shop)

|                   | English                                                                                                                                                                      | සිංහල                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (shop.example)                                                                                                                                                    | Web server (shop.example)                                                                                                                                     |
| Simple summary    | The one who gets the letters, and buys the magic paper.                                                                                                                      | ලියුම් ලැබෙන, magic කොළ ගන්න කෙනා.                                                                                                                                |
| Like in real life | Like a shopkeeper who believes every real signature.                                                                                                                         | ඇත්ත signature එකක් දැක්කම විශ්වාස කරන කඩේ මාමා කෙනෙක් වගේ.                                                                                                         |
| What it does      | Sends out its pages; Says who may frame them; Takes the orders                                                                                                               | Pages යවනවා; Frame කරන්න පුළුවන් කාටද කියනවා; Orders ගන්නවා                                                                                                         |
| Talks to          | Shop, in a frame; Ana’s browser                                                                                                                                              | Shop, in a frame; Ana’s browser                                                                                                                               |
| Technical summary | Sends the page with the header that says who may frame it, and receives the orders.                                                                                          | Frame කරන්න පුළුවන් කාටද කියන header එකත් එක්ක page එක යවනවා, orders ගන්නවා.                                                                                          |
| How it works      | It sends frame-ancestors with every HTML page, and marks its cookie SameSite. When an order arrives, it can’t see what Ana saw, so for things that matter it asks her again. | හැම HTML page එකක් එක්කම frame-ancestors යවනවා, cookie එකට SameSite දානවා. Order එකක් ආවම, Ana දැක්කේ මොකක්ද කියලා ඒකට පේන්නේ නැහැ, ඒ නිසා වැදගත් දේවල් වලට ආයෙත් අහනවා. |
| Responsibilities  | Send frame-ancestors on every page; Set SameSite on its cookies; Confirm what matters                                                                                        | හැම page එකකම frame-ancestors යවනවා; Cookies වලට SameSite දානවා; වැදගත් දේවල් ආයෙත් අහනවා                                                                        |
| Inputs            | Requests for pages; Orders                                                                                                                                                   | Pages ඉල්ලන requests; Orders                                                                                                                                   |
| Outputs           | Pages with headers                                                                                                                                                           | Headers තියෙන pages                                                                                                                                            |
| Examples          | in nobody’s frame; me + friend                                                                                                                                               | frame කරන්න බැහැ; මමයි යාළුවායි                                                                                                                                   |
| Advantages        | One header protects every button                                                                                                                                             | එක header එකකින් හැම button එකක්ම ආරක්ෂා වෙනවා                                                                                                                    |
| Limitations       | Can’t tell a tricked click from a real one                                                                                                                                   | රවට්ටපු click එකයි ඇත්ත එකයි වෙන් කරගන්න බැහැ                                                                                                                        |
| Technologies      | Next.js, Express with Helmet, nginx, A CDN                                                                                                                                   |                                                                                                                                                               |

## Words to know

| Term               | English                                                                              | සිංහල                                                                               |
| ------------------ | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Frame (iframe)     | A window in a page that shows another page.                                          | තව page එකක් පෙන්නන, page එකක තියෙන ජනේලයක්.                                           |
| Clickjacking       | Tricking someone into clicking on something other than what they see.                | පේන දේ නෙවෙයි, වෙන දෙයක් click කරන්න කෙනෙක්ව රවට්ටන එක.                                 |
| CSRF token         | A secret in a site’s own form, which shows that the form is really its own.          | Form එක ඇත්තටම site එකේම එකක් කියලා පෙන්නන, ඒකේ තියෙන රහසක්.                             |
| frame-ancestors    | The part of a CSP that says which pages may show this one in a frame.                | මේ page එක frame එකක පෙන්නන්න පුළුවන් මොන pages වලටද කියන, CSP එකේ කොටස.                 |
| Ancestor           | Every page around a frame: the one it’s in, the one around that, and so on.          | Frame එකක් වටේ තියෙන හැම page එකක්ම: ඒක තියෙන එක, ඒක වටේ තියෙන එක, ඒ වගේ.               |
| X-Frame-Options    | The older header against framing. It can say only: nobody, or just my own origin.    | Framing වලට එරෙහි පරණ header එක. කියන්න පුළුවන්: කාටවත් බැහැ, නැත්නම් මගේම origin එකට විතරයි. |
| SameSite           | A cookie’s rule about whether it goes along when another site is involved.           | වෙන site එකක් සම්බන්ධ වෙද්දී cookie එක යනවද නැද්ද කියන නීතිය.                               |
| Top-level window   | A tab or window of its own, with its address at the top. The opposite of a frame.    | උඩින් address එක පේන, වෙනම tab එකක් හෝ window එකක්. Frame එකක අනිත් පැත්ත.                |
| Frame busting      | A script that tries to break its page out of a frame. Easy to switch off.            | Page එක frame එකකින් එළියට ගන්න හදන script එකක්. ලේසියෙන් off කරන්න පුළුවන්.                  |
| Sandbox            | A setting of a frame that takes rights away from the page in it, such as scripts.    | Frame එකක page එකෙන් scripts වගේ අයිති අයින් කරන, frame එකේ setting එකක්.                |
| DoubleClickjacking | A trick with two windows: the first click closes one, the second lands on the other. | Windows දෙකක රැවටිල්ලක්: පළවෙනි click එකෙන් එකක් වැහෙනවා, දෙවෙනි එක අනිත් එකට වදිනවා.        |

## Message captions

| Message             | English                                           | සිංහල                                             |
| ------------------- | ------------------------------------------------- | ------------------------------------------------ |
| open-friend         | Ana opens her friend’s page                       | Ana යාළුවාගේ page එක open කරනවා                   |
| open-trick          | Ana opens the trick page                          | Ana රවට්ටන page එක open කරනවා                     |
| frame-tag           | The page has a frame: show the shop here          | Page එකේ frame එකක්: shop එක මෙතන පෙන්නන්න          |
| frame-request       | GET the shop’s page, for a frame                  | Frame එකකට, shop එකේ page එක GET කරනවා           |
| page-open           | The shop’s page: anyone may frame it              | Shop එකේ page එක: ඕනම කෙනෙක්ට frame කරන්න පුළුවන්     |
| page-none           | The shop’s page: nobody may frame it              | Shop එකේ page එක: කාටවත් frame කරන්න බැහැ          |
| page-friend         | The shop’s page: itself and a friend may frame it | Shop එකේ page එක: තමන්ටයි යාළුවෙක්ටයි frame කරන්න පුළුවන් |
| click-balloon       | Ana clicks on the balloon                         | Ana balloon එක click කරනවා                       |
| click-order         | The click lands on the hidden button              | Click එක වදින්නේ හැංගිලා තියෙන button එකට            |
| order-post          | The order, from the shop’s own page               | Order එක, shop එකේම page එකෙන්                    |
| frame-request-plain | GET the shop’s page, without the cookie           | Shop එකේ page එක GET කරනවා, cookie එක නැතුව       |
| page-signed-out     | The shop’s page, for someone who isn’t signed in  | Sign in නොවුණ කෙනෙක්ට, shop එකේ page එක            |
| order-plain         | The order, without the cookie                     | Order එක, cookie එක නැතුව                         |
| buy-tag             | The page has a frame: show the Buy button here    | Page එකේ frame එකක්: Buy button එක මෙතන පෙන්නන්න    |
| buy-request         | GET the Buy button                                | Buy button එක GET කරනවා                          |
| buy-button          | The Buy button: everyone may frame it             | Buy button එක: හැමෝටම frame කරන්න පුළුවන්            |
| click-buy           | The click lands on the hidden Buy button          | Click එක වදින්නේ හැංගිලා තියෙන Buy button එකට        |
| confirm-request     | A window of the shop’s own opens                  | Shop එකේම window එකක් open වෙනවා                  |
| confirm-page        | Order a lamp? (nobody may frame this)             | Lamp එකක් ඕනෙද? (මේක කාටවත් frame කරන්න බැහැ)       |
| confirm-no          | Ana says no                                       | Ana එපා කියනවා                                    |
| own-visit           | The shop’s page opens in a window of its own      | Shop එකේ page එක වෙනම window එකක open වෙනවා      |
| page-script         | The shop’s page, with a script as a guard         | මුරකාරයෙක් විදිහට script එකක් තියෙන, shop එකේ page එක  |
| click-one           | The first click                                   | පළවෙනි click එක                                   |
| order-own           | The second click: an order                        | දෙවෙනි click එක: order එකක්                        |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English            | සිංහල               |
| ------------- | ------------------ | ------------------ |
| lamp-blog     | a lamp blog        | lamp blog එකක්      |
| shows-shop    | shows the shop     | shop එක පේනවා      |
| me-too        | me too!            | මටත් පුළුවන්!          |
| balloon       | win a balloon!     | balloon එකක් දිනන්න!  |
| invisible     | you can’t see me   | මාව පේන්නේ නැහැ     |
| clicked-order | clicked: Order     | click වුණේ: Order   |
| ordered       | lamp ordered!      | lamp එක order වුණා! |
| cookie-ok     | cookie: Ana ✓      | cookie: Ana ✓      |
| token-ok      | token ✓            | token ✓            |
| own-page      | own page ✓         | අපේම page එක ✓     |
| nobody        | in nobody’s frame  | frame කරන්න බැහැ    |
| stays-empty   | stays empty        | හිස්                 |
| just-balloon  | just a balloon     | balloon එක විතරයි    |
| me-and-friend | me + friend        | මමයි යාළුවායි         |
| forgotten     | header forgotten   | header එක අමතකයි    |
| not-signed-in | not signed in      | sign in වෙලා නැහැ  |
| who           | who is this?       | මේ කවුද?            |
| buy           | Buy button         | Buy button එක      |
| asks          | order a lamp?      | lamp එකක් ඕනෙද?     |
| no-order      | no order           | order එකක් නැහැ     |
| every-page    | on every page ✓    | හැම page එකකම ✓    |
| works         | shop: works ✓      | shop එක: වැඩ ✓     |
| script-guards | a script guards it | මුරට script එකක්     |
| scripts-off   | scripts: off       | scripts: off       |
| double-click  | double-click!      | double-click කරන්න! |
| behind        | shop: behind it    | shop එක: පිටිපස්සේ    |
| gone          | gone!              | ගියා!               |
| asks-ana      | asks Ana first     | Ana ගෙන් අහනවා      |
