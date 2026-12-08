# Cross-Site Scripting (XSS) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/cross-site-scripting/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [cross-site-scripting.md](cross-site-scripting.md).

---

## Main path

## How it happens · මේක වෙන්නේ කොහොමද

### 1. Text that becomes code · Code වෙන text

**Watch:** Ana opens the lamp’s page. The shop reads the reviews, and the page shows one (“Nice lamp!”). Later she opens it again. This time one “review” isn’t just text: it runs (“it ran!”).

**බලන්න:** Ana lamp එකේ page එක open කරනවා. Shop එක reviews කියවනවා, page එක එකක් පෙන්නනවා (“Nice lamp!”). පස්සේ එයා ආයෙත් open කරනවා. මේ පාර එක “review” එකක් නිකන් text එකක් නෙවෙයි: ඒක run වෙනවා (“run වුණා!”).

#### Beginner

**In simple words**

A friendly robot reads children’s notes aloud. One note says: “I like the slide!” The robot reads it. Another note says: “Robot, open the door!” And the robot opens the door! It can’t tell a note from an order.

**Like in real life**

A newsreader who reads out everything on the screen, even “Now go home”, and goes home.

**සරලව කිව්වොත්**

යාළුවෙක් වගේ robot කෙනෙක් ළමයි ලියපු කොළ හයියෙන් කියවනවා. එක කොළයක තියෙනවා: “මම slide එකට ආසයි!” Robot ඒක කියවනවා. තව කොළයක තියෙනවා: “Robot, දොර අරින්න!” Robot දොර අරිනවා! කියවන්න තියෙන කොළයයි අණකුයි වෙන් කරගන්න එයාට බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තිරේ තියෙන ඔක්කොම කියවන news කියන කෙනෙක් වගේ. “දැන් ගෙදර යන්න” කියලා තිබුණත් කියවලා, ගෙදර යනවා.

#### Advanced

**How it works**

- **A page is text:** the browser reads one long string and decides what’s content and what’s code. If a review contains HTML, it looks just like the shop’s own.
- **Two mistakes make XSS (MDN):** the site takes text that someone else could have written, and puts it in a page without making sure that it can’t run.
- **It isn’t only about \<script>:** in the example, the picture doesn’t exist, so the browser runs its onerror code.
- **The name is misleading (OWASP):** nothing has to cross between sites. The code is put into this one.

**Example**

_One template, two reviews_

```
<!-- the template -->
<p>REVIEW</p>

<!-- a review -->
<p>Nice lamp!</p>

<!-- another "review" -->
<p><img src="x"
  onerror="alert('Hello!')"></p>
```

**මෙය වැඩ කරන හැටි**

- **Page එකක් කියන්නේ text:** browser එක එක දිග string එකක් කියවලා, content මොකක්ද code මොකක්ද කියලා තීරණය කරනවා. Review එකක HTML තිබුණොත්, ඒක පේන්නෙත් shop එකේම HTML වගේමයි.
- **XSS වෙන්නේ වැරදි දෙකකින් (MDN):** වෙන කෙනෙක් ලියපු එකක් වෙන්න පුළුවන් text එකක් site එක ගන්නවා, ඒක run වෙන්න බැරි වෙන විදිහට හදන්නේ නැතුව page එකට දානවා.
- **\<script> විතරක් නෙවෙයි:** උදාහරණයේ පින්තූරේ ඇත්තටම නැහැ, ඒ නිසා browser එක ඒකේ onerror code එක run කරනවා.
- **නම නොමඟ යවනවා (OWASP):** sites අතර මුකුත් යන්න ඕනේ නැහැ. Code එක දාන්නේ මේ site එකටමයි.

**උදාහරණය**

_එක template එකයි, reviews දෙකයි_

```
<!-- the template -->
<p>REVIEW</p>

<!-- a review -->
<p>Nice lamp!</p>

<!-- another "review" -->
<p><img src="x"
  onerror="alert('Hello!')"></p>
```

_Words to know:_ Cross-site scripting (XSS), Untrusted data · _Message:_ The page, with a review that runs

---

### 2. What the script can do · Script එකට කරන්න පුළුවන් දේ

**Watch:** The script is in the page. It reads what Ana sees (“reads the page”). It sends a request, and the shop can’t tell the difference (“looks like Ana”). Then it draws something that the shop never made (“fake sign-in box”).

**බලන්න:** Script එක දැන් page එකේ. ඒක Ana ට පේන දේ කියවනවා (“page එක කියවනවා”). Request එකක් යවනවා, shop එකට වෙනස පේන්නේ නැහැ (“Ana වගේමයි”). ඊට පස්සේ shop එක හදපු නැති දෙයක් පෙන්නනවා (“බොරු sign-in එකක්”).

#### Beginner

**In simple words**

The robot works in the play centre, so it has all the keys. If it obeys a bad note, the note has all the keys too. And everyone believes it, because it’s the real robot.

**Like in real life**

A stranger in the shop’s uniform, behind the counter.

**සරලව කිව්වොත්**

Robot වැඩ කරන්නේ play centre එකේ, ඒ නිසා එයා ළඟ යතුරු ඔක්කොම තියෙනවා. එයා නරක කොළයකට කීකරු වුණොත්, ඒ කොළයටත් යතුරු ඔක්කොම හම්බවෙනවා. ඇත්තම robot නිසා හැමෝම විශ්වාස කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Shop එකේ uniform එක ඇඳගෙන, counter එක පිටිපස්සේ ඉන්න නාඳුනන කෙනෙක් වගේ.

#### Advanced

**How it works**

- **The same rights as the shop’s own code (MDN):** it can read and change the page, read localStorage, and send requests as Ana.
- **The same-origin policy doesn’t help:** it keeps other sites’ scripts out, but this one runs inside the shop’s page.
- **What it can’t do:** read HttpOnly cookies, or look into other sites’ pages. But it doesn’t need the cookie to act as Ana (the cookie module), and a token in localStorage is there for the taking (the OAuth 2.0 module).
- **How bad is it?** That depends on who opens the page. For a member of staff, it’s everything they’re allowed to do.

**Example**

_A script in the shop’s page_

```
✓ reads what’s on the page
✓ reads localStorage
✓ changes what Ana sees
✓ sends requests as Ana
✗ reads an HttpOnly cookie
✗ reads another site’s pages
```

**මෙය වැඩ කරන හැටි**

- **Shop එකේම code එකට තියෙන අයිතිම (MDN):** page එක කියවන්න, වෙනස් කරන්න, localStorage කියවන්න, Ana විදිහට requests යවන්න පුළුවන්.
- **Same-origin policy එක උදව් වෙන්නේ නැහැ:** ඒකෙන් නවත්තන්නේ වෙන sites වල scripts. මේක run වෙන්නේ shop එකේ page එක ඇතුළේමයි.
- **කරන්න බැරි දේ:** HttpOnly cookies කියවන්න, වෙන sites වල pages බලන්න. හැබැයි Ana විදිහට වැඩ කරන්න cookie එක කියවන්න ඕනේ නැහැ (cookie module එක), localStorage එකේ token එකක් තිබුණොත් ඒක ගන්නත් පුළුවන් (OAuth 2.0 module එක).
- **කොච්චර නරකද?** ඒක page එක open කරන්නේ කවුද කියන එක මත තියෙන්නේ. Staff කෙනෙක් නම්, එයාට කරන්න පුළුවන් හැමදේම.

**උදාහරණය**

_Shop එකේ page එකේ script එකක්_

```
✓ page එක කියවනවා
✓ localStorage කියවනවා
✓ Ana ට පේන දේ වෙනස් කරනවා
✓ Ana විදිහට requests යවනවා
✗ HttpOnly cookie එකක් කියවනවා
✗ වෙන site එකක pages කියවනවා
```

_Words to know:_ Same-origin policy · _Message:_ GET /account, sent by the script, with Ana’s cookie

---

## Three ways in · එන පාරවල් තුනක්

### 3. Stored · Stored

**Watch:** The attacker sends a “review”, and the shop saves it (“saved for everyone”). Ana opens the page and it runs (“it ran!”). She comes back the next day, and it runs again (“ran again”).

**බලන්න:** Attacker “review” එකක් යවනවා, shop එක ඒක save කරනවා (“හැමෝටම save වුණා”). Ana page එක open කරනවා, ඒක run වෙනවා (“run වුණා!”). එයා පහුවදා ආයෙත් එනවා, ඒක ආයෙත් run වෙනවා (“ආයෙත් run වුණා”).

#### Beginner

**In simple words**

Someone pins a bad note on the board. Now the robot reads it to every child who comes in, today and tomorrow, until somebody takes it down.

**Like in real life**

A wrong road sign. Everyone who drives past it gets lost.

**සරලව කිව්වොත්**

කවුරුහරි board එකේ නරක කොළයක් ගහනවා. දැන් robot ඒක එන හැම ළමයෙක්ටම කියවනවා, අදත් හෙටත්, කවුරුහරි ඒක ගලවනකම්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වැරදි පාරක් පෙන්නන road sign එකක් වගේ. ඒක ළඟින් යන හැමෝම අතරමං වෙනවා.

#### Advanced

**How it works**

- **The text is saved:** then it’s shown to everyone who opens the page. That makes this kind particularly severe (MDN).
- **Ana does nothing wrong:** there’s no strange link to click.
- **Any saved text can do it:** a name, an address, a support message. If only your own staff can see it, that’s worse, not better: they have more rights (step 2).
- **Your database isn’t a trusted source:** neither is data from another team, or an import (OWASP).

**Example**

_The server builds the page (unsafe)_

```
const items = reviews.map(
  (r) => `<li>${r.text}</li>`,
);
res.send(items.join(""));
```

**මෙය වැඩ කරන හැටි**

- **Text එක save වෙනවා:** ඊට පස්සේ page එක open කරන හැමෝටම පෙන්නනවා. ඒ නිසා මේ වර්ගය විශේෂයෙන්ම බරපතලයි (MDN).
- **Ana වැරැද්දක් කරන්නේ නැහැ:** click කරන්න අමුතු link එකක් නැහැ.
- **Save වෙන ඕනම text එකක් වෙන්න පුළුවන්:** නමක්, address එකක්, support message එකක්. ඒක පේන්නේ ඔයාගේ staff එකට විතරක් නම් හොඳ නෙවෙයි, තව නරකයි: එයාලට අයිතිවාසිකම් වැඩියි (පියවර 2).
- **ඔයාගේ database එක විශ්වාස කරන්න පුළුවන් තැනක් නෙවෙයි:** තව team එකකින් එන data, import කරපු data ත් එහෙමයි (OWASP).

**උදාහරණය**

_Server එක page එක හදනවා (ආරක්ෂිත නැහැ)_

```
const items = reviews.map(
  (r) => `<li>${r.text}</li>`,
);
res.send(items.join(""));
```

_Words to know:_ Stored XSS · _Message:_ A “review” that’s really code

---

### 4. Reflected · Reflected

**Watch:** The attacker sends Ana a link. She opens it, and the bad text travels to the shop inside the address. The shop’s search page repeats it (“repeats the link”), so it runs in Ana’s page (“it ran!”). The database has nothing to do with it (“nothing saved”).

**බලන්න:** Attacker Ana ට link එකක් එවනවා. එයා ඒක open කරනවා, නරක text එක address එක ඇතුළේම shop එකට යනවා. Shop එකේ search page එක ඒක ආපහු කියනවා (“link එකම ආපහු කියනවා”), ඒ නිසා ඒක Ana ගේ page එකේ run වෙනවා (“run වුණා!”). Database එකට මේකේ සම්බන්ධයක් නැහැ (“save වුණේ නැහැ”).

#### Beginner

**In simple words**

Someone gives you a folded note: “Show this to the robot!” You do. The robot reads it, and opens the door. The note was never on the board. You carried it there yourself.

**Like in real life**

A parrot that repeats whatever you say to it.

**සරලව කිව්වොත්**

කවුරුහරි ඔයාට නවපු කොළයක් දෙනවා: “මේක robot ට පෙන්නන්න!” ඔයා පෙන්නනවා. Robot ඒක කියවලා දොර අරිනවා. ඒ කොළය board එකේ තිබුණෙම නැහැ. ඒක අරන් ගියේ ඔයාමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා කියන ඕනම දෙයක් ආපහු කියන ගිරවෙක් වගේ.

#### Advanced

**How it works**

- **The text is in the request:** usually in the address, and the server puts it straight into its answer: “Results for …”.
- **Someone has to open the link:** but it really does lead to the shop, so it looks trustworthy.
- **SameSite doesn’t stop it:** with Lax, opening a link brings the cookie along (the cookie module). And once the script runs, its requests come from the shop’s own page.
- **Error pages count too:** “Page … not found” is a common place.

**Example**

_A search page (unsafe)_

```
// GET /search?q=lamp
app.get("/search", (req, res) => {
  const { q } = req.query;
  res.send(`Results for ${q}`);
});
```

**මෙය වැඩ කරන හැටි**

- **Text එක තියෙන්නේ request එකේ:** සාමාන්‍යයෙන් address එකේ. Server එක ඒක කෙළින්ම උත්තරේට දානවා: “Results for …”.
- **කවුරුහරි link එක open කරන්න ඕනේ:** හැබැයි ඒක ඇත්තටම යන්නේ shop එකට, ඒ නිසා විශ්වාස කරන්න පුළුවන් වගේ පේනවා.
- **SameSite මේක නවත්තන්නේ නැහැ:** Lax නම්, link එකක් open කරද්දී cookie එකත් යනවා (cookie module එක). Script එක run වුණාට පස්සේ, ඒකේ requests එන්නේ shop එකේම page එකෙන්.
- **Error pages ත් එහෙමයි:** “Page … not found” කියන එක මේක නිතර වෙන තැනක්.

**උදාහරණය**

_Search page එකක් (ආරක්ෂිත නැහැ)_

```
// GET /search?q=lamp
app.get("/search", (req, res) => {
  const { q } = req.query;
  res.send(`Results for ${q}`);
});
```

_Words to know:_ Reflected XSS · _Message:_ The results page repeats the bad text

---

### 5. In the browser · Browser එක ඇතුළේදී

**Watch:** Another link, with the bad text after a #. The browser keeps that part to itself, so the shop sees a normal request (“sees only /lamp”) and answers with a clean page. Then the shop’s own front-end code puts the text into the page (“our own code adds it”), and it runs (“it ran!”).

**බලන්න:** තව link එකක්, නරක text එක # එකට පස්සේ. Browser එක ඒ කොටස තමන් ළඟම තියාගන්නවා, ඒ නිසා shop එකට පේන්නේ සාමාන්‍ය request එකක් (“පේන්නේ /lamp විතරයි”), උත්තර දෙන්නෙත් පිරිසිදු page එකකින්. ඊට පස්සේ shop එකේම front-end code එක ඒ text එක page එකට දානවා (“අපේම code එක දානවා”), ඒක run වෙනවා (“run වුණා!”).

#### Beginner

**In simple words**

This time the note isn’t for the big robot. You have a little robot at home, and it reads your notes too. The play centre never sees this note, so it can’t warn you.

**Like in real life**

A letter that you open at home. The post office doesn’t know what’s in it.

**සරලව කිව්වොත්**

මේ පාර කොළය ලොකු robot ට නෙවෙයි. ඔයාගේ ගෙදර පොඩි robot කෙනෙක් ඉන්නවා, එයත් ඔයාගේ කොළ කියවනවා. Play centre එක මේ කොළය දකින්නෙම නැහැ, ඒ නිසා ඔයාට කියන්න විදිහක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා ගෙදරදී අරින ලියුමක් වගේ. ඇතුළේ තියෙන දේ post office එක දන්නේ නැහැ.

#### Advanced

**How it works**

- **It happens in your front-end code:** so it’s called DOM-based XSS. The server may be perfect.
- **Look for a source and a sink:** a source is where the text comes from: the address, postMessage, an API answer. A sink is where it can run: innerHTML, document.write(), eval().
- **The part after # never leaves the browser:** so the server’s logs and firewalls don’t see it.
- **The fix here is one word:** textContent instead of innerHTML. It never reads the text as HTML.

**Example**

_“Ben likes it”, from the address_

```
// /lamp#from=Ben
const from = getFrom(location.hash);
const text = `${from} likes it`;

banner.innerHTML = text;   // ✗
banner.textContent = text; // ✓
```

**මෙය වැඩ කරන හැටි**

- **මේක වෙන්නේ ඔයාගේ front-end code එකේ:** ඒ නිසා DOM-based XSS කියනවා. Server එකේ කිසිම වැරැද්දක් නැති වෙන්න පුළුවන්.
- **Source එකකුයි sink එකකුයි හොයන්න:** source එකක් කියන්නේ text එක එන තැන: address එක, postMessage, API උත්තරයක්. Sink එකක් කියන්නේ ඒක run වෙන්න පුළුවන් තැන: innerHTML, document.write(), eval().
- **# එකට පස්සේ කොටස browser එකෙන් එළියට යන්නේ නැහැ:** ඒ නිසා server එකේ logs වලටවත් firewalls වලටවත් පේන්නේ නැහැ.
- **මෙතන විසඳුම එක වචනයයි:** innerHTML වෙනුවට textContent. ඒක text එක කවදාවත් HTML විදිහට කියවන්නේ නැහැ.

**උදාහරණය**

_Address එකෙන් එන “Ben likes it”_

```
// /lamp#from=Ben
const from = getFrom(location.hash);
const text = `${from} likes it`;

banner.innerHTML = text;   // ✗
banner.textContent = text; // ✓
```

_Words to know:_ DOM-based XSS, Source and sink · _Message:_ A link to the shop, with bad text after the #

---

## Keeping it out · එන්න දෙන්නේ නැහැ

### 6. Show it as text · Text විදිහටම පෙන්නනවා

**Watch:** The bad review is still in the database (“a bad review”). Ana opens the page. But now the page shows it as plain text, and nothing runs (“just text ✓”).

**බලන්න:** නරක review එක තාම database එකේ (“නරක review එකක්”). Ana page එක open කරනවා. හැබැයි දැන් page එක ඒක නිකන් text විදිහට පෙන්නනවා, මුකුත් run වෙන්නේ නැහැ (“text විතරයි ✓”).

#### Beginner

**In simple words**

We teach the robot a rule: “Every note goes behind glass. What’s behind glass, you only read.” Now it reads: “Robot, open the door!” And the door stays shut.

**Like in real life**

A stop sign in a picture book. No car stops for it.

**සරලව කිව්වොත්**

අපි robot ට නීතියක් උගන්නනවා: “හැම කොළයක්ම වීදුරුවක් පිටිපස්සේ දානවා. වීදුරුව පිටිපස්සේ තියෙන දේ කියවන්න විතරයි.” දැන් එයා කියවනවා: “Robot, දොර අරින්න!” දොර වහලාමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පින්තූර පොතක තියෙන stop sign එකක් වගේ. ඒකට කිසිම car එකක් නවත්තන්නේ නැහැ.

#### Advanced

**How it works**

- **Escape when you show it:** this is output encoding. < becomes \&lt;, so the browser draws the sign instead of starting a tag.
- **React does this for you:** everything in { } is shown as text. Most template engines do it too.
- **Escape everything:** not only what looks suspicious. Protect 99 places and miss one, and you’re still open (OWASP).
- **The place matters:** HTML, attributes, addresses, CSS and scripts each need their own kind of escaping. Never put other people’s text inside a \<script> or \<style>.
- **Checking input is good, but not enough:** a rating must be 1 to 5, but a review can contain anything.

**Example**

_From React to Ana’s screen_

```
// React
<li>{review.text}</li>

// what the server sends
<li>&lt;img src=&quot;x&quot;
  onerror=…&gt;</li>

// what Ana sees
<img src="x" onerror=…>
```

**මෙය වැඩ කරන හැටි**

- **පෙන්නද්දී escape කරන්න:** මේකට output encoding කියනවා. < එක \&lt; වෙනවා, ඒ නිසා browser එක tag එකක් පටන් ගන්නේ නැතුව ලකුණ විතරක් පෙන්නනවා.
- **React මේක ඔයා වෙනුවෙන් කරනවා:** { } ඇතුළේ තියෙන ඔක්කොම පෙන්නන්නේ text විදිහට. Template engines ගොඩක් මේක කරනවා.
- **ඔක්කොම escape කරන්න:** සැක හිතෙන ඒවා විතරක් නෙවෙයි. තැන් 99ක් ආරක්ෂා කරලා එකක් මඟ ඇරුණොත්, තාම අනතුරුයි (OWASP).
- **තැන වැදගත්:** HTML, attributes, addresses, CSS, scripts වලට escape කරන විදිහ වෙනස්. \<script> හෝ \<style> ඇතුළට අනිත් අයගේ text කවදාවත් දාන්න එපා.
- **Input check කරන එක හොඳයි, ඒත් මදි:** rating එකක් 1 ඉඳන් 5 වෙනකම් වෙන්න ඕනේ, හැබැයි review එකක ඕනම දෙයක් තියෙන්න පුළුවන්.

**උදාහරණය**

_React ඉඳන් Ana ගේ screen එකට_

```
// React
<li>{review.text}</li>

// what the server sends
<li>&lt;img src=&quot;x&quot;
  onerror=…&gt;</li>

// what Ana sees
<img src="x" onerror=…>
```

_Words to know:_ Output encoding · _Message:_ The page, with the bad review escaped

---

### 7. Where React can’t help · React එකට උදව් කරන්න බැරි තැන්

**Watch:** The shop wants bold words in reviews, so it shows them as raw HTML, and the bad code runs again (“raw HTML: it ran!”). Then the HTML is cleaned first (“cleaned ✓”). Last, a customer’s link turns out to be code, and is refused (“bad link refused ✓”).

**බලන්න:** Shop එකට reviews වල bold වචන ඕනේ, ඒ නිසා ඒවා raw HTML විදිහට පෙන්නනවා, නරක code එක ආයෙත් run වෙනවා (“raw HTML: run වුණා!”). ඊට පස්සේ HTML එක මුලින් clean කරනවා (“clean කළා ✓”). අන්තිමට, customer කෙනෙක්ගේ link එකක් ඇත්තටම code එකක්, ඒක ගන්නේ නැහැ (“නරක link එක ගත්තේ නැහැ ✓”).

#### Beginner

**In simple words**

Some notes have lovely stickers and glitter, and behind glass you can’t see them well. So a grown-up checks those notes first. Stickers may stay. Orders for the robot are cut out.

**Like in real life**

Airport security. Your suitcase may come along, but not the scissors.

**සරලව කිව්වොත්**

සමහර කොළ වල ලස්සන stickers, දිලිසෙන දේවල් තියෙනවා, වීදුරුව පිටිපස්සේ ඒවා හරියට පේන්නේ නැහැ. ඒ නිසා ලොකු කෙනෙක් ඒ කොළ මුලින් බලනවා. Stickers තියෙන්න පුළුවන්. Robot ට දෙන අණ කපලා දානවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Airport එකේ security එක වගේ. Suitcase එක ගෙනියන්න පුළුවන්, කතුර බැහැ.

#### Advanced

**How it works**

- **Raw HTML:** dangerouslySetInnerHTML switches React’s escaping off. Clean the HTML first with a tested library; OWASP recommends DOMPurify. Clean it last, don’t change it afterwards, and keep the library up to date.
- **Links:** an address that starts with javascript: is code. React 19 blocks it in href and src, but that doesn’t replace your own check (OWASP). Allow only https: and http:.
- **Direct DOM access:** a ref with innerHTML, or an old plug-in, goes around React.
- **The browser’s own cleaner:** setHTML() isn’t in all the main browsers yet (MDN, December 2026).
- **Best of all:** don’t accept HTML. Markdown without HTML is often enough.

**Example**

_Clean the HTML, check the link_

```
// raw HTML
const markup = {
  __html: DOMPurify.sanitize(html),
};
<p dangerouslySetInnerHTML={markup} />

// a link
const { protocol } = new URL(link);
const ok = protocol === "https:"
  || protocol === "http:";
```

**මෙය වැඩ කරන හැටි**

- **Raw HTML:** dangerouslySetInnerHTML එකෙන් React ගේ escaping එක off වෙනවා. මුලින් HTML එක test කරපු library එකකින් clean කරන්න; OWASP කියන්නේ DOMPurify. Clean කරන්නේ අන්තිමටම, ඊට පස්සේ වෙනස් කරන්න එපා, library එක update කරගෙන ඉන්න.
- **Links:** javascript: කියලා පටන් ගන්න address එකක් කියන්නේ code. React 19 ඒක href සහ src වල block කරනවා, හැබැයි ඔයාගේම check එකත් ඕනේ (OWASP). https: සහ http: වලට විතරක් ඉඩ දෙන්න.
- **කෙළින්ම DOM එකට යන එක:** innerHTML එක්ක ref එකක්, නැත්නම් පරණ plug-in එකක්, React මඟ අරිනවා.
- **Browser එකේම cleaner එක:** setHTML() තාම ප්‍රධාන browsers ඔක්කොගෙම නැහැ (MDN, 2026 දෙසැම්බර්).
- **හොඳම දේ:** HTML ගන්නම එපා. ගොඩක් වෙලාවට HTML නැති Markdown ඇති.

**උදාහරණය**

_HTML එක clean කරලා, link එක check කරනවා_

```
// raw HTML
const markup = {
  __html: DOMPurify.sanitize(html),
};
<p dangerouslySetInnerHTML={markup} />

// a link
const { protocol } = new URL(link);
const ok = protocol === "https:"
  || protocol === "http:";
```

_Words to know:_ HTML sanitizer, Escape hatch · _Message:_ The review’s HTML, cleaned

---

### 8. A second lock · දෙවෙනි lock එකක්

**Watch:** Suppose something slips through after all (“one slipped in”). Three more locks hold. The script isn’t on the list, so it doesn’t run (“not on the list”). The front-end code may not add unchecked text (“unchecked: refused”). And the cookie can’t be read anyway (“cookie: hidden”). Ana’s page is fine (“nothing ran ✓”).

**බලන්න:** ඔක්කොම කළත් මොකක්හරි ඇතුළට ආවා කියමු (“එකක් ඇතුළට ආවා”). තව locks තුනක් තියෙනවා. Script එක list එකේ නැහැ, ඒ නිසා run වෙන්නේ නැහැ (“list එකේ නැහැ”). Check නොකරපු text page එකට දාන්න front-end code එකට බැහැ (“check නැත්නම් බැහැ”). Cookie එක කොහොමත් කියවන්න බැහැ (“cookie එක හංගලා”). Ana ගේ page එකට මුකුත් වුණේ නැහැ (“මුකුත් run වුණේ නැහැ ✓”).

#### Beginner

**In simple words**

Robots make mistakes. So the door gets a lock of its own, and opens only for people on a list. The robot may ask. If you aren’t on the list, the door stays shut.

**Like in real life**

A seat belt. You still drive carefully.

**සරලව කිව්වොත්**

Robots ලාටත් වරදිනවා. ඒ නිසා දොරටම lock එකක් දානවා, ඒක ඇරෙන්නේ list එකේ ඉන්න අයට විතරයි. Robot ට ඉල්ලන්න පුළුවන්. ඔයා list එකේ නැත්නම්, දොර වහලාමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Seat belt එකක් වගේ. ඒක තිබුණත් පරිස්සමට drive කරනවා.

#### Advanced

**How it works**

- **Content Security Policy (CSP):** the server says which scripts are its own, with a secret word (nonce) that’s new for each page. Injected scripts don’t know it, and onerror code and javascript: links don’t run at all.
- **Trusted Types:** dangerous sinks such as innerHTML refuse plain strings, so every value must go through a cleaning function that you choose. In all the main browsers since February 2026 (MDN).
- **HttpOnly:** keeps the cookie secret, but doesn’t stop the script (the cookie module).
- **These are backups:** OWASP warns against relying on CSP alone. Escaping comes first. CSP has a module of its own.

**Example**

_CSP and Trusted Types in one header_

```http
Content-Security-Policy:
  script-src 'nonce-4Xb2…';
  require-trusted-types-for 'script'
```

**මෙය වැඩ කරන හැටි**

- **Content Security Policy (CSP):** තමන්ගේ scripts මොනවද කියලා server එක කියනවා, හැම page එකකටම අලුත් වෙන රහස් වචනයකින් (nonce). Inject කරපු scripts ඒ වචනේ දන්නේ නැහැ, onerror code සහ javascript: links කොහොමත් run වෙන්නේ නැහැ.
- **Trusted Types:** innerHTML වගේ අනතුරුදායක sinks නිකන් strings ගන්නේ නැහැ, ඒ නිසා හැම value එකක්ම ඔයා තෝරන cleaning function එකක් හරහා යන්න ඕනේ. 2026 පෙබරවාරි ඉඳන් ප්‍රධාන browsers ඔක්කොගෙම තියෙනවා (MDN).
- **HttpOnly:** cookie එක රහසක් කරනවා, හැබැයි script එක නවත්තන්නේ නැහැ (cookie module එක).
- **මේවා backup විතරයි:** CSP විතරක් විශ්වාස කරන්න එපා කියලා OWASP කියනවා. මුලින්ම escape කරන්න. CSP වලට වෙනම module එකක් තියෙනවා.

**උදාහරණය**

_එක header එකක CSP සහ Trusted Types_

```http
Content-Security-Policy:
  script-src 'nonce-4Xb2…';
  require-trusted-types-for 'script'
```

_Words to know:_ Content Security Policy (CSP), Nonce, Trusted Types · _Message:_ The page, with a Content Security Policy

---

## Scenarios

## Scenario: Cleaned on the way in · ඇතුළට එද්දීම clean කරනවා

The shop escapes reviews when it saves them, not when it shows them. Old ones still run, and names look wrong.

Shop එක reviews escape කරන්නේ පෙන්නද්දී නෙවෙයි, save කරද්දී. පරණ ඒවා තාම run වෙනවා, නම් වැරදියට පේනවා.

### 1. Cleaned too early · කලින් වැඩියි

**Watch:** The shop now escapes reviews when it saves them, and shows them as they are. A new bad review is harmless (“new ones: escaped”). But an old one, saved before, still runs (“old review ran!”). And where the shop does escape what it shows, good text is escaped twice, so a customer’s name looks wrong (“Ben \&amp; Co”).

**බලන්න:** Shop එක දැන් reviews escape කරන්නේ save කරද්දී, පෙන්නන්නේ තියෙන විදිහටම. අලුත් නරක review එකකින් කරදරයක් නැහැ (“අලුත් ඒවා: escape කළා”). හැබැයි කලින් save කරපු පරණ එකක් තාම run වෙනවා (“පරණ එකක් run වුණා!”). Shop එක පෙන්නද්දී escape කරන තැන් වල, හොඳ text එක දෙපාරක් escape වෙනවා, ඒ නිසා customer කෙනෙක්ගේ නම වැරදියට පේනවා (“Ben \&amp; Co”).

#### Beginner

**In simple words**

The robot’s helper now checks each note when it’s pinned up, and crosses things out. But the notes that were already on the board? Nobody checked those. And nice notes got scribbled on as well.

**Like in real life**

Peeling all your fruit in the shop. Some of it was already at home, and the rest goes brown.

**සරලව කිව්වොත්**

Robot ගේ උදව්කාරයා දැන් කොළ board එකේ ගහද්දී බලලා, දේවල් කපලා දානවා. හැබැයි කලින් ඉඳන් board එකේ තිබුණ කොළ? ඒවා කවුරුත් බැලුවේ නැහැ. හොඳ කොළ වලත් කුරුටු ගෑවුණා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පලතුරු ඔක්කොම කඩේදීම සුද්ද කරනවා වගේ. සමහර ඒවා කලින්ම ගෙදර තිබුණා, අනිත් ඒවා දුඹුරු වෙනවා.

#### Advanced

**How it works**

- **It’s too early to know:** a review may be shown on a page, in an email, in an app or in a spreadsheet. Each needs its own escaping.
- **Old data stays dangerous:** rows saved before the change, and imports, were never cleaned.
- **Good text is escaped twice:** & becomes \&amp;, then \&amp;amp;, and people see “Ben \&amp; Co”.
- **The fix:** keep what people typed, and escape it as close as possible to where it’s shown (OWASP). Checking the format on the way in, such as a rating from 1 to 5, is still right.

**Example**

_One & escaped twice_

```
Ben & Co
→ Ben &amp; Co
→ Ben &amp;amp; Co
```

**මෙය වැඩ කරන හැටි**

- **දැනගන්න කලින් වැඩියි:** review එකක් page එකක, email එකක, app එකක, spreadsheet එකක පෙන්නන්න පුළුවන්. හැම එකකටම escape කරන විදිහ වෙනස්.
- **පරණ data තාම අනතුරුදායකයි:** වෙනස් කරන්න කලින් save කරපු rows, import කරපු ඒවා, clean වුණේ නැහැ.
- **හොඳ text දෙපාරක් escape වෙනවා:** & එක \&amp; වෙලා, ඊට පස්සේ \&amp;amp; වෙනවා, පේන්නේ “Ben \&amp; Co”.
- **විසඳුම:** type කරපු විදිහටම තියාගෙන, පෙන්නන තැනට පුළුවන් තරම් කිට්ටුව escape කරන්න (OWASP). ඇතුළට එද්දී format එක check කරන එක, rating එක 1 ඉඳන් 5 වෙනකම්ද කියලා වගේ, තාම හරි.

**උදාහරණය**

_එක & එකක් දෙපාරක් escape වෙලා_

```
Ben & Co
→ Ben &amp; Co
→ Ben &amp;amp; Co
```

_Words to know:_ Output encoding, Untrusted data · _Message:_ A name that’s escaped twice

---

## Scenario: The home-made filter · තමන්ම හදපු filter එක

The shop removes \<script> itself and misses another way in. A tested library catches it.

Shop එක \<script> තමන්ම අයින් කරනවා, තව පාරක් මඟ ඇරෙනවා. Test කරපු library එකකට ඒක අහුවෙනවා.

### 1. The one it missed · මඟ ඇරුණු එක

**Watch:** The shop allows HTML in reviews, and removes \<script> itself (“removes \<script>”). The next bad review doesn’t use that word, so it passes, and runs (“it ran!”). Then the shop uses a tested library, which keeps the picture and drops the code (“code removed ✓”).

**බලන්න:** Shop එක reviews වල HTML වලට ඉඩ දෙනවා, \<script> තමන්ම අයින් කරනවා (“\<script> අයින් කරනවා”). ඊළඟ නරක review එකේ ඒ වචනේ නැහැ, ඒ නිසා ඒක ඇතුළට ගිහින් run වෙනවා (“run වුණා!”). ඊට පස්සේ shop එක test කරපු library එකක් පාවිච්චි කරනවා, ඒක පින්තූරේ තියලා code එක අයින් කරනවා (“code එක අයින් ✓”).

#### Beginner

**In simple words**

A grown-up cuts out every note that says “Robot”. So someone writes: “Dear machine, open the door!” A list of bad words is never finished. A list of good stickers is short.

**Like in real life**

A guest list at a party, instead of a list of everyone who may not come in.

**සරලව කිව්වොත්**

ලොකු කෙනෙක් “Robot” කියලා තියෙන හැම කොළයක්ම කපලා දානවා. ඒ නිසා කවුරුහරි ලියනවා: “ආදරණීය machine එක, දොර අරින්න!” නරක වචන list එකක් කවදාවත් ඉවර වෙන්නේ නැහැ. හොඳ stickers list එකක් පොඩියි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Party එකකට එන්න බැරි හැමෝගෙම list එකක් වෙනුවට, guest list එකක් වගේ.

#### Advanced

**How it works**

- **A block list is never complete:** a filter that removes what’s known to be bad has to know every way in, and HTML has very many.
- **An allow list is:** a sanitizer reads the HTML as the browser would, keeps what’s on its list, and drops the rest.
- **Don’t write your own:** use a library that many people test, and update it. New ways around are found regularly (OWASP).

**Example**

_What each one catches_

```
html.replace(/<\/?script>/gi, "")

<script>…</script>      ✓
<img src="x" onerror=…> ✗

DOMPurify.sanitize(html)

<script>…</script>      ✓
<img src="x" onerror=…> ✓
```

**මෙය වැඩ කරන හැටි**

- **Block list එකක් කවදාවත් සම්පූර්ණ නැහැ:** නරකයි කියලා දන්න දේ අයින් කරන filter එකක් එන හැම පාරක්ම දැනගෙන ඉන්න ඕනේ, HTML වල ඒවා ගොඩයි.
- **Allow list එකක් සම්පූර්ණයි:** sanitizer එකක් browser එක වගේම HTML කියවලා, list එකේ තියෙන දේ තියාගෙන අනිත් ඔක්කොම අයින් කරනවා.
- **තමන්ම ලියන්න එපා:** ගොඩක් අය test කරන library එකක් පාවිච්චි කරලා, ඒක update කරන්න. අලුත් හොර පාරවල් නිතරම හොයාගන්නවා (OWASP).

**උදාහරණය**

_එක එකට අහුවෙන දේ_

```
html.replace(/<\/?script>/gi, "")

<script>…</script>      ✓
<img src="x" onerror=…> ✗

DOMPurify.sanitize(html)

<script>…</script>      ✓
<img src="x" onerror=…> ✓
```

_Words to know:_ HTML sanitizer · _Message:_ The filter found no \<script>, so it’s saved

---

## Parts of the scene

### Attacker (attacker)

|                   | English                                                                                                                                                                                  | සිංහල                                                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Anyone on the internet                                                                                                                                                                   | Internet එකේ ඕනම කෙනෙක්                                                                                                                                                      |
| Simple summary    | Someone who writes bad notes.                                                                                                                                                            | නරක කොළ ලියන කෙනෙක්.                                                                                                                                                          |
| Like in real life | Like a child who writes “Simon says” on every note.                                                                                                                                      | හැම කොළයකම “Simon says” කියලා ලියන ළමයෙක් වගේ.                                                                                                                                 |
| What it does      | Pins a bad note on the board; Or gives it to you to carry                                                                                                                                | Board එකේ නරක කොළයක් ගහනවා; නැත්නම් අරන් යන්න ඔයාට දෙනවා                                                                                                                         |
| Talks to          | Shop; Ana’s browser                                                                                                                                                                      | Shop; Ana’s browser                                                                                                                                                         |
| Technical summary | Anyone who can get text into your pages: through a form, a link, or another system.                                                                                                      | Form එකකින්, link එකකින්, නැත්නම් තව system එකකින් ඔයාගේ pages වලට text දාන්න පුළුවන් ඕනම කෙනෙක්.                                                                                        |
| How it works      | The attacker never runs anything on the shop’s servers, and doesn’t break into Ana’s computer. It’s enough to write some text and wait: the shop delivers it, and Ana’s browser runs it. | Attacker shop එකේ servers වල මුකුත් run කරන්නේ නැහැ, Ana ගේ computer එකට කඩාගෙන යන්නෙත් නැහැ. Text එකක් ලියලා බලාගෙන ඉන්න එක ඇති: shop එක ඒක ගෙනියනවා, Ana ගේ browser එක ඒක run කරනවා. |
| Responsibilities  | Find a place where text isn’t escaped                                                                                                                                                    | Text escape නොකරන තැනක් හොයනවා                                                                                                                                               |
| Inputs            | Any form, address or message that the shop shows again                                                                                                                                   | Shop එක ආපහු පෙන්නන ඕනම form එකක්, address එකක්, message එකක්                                                                                                                    |
| Outputs           | Text that looks like code to a browser                                                                                                                                                   | Browser එකකට code වගේ පේන text                                                                                                                                              |
| Examples          | A review that runs; A link with bad text in it                                                                                                                                           | Run වෙන review එකක්; නරක text එකක් තියෙන link එකක්                                                                                                                              |
| Advantages        | One missed place is enough                                                                                                                                                               | මඟ ඇරුණු එක තැනක් ඇති                                                                                                                                                           |
| Limitations       | Can’t do anything where text is always shown as text                                                                                                                                     | හැම තිස්සෙම text විදිහට පෙන්නන තැනක මුකුත් කරන්න බැහැ                                                                                                                                |
| Technologies      | A browser is enough                                                                                                                                                                      |                                                                                                                                                                             |

### Shop (shop)

|                   | English                                                                                                                                                                                                                     | සිංහල                                                                                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server (shop.example)                                                                                                                                                                                                   | Web server (shop.example)                                                                                                                                                         |
| Simple summary    | The play centre, with the robot that reads the notes.                                                                                                                                                                       | කොළ කියවන robot ඉන්න play centre එක.                                                                                                                                                |
| Like in real life | Like a school that reads out messages every morning.                                                                                                                                                                        | හැමදාම උදේ පණිවිඩ කියවන school එකක් වගේ.                                                                                                                                              |
| What it does      | Collects the notes; Passes them on to everyone who comes                                                                                                                                                                    | කොළ එකතු කරනවා; එන හැමෝටම ඒවා දෙනවා                                                                                                                                                |
| Talks to          | Reviews DB; Ana’s browser                                                                                                                                                                                                   | Reviews DB; Ana’s browser                                                                                                                                                         |
| Technical summary | Saves reviews, builds pages, and sends the security headers.                                                                                                                                                                | Reviews save කරනවා, pages හදනවා, security headers යවනවා.                                                                                                                          |
| How it works      | It takes other people’s text in, and gives it out again in HTML. Whatever it puts into HTML, it must escape for that place. It also sends the headers that turn on CSP and Trusted Types, and sets HttpOnly on its cookies. | අනිත් අයගේ text අරගෙන, ඒවා HTML වල ආපහු දෙනවා. HTML එකට දාන හැමදේම ඒ තැනට ගැළපෙන විදිහට escape කරන්න ඕනේ. CSP සහ Trusted Types on කරන headers යවන්නෙත්, cookies වලට HttpOnly දාන්නෙත් ඒකමයි. |
| Responsibilities  | Keep reviews as people typed them; Escape everything it puts into HTML; Send a Content Security Policy                                                                                                                      | Reviews type කරපු විදිහටම තියාගන්නවා; HTML එකට දාන හැමදේම escape කරනවා; Content Security Policy එකක් යවනවා                                                                              |
| Inputs            | Reviews; Requests for pages                                                                                                                                                                                                 | Reviews; Pages ඉල්ලන requests                                                                                                                                                      |
| Outputs           | HTML pages; Security headers                                                                                                                                                                                                | HTML pages; Security headers                                                                                                                                                      |
| Examples          | repeats the link; sees only /lamp                                                                                                                                                                                           | link එකම ආපහු කියනවා; පේන්නේ /lamp විතරයි                                                                                                                                              |
| Advantages        | One template engine that escapes protects every page                                                                                                                                                                        | Escape කරන එක template engine එකකින් හැම page එකක්ම ආරක්ෂා වෙනවා                                                                                                                      |
| Limitations       | Can’t see what the front-end code does in the browser                                                                                                                                                                       | Browser එකේදී front-end code එක කරන දේ පේන්නේ නැහැ                                                                                                                                  |
| Technologies      | Next.js, Express, Django, Any other web framework                                                                                                                                                                           |                                                                                                                                                                                   |

### Reviews DB (reviews)

|                   | English                                                                                                                                                             | සිංහල                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Database                                                                                                                                                            | Database                                                                                                                                               |
| Simple summary    | The board with all the notes.                                                                                                                                       | කොළ ඔක්කොම තියෙන board එක.                                                                                                                               |
| Like in real life | Like a pinboard that takes every note, nice or not.                                                                                                                 | හොඳ නරක බලන්නේ නැතුව හැම කොළයක්ම ගහන pinboard එකක් වගේ.                                                                                                    |
| What it does      | Keeps every note; Doesn’t read them                                                                                                                                 | හැම කොළයක්ම තියාගන්නවා; ඒවා කියවන්නේ නැහැ                                                                                                                   |
| Talks to          | Shop                                                                                                                                                                | Shop                                                                                                                                                   |
| Technical summary | Keeps what people typed, unchanged. It can’t know what’s dangerous, because that depends on where the text is shown.                                                | Type කරපු දේ වෙනස් කරන්නේ නැතුව තියාගන්නවා. අනතුරුදායක මොකක්ද කියලා ඒකට දැනගන්න බැහැ, ඒක තීරණය වෙන්නේ text එක පෙන්නන තැනින්.                                           |
| How it works      | The same review is harmless in a spreadsheet, and code in a careless page. So the database stores the original, and each place that shows it does its own escaping. | එකම review එක spreadsheet එකකදී කරදරයක් නැහැ, නොසැලකිලිමත් page එකකදී code. ඒ නිසා database එක original එක තියාගන්නවා, පෙන්නන හැම තැනක්ම තමන්ගේ escaping එක කරනවා. |
| Responsibilities  | Store the original text                                                                                                                                             | Original text එක තියාගන්නවා                                                                                                                              |
| Inputs            | Reviews                                                                                                                                                             | Reviews                                                                                                                                                |
| Outputs           | The same reviews, unchanged                                                                                                                                         | ඒ reviews ම, වෙනස් නොකර                                                                                                                                 |
| Examples          | saved for everyone; a bad review                                                                                                                                    | හැමෝටම save වුණා; නරක review එකක්                                                                                                                        |
| Advantages        | The original is never damaged                                                                                                                                       | Original එක කවදාවත් නරක් වෙන්නේ නැහැ                                                                                                                      |
| Limitations       | Everything in it has to be treated as untrusted                                                                                                                     | ඇතුළේ තියෙන හැමදේම untrusted විදිහට ගන්න වෙනවා                                                                                                              |
| Technologies      | PostgreSQL, MySQL, MongoDB                                                                                                                                          |                                                                                                                                                        |

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                                    | සිංහල                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                                                    | Browser                                                                                                                                                                    |
| Simple summary    | Brings the notes to Ana.                                                                                                                                                                                   | කොළ Ana ට ගේනවා.                                                                                                                                                           |
| Like in real life | Like a very obedient helper, who does what the paper says.                                                                                                                                                 | කොළේ ලියලා තියෙන දේ එහෙම්මම කරන, හරිම කීකරු උදව්කාරයෙක් වගේ.                                                                                                                       |
| What it does      | Fetches the page; Does what’s written in it                                                                                                                                                                | Page එක ගේනවා; ඒකේ ලියලා තියෙන දේ කරනවා                                                                                                                                      |
| Talks to          | Shop; Product page                                                                                                                                                                                         | Shop; Product page                                                                                                                                                         |
| Technical summary | Reads the HTML, runs the scripts in it, and enforces CSP, Trusted Types and HttpOnly.                                                                                                                      | HTML කියවලා, scripts run කරලා, CSP, Trusted Types, HttpOnly බලාත්මක කරනවා.                                                                                                   |
| How it works      | It trusts whatever comes from shop.example, because it can’t know who wrote which part. That’s why the shop has to mark the difference: by escaping, and by telling the browser which scripts are its own. | shop.example එකෙන් එන ඕනම දෙයක් විශ්වාස කරනවා, මොකද කොයි කොටස ලිව්වේ කවුද කියලා දැනගන්න බැහැ. ඒ නිසා වෙනස පෙන්නන්න ඕනේ shop එක: escape කරලා, තමන්ගේ scripts මොනවද කියලා browser එකට කියලා. |
| Responsibilities  | Build the page from the HTML; Keep different origins apart; Block what the shop’s policy doesn’t allow                                                                                                     | HTML වලින් page එක හදනවා; Origins වෙන වෙනම තියනවා; Shop එකේ policy එකෙන් ඉඩ නොදෙන දේ block කරනවා                                                                               |
| Inputs            | HTML, scripts and headers from the shop; Links from anywhere                                                                                                                                               | Shop එකෙන් එන HTML, scripts, headers; ඕනම තැනකින් එන links                                                                                                                    |
| Outputs           | The page; Requests to the shop                                                                                                                                                                             | Page එක; Shop එකට යන requests                                                                                                                                              |
| Examples          | not on the list; unchecked: refused                                                                                                                                                                        | list එකේ නැහැ; check නැත්නම් බැහැ                                                                                                                                            |
| Advantages        | Enforces the policy, even if the page’s own code is careless                                                                                                                                               | Page එකේ code එක නොසැලකිලිමත් වුණත් policy එක වැඩ කරනවා                                                                                                                         |
| Limitations       | Can’t tell the shop’s code from code that got in                                                                                                                                                           | Shop එකේ code එකයි, ඇතුළට ආපු code එකයි වෙන් කරගන්න බැහැ                                                                                                                         |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                                              |                                                                                                                                                                            |

### Product page (page)

|                   | English                                                                                                                                                                                                                   | සිංහල                                                                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Document (the DOM)                                                                                                                                                                                                        | Document (the DOM)                                                                                                                                                                               |
| Simple summary    | What Ana sees. Here the robot reads, or obeys.                                                                                                                                                                            | Ana ට පේන දේ. Robot කියවන්නේ, නැත්නම් කීකරු වෙන්නේ මෙතන.                                                                                                                                                |
| Like in real life | Like a stage: here you see if a note is read out or acted out.                                                                                                                                                            | Stage එකක් වගේ: කොළයක් කියවනවද, ඒක කරනවද කියලා මෙතන පේනවා.                                                                                                                                           |
| What it does      | Shows the lamp and its reviews; Shows if a note was obeyed                                                                                                                                                                | Lamp එකයි reviews ටයි පෙන්නනවා; කොළයකට කීකරු වුණාද කියලා පෙන්නනවා                                                                                                                                        |
| Talks to          | Ana’s browser                                                                                                                                                                                                             | Ana’s browser                                                                                                                                                                                    |
| Technical summary | The DOM that the browser builds. Text becomes code here, in the shop’s own origin.                                                                                                                                        | Browser එක හදන DOM එක. Text එකක් code වෙන්නේ මෙතන, shop එකේම origin එකේ.                                                                                                                           |
| How it works      | Text can enter in two ways: in the HTML that the server sent, or later, when front-end code adds it. Safe sinks such as textContent, and React’s { }, always make it text. Unsafe ones such as innerHTML read it as HTML. | Text එන්න පුළුවන් විදිහ දෙකයි: server එක එවපු HTML වල, නැත්නම් පස්සේ front-end code එක දාද්දී. textContent වගේ ආරක්ෂිත sinks, React ගේ { }, හැම තිස්සෙම text කරනවා. innerHTML වගේ ආරක්ෂිත නැති ඒවා HTML විදිහට කියවනවා. |
| Responsibilities  | Show other people’s text as text; Clean HTML before adding it                                                                                                                                                             | අනිත් අයගේ text, text විදිහටම පෙන්නනවා; HTML දාන්න කලින් clean කරනවා                                                                                                                                     |
| Inputs            | HTML from the server; Values from the front-end code                                                                                                                                                                      | Server එකෙන් එන HTML; Front-end code එකෙන් එන values                                                                                                                                               |
| Outputs           | What Ana sees and clicks                                                                                                                                                                                                  | Ana ට පේන, click කරන දේ                                                                                                                                                                          |
| Examples          | it ran!; just text ✓                                                                                                                                                                                                      | run වුණා!; text විතරයි ✓                                                                                                                                                                            |
| Advantages        | React escapes by default                                                                                                                                                                                                  | React කොහොමත් escape කරනවා                                                                                                                                                                        |
| Limitations       | One use of innerHTML can undo that                                                                                                                                                                                        | එක innerHTML එකකින් ඒක නැති වෙන්න පුළුවන්                                                                                                                                                               |
| Technologies      | HTML, JavaScript, React                                                                                                                                                                                                   |                                                                                                                                                                                                  |

## Words to know

| Term                          | English                                                                       | සිංහල                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Cross-site scripting (XSS)    | Someone else’s text ends up running as code in your page.                     | වෙන කෙනෙක්ගේ text එකක් ඔයාගේ page එකේ code විදිහට run වෙන එක.                     |
| Untrusted data                | Anything your app didn’t create itself: forms, addresses, saved text, APIs.   | ඔයාගේ app එක තමන්ම හදපු නැති ඕනම දෙයක්: forms, addresses, save කරපු text, APIs.    |
| Same-origin policy            | The browser’s rule that keeps one site’s scripts out of another site’s pages. | එක site එකක scripts තව site එකක pages වලට යන්න නොදෙන browser නීතිය.              |
| Stored XSS                    | The bad text is saved, then shown to everyone who opens the page.             | නරක text එක save වෙලා, page එක open කරන හැමෝටම පෙන්නනවා.                       |
| Reflected XSS                 | The bad text is in a link, and the server repeats it in its answer.           | නරක text එක link එකක තියෙනවා, server එක ඒක උත්තරේ ආපහු කියනවා.                    |
| DOM-based XSS                 | The page’s own front-end code puts the bad text into the page.                | Page එකේම front-end code එක නරක text එක page එකට දානවා.                       |
| Source and sink               | Where text comes in (the address), and where it can run (innerHTML).          | Text එන තැන (address එක), ඒක run වෙන්න පුළුවන් තැන (innerHTML).                   |
| Output encoding               | Escaping special characters, so the browser shows text as text: < as \&lt;.   | Text එක text විදිහටම පෙන්නන්න විශේෂ අකුරු escape කරන එක: < එක \&lt; විදිහට.            |
| HTML sanitizer                | A library that keeps safe HTML and removes everything that could run.         | ආරක්ෂිත HTML තියාගෙන, run වෙන්න පුළුවන් හැමදේම අයින් කරන library එකක්.                  |
| Escape hatch                  | A way around a framework’s protection, such as dangerouslySetInnerHTML.       | Framework එකක ආරක්ෂාව මඟ අරින පාරක්, dangerouslySetInnerHTML වගේ.                |
| Content Security Policy (CSP) | A header that tells the browser which scripts may run in the page.            | Page එකේ run වෙන්න පුළුවන් scripts මොනවද කියලා browser එකට කියන header එකක්.         |
| Nonce                         | A random word, new for each page, that marks the site’s own scripts.          | Site එකේම scripts ලකුණු කරන, හැම page එකකටම අලුත් වෙන random වචනයක්.               |
| Trusted Types                 | A browser rule: dangerous sinks refuse plain strings, so values get checked.  | Browser නීතියක්: අනතුරුදායක sinks නිකන් strings ගන්නේ නැහැ, ඒ නිසා values check වෙනවා. |

## Message captions

| Message        | English                                             | සිංහල                                               |
| -------------- | --------------------------------------------------- | -------------------------------------------------- |
| page-request   | GET the lamp’s page                                 | Lamp එකේ page එක GET කරනවා                         |
| reviews-query  | The shop asks for the reviews                       | Shop එක reviews ඉල්ලනවා                             |
| good-rows      | A normal review                                     | සාමාන්‍ය review එකක්                                 |
| good-page      | The page, with a normal review                      | සාමාන්‍ය review එකක් තියෙන page එක                    |
| bad-rows       | Two reviews, one of them bad                        | Reviews දෙකක්, එකක් නරකයි                             |
| bad-page       | The page, with a review that runs                   | Run වෙන review එකක් තියෙන page එක                    |
| script-request | GET /account, sent by the script, with Ana’s cookie | Script එක යවපු GET /account, Ana ගේ cookie එකත් එක්ක  |
| script-200     | Ana’s account page                                  | Ana ගේ account page එක                             |
| bad-review     | A “review” that’s really code                       | ඇත්තටම code එකක් වෙන “review” එකක්                    |
| insert-review  | The shop saves the bad review                       | Shop එක නරක review එක save කරනවා                   |
| bad-link       | A link to the shop, with bad text in it             | නරක text එකක් තියෙන, shop එකට යන link එකක්            |
| search-request | The search, with the bad text in the address        | Address එකේ නරක text එක තියෙන search එක             |
| search-page    | The results page repeats the bad text               | Results page එක නරක text එක ආපහු කියනවා              |
| hash-link      | A link to the shop, with bad text after the #       | # එකට පස්සේ නරක text එකක් තියෙන, shop එකට යන link එකක් |
| lamp-request   | GET the lamp’s page, without the part after the #   | Lamp එකේ page එක GET කරනවා, # එකට පස්සේ කොටස නැතුව   |
| lamp-page      | A clean page                                        | පිරිසිදු page එකක්                                      |
| escaped-page   | The page, with the bad review escaped               | නරක review එක escape කරපු page එක                   |
| html-rows      | A review with HTML in it                            | HTML තියෙන review එකක්                               |
| html-page      | The page, with the review’s HTML                    | Review එකේ HTML තියෙන page එක                       |
| clean-html     | The review’s HTML, cleaned                          | Clean කරපු, review එකේ HTML                         |
| bad-address    | A link that’s really code                           | ඇත්තටම code එකක් වෙන link එකක්                        |
| csp-page       | The page, with a Content Security Policy            | Content Security Policy එකක් තියෙන page එක           |
| insert-escaped | The shop saves the review, already escaped          | Shop එක review එක escape කරලාම save කරනවා          |
| old-rows       | Reviews saved before the change                     | වෙනස් කරන්න කලින් save කරපු reviews                     |
| name-twice     | A name that’s escaped twice                         | දෙපාරක් escape වුණ නමක්                               |
| html-review    | A review with HTML in it                            | HTML තියෙන review එකක්                               |
| insert-html    | The filter found no \<script>, so it’s saved        | Filter එකට \<script> හම්බවුණේ නැහැ, ඒ නිසා save කරනවා |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English              | සිංහල                    |
| -------------- | -------------------- | ----------------------- |
| nice           | “Nice lamp!”         | “Nice lamp!”            |
| ran            | it ran!              | run වුණා!                |
| reads-page     | reads the page       | page එක කියවනවා          |
| looks-like-ana | looks like Ana       | Ana වගේමයි               |
| fake-box       | fake sign-in box     | බොරු sign-in එකක්         |
| saved          | saved for everyone   | හැමෝටම save වුණා         |
| ran-again      | ran again            | ආයෙත් run වුණා            |
| repeats        | repeats the link     | link එකම ආපහු කියනවා      |
| nothing-saved  | nothing saved        | save වුණේ නැහැ           |
| sees-lamp      | sees only /lamp      | පේන්නේ /lamp විතරයි        |
| own-code       | our own code adds it | අපේම code එක දානවා      |
| bad-review     | a bad review         | නරක review එකක්          |
| just-text      | just text ✓          | text විතරයි ✓             |
| raw-ran        | raw HTML: it ran!    | raw HTML: run වුණා!      |
| cleaned        | cleaned ✓            | clean කළා ✓             |
| link-refused   | bad link refused ✓   | නරක link එක ගත්තේ නැහැ ✓ |
| slipped        | one slipped in       | එකක් ඇතුළට ආවා            |
| not-on-list    | not on the list      | list එකේ නැහැ           |
| unchecked      | unchecked: refused   | check නැත්නම් බැහැ        |
| cookie-hidden  | cookie: hidden       | cookie එක හංගලා         |
| nothing-ran    | nothing ran ✓        | මුකුත් run වුණේ නැහැ ✓      |
| new-escaped    | new ones: escaped    | අලුත් ඒවා: escape කළා     |
| old-ran        | old review ran!      | පරණ එකක් run වුණා!        |
| ben            | Ben \&amp; Co        | Ben \&amp; Co           |
| removes        | removes \<script>    | \<script> අයින් කරනවා     |
| code-removed   | code removed ✓       | code එක අයින් ✓           |
