# Authentication and Authorization module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/authentication-and-authorization/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [authentication-and-authorization.md](authentication-and-authorization.md).

---

## Main path

## Who are you? · ඔයා කවුද?

### 1. Two guards · මුරකාරයෝ දෙන්නෙක්

**Watch:** Ana signs in. The sign-in service compares with the Users DB (“it’s Ana ✓”) and gives her a pass (“has a pass”). Now she asks the API for her orders. It looks in the rule book (“own orders: yes”) and sends them. Then she tries to change a price (“prices: no”), and the answer is no (“403: not allowed”).

**බලන්න:** Ana sign in වෙනවා. Sign-in service එක Users DB එකත් එක්ක ගළපලා බලලා (“Ana තමයි ✓”) එයාට pass එකක් දෙනවා (“pass එකක් තියෙනවා”). දැන් එයා API එකෙන් එයාගේ orders ඉල්ලනවා. API එක rule book එක බලලා (“තමන්ගේ orders: ඔව්”) ඒවා යවනවා. ඊට පස්සේ එයා ගාණක් මාරු කරන්න හදනවා (“ගාණවල්: බැහැ”), උත්තරේ බැහැ (“403: අවසර නැහැ”).

#### Beginner

**In simple words**

A castle has two kinds of guards. The one at the gate asks: “Who are you?” Ana says the secret word, and gets a ribbon for her arm. Inside, there’s a guard at every door. He asks something else: “Are you allowed in here?” Kitchen: yes. Treasure room: no! But she’s still Ana.

**Like in real life**

At the swimming pool. The ticket gets you in. But for the big slide, you must be tall enough.

**සරලව කිව්වොත්**

මාළිගාවක මුරකාරයෝ දෙජාතියක් ඉන්නවා. Gate එකේ ඉන්න කෙනා අහනවා: “ඔයා කවුද?” Ana රහස් වචනේ කියනවා, අතේ බඳින්න ribbon එකක් ලැබෙනවා. ඇතුළේ හැම දොරක් ළඟම මුරකාරයෙක් ඉන්නවා. එයා අහන්නේ වෙන දෙයක්: “ඔයාට මෙතනට එන්න අවසර තියෙනවද?” Kitchen එකට: ඔව්. රත්තරන් කාමරේට: බැහැ! ඒත් එයා තාම Ana.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Swimming pool එකේ වගේ. Ticket එකෙන් ඇතුළට යන්න පුළුවන්. ඒත් ලොකු slide එකට යන්න උස මදි නම් බැහැ.

#### Advanced

**How it works**

- **Authentication (authn):** who are you? Signing in answers this, and only this.
- **Authorization (authz):** may you do this?
- **How often:** authn once per session, and authz with every single request.
- **401 and 403:** 401 means “I don’t know who you are”, although it’s called Unauthorized. 403 means “I know you, and no” (OWASP). Some answer 404, so that nobody learns that the thing exists.
- **After a 401, signing in helps:** after a 403, it doesn’t. So a front end should treat them differently.
- **“Not signed in” is a case for the rules, too:** such a visitor may see the lamps, but no orders.
- **Broken access control is number 1:** in OWASP’s Top 10 of 2025. Authentication failures are number 7.

**Example**

_Two questions, in this order_

```
const user = await getUser();
if (!user) return status(401);
if (!can(user, "price:change"))
  return status(403);
```

**මෙය වැඩ කරන හැටි**

- **Authentication (authn):** ඔයා කවුද? Sign in වීමෙන් උත්තර ලැබෙන්නේ මේකට විතරයි.
- **Authorization (authz):** ඔයාට මේක කරන්න පුළුවන්ද?
- **කීප පාරක්ද:** authn session එකකට එක පාරයි, authz හැම request එකකටම.
- **401 සහ 403:** 401 කියන්නේ “ඔයා කවුද කියලා මම දන්නේ නැහැ”, නම Unauthorized වුණාට. 403 කියන්නේ “මම ඔයාව දන්නවා, ඒත් බැහැ” (OWASP). සමහරු 404 දෙනවා, ඒ දේ තියෙනවා කියලාවත් කවුරුත් දැනගන්නේ නැති වෙන්න.
- **401 එකකට පස්සේ sign in වුණොත් හරියනවා:** 403 එකකට පස්සේ හරියන්නේ නැහැ. ඒ නිසා front end එක දෙක දෙවිදිහකට බලන්න ඕනේ.
- **“Sign in වෙලා නැහැ” කියන එකටත් නීති ඕනේ:** එහෙම කෙනෙක්ට lamps බලන්න පුළුවන්, orders බැහැ.
- **Broken access control අංක 1:** OWASP Top 10 (2025) එකේ. Authentication failures අංක 7.

**උදාහරණය**

_ප්‍රශ්න දෙකක්, මේ පිළිවෙළට_

```
const user = await getUser();
if (!user) return status(401);
if (!can(user, "price:change"))
  return status(403);
```

_Words to know:_ Authentication, Authorization · _Message:_ Make the lamp cost 1

---

### 2. Nobody writes it down · කවුරුත් ලියලා තියන්නේ නැහැ

**Watch:** The Users DB keeps the passwords as they are (“ana: banana”). The attacker steals a copy, and can sign in as anyone (“knows every password”). The shop changes that (“ana: d1ff8…”). The attacker steals a copy again. Now they’d have to guess (“must guess, slowly”).

**බලන්න:** Users DB එක passwords තියාගන්නේ තියෙන විදිහටම (“ana: banana”). Attacker copy එකක් හොරකම් කරනවා, දැන් ඕනම කෙනෙක් විදිහට sign in වෙන්න පුළුවන් (“passwords ඔක්කොම දන්නවා”). Shop එක ඒක මාරු කරනවා (“ana: d1ff8…”). Attacker ආයෙත් copy එකක් ගන්නවා. දැන් අනුමාන කරන්න වෙනවා (“හිමින් අනුමාන කරන්න”).

#### Beginner

**In simple words**

Where does the guard keep the secret words? If he writes them on a list, a thief can steal it! So he has a magic mixer. “Banana” goes in, and purple mush comes out. He only keeps the mush. When Ana says her word, he mixes it again: same mush? Come in! And nobody can turn mush back into a banana.

**Like in real life**

You can’t take the egg back out of the cake.

**සරලව කිව්වොත්**

මුරකාරයා රහස් වචන තියාගන්නේ කොහෙද? List එකක ලිව්වොත් හොරෙක්ට ඒක ගන්න පුළුවන්! ඒ නිසා එයාට magic mixer එකක් තියෙනවා. “Banana” දැම්මම දම් පාට පල්පයක් එනවා. එයා තියාගන්නේ ඒ පල්පය විතරයි. Ana වචනේ කිව්වම ආයෙත් mix කරනවා: එකම පල්පයද? එන්න ඇතුළට! පල්පය ආපහු banana කරන්න කාටවත් බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හදපු cake එකෙන් බිත්තරේ ආපහු ගන්න බැහැ වගේ.

#### Advanced

**How it works**

- **A hash goes one way only:** not even the shop knows Ana’s password. A site that can e-mail you yours is doing it wrong.
- **A salt:** a random value for each account, stored next to the hash. So two people with the same password have different hashes, and a thief has to guess for each one separately.
- **Slow on purpose:** in a test, one core made about 450,000 guesses a second with SHA-256, and two with scrypt. An attacker’s machines are far faster, but they’re slowed down too.
- **Use a proven scheme for passwords:** Argon2id, scrypt or bcrypt. Never a plain SHA-256, and never your own.
- **Store the cost as well:** then you can raise it over the years (NIST).
- **It doesn’t save bad passwords:** “banana” is among the first guesses.
- **Or keep no passwords at all:** and let an identity provider do it (the OpenID Connect module).

**Example**

_Both chose “banana”_

```
ana scrypt salt 9f3c… d1ff948d…
ben scrypt salt 41a7… 1f635238…
```

**මෙය වැඩ කරන හැටි**

- **Hash එකක් යන්නේ එක පැත්තට විතරයි:** Ana ගේ password එක shop එකවත් දන්නේ නැහැ. ඔයාගේ password එක ඔයාට e-mail කරන site එකක් කරන්නේ වැරදි දෙයක්.
- **Salt එකක්:** hash එක ළඟින් තියාගන්න, account එකකට එකක් ගානේ හදන random value එකක්. ඒ නිසා password එක එකම වුණත් hash එක වෙනස්, හොරෙක්ට එකින් එක වෙන වෙනම අනුමාන කරන්න වෙනවා.
- **ඕන කමින්ම හිමින්:** test එකකදී එක core එකක් SHA-256 වලින් තත්පරේට 450,000ක් විතර අනුමාන කළා, scrypt වලින් දෙකයි. Attacker ගේ machines ගොඩක් වේගවත්, ඒත් ඒවාත් හිමින් වෙනවා.
- **Passwords වලට හදපු, ඔප්පු වුණ ක්‍රමයක් ගන්න:** Argon2id, scrypt, bcrypt. නිකන් SHA-256 එපා, තමන්ම හදපු එකක් කොහෙත්ම එපා.
- **Cost එකත් තියාගන්න:** එතකොට අවුරුදු යද්දී ඒක වැඩි කරන්න පුළුවන් (NIST).
- **නරක passwords බේරෙන්නේ නැහැ:** “banana” කියන්නේ මුලින්ම අනුමාන කරන එකක්.
- **නැත්නම් passwords තියාගන්නම එපා:** identity provider කෙනෙක්ට දෙන්න (OpenID Connect module එක).

**උදාහරණය**

_දෙන්නම තෝරලා තියෙන්නේ “banana”_

```
ana scrypt salt 9f3c… d1ff948d…
ben scrypt salt 41a7… 1f635238…
```

_Words to know:_ Password hash, Salt · _Message:_ A stolen copy, with hashes only

---

### 3. The guessing game · අනුමාන කරන සෙල්ලම

**Watch:** The attacker has a list of passwords that leaked from another site. They try one after the other (“wrong”). Nobody stops them, and one is right (“I’m Ana now!”). Ana changes her password, and the shop adds a limit (“5 tries, then wait”). The next guesses are turned away (“has to wait”).

**බලන්න:** Attacker ළඟ වෙන site එකකින් එළියට ගිය passwords list එකක් තියෙනවා. එයා එකින් එක try කරනවා (“වැරදියි”). කවුරුත් නවත්තන්නේ නැහැ, එකක් හරි (“දැන් මම Ana!”). Ana password එක මාරු කරනවා, shop එක සීමාවක් දානවා (“5 පාරයි, ඊට පස්සේ ඉන්න”). ඊළඟ ඒවා ගන්නේ නැහැ (“ඉන්න වෙනවා”).

#### Beginner

**In simple words**

The thief stands at the gate: “Is it Apple?” No. “Pear?” No. “Banana?” Yes! He only had to keep trying. So the guard makes a rule: after five wrong words, go and sit on the bench. First for a minute, then for an hour. Guessing is no fun any more.

**Like in real life**

A bicycle lock with four numbers. Anyone can open it, if they may try all night.

**සරලව කිව්වොත්**

හොරා gate එකේ: “ඇපල් ද?” නැහැ. “පෙයාර්ස් ද?” නැහැ. “Banana ද?” ඔව්! එයාට කරන්න තිබ්බේ දිගටම try කරන එක විතරයි. ඒ නිසා මුරකාරයා නීතියක් දානවා: වැරදි වචන පහකට පස්සේ bench එකේ ඉඳගන්න. මුලින් විනාඩියක්, ඊට පස්සේ පැයක්. දැන් අනුමාන කරන එක විනෝද නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අංක හතරක bicycle lock එකක් වගේ. මුළු රෑම try කරන්න දුන්නොත් ඕනම කෙනෙක්ට අරින්න පුළුවන්.

#### Advanced

**How it works**

- **Credential stuffing:** many people use one password everywhere. If another site leaks it, it’s tried at yours.
- **Limit wrong tries for each account:** at most 100 in a row, says NIST, and fewer is fine. Waiting times that grow are kinder than a lock. Otherwise, anyone could lock Ana out.
- **Don’t say what was wrong:** only “name or password is wrong”. Otherwise, an attacker learns who has an account.
- **The time can tell, too:** in a test, the answer came after 0.03 ms for an unknown name, instead of 500, because there was nothing to hash. So hash something anyway.
- **Good rules for passwords (NIST):** at least 15 characters if it’s the only proof, no “one digit and one symbol”, no regular changes. Refuse known leaked ones, and allow pasting.
- **A second proof stops most of this:** that’s MFA, a concept of its own.

**Example**

_Wrong tries, and how long to wait_

```
5 tries: 30 seconds
6 tries: 2 minutes
7 tries: 10 minutes
8 tries: 1 hour
```

**මෙය වැඩ කරන හැටි**

- **Credential stuffing:** ගොඩක් අය හැම තැනටම එකම password එක දානවා. වෙන site එකකින් ඒක එළියට ගියොත්, ඔයාගේ එකෙත් try කරනවා.
- **Account එකකට වැරදි පාරවල් සීමා කරන්න:** NIST කියන්නේ එක දිගට උපරිම 100යි, අඩු වුණාට කමක් නැහැ. Lock කරනවාට වඩා, ටිකෙන් ටික වැඩි වෙන වෙලාවක් හොඳයි. නැත්නම් ඕනම කෙනෙක්ට Ana ව එළියේ තියන්න පුළුවන්.
- **වැරදි මොකක්ද කියලා කියන්න එපා:** “නම හෝ password එක වැරදියි” කියන්න විතරයි. නැත්නම් account තියෙන්නේ කාටද කියලා attacker දැනගන්නවා.
- **යන වෙලාවෙනුත් දැනගන්න පුළුවන්:** test එකකදී නොදන්න නමකට උත්තරේ ආවේ 500 ms වෙනුවට 0.03 ms වලින්, hash කරන්න දෙයක් නැති නිසා. ඒ නිසා කොහොමත් මොනවාහරි hash කරන්න.
- **Passwords වලට හොඳ නීති (NIST):** password එක විතරක් නම් අඩුම අකුරු 15ක්, “ඉලක්කමකුයි symbol එකකුයි” ඕනේ නැහැ, නිතර මාරු කරන්න ඕනේ නැහැ. එළියට ගිය ඒවා ගන්න එපා, paste කරන්න දෙන්න.
- **දෙවෙනි සාක්ෂියකින් මේක ගොඩක් නවතිනවා:** ඒ තමයි MFA, ඒක වෙනම concept එකක්.

**උදාහරණය**

_වැරදි පාරවල්, ඉන්න ඕන වෙලාව_

```
5 පාරක්: 30 තත්පර
6 පාරක්: 2 විනාඩි
7 පාරක්: 10 විනාඩි
8 පාරක්: 1 පැය
```

_Words to know:_ Credential stuffing, Rate limiting · _Message:_ 429: too many tries, wait

---

## May you come in? · ඇතුළට එන්න පුළුවන්ද?

### 4. A guard at every door · හැම දොරටම මුරකාරයෙක්

**Watch:** Ana’s page doesn’t show the button for changing prices (“button: hidden”). She sends the request anyway. The API doesn’t check, and does it (“lamp now costs 1”). The shop puts the price back, and the API now looks in the rule book each time (“prices: helpers only”). Ana tries again (“403: not allowed”).

**බලන්න:** Ana ගේ page එකේ ගාණවල් මාරු කරන button එක පෙන්නන්නේ නැහැ (“button එක හංගලා”). ඒත් එයා request එක යවනවා. API එක බලන්නේ නැතුව ඒක කරනවා (“lamp එක දැන් 1යි”). Shop එක ගාණ ආපහු දාලා, දැන් API එක හැම පාරම rule book එක බලනවා (“ගාණවල්: helpers විතරයි”). Ana ආයෙත් try කරනවා (“403: අවසර නැහැ”).

#### Beginner

**In simple words**

The king hangs a curtain in front of the treasure room. “Now nobody can see the door!” But there’s no guard. Ana lifts the curtain, and walks in. A curtain isn’t a guard! So now somebody stands at each door, and asks every time.

**Like in real life**

Hiding the biscuits on the top shelf. You know where the chair is.

**සරලව කිව්වොත්**

රජතුමා රත්තරන් කාමරේ ඉස්සරහින් තිරයක් එල්ලනවා. “දැන් දොර කාටවත් පේන්නේ නැහැ!” හැබැයි මුරකාරයෙක් නැහැ. Ana තිරේ උස්සලා ඇතුළට යනවා. තිරයක් කියන්නේ මුරකාරයෙක් නෙවෙයි! ඒ නිසා දැන් හැම දොරක් ළඟම කෙනෙක් ඉන්නවා, හැම පාරම අහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Biscuits උඩම රාක්කේ හංගනවා වගේ. පුටුව කොහෙද කියලා ඔයා දන්නවා.

#### Advanced

**How it works**

- **The browser belongs to the visitor:** hidden buttons, protected routes and checks in JavaScript can all be got around. They’re for comfort.
- **So the server checks, with every request:** the session says who it is. Whether they may is asked again each time.
- **As close to the data as possible:** in Next.js, that’s a data access layer: every function in it checks first.
- **Not in a layout:** it isn’t rendered again when you move between pages (Next.js).
- **Not only in proxy.ts:** it’s good for quick redirects, but shouldn’t ask the database (Next.js).
- **Do hide the button, too:** it’s friendlier. Let the page ask the same rules.

**Example**

_In the data access layer_

```
import "server-only";

export async function setPrice(p) {
  const user = await verifySession();
  if (!can(user, "price:change"))
    throw new Forbidden();
  return db.lamp.update(p);
}
```

**මෙය වැඩ කරන හැටි**

- **Browser එක තියෙන්නේ එන කෙනා ළඟ:** හංගපු buttons, ආරක්ෂිත routes, JavaScript checks, මේ ඔක්කොම මඟහරින්න පුළුවන්. ඒවා පහසුවට විතරයි.
- **ඒ නිසා බලන්නේ server එක, හැම request එකකටම:** කවුද කියලා session එක කියනවා. පුළුවන්ද කියලා හැම පාරම ආයෙත් අහනවා.
- **Data එකට පුළුවන් තරම් ළඟින්:** Next.js වල ඒක data access layer එකක්: ඒකේ හැම function එකක්ම මුලින් බලනවා.
- **Layout එකක නෙවෙයි:** pages අතර යද්දී ඒක ආයෙත් render වෙන්නේ නැහැ (Next.js).
- **proxy.ts එකේ විතරක් නෙවෙයි:** ඉක්මන් redirects වලට හොඳයි, ඒත් database එකෙන් අහන්න හොඳ නැහැ (Next.js).
- **Button එකත් හංගන්න:** ඒක වඩා හොඳයි. Page එකත් ඒ නීතිම අහන්න ඕනේ.

**උදාහරණය**

_Data access layer එකේ_

```
import "server-only";

export async function setPrice(p) {
  const user = await verifySession();
  if (!can(user, "price:change"))
    throw new Forbidden();
  return db.lamp.update(p);
}
```

_Words to know:_ Data access layer · _Message:_ Make the lamp cost 1

---

### 5. Shut unless opened · ඇරියේ නැත්නම් වහලා

**Watch:** The shop gets a new page: all sales of the year. Nobody thought of a rule for it. Ana asks for it. The rule book lists what’s forbidden, and this isn’t in it (“not forbidden: yes”). She sees everything (“all sales!”). The shop turns the book around: now it lists what’s allowed (“not allowed: no”). Ana asks again (“403: not allowed”).

**බලන්න:** Shop එකට අලුත් page එකක්: අවුරුද්දේම sales. ඒකට නීතියක් ගැන කවුරුත් හිතුවේ නැහැ. Ana ඒක ඉල්ලනවා. Rule book එකේ තියෙන්නේ තහනම් දේවල්, මේක ඒකේ නැහැ (“තහනම් නැහැ: ඔව්”). එයාට ඔක්කොම පේනවා (“sales ඔක්කොම!”). Shop එක පොත අනිත් පැත්ත හරවනවා: දැන් ඒකේ තියෙන්නේ අවසර තියෙන දේවල් (“අවසර නැහැ: බැහැ”). Ana ආයෙත් ඉල්ලනවා (“403: අවසර නැහැ”).

#### Beginner

**In simple words**

The castle gets a new room. The guard has a list: “These doors are forbidden.” The new room isn’t on it. “Then I suppose you may go in!” Oh dear. So he gets another list: “These doors are allowed.” The new room isn’t on that one either. So it stays shut, until somebody writes it down.

**Like in real life**

At a friend’s house, you only open the cupboards they’ve shown you.

**සරලව කිව්වොත්**

මාළිගාවට අලුත් කාමරයක් එනවා. මුරකාරයා ළඟ list එකක්: “මේ දොරවල් තහනම්.” අලුත් කාමරේ ඒකේ නැහැ. “එහෙනම් යන්න පුළුවන් ඇති!” අයියෝ. ඒ නිසා එයාට වෙන list එකක් දෙනවා: “මේ දොරවල් පුළුවන්.” අලුත් කාමරේ ඒකෙත් නැහැ. ඒ නිසා කවුරුහරි ලියනකම් ඒක වහලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

යාළුවෙක්ගේ ගෙදරදී, එයාලා පෙන්නපු අල්මාරි විතරක් අරිනවා වගේ.

#### Advanced

**How it works**

- **Deny by default:** whatever has no rule is forbidden.
- **It’s about which mistake you notice:** forget a rule in an “allowed” list, and someone complains within the hour. Forget one in a “forbidden” list, and nobody says a word.
- **Fail closed:** if the rules can’t be read, or the check crashes, the answer is no.
- **For paths:** list the public ones, not the protected ones.
- **For fields:** list what may be sent or changed (the Secure API Communication module).
- **Test it:** call every route without signing in, and expect a 401. A new route then fails the test by itself.

**Example**

_No rule? Then no_

```
function can(user, action) {
  const rule = rules[action];
  if (!rule) return false;
  return rule(user);
}
```

**මෙය වැඩ කරන හැටි**

- **Deny by default:** නීතියක් නැති හැමදේම තහනම්.
- **ප්‍රශ්නේ, ඔයාට දැනගන්න ලැබෙන්නේ කොයි වැරැද්දද:** “පුළුවන්” list එකක නීතියක් අමතක වුණොත්, පැයකින් කවුරුහරි කියනවා. “තහනම්” list එකක අමතක වුණොත්, කවුරුත් වචනයක්වත් කියන්නේ නැහැ.
- **Fail closed:** නීති කියවන්න බැරි නම්, check එක කැඩුණොත්, උත්තරේ බැහැ.
- **Paths වලට:** ආරක්ෂිත ඒවා නෙවෙයි, public ඒවා list කරන්න.
- **Fields වලට:** යවන්න, මාරු කරන්න පුළුවන් ඒවා list කරන්න (Secure API Communication module එක).
- **Test කරන්න:** sign in නොවී හැම route එකක්ම call කරලා 401 බලාපොරොත්තු වෙන්න. එතකොට අලුත් route එකක් ඉබේම test එකෙන් fail වෙනවා.

**උදාහරණය**

_නීතියක් නැද්ද? එහෙනම් බැහැ_

```
function can(user, action) {
  const rule = rules[action];
  if (!rule) return false;
  return rule(user);
}
```

_Words to know:_ Deny by default, Fail closed · _Message:_ GET all sales of the year

---

### 6. The rule book · නීති පොත

**Watch:** Ana wants to cancel order 1042. The API asks the rule book three things at once: who, what and which (“Ana, cancel, 1042?”). The rule book answers (“her own: yes”), and the order is cancelled (“1042 cancelled ✓”). Then the same with 1043 (“Ana, cancel, 1043?”). It’s Ben’s (“Ben’s: no”), so it stays (“403: not allowed”).

**බලන්න:** Ana ට order 1042 cancel කරන්න ඕනේ. API එක rule book එකෙන් දේවල් තුනක් එකපාර අහනවා: කවුද, මොකක්ද, කොයි එකද (“Ana, cancel, 1042?”). Rule book එක උත්තර දෙනවා (“එයාගෙමයි: ඔව්”), order එක cancel වෙනවා (“1042 cancel කළා ✓”). ඊට පස්සේ 1043 (“Ana, cancel, 1043?”). ඒක Ben ගේ (“Ben ගේ: බැහැ”), ඒ නිසා ඒක එහෙමම (“403: අවසර නැහැ”).

#### Beginner

**In simple words**

Every guard had his own idea. “Children may come in.” “No, only with a hat!” So the king writes one big book for all of them. Now each guard asks the book three things: Who is it? What do they want? And with which thing? Ana wants to eat an apple, and it’s hers: yes. It’s Ben’s: no.

**Like in real life**

A board game. If you argue, you look at the rules, and not at who’s loudest.

**සරලව කිව්වොත්**

හැම මුරකාරයාටම තමන්ගෙම අදහසක් තිබ්බා. “ළමයින්ට එන්න පුළුවන්.” “නැහැ, තොප්පියක් තියෙනවා නම් විතරයි!” ඒ නිසා රජතුමා හැමෝටම එක ලොකු පොතක් ලියනවා. දැන් හැම මුරකාරයාම පොතෙන් තුනක් අහනවා: කවුද? මොකක්ද ඕන? කොයි දේටද? Ana ට ඇපල් එකක් කන්න ඕනේ, ඒක එයාගේ: ඔව්. ඒක Ben ගේ: බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Board game එකක් වගේ. රණ්ඩු වුණොත් බලන්නේ නීති, හයියෙන්ම කෑගහන කෙනා නෙවෙයි.

#### Advanced

**How it works**

- **Rules that are scattered drift apart:** the page allows what the API forbids, and nobody knows what’s true.
- **So one function answers everywhere:** may this user do this action with this thing?
- **Deciding and enforcing are separate:** the rule book decides. The API asks, and keeps to the answer.
- **It needs the thing itself, not just its number:** otherwise, it can’t know whose it is (BOLA, in the Secure API Communication module).
- **How to write the rules:** by role (RBAC), or by properties such as “owner” or “department” (ABAC). Each is a concept of its own.
- **Easy to test:** with a table of users, actions and expected answers.
- **Ready-made rule books:** CASL, Cedar, OpenFGA or Open Policy Agent.

**Example**

_Who, what, which?_

```
can(ana, "cancel", order1042)
  // true
can(ana, "cancel", order1043)
  // false
can(ana, "price:change", lamp)
  // false
```

**මෙය වැඩ කරන හැටි**

- **තැන් තැන් වල තියෙන නීති එකිනෙකට වෙනස් වෙනවා:** API එක තහනම් කරන දේ page එක දෙනවා, ඇත්ත මොකක්ද කියලා කවුරුත් දන්නේ නැහැ.
- **ඒ නිසා හැම තැනටම උත්තර දෙන්නේ එක function එකක්:** මේ user ට මේ දේට මේ action එක කරන්න පුළුවන්ද?
- **තීරණේ ගන්න එකයි, ඒක ක්‍රියාත්මක කරන එකයි වෙනස්:** තීරණේ rule book එකේ. API එක අහලා, ඒ උත්තරේට අනුව වැඩ කරනවා.
- **ඒකට ඕනේ අංකේ විතරක් නෙවෙයි, ඒ දේම:** නැත්නම් ඒක කාගෙද කියලා දැනගන්න බැහැ (BOLA, Secure API Communication module එක).
- **නීති ලියන විදිහ:** role එකෙන් (RBAC), නැත්නම් “owner”, “department” වගේ ගුණාංග වලින් (ABAC). දෙකම වෙනම concepts.
- **Test කරන්න ලේසියි:** users, actions, බලාපොරොත්තු වෙන උත්තර තියෙන table එකකින්.
- **හදලා තියෙන rule books:** CASL, Cedar, OpenFGA, Open Policy Agent.

**උදාහරණය**

_කවුද, මොකක්ද, කොයි එකද?_

```
can(ana, "cancel", order1042)
  // true
can(ana, "cancel", order1043)
  // false
can(ana, "price:change", lamp)
  // false
```

_Words to know:_ Policy · _Message:_ May Ana cancel 1043?

---

## Things change · දේවල් මාරු වෙනවා

### 7. Christmas is over · නත්තල ඉවරයි

**Watch:** Ana was a helper in December, and her pass says so (“pass: helper”). Now it’s January. The shop changes the rule book (“Ana: customer”). But the API believes the pass (“pass says: helper”), and Ana can still change prices. Then the API stops believing it, and looks in the book (“looks it up”). Ana tries again (“403: not allowed”).

**බලන්න:** දෙසැම්බර් වල Ana helper කෙනෙක්, එයාගේ pass එකේ ඒක තියෙනවා (“pass: helper”). දැන් ජනවාරි. Shop එක rule book එක මාරු කරනවා (“Ana: customer”). හැබැයි API එක විශ්වාස කරන්නේ pass එක (“pass එකේ: helper”), ඒ නිසා Ana ට තාම ගාණවල් මාරු කරන්න පුළුවන්. ඊට පස්සේ API එක ඒක විශ්වාස නොකර පොත බලනවා (“පොත බලනවා”). Ana ආයෙත් try කරනවා (“403: අවසර නැහැ”).

#### Beginner

**In simple words**

At Christmas, Ana helped in the castle kitchen. She got a red ribbon: “Helper”. Now Christmas is over, but she still wears it! The guard sees red, and lets her in to the biscuits. So from now on, the ribbon only says “Ana”. For everything else, the guard looks in the book. And there it says: not a helper any more.

**Like in real life**

A library card from your old town. It still looks nice, but you can’t borrow books with it any more.

**සරලව කිව්වොත්**

නත්තලට Ana මාළිගාවේ kitchen එකේ උදව් කළා. එයාට රතු ribbon එකක් ලැබුණා: “Helper”. දැන් නත්තල ඉවරයි, ඒත් එයා තාම ඒක දාගෙන! මුරකාරයා රතු පාට දැකලා biscuits ළඟට යන්න දෙනවා. ඒ නිසා දැන් ribbon එකේ තියෙන්නේ “Ana” කියලා විතරයි. අනිත් ඔක්කොටම මුරකාරයා පොත බලනවා. එතන තියෙනවා: දැන් helper නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ ගමේ library card එක වගේ. තාම ලස්සනයි, ඒත් ඒකෙන් පොත් ගන්න බැහැ.

#### Advanced

**How it works**

- **Rights in a token are a photo:** they were true when it was issued, and stay in it until it expires (the JWT module).
- **The usual answer:** the pass says who, and the rights are looked up when they’re needed.
- **The trade-off:** a lookup costs time, and a token doesn’t. For showing a menu, the token will do. For changing something, look it up. Next.js calls these checks optimistic and secure.
- **When somebody leaves or changes jobs:** end their sessions, too.
- **Rights pile up:** every job adds some, and nobody takes any away. So go through them regularly, and give temporary ones an end date.

**Example**

_Which one is right?_

```
the pass, from December
  { "user": "ana", "role": "helper" }

the rule book, today
  ana: customer
```

**මෙය වැඩ කරන හැටි**

- **Token එකක තියෙන අවසර කියන්නේ photo එකක්:** දෙන වෙලාවේ ඒවා ඇත්ත, expire වෙනකම් ඒකේ තියෙනවා (JWT module එක).
- **සාමාන්‍ය විසඳුම:** pass එකෙන් කියන්නේ කවුද කියලා, අවසර ඕන වෙලාවට බලනවා.
- **හුවමාරුව:** බලන්න වෙලාව යනවා, token එකට යන්නේ නැහැ. Menu එකක් පෙන්නන්න token එක ඇති. මොනවාහරි මාරු කරන්න නම් බලන්න. Next.js මේවාට කියන්නේ optimistic, secure checks කියලා.
- **කවුරුහරි ගියොත්, job එක මාරු වුණොත්:** එයාගේ sessions ත් ඉවර කරන්න.
- **අවසර ගොඩගැහෙනවා:** හැම job එකකින්ම ටිකක් එකතු වෙනවා, කවුරුත් අයින් කරන්නේ නැහැ. ඒ නිසා නිතර බලන්න, තාවකාලික ඒවාට අවසන් දිනයක් දාන්න.

**උදාහරණය**

_හරි කොයි එකද?_

```
දෙසැම්බර් pass එක
  { "user": "ana", "role": "helper" }

අද rule book එක
  ana: customer
```

_Words to know:_ Privilege creep · _Message:_ May Ana change prices?

---

### 8. Ask again · ආයෙත් අහන්න

**Watch:** Ana has gone to get some juice, and left her laptop open. Someone else sits down and wants to change her e-mail address. The API isn’t satisfied with the pass (“who’s there, really?”). They’d have to sign in again, and don’t know the password (“wrong”). Ana comes back and does it herself (“it’s Ana ✓”, “e-mail changed ✓”).

**බලන්න:** Ana juice එකක් ගේන්න ගියා, laptop එක ඇරලා. වෙන කෙනෙක් ඇවිත් එයාගේ e-mail address එක මාරු කරන්න හදනවා. API එකට pass එක විතරක් මදි (“ඇත්තටම කවුද?”). ආයෙත් sign in වෙන්න ඕනේ, හැබැයි එයා password එක දන්නේ නැහැ (“වැරදියි”). Ana ඇවිත් එයාම ඒක කරනවා (“Ana තමයි ✓”, “e-mail මාරු කළා ✓”).

#### Beginner

**In simple words**

Ana takes off her ribbon and goes swimming. A rascal finds it, and puts it on! With it, he can walk through the garden. But at the treasure room, the guard says: “I see the ribbon. But tell me the secret word again.” The rascal goes red, and runs away.

**Like in real life**

Mum’s phone is unlocked. But to pay with it, it wants to see her face again.

**සරලව කිව්වොත්**

Ana ribbon එක ගලවලා පීනන්න යනවා. දඟයෙක් ඒක හොයාගෙන දාගන්නවා! ඒකෙන් එයාට වත්තේ ඇවිදින්න පුළුවන්. හැබැයි රත්තරන් කාමරේ මුරකාරයා කියනවා: “Ribbon එක නම් පේනවා. ඒත් රහස් වචනේ ආයෙත් කියන්න.” දඟයා රතු වෙලා දුවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අම්මාගේ phone එක unlock වෙලා. ඒත් ගෙවන්න හදද්දී ඒකට ආයෙත් අම්මාගේ මූණ පෙන්නන්න ඕනේ වගේ.

#### Advanced

**How it works**

- **A session proves that Ana was here this morning:** not that she’s sitting there now. It may also have been stolen.
- **So ask again before something important (OWASP):** a new password, a new e-mail address, a payment, deleting the account. That’s called reauthentication, or step-up if a stronger proof is asked for.
- **Remember when the last proof was:** if it’s a few minutes old, don’t ask again. In OpenID Connect, that’s auth_time.
- **Not all the time:** those who always have to type their password stop looking where they type it.
- **Sessions need an end as well:** at its lowest level, NIST wants a new sign-in after 30 days at most. For sensitive data, after 24 hours, or one hour of doing nothing.
- **Send a message about the change:** and to the old address.

**Example**

_How fresh is the proof?_

```
const FIVE_MINUTES = 5 * 60_000;
const age = now - session.provedAt;

if (age > FIVE_MINUTES)
  redirect("/sign-in-again");
```

**මෙය වැඩ කරන හැටි**

- **Session එකකින් ඔප්පු වෙන්නේ Ana උදේ මෙතන හිටියා කියලා:** දැන් ඉන්නේ එයා කියලා නෙවෙයි. ඒක හොරකම් කරපු එකක් වෙන්නත් පුළුවන්.
- **ඒ නිසා වැදගත් දෙයකට කලින් ආයෙත් අහන්න (OWASP):** අලුත් password එකක්, අලුත් e-mail එකක්, ගෙවීමක්, account එක delete කිරීමක්. ඒකට කියන්නේ reauthentication, ඊට ශක්තිමත් සාක්ෂියක් ඉල්ලනවා නම් step-up.
- **අන්තිම සාක්ෂිය කවද්ද කියලා මතක තියාගන්න:** විනාඩි කීපයක් නම් ආයෙත් අහන්න එපා. OpenID Connect වල ඒක auth_time.
- **හැම වෙලාවෙම නෙවෙයි:** නිතරම password එක type කරන අය, කොහෙද type කරන්නේ කියලා බලන එක නවත්තනවා.
- **Sessions වලටත් ඉවරයක් ඕනේ:** NIST එකේ අඩුම level එකේත් උපරිම දවස් 30කින් ආයෙත් sign in වෙන්න ඕනේ. වැදගත් data නම් පැය 24කින්, නැත්නම් පැයක් නිකන් හිටියොත්.
- **මාරු කරපු එක ගැන message එකක් යවන්න:** පරණ address එකටත්.

**උදාහරණය**

_සාක්ෂිය කොච්චර අලුත්ද?_

```
const FIVE_MINUTES = 5 * 60_000;
const age = now - session.provedAt;

if (age > FIVE_MINUTES)
  redirect("/sign-in-again");
```

_Words to know:_ Reauthentication · _Message:_ Please sign in again first

---

## Scenarios

## Scenario: Forgot the secret word · රහස් වචනේ අමතකයි

The attacker doesn’t know Ana’s password. They say that they’re Ana, and have forgotten it.

Attacker Ana ගේ password එක දන්නේ නැහැ. එයා කියනවා එයා Ana කියලා, ඒක අමතක වුණා කියලා.

### 1. The other way in · ඇතුළු වෙන අනිත් පාර

**Watch:** The attacker doesn’t guess Ana’s password. They click “Forgot your password?”. The sign-in service asks for the name of her first pet (“first pet?”). Ana has posted about Milo many times, so they know it (“new password!”). The shop drops that question, and sends a link to Ana instead (“link: works once”). The attacker waits in vain (“gets no link”).

**බලන්න:** Attacker Ana ගේ password එක අනුමාන කරන්නේ නැහැ. එයා “Password එක අමතකද?” click කරනවා. Sign-in service එක එයාගේ මුල්ම සුරතලාගේ නම අහනවා (“මුල්ම සුරතලා?”). Ana Milo ගැන ගොඩක් post කරලා, ඒ නිසා එයා දන්නවා (“අලුත් password එක!”). Shop එක ඒ ප්‍රශ්නේ අයින් කරලා, Ana ට link එකක් යවනවා (“link: එක පාරයි”). Attacker නිකන් බලාගෙන ඉන්නවා (“link එක නැහැ”).

#### Beginner

**In simple words**

The thief says: “I’m Ana, but I’ve forgotten the secret word!” The guard asks: “Then what’s your cat called?” Everybody knows that! So the guard has a better idea. He sends a pigeon to Ana’s window, with a new word. The thief can wait at the gate for as long as he likes.

**Like in real life**

A strong front door, and the key under the flowerpot.

**සරලව කිව්වොත්**

හොරා කියනවා: “මම Ana, ඒත් රහස් වචනේ අමතක වුණා!” මුරකාරයා අහනවා: “එහෙනම් ඔයාගේ පූසාගේ නම මොකක්ද?” ඒක හැමෝම දන්නවා! ඒ නිසා මුරකාරයාට හොඳ අදහසක් එනවා. එයා Ana ගේ ජනේලෙට පරවියෙක් අතේ අලුත් වචනයක් යවනවා. හොරාට ඕන තරම් gate එක ළඟ ඉන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ශක්තිමත් ඉස්සරහ දොරකුයි, මල් පෝච්චිය යට යතුරයි වගේ.

#### Advanced

**How it works**

- **It’s a second way to sign in:** so it must be as strong as the first.
- **No security questions (NIST):** the answers can be looked up.
- **A link or a code:** random, once only, and short-lived. NIST allows 24 hours at most by e-mail, and 10 minutes by text message.
- **Store only its hash:** like a password.
- **Always the same answer:** “If there’s an account, we’ve sent an e-mail.”
- **Afterwards:** end the other sessions, and tell Ana.

**Example**

_What’s stored for the link_

```
user: ana
hash: 7be1…
until: 10:30
used: no
```

**මෙය වැඩ කරන හැටි**

- **මේක sign in වෙන දෙවෙනි පාරක්:** ඒ නිසා පළවෙනි එක තරම්ම ශක්තිමත් වෙන්න ඕනේ.
- **Security questions එපා (NIST):** උත්තර හොයාගන්න පුළුවන්.
- **Link එකක් හෝ code එකක්:** random, එක පාරයි, ටික වෙලාවයි. NIST දෙන්නේ e-mail එකෙන් උපරිම පැය 24යි, SMS එකෙන් විනාඩි 10යි.
- **තියාගන්නේ ඒකේ hash එක විතරයි:** password එකක් වගේම.
- **හැමදාම එකම උත්තරේ:** “Account එකක් තියෙනවා නම්, අපි e-mail එකක් යැව්වා.”
- **ඊට පස්සේ:** අනිත් sessions ඉවර කරලා, Ana ට කියන්න.

**උදාහරණය**

_Link එකට තියාගන්න දේ_

```
user: ana
hash: 7be1…
වලංගු වෙන්නේ: 10:30
පාවිච්චි කළාද: නැහැ
```

_Words to know:_ Account recovery · _Message:_ An e-mail to Ana, with a link

---

## Scenario: The unguarded side door · මුරකාරයෙක් නැති පැති දොර

The page is protected. The Server Action behind its button isn’t.

Page එක ආරක්ෂිතයි. ඒකේ button එක පිටිපස්සේ තියෙන Server Action එක එහෙම නැහැ.

### 1. Two doors, one guard · දොරවල් දෙකයි, මුරකාරයෝ එකයි

**Watch:** The page for changing prices is well guarded (“page: helpers only”). Ana asks for it, and doesn’t get it (“403: not allowed”). But the button on that page calls a Server Action, and that’s an entrance of its own. Ana calls it directly (“action: no guard!”), and the lamp costs 1. The team adds a check there as well (“action: checks too”). Ana tries again, and the answer is no.

**බලන්න:** ගාණවල් මාරු කරන page එක හොඳට ආරක්ෂා කරලා (“page: helpers විතරයි”). Ana ඒක ඉල්ලනවා, ලැබෙන්නේ නැහැ (“403: අවසර නැහැ”). හැබැයි ඒ page එකේ button එක call කරන්නේ Server Action එකක්, ඒක වෙනම දොරක්. Ana ඒක කෙලින්ම call කරනවා (“action: මුර නැහැ!”), lamp එක 1යි. Team එක එතනටත් check එකක් දානවා (“action: දැන් බලනවා”). Ana ආයෙත් try කරනවා, උත්තරේ බැහැ.

#### Beginner

**In simple words**

At the kitchen’s front door stands a big guard. Nobody gets past him! But the kitchen also has a little door, where the plates go out. Nobody’s standing there. Ana is small. Guess which door she takes?

**Like in real life**

The front door is locked, and the cellar window is open.

**සරලව කිව්වොත්**

Kitchen එකේ ඉස්සරහ දොර ළඟ ලොකු මුරකාරයෙක්. කාටවත් යන්න බැහැ! හැබැයි kitchen එකට පිඟන් යන පොඩි දොරකුත් තියෙනවා. එතන කවුරුත් නැහැ. Ana පොඩියි. එයා යන්නේ කොයි දොරෙන්ද කියලා හිතන්න?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්සරහ දොර lock කරලා, පිටිපස්සේ ජනේලේ ඇරලා වගේ.

#### Advanced

**How it works**

- **A Server Action is an entrance of its own:** in Next.js, anyone can send it a POST request, whether or not they can see the page.
- **The page’s check doesn’t cover it (Next.js):** so check inside each action, just like in a public API.
- **Its secret-looking ID doesn’t protect it:** it’s sent to every browser that shows the button.
- **The same goes for Route Handlers:** each one needs its own check.
- **Best of all:** the action calls the data access layer (step 4), and the check is there. Then no door can be forgotten.

**Example**

_Check inside the action_

```
"use server";

export async function change(form) {
  const user = await verifySession();
  if (!can(user, "price:change"))
    throw new Forbidden();
  // …
}
```

**මෙය වැඩ කරන හැටි**

- **Server Action එකක් කියන්නේ වෙනම දොරක්:** Next.js වල, page එක පෙනුණත් නැතත්, ඕනම කෙනෙක්ට ඒකට POST request එකක් යවන්න පුළුවන්.
- **Page එකේ check එක ඒකට අදාළ නැහැ (Next.js):** ඒ නිසා public API එකක වගේම, හැම action එකක් ඇතුළෙම බලන්න.
- **රහසක් වගේ පේන ID එකෙන් ආරක්ෂාවක් නැහැ:** button එක පෙන්නන හැම browser එකකටම ඒක යවනවා.
- **Route Handlers ත් එහෙමයි:** හැම එකකටම තමන්ගෙම check එකක් ඕනේ.
- **හොඳම විදිහ:** action එක data access layer එක call කරනවා (පියවර 4), check එක තියෙන්නේ එතන. එතකොට කිසිම දොරක් අමතක වෙන්නේ නැහැ.

**උදාහරණය**

_Action එක ඇතුළෙම බලන්න_

```
"use server";

export async function change(form) {
  const user = await verifySession();
  if (!can(user, "price:change"))
    throw new Forbidden();
  // …
}
```

_Words to know:_ Server Action · _Message:_ The Server Action, called directly

---

## Parts of the scene

### Ana’s browser (browser)

|                   | English                                                                                                                                                                                | සිංහල                                                                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                                | Browser                                                                                                                                                                         |
| Simple summary    | Ana, who walks around in the castle.                                                                                                                                                   | මාළිගාවේ ඇවිදින Ana.                                                                                                                                                               |
| Like in real life | Like a curious visitor who tries every door.                                                                                                                                           | හැම දොරක්ම අරින්න බලන කුතුහලේ පිරුණ කෙනෙක් වගේ.                                                                                                                                         |
| What it does      | Says the secret word; Wears the ribbon; Tries the doors                                                                                                                                | රහස් වචනේ කියනවා; Ribbon එක බඳිනවා; දොරවල් අරින්න බලනවා                                                                                                                               |
| Talks to          | Sign-in service; Shop API                                                                                                                                                              | Sign-in service; Shop API                                                                                                                                                       |
| Technical summary | Signs in, keeps the pass and sends requests. Nothing that happens here is protection.                                                                                                  | Sign in වෙනවා, pass එක තියාගන්නවා, requests යවනවා. මෙතන වෙන කිසිම දෙයක් ආරක්ෂාවක් නෙවෙයි.                                                                                               |
| How it works      | After signing in, it sends the session cookie with each request. The page’s code can hide buttons and pages, but whoever sits there can change that code, or send requests without it. | Sign in වුණාට පස්සේ හැම request එකක් එක්කම session cookie එක යවනවා. Page එකේ code එකට buttons, pages හංගන්න පුළුවන්, ඒත් එතන ඉන්න කෙනාට ඒ code එක මාරු කරන්නත්, ඒක නැතුව requests යවන්නත් පුළුවන්. |
| Responsibilities  | Send the session along; Show only what’s useful; Treat 401 and 403 differently                                                                                                         | Session එක යවනවා; ඕන දේ විතරක් පෙන්නනවා; 401, 403 දෙක දෙවිදිහකට බලනවා                                                                                                                |
| Inputs            | What Ana types and clicks; Answers from the shop                                                                                                                                       | Ana type, click කරන දේ; Shop එකෙන් එන උත්තර                                                                                                                                       |
| Outputs           | Sign-ins; Requests with the session                                                                                                                                                    | Sign-ins; Session එක තියෙන requests                                                                                                                                              |
| Examples          | has a pass; 403: not allowed                                                                                                                                                           | pass එකක් තියෙනවා; 403: අවසර නැහැ                                                                                                                                                 |
| Advantages        | Can make the rules friendly: no useless buttons                                                                                                                                        | නීති ලස්සනට පෙන්නන්න පුළුවන්: වැඩක් නැති buttons නැහැ                                                                                                                                     |
| Limitations       | Can’t enforce any rule                                                                                                                                                                 | කිසිම නීතියක් බලෙන් කරවන්න බැහැ                                                                                                                                                        |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                                          |                                                                                                                                                                                 |

### Sign-in service (signin)

|                   | English                                                                                                                                                                                                        | සිංහල                                                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Authentication                                                                                                                                                                                                 | Authentication                                                                                                                                                                    |
| Simple summary    | The guard at the gate. He asks who you are.                                                                                                                                                                    | Gate එකේ මුරකාරයා. එයා අහන්නේ ඔයා කවුද කියලා.                                                                                                                                         |
| Like in real life | Like the lady who checks your ticket at the entrance.                                                                                                                                                          | දොර ළඟ ticket එක බලන නැන්දා වගේ.                                                                                                                                                   |
| What it does      | Asks for the secret word; Gives out ribbons; Sends guessers to the bench                                                                                                                                       | රහස් වචනේ අහනවා; Ribbons දෙනවා; අනුමාන කරන අයව bench එකට යවනවා                                                                                                                      |
| Talks to          | Ana’s browser; Users DB; Attacker                                                                                                                                                                              | Ana’s browser; Users DB; Attacker                                                                                                                                                 |
| Technical summary | Authenticates users, limits wrong tries, and issues sessions.                                                                                                                                                  | Users ලා authenticate කරනවා, වැරදි පාරවල් සීමා කරනවා, sessions දෙනවා.                                                                                                                |
| How it works      | It hashes the password it was given with the account’s salt, and compares the result with the stored hash. If they match, it starts a session. It counts wrong tries, and asks again before important changes. | දුන්න password එක account එකේ salt එකත් එක්ක hash කරලා, තියාගත්ත hash එකත් එක්ක ගළපලා බලනවා. ගැළපෙනවා නම් session එකක් පටන් ගන්නවා. වැරදි පාරවල් ගණන් කරනවා, වැදගත් දේවල් මාරු කරන්න කලින් ආයෙත් අහනවා. |
| Responsibilities  | Check passwords; Slow down guessing; Give nothing away in errors; Make recovery as strong as signing in                                                                                                        | Passwords බලනවා; අනුමාන කරන එක හිමින් කරනවා; Errors වලින් මුකුත් කියන්නේ නැහැ; Recovery එකත් sign in තරම්ම ශක්තිමත් කරනවා                                                                         |
| Inputs            | Names and passwords                                                                                                                                                                                            | නම්, passwords                                                                                                                                                                     |
| Outputs           | Sessions; Refusals that say little                                                                                                                                                                             | Sessions; වැඩි විස්තර නැති ප්‍රතික්ෂේප                                                                                                                                                   |
| Examples          | it’s Ana ✓; 5 tries, then wait                                                                                                                                                                                 | Ana තමයි ✓; 5 පාරයි, ඊට පස්සේ ඉන්න                                                                                                                                                    |
| Advantages        | One place for everything about identity                                                                                                                                                                        | අනන්‍යතාව ගැන හැමදේම එක තැනක                                                                                                                                                       |
| Limitations       | Says who someone is, not what they may do                                                                                                                                                                      | කවුද කියලා කියනවා, මොනවද පුළුවන් කියලා නෙවෙයි                                                                                                                                             |
| Technologies      | Auth.js, Keycloak, Auth0, Microsoft Entra ID                                                                                                                                                                   |                                                                                                                                                                                   |

### Users DB (users)

|                   | English                                                                                                                                                                                        | සිංහල                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                                                       | Database                                                                                                                                                               |
| Simple summary    | The shelf with the jars of mush.                                                                                                                                                               | පල්ප බෝතල් තියෙන රාක්කේ.                                                                                                                                                   |
| Like in real life | Like a row of jars, one for each visitor.                                                                                                                                                      | එන හැම කෙනෙක්ටම එකක් ගානේ තියෙන බෝතල් පේළියක් වගේ.                                                                                                                           |
| What it does      | Keeps everyone’s mush; Never keeps a secret word                                                                                                                                               | හැමෝගෙම පල්පය තියාගන්නවා; රහස් වචනයක් කවදාවත් තියාගන්නේ නැහැ                                                                                                                   |
| Talks to          | Sign-in service; Attacker                                                                                                                                                                      | Sign-in service; Attacker                                                                                                                                              |
| Technical summary | Keeps accounts, with salted password hashes.                                                                                                                                                   | Accounts තියාගන්නවා, salt දාපු password hashes එක්ක.                                                                                                                       |
| How it works      | For each account, it stores the scheme, its cost, a random salt and the resulting hash. The password itself is never stored. When the cost is raised, the hash is renewed at the next sign-in. | හැම account එකකටම scheme එක, ඒකේ cost එක, random salt එකක්, එන hash එක තියාගන්නවා. Password එක කවදාවත් තියාගන්නේ නැහැ. Cost එක වැඩි කළාම, ඊළඟ sign in එකේදී hash එක අලුත් කරනවා. |
| Responsibilities  | Store hashes, never passwords; Be ready to be stolen                                                                                                                                           | Passwords නෙවෙයි, hashes තියාගන්නවා; හොරකම් වෙයි කියලා හිතාගෙන ලෑස්ති වෙලා ඉන්නවා                                                                                                |
| Inputs            | Lookups from the sign-in service                                                                                                                                                               | Sign-in service එකෙන් එන lookups                                                                                                                                        |
| Outputs           | An account, with its hash and salt                                                                                                                                                             | Account එකක්, hash එකයි salt එකයි එක්ක                                                                                                                                     |
| Examples          | ana: d1ff8…                                                                                                                                                                                    | ana: d1ff8…                                                                                                                                                            |
| Advantages        | A stolen copy doesn’t contain any passwords                                                                                                                                                    | හොරකම් කරපු copy එකක passwords නැහැ                                                                                                                                      |
| Limitations       | Weak passwords can still be guessed from it                                                                                                                                                    | දුර්වල passwords තාම ඒකෙන් අනුමාන කරන්න පුළුවන්                                                                                                                                |
| Technologies      | PostgreSQL, MySQL, Argon2id, scrypt or bcrypt                                                                                                                                                  |                                                                                                                                                                        |

### Shop API (api)

|                   | English                                                                                                                                                                                                                  | සිංහල                                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service                                                                                                                                                                                                                  | Service                                                                                                                                                                            |
| Simple summary    | The guard at the doors inside. He asks whether you may.                                                                                                                                                                  | ඇතුළේ දොරවල් වල මුරකාරයා. එයා අහන්නේ පුළුවන්ද කියලා.                                                                                                                                       |
| Like in real life | Like the man at the big slide, with his measuring stick.                                                                                                                                                                 | ලොකු slide එක ළඟ උස මනින මාමා වගේ.                                                                                                                                                   |
| What it does      | Stands at every door; Looks in the book each time                                                                                                                                                                        | හැම දොරක් ළඟම ඉන්නවා; හැම පාරම පොත බලනවා                                                                                                                                             |
| Talks to          | Ana’s browser; Rule book                                                                                                                                                                                                 | Ana’s browser; Rule book                                                                                                                                                           |
| Technical summary | Asks the rule book with each request, and keeps to the answer.                                                                                                                                                           | හැම request එකකටම rule book එකෙන් අහලා, ඒ උත්තරේට අනුව වැඩ කරනවා.                                                                                                                     |
| How it works      | From the session, it knows who’s asking. It loads the thing in question, and asks the rule book about user, action and thing. Only then does it act. Every entrance does this: pages, Route Handlers and Server Actions. | අහන්නේ කවුද කියලා session එකෙන් දන්නවා. අදාළ දේ ගෙනල්ලා, user, action, දේ ගැන rule book එකෙන් අහනවා. ඊට පස්සේ විතරයි වැඩේ කරන්නේ. හැම දොරක්ම මේක කරනවා: pages, Route Handlers, Server Actions. |
| Responsibilities  | Check every request; Check at every entrance; Ask for a fresh sign-in before important changes                                                                                                                           | හැම request එකක්ම බලනවා; හැම දොරකම බලනවා; වැදගත් දේකට කලින් අලුතින් sign in වෙන්න කියනවා                                                                                                    |
| Inputs            | Requests with a session                                                                                                                                                                                                  | Session එකක් තියෙන requests                                                                                                                                                          |
| Outputs           | What’s allowed; 401 or 403                                                                                                                                                                                               | අවසර තියෙන දේ; 401 හෝ 403                                                                                                                                                           |
| Examples          | Ana, cancel, 1042?; looks it up                                                                                                                                                                                          | Ana, cancel, 1042?; පොත බලනවා                                                                                                                                                      |
| Advantages        | Holds, whatever the front end does                                                                                                                                                                                       | Front end එක මොනවා කළත් වැඩ                                                                                                                                                         |
| Limitations       | One forgotten entrance is enough                                                                                                                                                                                         | එක දොරක් අමතක වුණොත් ඇති                                                                                                                                                               |
| Technologies      | Next.js, Express, Spring                                                                                                                                                                                                 |                                                                                                                                                                                    |

### Rule book (rules)

|                   | English                                                                                                                                                | සිංහල                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Policy                                                                                                                                                 | Policy                                                                                                                                    |
| Simple summary    | The king’s big book.                                                                                                                                   | රජතුමාගේ ලොකු පොත.                                                                                                                          |
| Like in real life | Like the rules of a board game.                                                                                                                        | Board game එකක නීති වගේ.                                                                                                                    |
| What it does      | Says who may do what; Says no, if it doesn’t say anything                                                                                              | කාට මොනවා පුළුවන්ද කියනවා; මුකුත් ලියලා නැත්නම් බැහැ කියනවා                                                                                          |
| Talks to          | Shop API                                                                                                                                               | Shop API                                                                                                                                  |
| Technical summary | The one place that decides who may do what with which thing.                                                                                           | කාට මොන දේට මොනවා කරන්න පුළුවන්ද කියලා තීරණේ කරන එකම තැන.                                                                                       |
| How it works      | It gets a user, an action and a thing, and answers yes or no. Whatever has no rule is a no. It can be a function in your own code, or a policy engine. | User කෙනෙක්, action එකක්, දෙයක් අරන් ඔව් හෝ බැහැ කියනවා. නීතියක් නැති හැමදේටම බැහැ. ඒක ඔයාගේම code එකේ function එකක් හෝ policy engine එකක් වෙන්න පුළුවන්. |
| Responsibilities  | Decide; Deny by default; Be easy to read and test                                                                                                      | තීරණේ ගන්නවා; Deny by default; කියවන්න, test කරන්න ලේසියි                                                                                        |
| Inputs            | User, action and thing                                                                                                                                 | User, action, දේ                                                                                                                          |
| Outputs           | Yes or no                                                                                                                                              | ඔව් හෝ බැහැ                                                                                                                                |
| Examples          | her own: yes; prices: helpers only                                                                                                                     | එයාගෙමයි: ඔව්; ගාණවල්: helpers විතරයි                                                                                                          |
| Advantages        | One truth, for the page and the API                                                                                                                    | Page එකටයි API එකටයි එකම ඇත්ත                                                                                                                |
| Limitations       | Only helps if everyone asks it                                                                                                                         | වැඩක් වෙන්නේ හැමෝම ඒකෙන් ඇහුවොත් විතරයි                                                                                                          |
| Technologies      | Your own function, CASL, Cedar, OpenFGA, Open Policy Agent                                                                                             |                                                                                                                                           |

### Attacker (attacker)

|                   | English                                                                                                                                                                                    | සිංහල                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Somebody outside                                                                                                                                                                           | එළියේ ඉන්න කෙනෙක්                                                                                                                                 |
| Simple summary    | The thief at the gate.                                                                                                                                                                     | Gate එකේ ඉන්න හොරා.                                                                                                                             |
| Like in real life | Like a fox who’d like to get into the henhouse.                                                                                                                                            | කුකුල් කොටුවට යන්න බලන නරියෙක් වගේ.                                                                                                                   |
| What it does      | Steals lists; Guesses words; Says that he’s Ana                                                                                                                                            | Lists හොරකම් කරනවා; වචන අනුමාන කරනවා; එයා Ana කියලා කියනවා                                                                                         |
| Talks to          | Sign-in service; Users DB                                                                                                                                                                  | Sign-in service; Users DB                                                                                                                      |
| Technical summary | Steals databases, guesses passwords, and looks for weaker ways in.                                                                                                                         | Databases හොරකම් කරනවා, passwords අනුමාන කරනවා, දුර්වල පාරවල් හොයනවා.                                                                               |
| How it works      | They collect passwords that have leaked elsewhere, and try them automatically. If that’s limited, they look for a way around it: the password reset, or an old account that nobody closed. | වෙන තැන් වලින් එළියට ගිය passwords එකතු කරලා automatic විදිහට try කරනවා. ඒක සීමා කළොත් වෙන පාරක් හොයනවා: password reset එක, කවුරුත් වහපු නැති පරණ account එකක්. |
| Responsibilities  | None: they don’t belong to the shop                                                                                                                                                        | මුකුත් නැහැ: මෙයා shop එකේ නෙවෙයි                                                                                                                  |
| Inputs            | Leaked passwords; What people post about themselves                                                                                                                                        | එළියට ගිය passwords; අය තමන් ගැන post කරන දේවල්                                                                                                    |
| Outputs           | Guesses                                                                                                                                                                                    | අනුමාන                                                                                                                                          |
| Examples          | knows every password; has to wait                                                                                                                                                          | passwords ඔක්කොම දන්නවා; ඉන්න වෙනවා                                                                                                               |
| Advantages        | Only needs one weak password                                                                                                                                                               | එක දුර්වල password එකක් ඇති                                                                                                                        |
| Limitations       | Slow hashes and limits make guessing expensive                                                                                                                                             | හිමින් යන hashes, සීමා නිසා අනුමාන කරන්න ලොකු වියදමක් යනවා                                                                                               |
| Technologies      | Any computer                                                                                                                                                                               |                                                                                                                                                |

## Words to know

| Term                | English                                                                       | සිංහල                                                                  |
| ------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Authentication      | Finding out who someone is. Short: authn.                                     | කෙනෙක් කවුද කියලා හොයාගන්න එක. කෙටියෙන්: authn.                             |
| Authorization       | Deciding what someone may do. Short: authz.                                   | කෙනෙක්ට මොනවා කරන්න පුළුවන්ද කියලා තීරණේ කරන එක. කෙටියෙන්: authz.              |
| Password hash       | A value made from a password, which can’t be turned back into it.             | Password එකකින් හදපු, ආපහු ඒක කරන්න බැරි value එකක්.                         |
| Salt                | A random value that makes each password hash different.                       | හැම password hash එකක්ම වෙනස් කරන random value එකක්.                     |
| Credential stuffing | Trying names and passwords that leaked from another site.                     | වෙන site එකකින් එළියට ගිය නම්, passwords try කරන එක.                       |
| Rate limiting       | Allowing only so many tries in a certain time.                                | යම් වෙලාවක් ඇතුළත පාරවල් ගාණක් විතරක් ඉඩ දෙන එක.                             |
| Data access layer   | The only code that touches the data, and that checks first who’s asking.      | Data අල්ලන එකම code එක, අහන්නේ කවුද කියලා මුලින්ම බලනවා.                     |
| Deny by default     | Whatever isn’t explicitly allowed is forbidden.                               | පැහැදිලිවම අවසර දීලා නැති හැමදේම තහනම්.                                    |
| Fail closed         | If a check doesn’t work, the answer is no.                                    | Check එකක් වැඩ නැත්නම්, උත්තරේ බැහැ.                                      |
| Policy              | The rules about who may do what with which thing.                             | කාට මොන දේට මොනවා කරන්න පුළුවන්ද කියන නීති.                                  |
| Privilege creep     | Over time, people collect more rights than they need.                         | කාලයක් යද්දී අයට ඕන ප්‍රමාණෙට වඩා අවසර එකතු වෙන එක.                        |
| Reauthentication    | Proving again who you are, although you’re signed in.                         | Sign in වෙලා හිටියත්, තමන් කවුද කියලා ආයෙත් ඔප්පු කරන එක.                      |
| Account recovery    | Getting back into an account, for example with a forgotten password.          | Password එක අමතක වුණාම වගේ, account එකට ආයෙත් ඇතුළු වෙන එක.               |
| Server Action       | A function in Next.js that runs on the server, and can be called from a page. | Next.js වල server එකේ run වෙන, page එකකින් call කරන්න පුළුවන් function එකක්. |

## Message captions

| Message        | English                                     | සිංහල                                       |
| -------------- | ------------------------------------------- | ------------------------------------------ |
| sign-in        | I’m Ana, and this is my password            | මම Ana, මේ මගේ password එක                 |
| lookup         | What do we know about Ana?                  | Ana ගැන අපි දන්නේ මොනවද?                     |
| found          | Ana’s account, with her password hash       | Ana ගේ account එක, password hash එකත් එක්ක   |
| pass           | A pass: Ana’s session cookie                | Pass එකක්: Ana ගේ session cookie එක         |
| yes            | Yes, that’s allowed                         | ඔව්, අවසර තියෙනවා                            |
| no             | No, that isn’t allowed                      | බැහැ, අවසර නැහැ                            |
| forbidden      | 403: I know you, and no                     | 403: මම ඔයාව දන්නවා, ඒත් බැහැ                |
| get-orders     | GET my orders                               | මගේ orders GET කරනවා                       |
| may-orders     | May Ana see her orders?                     | Ana ට එයාගේ orders බලන්න පුළුවන්ද?             |
| orders         | Ana’s orders                                | Ana ගේ orders                              |
| set-price      | Make the lamp cost 1                        | Lamp එකේ ගාණ 1 කරන්න                        |
| may-price      | May Ana change prices?                      | Ana ට ගාණවල් මාරු කරන්න පුළුවන්ද?                |
| copy-plain     | A stolen copy, with every password          | හොරකම් කරපු copy එකක්, passwords ඔක්කොම        |
| copy-hashed    | A stolen copy, with hashes only             | හොරකම් කරපු copy එකක්, hashes විතරයි            |
| guess-wrong    | Is it “apple”?                              | “apple” ද?                                 |
| guess-right    | Is it “banana”?                             | “banana” ද?                                |
| refused        | 401: name or password is wrong              | 401: නම හෝ password එක වැරදියි               |
| too-many       | 429: too many tries, wait                   | 429: පාරවල් වැඩියි, ඉන්න                       |
| price-set      | Done: the lamp costs 1                      | හරි: lamp එක දැන් 1යි                         |
| get-sales      | GET all sales of the year                   | අවුරුද්දේම sales GET කරනවා                    |
| may-sales      | May Ana see the sales?                      | Ana ට sales බලන්න පුළුවන්ද?                    |
| sales          | All sales of the year                       | අවුරුද්දේම sales                              |
| cancel-1042    | Cancel order 1042                           | Order 1042 cancel කරන්න                     |
| cancel-1043    | Cancel order 1043                           | Order 1043 cancel කරන්න                     |
| may-1042       | May Ana cancel 1042?                        | Ana ට 1042 cancel කරන්න පුළුවන්ද?              |
| may-1043       | May Ana cancel 1043?                        | Ana ට 1043 cancel කරන්න පුළුවන්ද?              |
| cancelled      | Order 1042 is cancelled                     | Order 1042 cancel කළා                      |
| set-email      | Change the e-mail address                   | E-mail address එක මාරු කරන්න                 |
| sign-in-again  | Please sign in again first                  | මුලින් ආයෙත් sign in වෙන්න                      |
| wrong-password | A guess at Ana’s password                   | Ana ගේ password එක අනුමාන කරනවා             |
| email-set      | The e-mail address is changed               | E-mail address එක මාරු කළා                  |
| forgot         | I’m Ana, and I’ve forgotten my password     | මම Ana, password එක අමතක වුණා               |
| pet-question   | What was your first pet called?             | ඔයාගේ මුල්ම සුරතලාගේ නම මොකක්ද?                |
| pet-answer     | Milo, and here’s a new password             | Milo, මේ අලුත් password එකක්                  |
| reset-link     | An e-mail to Ana, with a link               | Ana ට e-mail එකක්, link එකක් එක්ක             |
| same-answer    | If there’s an account, we’ve sent an e-mail | Account එකක් තියෙනවා නම්, අපි e-mail එකක් යැව්වා |
| get-page       | GET the page for prices                     | ගාණවල් page එක GET කරනවා                    |
| call-action    | The Server Action, called directly          | කෙලින්ම call කරපු Server Action එක            |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English              | සිංහල                  |
| ------------- | -------------------- | --------------------- |
| its-ana       | it’s Ana ✓           | Ana තමයි ✓             |
| has-pass      | has a pass           | pass එකක් තියෙනවා       |
| own-yes       | own orders: yes      | තමන්ගේ orders: ඔව්      |
| prices-no     | prices: no           | ගාණවල්: බැහැ           |
| not-allowed   | 403: not allowed     | 403: අවසර නැහැ        |
| plain         | ana: banana          | ana: banana           |
| knows-all     | knows every password | passwords ඔක්කොම දන්නවා |
| hashed        | ana: d1ff8…          | ana: d1ff8…           |
| must-guess    | must guess, slowly   | හිමින් අනුමාන කරන්න        |
| wrong         | wrong                | වැරදියි                 |
| im-ana        | I’m Ana now!         | දැන් මම Ana!           |
| limit         | 5 tries, then wait   | 5 පාරයි, ඊට පස්සේ ඉන්න   |
| has-to-wait   | has to wait          | ඉන්න වෙනවා             |
| hidden        | button: hidden       | button එක හංගලා       |
| lamp-1        | lamp now costs 1     | lamp එක දැන් 1යි        |
| helpers-only  | prices: helpers only | ගාණවල්: helpers විතරයි   |
| not-forbidden | not forbidden: yes   | තහනම් නැහැ: ඔව්         |
| all-sales     | all sales!           | sales ඔක්කොම!          |
| no-rule       | not allowed: no      | අවසර නැහැ: බැහැ       |
| ask-1042      | Ana, cancel, 1042?   | Ana, cancel, 1042?    |
| her-own       | her own: yes         | එයාගෙමයි: ඔව්           |
| cancelled     | 1042 cancelled ✓     | 1042 cancel කළා ✓     |
| ask-1043      | Ana, cancel, 1043?   | Ana, cancel, 1043?    |
| bens          | Ben’s: no            | Ben ගේ: බැහැ          |
| pass-helper   | pass: helper         | pass: helper          |
| now-customer  | Ana: customer        | Ana: customer         |
| pass-says     | pass says: helper    | pass එකේ: helper      |
| looks-up      | looks it up          | පොත බලනවා             |
| who-really    | who’s there, really? | ඇත්තටම කවුද?            |
| email-changed | e-mail changed ✓     | e-mail මාරු කළා ✓      |
| first-pet     | first pet?           | මුල්ම සුරතලා?            |
| new-password  | new password!        | අලුත් password එක!      |
| link-once     | link: works once     | link: එක පාරයි         |
| no-link       | gets no link         | link එක නැහැ          |
| page-guarded  | page: helpers only   | page: helpers විතරයි    |
| no-guard      | action: no guard!    | action: මුර නැහැ!      |
| checks-too    | action: checks too   | action: දැන් බලනවා     |
