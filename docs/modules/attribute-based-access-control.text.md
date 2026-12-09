# Attribute-Based Access Control (ABAC) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/attribute-based-access-control/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [attribute-based-access-control.md](attribute-based-access-control.md).

---

## Main path

## Rules about labels · Labels ගැන rules

### 1. From rings to labels · Rings වලින් labels වලට

**Watch:** The RBAC module ended with 36 roles, one for each job in each shop. Here they shrink to three jobs (“36 roles → 3 jobs”). Each person gets labels instead (“Kai: helper, Colombo”), and so does each order (“2041: Colombo, Rs 4,500”). One rule replaces the shop roles (“1 rule for all shops”).

**බලන්න:** RBAC module එක ඉවර වුණේ roles 36කින්, හැම shop එකකම හැම රැකියාවකටම එකක් ගානේ. මෙතන ඒවා රැකියා තුනකට අඩු වෙනවා (“roles 36 → jobs 3”). ඒ වෙනුවට හැම කෙනෙක්ටම labels ලැබෙනවා (“Kai: helper, Colombo”), හැම order එකකටත් එහෙමමයි (“2041: Colombo, Rs 4,500”). Shop roles ඔක්කොම වෙනුවට එක rule එකක් (“හැම shop එකටම rule 1”).

#### Beginner

**In simple words**

Mum had made a key ring for every garden, and there were far too many. So she tries something new. Every child wears a name tag: “Front garden”. Every gate gets a label: “Front garden”. And on the fridge there’s one rule card: “You may open a gate if its label matches your name tag.” One card, for every gate and every child.

**Like in real life**

A cinema ticket shows the film, the time and the seat. The usher reads the ticket. Nobody keeps a list of who may sit where.

**සරලව කිව්වොත්**

අම්මා හැම වත්තකටම key ring එකක් හදලා තිබුණා, ඒවා ගොඩක් වැඩියි. ඉතින් එයා අලුත් දෙයක් කරලා බලනවා. හැම ළමයෙක්ම name tag එකක් දාගන්නවා: “ඉස්සරහ වත්ත”. හැම gate එකකටම label එකක්: “ඉස්සරහ වත්ත”. Fridge එකේ එක rule card එකයි තියෙන්නේ: “Gate එකේ label එක ඔයාගේ name tag එකට ගැළපෙනවා නම් ඔයාට ඒක අරින්න පුළුවන්.” හැම gate එකටම, හැම ළමයෙක්ටම, එක card එකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cinema ticket එකක film එක, වෙලාව, seat එක තියෙනවා. Usher ticket එක කියවනවා. කවුද කොහෙද ඉඳගන්නේ කියලා කාටවත් list එකක් තියාගන්න ඕනේ නැහැ.

#### Advanced

**How it works**

- **ABAC:** grants or denies a request from the properties of the person (subject), the properties of the thing (object), the situation (environment conditions), and a set of policies written in terms of them (NIST SP 800-162).
- **A property (attribute):** a name and a value: shop = Colombo (NIST).
- **Why:** RBAC needs a new, narrow role for every extra condition, and roles multiply: “role explosion” (NIST). ABAC needs nobody to be given access to each thing in advance.
- **Roles don’t go away:** the job becomes one property among others, and isn’t always needed (OWASP).
- **It has a price:** NIST warns that ABAC across a whole organisation is expensive, and suggests starting small, with a few kinds of things.

**Example**

_Labels and one rule_

```
kai   job=helper
      shop=Colombo
2041  shop=Colombo
      amount=4500

rule  job is helper, and
      the shops match
```

**මෙය වැඩ කරන හැටි**

- **ABAC:** request එකකට ඉඩ දෙන්නේ හරි නොදෙන්නේ හරි ඉල්ලන කෙනාගේ properties (subject), ඒ දේවල් වල properties (object), තත්ත්වය (environment conditions), සහ ඒවා ගැන ලියපු policies ටිකක් බලලා (NIST SP 800-162).
- **Property එකක් (attribute):** නමකුයි value එකකුයි: shop = Colombo (NIST).
- **ඇයි:** RBAC ට හැම අමතර කොන්දේසියකටම අලුත්, පොඩි role එකක් ඕනේ, roles වැඩි වෙනවා: “role explosion” (NIST). ABAC එකේදී හැම දේකටම කලින්ම කාටවත් access දෙන්න ඕනේ නැහැ.
- **Roles නැති වෙන්නේ නැහැ:** රැකියාව තවත් property එකක් විතරයි, හැමවෙලේම ඕනෙත් නැහැ (OWASP).
- **ඒකට මිලක් තියෙනවා:** මුළු ආයතනයටම ABAC දාන එක වියදම් අධිකයි කියලා NIST අනතුරු අඟවනවා, දේවල් වර්ග කීපයකින් පොඩියට පටන් ගන්න කියනවා.

**උදාහරණය**

_Labels සහ එක rule එකක්_

```
kai   job=helper
      shop=Colombo
2041  shop=Colombo
      amount=4500

rule  job is helper, and
      the shops match
```

_Words to know:_ Attribute, Attribute-based access control · _Message:_ Kai: helper, Colombo, up to Rs 10,000

---

### 2. Four kinds of labels · Labels වර්ග හතරක්

**Watch:** Kai asks to refund order 2041. The four kinds of label light up where they come from. The action is in his request (“do: refund 2041”). The person’s labels are in the Users DB (“who: helper, Colombo”), and the order’s in the Orders DB (“what: Colombo, Rs 4,500”). The situation is known when the request arrives (“when: 10:00, shop Wi-Fi”).

**බලන්න:** Kai order 2041 refund කරන්න ඉල්ලනවා. Labels වර්ග හතර ඒවා එන තැන්වල පත්තු වෙනවා. Action එක එයාගේ request එකේ (“කරන්නේ: refund 2041”). කෙනාගේ labels Users DB එකේ (“කවුද: helper, Colombo”), order එකේ ඒවා Orders DB එකේ (“මොකක්ද: Colombo, 4,500”). තත්ත්වය දැනගන්නේ request එක එනකොට (“කවදා: 10:00, shop Wi-Fi”).

#### Beginner

**In simple words**

Mum’s rule card can look at four things. Who are you? That’s your name tag. What do you want to touch? That’s the label on the box. What do you want to do with it: open it, take it, paint it? And what’s happening right now: is it bedtime, is it raining? Every rule is made from these four.

**Like in real life**

A lifeguard looks at how old you are, which pool it is, whether you want to swim or dive, and whether a storm is coming.

**සරලව කිව්වොත්**

අම්මගේ rule card එකට දේවල් හතරක් බලන්න පුළුවන්. ඔයා කවුද? ඒ ඔයාගේ name tag එක. ඔයාට අල්ලන්න ඕනේ මොකක්ද? ඒ box එකේ label එක. ඒකෙන් ඔයාට කරන්න ඕනේ මොකක්ද: අරින්නද, ගන්නද, පාට කරන්නද? දැන් මොකද වෙන්නේ: නිදාගන්න වෙලාවද, වහිනවද? හැම rule එකක්ම හැදෙන්නේ මේ හතරෙන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lifeguard කෙනෙක් ඔයාගේ වයස, මොන pool එකද, පීනන්නද කිමිදෙන්නද, කුණාටුවක් එනවද කියලා බලනවා.

#### Advanced

**How it works**

- **Subject attributes:** job, shop, refund limit, training done. A subject can be a person or a machine (NIST).
- **Object attributes:** shop, amount, status, owner. They’re usually set when the thing is created (NIST).
- **The action (operation):** refund, view, cancel (NIST).
- **Environment conditions:** they belong to neither the person nor the thing: time, day, place, the current threat level (NIST).
- **OWASP’s example:** a sales representative may open the customer database from the office network during working hours, but not from home at midnight.
- **Cedar calls them:** principal, action, resource and context.

**Example**

_The four parts of a question_

```
principal  kai
action     refund
resource   order 2041
context    hour = 10
```

**මෙය වැඩ කරන හැටි**

- **Subject attributes:** රැකියාව, shop එක, refund limit එක, කරපු training. Subject එක මනුස්සයෙක් හෝ machine එකක් වෙන්න පුළුවන් (NIST).
- **Object attributes:** shop එක, මුදල, status එක, අයිතිකාරයා. සාමාන්‍යයෙන් ඒවා දාන්නේ ඒ දේ හදනකොටම (NIST).
- **Action එක (operation):** refund, view, cancel (NIST).
- **Environment conditions:** කෙනාටවත් දේටවත් අයිති නැහැ: වෙලාව, දවස, තැන, දැන් තියෙන තර්ජන මට්ටම (NIST).
- **OWASP ගේ උදාහරණය:** sales representative කෙනෙක්ට වැඩ කරන පැයවල office network එකෙන් customer database එක අරින්න පුළුවන්, ඒත් මැදියමේ ගෙදර ඉඳන් බැහැ.
- **Cedar ඒවට කියන්නේ:** principal, action, resource, context.

**උදාහරණය**

_ප්‍රශ්නයක කොටස් හතර_

```
principal  kai
action     refund
resource   order 2041
context    hour = 10
```

_Words to know:_ Subject attribute, Object attribute, Environment condition · _Message:_ May Kai refund 2041, at 10:00?

---

### 3. One rule, every shop · එක rule එකක්, හැම shop එකටම

**Watch:** The Policies hold one rule (“helper + same shop”). Kai refunds 2041. The engine compares (“Colombo = Colombo ✓”), and it works (“refund created ✓”). Then order 3017 from Kandy (“Kandy ≠ Colombo ✗”), so no (“403: not your shop”). A new shop opens in Galle. Its helpers get the label “Galle”, and the rule stays as it is (“Galle: no change”).

**බලන්න:** Policies වල තියෙන්නේ එක rule එකයි (“helper + එකම shop”). Kai 2041 refund කරනවා. Engine එක සසඳනවා (“Colombo = Colombo ✓”), වැඩේ හරි (“refund එක හැදුවා ✓”). ඊට පස්සේ Kandy වල order 3017 (“Kandy ≠ Colombo ✗”), ඒ නිසා බැහැ (“403: ඔයාගේ shop නෙවෙයි”). Galle වල අලුත් shop එකක් අරිනවා. ඒකේ helpers ලාට “Galle” label එක ලැබෙනවා, rule එක තිබුණු විදිහටම තියෙනවා (“Galle: වෙනසක් නැහැ”).

#### Beginner

**In simple words**

The rule card says: “Open a gate only if its label matches your name tag.” Kai’s tag says Colombo. The Colombo gate: yes! The Kandy gate: no. Then a new garden is planted in Galle. Mum doesn’t touch the rule card at all. She just writes “Galle” on the new gardener’s name tag.

**Like in real life**

A “residents only” parking sign. It doesn’t list names. It asks whether your permit shows this street.

**සරලව කිව්වොත්**

Rule card එකේ තියෙන්නේ: “Gate එකක් අරින්න පුළුවන් ඒකේ label එක ඔයාගේ name tag එකට ගැළපෙනවා නම් විතරයි.” Kai ගේ tag එකේ Colombo කියලා තියෙනවා. Colombo gate එක: ඔව්! Kandy gate එක: බැහැ. ඊට පස්සේ Galle වල අලුත් වත්තක් හදනවා. අම්මා rule card එක අල්ලන්නෙවත් නැහැ. අලුත් gardener ගේ name tag එකේ “Galle” කියලා ලියනවා විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“පදිංචිකරුවන්ට පමණයි” කියන parking board එකක්. ඒකේ නම් list එකක් නැහැ. ඔයාගේ permit එකේ මේ පාර තියෙනවද කියලා විතරයි බලන්නේ.

#### Advanced

**How it works**

- **One rule covers every shop:** because it compares two properties instead of naming a value.
- **A new shop is new data:** not a new rule or role. AWS: ABAC needs fewer policies, and new resources need no policy change.
- **It’s the object-level check:** from the Secure API Communication module (BOLA), written as a rule for every order.
- **Cedar:** a policy with only a scope works like RBAC. Conditions in “when” and “unless” that read properties make it ABAC.
- **Tried out:** Cedar allows 2041 and refuses 3017.

**Example**

_One Cedar policy_

```
permit (
  principal,
  action == Action::"refund",
  resource
) when {
  principal.job == "helper" &&
  principal.shop == resource.shop
};
```

**මෙය වැඩ කරන හැටි**

- **එක rule එකක් හැම shop එකකටම ඇති:** මොකද ඒක value එකක් කියනවා වෙනුවට properties දෙකක් සසඳනවා.
- **අලුත් shop එකක් කියන්නේ අලුත් data:** අලුත් rule එකක් හෝ role එකක් නෙවෙයි. AWS: ABAC එකට policies අඩුවෙන් ඇති, අලුත් resources වලට policy වෙනස් කරන්න ඕනේ නැහැ.
- **මේ තමයි object-level check එක:** Secure API Communication module එකේ තිබුණු (BOLA) එක, හැම order එකකටම rule එකක් විදිහට ලියලා.
- **Cedar:** scope එක විතරක් තියෙන policy එකක් RBAC වගේ වැඩ කරනවා. Properties කියවන “when” සහ “unless” කොන්දේසි තිබුණොත් ඒක ABAC.
- **කරලා බැලුවා:** Cedar 2041 ට ඉඩ දෙනවා, 3017 ප්‍රතික්ෂේප කරනවා.

**උදාහරණය**

_එක Cedar policy එකක්_

```
permit (
  principal,
  action == Action::"refund",
  resource
) when {
  principal.job == "helper" &&
  principal.shop == resource.shop
};
```

_Words to know:_ Policy · _Message:_ May Kai refund 3017, at 10:00?

---

## How a decision is made · තීරණයක් ගන්නේ කොහොමද

### 4. Ask, decide, enforce · අහනවා, තීරණය කරනවා, ක්‍රියාත්මක කරනවා

**Watch:** Kai refunds 2041. The Shop API doesn’t decide on its own (“asks, doesn’t decide”). It asks the engine: “May Kai refund 2041?”. The engine reads the rules for refunds from the Policies, and decides (“allow: helpers-own-shop”). The answer goes back, and the API does the refund (“refund created ✓”).

**බලන්න:** Kai 2041 refund කරනවා. Shop API එක තනියම තීරණය කරන්නේ නැහැ (“අහනවා, තීරණය නෙවෙයි”). ඒක engine එකෙන් අහනවා: “Kai ට 2041 refund කරන්න පුළුවන්ද?”. Engine එක Policies වලින් refunds ගැන rules කියවලා තීරණය කරනවා (“allow: helpers-own-shop”). උත්තරය ආපහු යනවා, API එක refund එක කරනවා (“refund එක හැදුවා ✓”).

#### Beginner

**In simple words**

The gate doesn’t make up its own mind. It rings a bell, and Mum comes. Mum reads the rule card and says yes or no. The gate only does what Mum says. That way, every gate in the house follows the same card.

**Like in real life**

A shop assistant calls the manager to approve a return. The manager decides, and the assistant hands over the money.

**සරලව කිව්වොත්**

Gate එක තනියම තීරණය කරන්නේ නැහැ. ඒක bell එකක් ගහනවා, අම්මා එනවා. අම්මා rule card එක කියවලා ඔව් හරි බැහැ හරි කියනවා. Gate එක කරන්නේ අම්මා කියන දේ විතරයි. එතකොට ගෙදර හැම gate එකක්ම එකම card එක අනුව යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Shop assistant කෙනෙක් return එකක් approve කරගන්න manager ට කතා කරනවා. Manager තීරණය කරනවා, assistant සල්ලි දෙනවා.

#### Advanced

**How it works**

- **The enforcement point (PEP):** keeps to the decision: here, the Shop API (NIST SP 800-162, XACML).
- **The decision point (PDP):** makes it: the Policy engine.
- **The information points (PIP):** supply the properties: the two databases.
- **The administration point (PAP):** where rules are written, tested and stored: the Policies.
- **Central or local:** the decision point can be a shared service, or a part of each app (NIST). Cedar is a library, and Amazon Verified Permissions hosts it as a service. Open Policy Agent usually runs next to each service.
- **Decoupling:** the rules can change without changing the service’s code. Services “offload” decisions to the engine (Open Policy Agent).
- **Decisions with reasons:** Cedar returns the policies that decided, which is what an audit log needs.
- **The cost:** one more call for every request. Keep the engine close, and cache properties where that’s safe (NIST).

**Example**

_The API asks_

```
isAuthorized({
  principal: kai,
  action: "refund",
  resource: order2041,
})
// allow
```

**මෙය වැඩ කරන හැටි**

- **Enforcement point එක (PEP):** තීරණයට අනුව යනවා: මෙතන Shop API එක (NIST SP 800-162, XACML).
- **Decision point එක (PDP):** තීරණය ගන්නවා: Policy engine එක.
- **Information points (PIP):** properties දෙනවා: databases දෙක.
- **Administration point එක (PAP):** rules ලියන, test කරන, තියාගන්න තැන: Policies.
- **මැද තැනක හෝ හැම app එකකම:** decision point එක shared service එකක් වෙන්න පුළුවන්, නැත්නම් හැම app එකකම කොටසක් (NIST). Cedar library එකක්, Amazon Verified Permissions ඒක service එකක් විදිහට host කරනවා. Open Policy Agent සාමාන්‍යයෙන් හැම service එකක් ළඟම run වෙනවා.
- **Decoupling:** service එකේ code එක වෙනස් නොකර rules වෙනස් කරන්න පුළුවන්. Services තීරණ engine එකට “offload” කරනවා (Open Policy Agent).
- **හේතු එක්කම තීරණ:** Cedar තීරණය කරපු policies ආපහු දෙනවා, audit log එකකට ඕනේ ඒකමයි.
- **මිල:** හැම request එකකටම තවත් call එකක්. Engine එක ළඟින් තියාගන්න, ආරක්ෂිත තැන්වල properties cache කරන්න (NIST).

**උදාහරණය**

_API එක අහනවා_

```
isAuthorized({
  principal: kai,
  action: "refund",
  resource: order2041,
})
// allow
```

_Words to know:_ Policy enforcement point, Policy decision point, Policy administration point · _Message:_ Allow, because of helpers-own-shop

---

### 5. Where labels come from · Labels එන්නේ කොහෙන්ද

**Watch:** Kai refunds 3017. His request names only the order (“do: refund 3017”). The engine fetches Kai’s labels from the Users DB (“Kai: helper, Colombo”) and the order’s from the Orders DB (“3017: Kandy”). It compares them (“Kandy ≠ Colombo ✗”), so no (“403: not your shop”).

**බලන්න:** Kai 3017 refund කරනවා. එයාගේ request එකේ තියෙන්නේ order එක විතරයි (“කරන්නේ: refund 3017”). Engine එක Kai ගේ labels Users DB එකෙන් ගන්නවා (“Kai: helper, Colombo”), order එකේ ඒවා Orders DB එකෙන් (“3017: Kandy”). ඒවා සසඳනවා (“Kandy ≠ Colombo ✗”), ඒ නිසා බැහැ (“403: ඔයාගේ shop නෙවෙයි”).

#### Beginner

**In simple words**

Mum doesn’t ask Kai which garden is his. She reads the name tag she wrote herself. And she reads the label on the gate, not what Kai says is on it. Kai could make a mistake. Or tell a little fib!

**Like in real life**

A bank reads your balance from its own books, not from the number you write on the slip.

**සරලව කිව්වොත්**

අම්මා Kai ගෙන් අහන්නේ නැහැ එයාගේ වත්ත මොකක්ද කියලා. අම්මා තමන්ම ලියපු name tag එක කියවනවා. Gate එකේ label එකත් කියවනවා, Kai ඒකේ තියෙනවා කියන දේ නෙවෙයි. Kai ට වැරදෙන්න පුළුවන්. නැත්නම් පොඩි බොරුවක් කියන්න!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bank එක ඔයාගේ balance එක කියවන්නේ තමන්ගේ පොත් වලින්, ඔයා slip එකේ ලියන ගාණෙන් නෙවෙයි.

#### Advanced

**How it works**

- **Information points:** where the decision point gets its properties (NIST).
- **Trusted sources only:** human resources, the identity provider, the service that owns the order. “An individual should not be able to alter his or her own” properties (NIST).
- **Object properties:** “must not be modifiable by the subject to manipulate the outcome” (NIST). So never from the request body, the URL or a hidden form field.
- **Tokens:** a signed token can carry some of the person’s properties, but they’re a copy from sign-in, and can be out of date.
- **Who fetches?** either the engine, through the information points (XACML), or the API, which loads the data and hands it over (the usual way with Cedar). Either is fine. What matters is where the data comes from.
- **Speed:** looking things up for every request costs time. NIST: cached properties are faster, but less safe the longer they’re kept.

**Example**

_The order from the database_

```
const order = await db.order(id);
// the shop comes from the database,
// not from the request
isAuthorized({ …, resource: order });
```

**මෙය වැඩ කරන හැටි**

- **Information points:** decision point එකට properties ලැබෙන තැන් (NIST).
- **විශ්වාස කරන්න පුළුවන් තැන් විතරයි:** HR, identity provider, order එක අයිති service එක. “කෙනෙක්ට තමන්ගේම” properties “වෙනස් කරන්න බැරි වෙන්න ඕනේ” (NIST).
- **Object properties:** “ප්‍රතිඵලය හසුරුවන්න subject ට ඒවා වෙනස් කරන්න බැරි වෙන්න ඕනේ” (NIST). ඒ නිසා කවදාවත් request body එකෙන්, URL එකෙන්, hidden form field එකකින් නෙවෙයි.
- **Tokens:** signed token එකකට කෙනාගේ properties සමහරක් තියාගන්න පුළුවන්, ඒත් ඒවා sign in වුණු වෙලාවේ copy එකක්, පරණ වෙන්න පුළුවන්.
- **Fetch කරන්නේ කවුද?** engine එක, information points හරහා (XACML), නැත්නම් API එක data load කරලා දෙනවා (Cedar එක්ක සාමාන්‍ය විදිහ). දෙකම හරි. වැදගත් data එන්නේ කොහෙන්ද කියන එක.
- **වේගය:** හැම request එකකටම හොයන එකට වෙලාව යනවා. NIST: cache කරපු properties වේගවත්, ඒත් තියාගන්න කාලය වැඩි වෙන තරමට ආරක්ෂාව අඩුයි.

**උදාහරණය**

_Order එක database එකෙන්_

```
const order = await db.order(id);
// the shop comes from the database,
// not from the request
isAuthorized({ …, resource: order });
```

_Words to know:_ Policy information point, Authoritative source · _Message:_ 3017: Kandy, Rs 3,200, paid

---

### 6. Limits and the clock · Limits සහ ඔරලෝසුව

**Watch:** Two new lines on the rule card (“+ limit + shift hours”). Kai refunds 2058 (“Kai: limit Rs 10,000”, “2058: Rs 25,000”). It’s over his limit (“25,000 > 10,000 ✗”), so no (“403: over your limit”). A manager can do it, because another rule allows managers. That evening, Kai tries to refund 2041 (“20:00: after shift ✗”, “403: outside shift hours”).

**බලන්න:** Rule card එකට අලුත් පේළි දෙකක් (“+ limit + shift පැය”). Kai 2058 refund කරනවා (“Kai: limit Rs 10,000”, “2058: Rs 25,000”). ඒක එයාගේ limit එකට වැඩියි (“25,000 > 10,000 ✗”), ඒ නිසා බැහැ (“403: limit එකට වැඩියි”). Manager කෙනෙක්ට ඒක කරන්න පුළුවන්, මොකද තව rule එකක් managers ලාට ඉඩ දෙනවා. ඒ දවසේ රෑ Kai 2041 refund කරන්න හදනවා (“20:00: shift ඉවරයි ✗”, “403: shift වෙලාව නෙවෙයි”).

#### Beginner

**In simple words**

The rule card gets two more lines. “Only boxes you can lift.” And “Only before bedtime.” Kai wants to open the giant box: no, it’s too heavy, ask Mum. Later, after bedtime, he wants the small box: no, it’s too late. The same Kai, the same box, but a different moment.

**Like in real life**

A bank card that pays only up to a daily limit, and a shop that sells some things only during certain hours.

**සරලව කිව්වොත්**

Rule card එකට තව පේළි දෙකක් එනවා. “ඔයාට උස්සන්න පුළුවන් boxes විතරයි.” “නිදාගන්න කලින් විතරයි.” Kai ට ලොකුම box එක අරින්න ඕනේ: බැහැ, ඒක බර වැඩියි, අම්මගෙන් අහන්න. පස්සේ, නිදාගන්න වෙලාවෙන් පස්සේ, එයාට පොඩි box එක ඕනේ: බැහැ, දැන් පරක්කුයි. එකම Kai, එකම box එක, ඒත් වෙනස් වෙලාවක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දවසකට limit එකක් දක්වා විතරක් ගෙවන bank card එකක්, සමහර දේවල් විකුණන්නේ නියමිත පැයවල විතරක් වන shop එකක්.

#### Advanced

**How it works**

- **Numbers can be compared:** the order’s amount with the person’s limit.
- **Above the limit:** a different rule allows managers. No new role is needed, and Mia can do it (tried out).
- **Situation properties:** come from the server, not the browser: the server’s clock, in the shop’s time zone.
- **OWASP:** ABAC fits least privilege better than RBAC, because it can use time of day, device and place.
- **Test the edges of time rules:** 17:59 and 18:00, time zones, holidays.
- **Tried out:** refused for 2058 and at 20:00, allowed for Mia.

**Example**

_A limit and shift hours_

```
when {
  principal.job == "helper" &&
  principal.shop == resource.shop &&
  resource.amount <=
    principal.limit &&
  context.hour >= 9 &&
  context.hour < 18
};
```

**මෙය වැඩ කරන හැටි**

- **ඉලක්කම් සසඳන්න පුළුවන්:** order එකේ මුදල කෙනාගේ limit එකත් එක්ක.
- **Limit එකට වැඩි නම්:** වෙනත් rule එකක් managers ලාට ඉඩ දෙනවා. අලුත් role එකක් ඕනේ නැහැ, Mia ට ඒක කරන්න පුළුවන් (කරලා බැලුවා).
- **තත්ත්වයේ properties:** එන්නේ server එකෙන්, browser එකෙන් නෙවෙයි: server එකේ ඔරලෝසුව, shop එකේ time zone එකෙන්.
- **OWASP:** least privilege එකට ABAC, RBAC ට වඩා හොඳට ගැළපෙනවා, මොකද ඒකට දවසේ වෙලාව, device එක, තැන පාවිච්චි කරන්න පුළුවන්.
- **කෙළවරවල් test කරන්න:** වෙලාව ගැන rules වල: 17:59 සහ 18:00, time zones, නිවාඩු දවස්.
- **කරලා බැලුවා:** 2058 ට සහ 20:00 ට බැහැ, Mia ට පුළුවන්.

**උදාහරණය**

_Limit එකක් සහ shift පැය_

```
when {
  principal.job == "helper" &&
  principal.shop == resource.shop &&
  resource.amount <=
    principal.limit &&
  context.hour >= 9 &&
  context.hour < 18
};
```

_Words to know:_ Request context · _Message:_ May Kai refund 2041, at 20:00?

---

## Living with rules · Rules එක්ක ජීවත් වෙන එක

### 7. Refuse unless a rule says yes · Rule එකක් ඔව් කියන්නේ නැත්නම් බැහැ

**Watch:** Kai refunds 2077, which was refunded last week. The helper rule matches (“own shop ✓ · limit ✓”). But so does a rule against it (“never refund twice”). The refusal wins (“a forbid wins: deny”, “403: already refunded”). Then Kai tries to change a price. No rule mentions prices for helpers (“no rule matched: deny”), so no (“403: not allowed”).

**බලන්න:** Kai 2077 refund කරනවා, ඒක ගිය සතියේ refund කරලා ඉවරයි. Helper rule එක ගැළපෙනවා (“shop ✓ · limit ✓”). ඒත් ඒකට විරුද්ධ rule එකකුත් ගැළපෙනවා (“දෙපාරක් refund නැහැ”). ප්‍රතික්ෂේප කිරීම දිනනවා (“forbid දිනනවා: deny”, “403: කලින්ම refund කළා”). ඊට පස්සේ Kai ගාණක් මාරු කරන්න හදනවා. Helpers ලාට ගාණ ගැන කිසිම rule එකක් නැහැ (“ගැළපෙන rule නැහැ: deny”), ඒ නිසා බැහැ (“403: අවසර නැහැ”).

#### Beginner

**In simple words**

Two lines on the card can disagree. “You may open your own toy box” says yes. “Nobody opens a box that’s already empty” says no. Mum’s rule: if one line says no, it’s no. And if no line talks about it at all, that’s a no too. Only a clear yes opens the box.

**Like in real life**

Your ticket lets you into the pool, but the “closed for cleaning” sign still wins.

**සරලව කිව්වොත්**

Card එකේ පේළි දෙකක් එකඟ නොවෙන්න පුළුවන්. “ඔයාට ඔයාගේම toy box එක අරින්න පුළුවන්” කියන එක ඔව් කියනවා. “හිස් box එකක් කවුරුවත් අරින්නේ නැහැ” කියන එක බැහැ කියනවා. අම්මගේ rule එක: එක පේළියක් බැහැ කිව්වොත්, බැහැ. ඒ ගැන කිසිම පේළියක් කතා කරන්නේ නැත්නම්, ඒකත් බැහැ. Box එක ඇරෙන්නේ පැහැදිලි ඔව් එකකට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ ticket එකෙන් pool එකට යන්න පුළුවන්, ඒත් “සුද්ද කරන නිසා වහලා” board එක තාමත් දිනනවා.

#### Advanced

**How it works**

- **Default deny:** nothing is allowed unless a rule allows it (Cedar, OWASP).
- **A forbid beats a permit in Cedar:** forbid rules are “guardrails” that no permit rule can cross. Even Mia can’t refund 2077 (tried out).
- **XACML has four answers:** Permit, Deny, NotApplicable (no rule matched) and Indeterminate (an error). Its combining algorithms decide when rules disagree, for example “deny-overrides”.
- **Fail closed:** a “deny-biased” enforcement point allows only a clear Permit. Everything else is a refusal (XACML).
- **Errors:** Cedar skips a rule that fails, and reports it. XACML answers Indeterminate. Either way, the API refuses.
- **Open Policy Agent:** usually starts a policy with “default allow := false”.

**Example**

_A rule that always wins_

```
forbid (
  principal,
  action == Action::"refund",
  resource
) when {
  resource.status == "refunded"
};
```

**මෙය වැඩ කරන හැටි**

- **Default deny:** rule එකක් ඉඩ දෙන්නේ නැත්නම් කිසිම දෙයකට ඉඩ නැහැ (Cedar, OWASP).
- **Cedar වල forbid එකක් permit එකක් පරදනවා:** Forbid rules කියන්නේ කිසිම permit rule එකකට පනින්න බැරි “guardrails”. Mia ටත් 2077 refund කරන්න බැහැ (කරලා බැලුවා).
- **XACML ට උත්තර හතරක් තියෙනවා:** Permit, Deny, NotApplicable (කිසිම rule එකක් ගැළපුණේ නැහැ), Indeterminate (error එකක්). Rules එකඟ නොවෙනකොට තීරණය කරන්නේ ඒකේ combining algorithms, උදාහරණයක් “deny-overrides”.
- **Fail closed:** “deny-biased” enforcement point එකක් ඉඩ දෙන්නේ පැහැදිලි Permit එකකට විතරයි. අනිත් හැම දෙයක්ම ප්‍රතික්ෂේප කිරීමක් (XACML).
- **Errors:** Cedar fail වෙන rule එකක් පැනලා යනවා, ඒක report කරනවා. XACML Indeterminate කියනවා. කොහොම වුණත් API එක ප්‍රතික්ෂේප කරනවා.
- **Open Policy Agent:** සාමාන්‍යයෙන් policy එකක් පටන් ගන්නේ “default allow := false” එකෙන්.

**උදාහරණය**

_හැමවෙලේම දිනන rule එකක්_

```
forbid (
  principal,
  action == Action::"refund",
  resource
) when {
  resource.status == "refunded"
};
```

_Words to know:_ Default deny, Deny overrides · _Message:_ Deny, because of never-twice

---

### 8. The front end asks per row · Front end එක පේළියෙන් පේළිය අහනවා

**Watch:** Kai opens his list of orders. The API asks the engine about all four at once (“4 orders, 1 question”). Only one may be refunded (“1 of 4 refundable”). The list comes back with the allowed actions (“Refund only on 2041”). Kai clicks it. The API asks again anyway (“checked again: allow”), and it works (“refund created ✓”). Every decision is written down, with the rule that made it (“logged: who, what, why”).

**බලන්න:** Kai එයාගේ orders list එක අරිනවා. API එක හතර ගැනම එකපාරටම engine එකෙන් අහනවා (“orders 4ට ප්‍රශ්නය 1යි”). Refund කරන්න පුළුවන් එකක් විතරයි (“refund කරන්න 4න් 1යි”). List එක ඉඩ තියෙන actions එක්ක ආපහු එනවා (“Refund 2041 ට විතරයි”). Kai ඒක click කරනවා. API එක කොහොමත් ආයෙත් අහනවා (“ආයෙත් check කළා: allow”), වැඩේ හරි (“refund එක හැදුවා ✓”). හැම තීරණයක්ම, ඒක ගත්ත rule එකත් එක්ක ලියලා තියනවා (“log: කවුද, මොකද, ඇයි”).

#### Beginner

**In simple words**

Kai’s list has four boxes. Before he sees it, Mum looks at each box and puts a green sticker on the one he may open. So Kai only sees a “Refund” button where it will work. When he presses it, Mum checks again anyway, because a sticker can fall off.

**Like in real life**

A menu that marks the dishes you may have with your allergy. The waiter still asks the kitchen.

**සරලව කිව්වොත්**

Kai ගේ list එකේ boxes හතරක් තියෙනවා. එයා ඒක දකින්න කලින් අම්මා හැම box එකක්ම බලලා, එයාට අරින්න පුළුවන් එකට කොළ පාට sticker එකක් අලවනවා. ඉතින් Kai ට “Refund” button එක පේන්නේ ඒක වැඩ කරන තැන විතරයි. එයා ඒක එබුවම අම්මා කොහොමත් ආයෙත් බලනවා, මොකද sticker එකක් ගැලවිලා යන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ allergy එකට කන්න පුළුවන් කෑම mark කරපු menu එකක්. Waiter තාමත් kitchen එකෙන් අහනවා.

#### Advanced

**How it works**

- **The browser can’t run the rules:** it doesn’t have the properties or the rules, and shouldn’t.
- **The server sends the allowed actions:** with each item, or answers one batch question. The buttons then match the server exactly.
- **Still check every request:** the list is a snapshot (OWASP).
- **Filtering a list:** “Which orders may Kai refund?” can be turned into a database filter by partial evaluation (Cedar, Open Policy Agent).
- **Audit:** log each decision with the rules that made it (Cedar’s diagnostics).
- **ReBAC:** rules about relationships, such as “Kai works in this shop” or “you may see a file if you may see its folder”. OpenFGA stores them as tuples, like Google’s Zanzibar, and can also answer “which things may Kai see?”. It can cover RBAC, and ABAC when properties are written as relationships (OpenFGA).
- **OWASP’s preference:** ABAC and ReBAC over RBAC, for applications. Many apps combine them: roles for jobs, properties for conditions, relationships for sharing and ownership.

**Example**

_One row, with its actions_

```json
{
  "id": 2041,
  "total": 4500,
  "actions": ["refund"]
}
```

**මෙය වැඩ කරන හැටි**

- **Browser එකට rules run කරන්න බැහැ:** ඒක ළඟ properties හෝ rules නැහැ, තියෙන්නත් හොඳ නැහැ.
- **Server එක ඉඩ තියෙන actions යවනවා:** හැම item එකක් එක්කම, නැත්නම් එක batch ප්‍රශ්නයකට උත්තර දෙනවා. එතකොට buttons server එකට හරියටම ගැළපෙනවා.
- **හැම request එකක්ම තාමත් check කරන්න:** List එක snapshot එකක් (OWASP).
- **List එකක් filter කරන එක:** “Kai ට refund කරන්න පුළුවන් මොන orders ද?” කියන එක partial evaluation වලින් database filter එකක් කරන්න පුළුවන් (Cedar, Open Policy Agent).
- **Audit:** හැම තීරණයක්ම ඒක ගත්ත rules එක්ක log කරන්න (Cedar ගේ diagnostics).
- **ReBAC:** සම්බන්ධතා ගැන rules, “Kai මේ shop එකේ වැඩ කරනවා” හෝ “folder එක බලන්න පුළුවන් නම් file එකත් බලන්න පුළුවන්” වගේ. OpenFGA ඒවා Google ගේ Zanzibar වගේ tuples විදිහට තියාගන්නවා, “Kai ට බලන්න පුළුවන් මොනවද?” කියන එකටත් උත්තර දෙනවා. ඒකට RBAC කරන්න පුළුවන්, properties සම්බන්ධතා විදිහට ලිව්වොත් ABAC ත් (OpenFGA).
- **OWASP ගේ කැමැත්ත:** applications වලට RBAC ට වඩා ABAC සහ ReBAC. ගොඩක් apps ඒවා එකට පාවිච්චි කරනවා: රැකියා වලට roles, කොන්දේසි වලට properties, share කිරීම සහ අයිතිය වලට සම්බන්ධතා.

**උදාහරණය**

_එක පේළියක්, ඒකේ actions එක්ක_

```json
{
  "id": 2041,
  "total": 4500,
  "actions": ["refund"]
}
```

_Words to know:_ Allowed actions, Relationship-based access control, Decision log · _Message:_ The orders, with what Kai may do

---

## Scenarios

## Scenario: The label from the browser · Browser එකෙන් ආපු label එක

The API takes the order’s shop from the request, and believes it.

API එක order එකේ shop එක request එකෙන් අරගෙන, ඒක විශ්වාස කරනවා.

### 1. The shop in the request · Request එකේ තියෙන shop එක

**Watch:** A new page sends the order’s shop with the refund (“refund 3017, Colombo”). The API passes it on as it is (“shop from the request”). The engine compares (“Colombo = Colombo ✓”), and the Kandy order is refunded (“Kandy order refunded”). The team changes the API: the shop now comes from the Orders DB (“shop from Orders DB”, “3017: Kandy”). Kai tries again (“Kandy ≠ Colombo ✗”), and the answer is no (“403: not your shop”).

**බලන්න:** අලුත් page එකක් refund එකත් එක්ක order එකේ shop එකත් යවනවා (“refund 3017, Colombo”). API එක ඒක එහෙම්මම යවනවා (“shop එක request එකෙන්”). Engine එක සසඳනවා (“Colombo = Colombo ✓”), Kandy order එක refund වෙනවා (“Kandy order එක refund”). Team එක API එක වෙනස් කරනවා: දැන් shop එක එන්නේ Orders DB එකෙන් (“shop එක Orders DB එකෙන්”, “3017: Kandy”). Kai ආයෙත් හදනවා (“Kandy ≠ Colombo ✗”), උත්තරය බැහැ (“403: ඔයාගේ shop නෙවෙයි”).

#### Beginner

**In simple words**

Kai says, “This is a Colombo gate!” And the gate believes him, without looking. Oops! It was the Kandy gate. Since then, the gate always reads its own label.

**Like in real life**

A ticket inspector who believes you when you say your ticket is first class.

**සරලව කිව්වොත්**

Kai කියනවා, “මේ Colombo gate එකක්!” Gate එක බලන්නෙවත් නැතුව එයාව විශ්වාස කරනවා. අපොයි! ඒ Kandy gate එක. එදා ඉඳන් gate එක හැමවෙලේම තමන්ගේම label එක කියවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා first class කියලා කිව්වම විශ්වාස කරන ticket inspector කෙනෙක්.

#### Advanced

**How it works**

- **The rule was right; its input was wrong:** a property that decides access came from the person asking. NIST: object properties “must not be modifiable by the subject to manipulate the outcome”.
- **Send only IDs from the browser:** load everything else on the server.
- **The same goes for:** URLs, hidden form fields, cookies the page sets itself, and headers such as X-Shop.
- **Make it hard to get wrong:** one function that loads the order and asks the engine, used by every route.
- **Test it:** send a wrong shop, and expect a refusal.

**Example**

_Where the shop comes from_

```
// wrong: from the request
resource: { shop: body.shop }
// right: from the database
resource: await db.order(id)
```

**මෙය වැඩ කරන හැටි**

- **Rule එක හරි; ඒකට දුන්න දේ වැරදියි:** access තීරණය කරන property එකක් ආවේ අහන කෙනාගෙන්මයි. NIST: object properties “ප්‍රතිඵලය හසුරුවන්න subject ට වෙනස් කරන්න බැරි වෙන්න ඕනේ”.
- **Browser එකෙන් IDs විතරක් යවන්න:** අනිත් හැමදේම server එකේ load කරන්න.
- **ඒකමයි:** URLs, hidden form fields, page එක තනියම දාන cookies, X-Shop වගේ headers වලටත්.
- **වරද්දගන්න අමාරු කරන්න:** order එක load කරලා engine එකෙන් අහන එක function එකක්, හැම route එකකම පාවිච්චි කරන්න.
- **Test කරන්න:** වැරදි shop එකක් යවලා, ප්‍රතික්ෂේප වෙනවා කියලා බලාපොරොත්තු වෙන්න.

**උදාහරණය**

_Shop එක එන්නේ කොහෙන්ද_

```
// wrong: from the request
resource: { shop: body.shop }
// right: from the database
resource: await db.order(id)
```

_Words to know:_ Untrusted input · _Message:_ Refund 3017. It’s from Colombo (says the page)

---

## Scenario: The old badge · පරණ badge එක

Kai has moved to another shop, but his token still names the old one.

Kai වෙන shop එකකට මාරු වෙලා, ඒත් එයාගේ token එකේ තාමත් පරණ එක තියෙනවා.

### 1. Moved, but not on paper · මාරු වුණා, ඒත් කඩදාසියේ නැහැ

**Watch:** Mia moves Kai to the Kandy shop (“Kai: helper, Kandy”). Kai’s token is from this morning, and still says Colombo (“token: shop Colombo”). The API takes the shop from the token (“shop from the token”). Kai refunds 2041 in Colombo (“allowed on old shop”). The team changes the API: the shop comes from the Users DB (“Colombo ≠ Kandy ✗”), and the answer is no (“403: not your shop”).

**බලන්න:** Mia Kai ව Kandy shop එකට මාරු කරනවා (“Kai: helper, Kandy”). Kai ගේ token එක අද උදේ එකක්, තාමත් Colombo කියලා තියෙනවා (“token: shop Colombo”). API එක shop එක ගන්නේ token එකෙන් (“shop එක token එකෙන්”). Kai Colombo වල 2041 refund කරනවා (“පරණ shop එකට allow”). Team එක API එක වෙනස් කරනවා: shop එක එන්නේ Users DB එකෙන් (“Colombo ≠ Kandy ✗”), උත්තරය බැහැ (“403: ඔයාගේ shop නෙවෙයි”).

#### Beginner

**In simple words**

Kai has moved to the Kandy garden. But he’s still wearing yesterday’s name tag, the one that says Colombo! The Colombo gate reads the tag and opens. So Mum stops reading name tags. She looks in her own notebook, which she changed this morning.

**Like in real life**

Last year’s school badge, which still opens the old classroom.

**සරලව කිව්වොත්**

Kai Kandy වත්තට මාරු වෙලා. ඒත් එයා තාමත් ඊයේ name tag එක දාගෙන ඉන්නේ, Colombo කියන එක! Colombo gate එක tag එක කියවලා ඇරෙනවා. ඉතින් අම්මා name tags කියවන එක නවත්තනවා. එයා අද උදේ වෙනස් කරපු තමන්ගේම notebook එක බලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ පන්ති කාමරේ තාමත් අරින ගිය අවුරුද්දේ school badge එකක්.

#### Advanced

**How it works**

- **A token is a copy:** it holds the properties from when the person signed in. It’s trusted until it expires, even if the source has changed.
- **NIST:** properties that are refreshed less often are less safe: rights may have changed since the last refresh.
- **Choose per property:** ones that rarely change (an employee number) can come from the token. Ones that change and matter (shop, limit, job) are looked up, or kept short.
- **When properties change:** end or refresh the person’s sessions (the JWT module).
- **The opposite mistake:** looking everything up for every request is slow. A short cache is a good middle way (NIST).

**Example**

_Look the shop up_

```
// token: shop Colombo (09:00)
// Users DB: Kandy (11:00)
const user = await db.user(sub);
isAuthorized({ principal: user, … });
```

**මෙය වැඩ කරන හැටි**

- **Token එකක් කියන්නේ copy එකක්:** ඒකේ තියෙන්නේ කෙනා sign in වුණු වෙලාවේ properties. මූලාශ්‍රය වෙනස් වුණත්, expire වෙනකම් ඒක හරි කියලා සලකනවා.
- **NIST:** අඩුවෙන් refresh කරන properties අඩුවෙන් ආරක්ෂිතයි: අන්තිම refresh එකෙන් පස්සේ අයිතිවාසිකම් වෙනස් වෙලා තියෙන්න පුළුවන්.
- **Property එකෙන් property එක තෝරන්න:** කලාතුරකින් වෙනස් වෙන ඒවා (employee number එකක්) token එකෙන් ගන්න පුළුවන්. වෙනස් වෙන, වැදගත් ඒවා (shop, limit, job) හොයලා බලන්න, නැත්නම් කෙටි කාලෙකට තියාගන්න.
- **Properties වෙනස් වුණාම:** කෙනාගේ sessions ඉවර කරන්න හෝ refresh කරන්න (JWT module එක).
- **අනිත් පැත්තේ වැරැද්ද:** හැම request එකකටම හැමදේම හොයන එක හෙමින්. කෙටි cache එකක් හොඳ මැද මාවතක් (NIST).

**උදාහරණය**

_Shop එක හොයලා බලන්න_

```
// token: shop Colombo (09:00)
// Users DB: Kandy (11:00)
const user = await db.user(sub);
isAuthorized({ principal: user, … });
```

_Words to know:_ Stale attribute · _Message:_ May Kai, from Colombo (says the token), refund 2041?

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                                                                            | සිංහල                                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                            | Browser                                                                                                                                                                       |
| Simple summary    | Kai, the helper, with his name tag.                                                                                                                                                | Helper Kai, එයාගේ name tag එක එක්ක.                                                                                                                                            |
| Like in real life | Like a child with a name tag that says which garden is theirs.                                                                                                                     | තමන්ගේ වත්ත මොකක්ද කියලා ලියපු name tag එකක් දාගත්තු ළමයෙක් වගේ.                                                                                                                        |
| What it does      | Does his work; Asks to open gates; Sees only the buttons that work                                                                                                                 | එයාගේ වැඩ කරනවා; Gates අරින්න ඉල්ලනවා; වැඩ කරන buttons විතරක් දකිනවා                                                                                                                |
| Talks to          | Shop API                                                                                                                                                                           | Shop API                                                                                                                                                                      |
| Technical summary | The helper’s admin page. Shows buttons from the list of allowed actions, and sends IDs, never properties that decide access. Nothing here protects anything.                       | Helper ගේ admin page එක. ඉඩ තියෙන actions list එකෙන් buttons පෙන්නනවා, IDs යවනවා, access තීරණය කරන properties කවදාවත් යවන්නේ නැහැ. මෙතන මුකුත් ආරක්ෂා කරන්නේ නැහැ.                       |
| How it works      | The list of orders comes with the actions Kai may take on each one, and the page shows only those buttons. Each click is a request with an order’s ID, which the API checks again. | Orders list එක එන්නේ හැම order එකකටම Kai ට කරන්න පුළුවන් actions එක්ක, page එක ඒ buttons විතරක් පෙන්නනවා. හැම click එකක්ම order එකක ID එක තියෙන request එකක්, API එක ඒක ආයෙත් check කරනවා. |
| Responsibilities  | Show the buttons the server allows; Send IDs, not properties; Send requests with the session                                                                                       | Server එක ඉඩ දෙන buttons පෙන්නන්න; Properties නෙවෙයි, IDs යවන්න; Session එක එක්ක requests යවන්න                                                                                     |
| Inputs            | What Kai clicks; The allowed actions for each order                                                                                                                                | Kai click කරන දේ; හැම order එකකටම ඉඩ තියෙන actions                                                                                                                             |
| Outputs           | Requests with IDs                                                                                                                                                                  | IDs තියෙන requests                                                                                                                                                             |
| Examples          | Refund only on 2041; 403: not your shop                                                                                                                                            | Refund 2041 ට විතරයි; 403: ඔයාගේ shop නෙවෙයි                                                                                                                                     |
| Advantages        | Kai doesn’t see buttons that won’t work                                                                                                                                            | වැඩ නොකරන buttons Kai ට පේන්නේ නැහැ                                                                                                                                            |
| Limitations       | Can’t enforce any rule; Anything it sends can be changed                                                                                                                           | කිසිම rule එකක් බලාත්මක කරන්න බැහැ; ඒකෙන් යවන ඕනම දෙයක් වෙනස් කරන්න පුළුවන්                                                                                                               |
| Technologies      | Any modern browser, A Next.js admin app                                                                                                                                            |                                                                                                                                                                               |

### Shop API (api)

|                   | English                                                                                                                                                                                                                  | සිංහල                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service                                                                                                                                                                                                                  | Service                                                                                                                                                                                     |
| Simple summary    | The gate. It asks Mum, and does what she says.                                                                                                                                                                           | Gate එක. ඒක අම්මගෙන් අහලා, අම්මා කියන දේ කරනවා.                                                                                                                                                 |
| Like in real life | Like a gate with a bell: it rings, and waits for a yes or a no.                                                                                                                                                          | Bell එකක් තියෙන gate එකක් වගේ: ඒක bell එක ගහලා ඔව්ද බැහැද කියලා බලන් ඉන්නවා.                                                                                                                       |
| What it does      | Asks for a decision; Keeps to the answer; Does the work when allowed                                                                                                                                                     | තීරණයක් ඉල්ලනවා; උත්තරයට අනුව යනවා; ඉඩ තියෙනකොට වැඩේ කරනවා                                                                                                                                        |
| Talks to          | Kai’s browser; Policy engine                                                                                                                                                                                             | Kai’s browser; Policy engine                                                                                                                                                                |
| Technical summary | The enforcement point (PEP). Puts the question together (who, which action, on what, in which situation), asks the engine, and keeps to the answer. Anything but “allow” is a refusal.                                   | Enforcement point එක (PEP). ප්‍රශ්නය හදනවා (කවුද, මොන action එකද, මොකකටද, මොන තත්ත්වයකද), engine එකෙන් අහනවා, උත්තරයට අනුව යනවා. “allow” නැති ඕනම දෙයක් ප්‍රතික්ෂේප කිරීමක්.                                |
| How it works      | For every request it builds the question from the session, the route and the server’s clock, sends it to the Policy engine, and refuses unless the answer is allow. It never takes a deciding property from the request. | හැම request එකකටම session එකෙන්, route එකෙන්, server එකේ ඔරලෝසුවෙන් ප්‍රශ්නය හදලා Policy engine එකට යවනවා, උත්තරය allow නැත්නම් ප්‍රතික්ෂේප කරනවා. තීරණය කරන property එකක් කවදාවත් request එකෙන් ගන්නේ නැහැ. |
| Responsibilities  | Ask before every action; Refuse on deny, on errors and on no answer; Send the allowed actions with lists                                                                                                                 | හැම action එකකටම කලින් අහන්න; Deny, errors, උත්තරයක් නැති වෙලාවට ප්‍රතික්ෂේප කරන්න; Lists එක්ක ඉඩ තියෙන actions යවන්න                                                                                    |
| Inputs            | Requests; Decisions                                                                                                                                                                                                      | Requests; තීරණ                                                                                                                                                                               |
| Outputs           | Questions to the engine; Answers to the browser                                                                                                                                                                          | Engine එකට ප්‍රශ්න; Browser එකට උත්තර                                                                                                                                                          |
| Examples          | asks, doesn’t decide; 4 orders, 1 question                                                                                                                                                                               | අහනවා, තීරණය නෙවෙයි; orders 4ට ප්‍රශ්නය 1යි                                                                                                                                                      |
| Advantages        | The same rules everywhere; No rules hidden in the code                                                                                                                                                                   | හැම තැනම එකම rules; Code එකේ හැංගුණු rules නැහැ                                                                                                                                               |
| Limitations       | One more call for every request; Only as safe as the question it asks                                                                                                                                                    | හැම request එකකටම තව call එකක්; ආරක්ෂාව ඒක අහන ප්‍රශ්නය තරමටයි                                                                                                                                   |
| Technologies      | Next.js Route Handlers and Server Actions, Express, An API gateway                                                                                                                                                       |                                                                                                                                                                                             |

### Policy engine (engine)

|                   | English                                                                                                                                                                                  | සිංහල                                                                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Service                                                                                                                                                                                  | Service                                                                                                                                                      |
| Simple summary    | Mum, reading the rule card.                                                                                                                                                              | Rule card එක කියවන අම්මා.                                                                                                                                      |
| Like in real life | Like a referee with the rule book: looks, and says yes or no.                                                                                                                            | Rule book එක අතේ තියෙන referee කෙනෙක් වගේ: බලලා ඔව් හරි බැහැ හරි කියනවා.                                                                                           |
| What it does      | Reads the rules; Looks at the labels; Says yes or no                                                                                                                                     | Rules කියවනවා; Labels බලනවා; ඔව් හරි බැහැ හරි කියනවා                                                                                                              |
| Talks to          | Shop API; Users DB; Orders DB; Policies                                                                                                                                                  | Shop API; Users DB; Orders DB; Policies                                                                                                                      |
| Technical summary | The decision point (PDP). Checks the rules against the properties, and answers allow or deny, with the rules that decided.                                                               | Decision point එක (PDP). Properties වලට එරෙහිව rules check කරලා allow හරි deny හරි කියනවා, තීරණය කරපු rules එක්ක.                                                   |
| How it works      | It gets the person’s and the order’s properties from the information points, finds the rules for the action, and checks them. A forbid that matches wins. No matching permit means deny. | Information points වලින් කෙනාගේ සහ order එකේ properties අරගෙන, action එකට අදාළ rules හොයලා check කරනවා. ගැළපෙන forbid එකක් දිනනවා. ගැළපෙන permit එකක් නැත්නම් deny. |
| Responsibilities  | Decide by the rules; Refuse when no rule allows; Report which rules decided                                                                                                              | Rules අනුව තීරණය කරන්න; කිසිම rule එකක් ඉඩ නොදෙනකොට ප්‍රතික්ෂේප කරන්න; තීරණය කරපු rules මොනවද කියන්න                                                                       |
| Inputs            | Questions; Properties; Rules                                                                                                                                                             | ප්‍රශ්න; Properties; Rules                                                                                                                                     |
| Outputs           | Allow or deny, with reasons                                                                                                                                                              | Allow හෝ deny, හේතු එක්ක                                                                                                                                       |
| Examples          | allow: helpers-own-shop; no rule matched: deny                                                                                                                                           | allow: helpers-own-shop; ගැළපෙන rule නැහැ: deny                                                                                                              |
| Advantages        | Rules change without changing the services; Every decision can be logged                                                                                                                 | Services වෙනස් නොකර rules වෙනස් කරන්න පුළුවන්; හැම තීරණයක්ම log කරන්න පුළුවන්                                                                                            |
| Limitations       | Its answers are only as good as the properties; Has to be fast and always up                                                                                                             | ඒකේ උත්තර හොඳ properties තරමටයි; වේගවත් වෙන්නත්, හැමවෙලේම up වෙන්නත් ඕනේ                                                                                            |
| Technologies      | Cedar (a library, or Amazon Verified Permissions), Open Policy Agent, XACML products                                                                                                     |                                                                                                                                                              |

### Users DB (users)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                                        | Database                                                                                                                                                |
| Simple summary    | Mum’s notebook: which child looks after which garden.                                                                                                                           | අම්මගේ notebook එක: මොන ළමයාද මොන වත්ත බලාගන්නේ.                                                                                                           |
| Like in real life | Like the notebook where Mum writes everyone’s name tag.                                                                                                                         | අම්මා හැමෝගෙම name tag ලියන notebook එක වගේ.                                                                                                              |
| What it does      | Knows each person’s job; Knows their shop; Knows their limit                                                                                                                    | හැම කෙනෙක්ගෙම රැකියාව දන්නවා; එයාගේ shop එක දන්නවා; එයාගේ limit එක දන්නවා                                                                                    |
| Talks to          | Policy engine                                                                                                                                                                   | Policy engine                                                                                                                                           |
| Technical summary | An information point (PIP) for people: job, shop, refund limit. Owned by HR or the identity provider, and changed only by them.                                                 | මිනිස්සු සඳහා information point එකක් (PIP): රැකියාව, shop එක, refund limit එක. අයිති HR එකට හෝ identity provider එකට, වෙනස් කරන්නේ ඒගොල්ලෝ විතරයි.                   |
| How it works      | When the engine asks about Kai, it answers with his current properties. When Mia moves Kai to another shop, the change is here at once, even if his token still says otherwise. | Engine එක Kai ගැන ඇහුවම එයාගේ දැන් තියෙන properties දෙනවා. Mia Kai ව වෙන shop එකකට මාරු කළාම, එයාගේ token එකේ තාම වෙනස් දෙයක් තිබුණත්, වෙනස එකපාරටම මෙතන තියෙනවා. |
| Responsibilities  | Keep people’s properties up to date; Answer quickly                                                                                                                             | මිනිස්සුන්ගේ properties අලුත්ව තියාගන්න; ඉක්මනට උත්තර දෙන්න                                                                                                         |
| Inputs            | Changes from HR or managers                                                                                                                                                     | HR හෝ managers ගෙන් එන වෙනස්කම්                                                                                                                            |
| Outputs           | Properties of people                                                                                                                                                            | මිනිස්සුන්ගේ properties                                                                                                                                      |
| Examples          | Kai: helper, Colombo; Kai: limit Rs 10,000                                                                                                                                      | Kai: helper, Colombo; Kai: limit Rs 10,000                                                                                                              |
| Advantages        | One trusted source for each property                                                                                                                                            | හැම property එකකටම විශ්වාස කරන්න පුළුවන් එක තැනක්                                                                                                              |
| Limitations       | Looking up every request costs time; Copies elsewhere can grow old                                                                                                              | හැම request එකකටම හොයන එකට වෙලාව යනවා; වෙන තැන්වල copies පරණ වෙන්න පුළුවන්                                                                                   |
| Technologies      | PostgreSQL, MySQL, The identity provider’s user properties (Keycloak, Microsoft Entra ID)                                                                                       |                                                                                                                                                         |

### Orders DB (orders)

|                   | English                                                                                                                 | සිංහල                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                | Database                                                                                                             |
| Simple summary    | The labels on the gates and boxes.                                                                                      | Gates සහ boxes වල labels.                                                                                            |
| Like in real life | Like a label stuck on every box: where it belongs, and how big it is.                                                   | හැම box එකකම අලවපු label එකක් වගේ: ඒක අයිති කොහෙටද, කොච්චර ලොකුද.                                                          |
| What it does      | Knows each order’s shop; Knows its amount; Knows if it’s refunded                                                       | හැම order එකකම shop එක දන්නවා; ඒකේ මුදල දන්නවා; ඒක refund කරලාද කියලා දන්නවා                                              |
| Talks to          | Policy engine                                                                                                           | Policy engine                                                                                                        |
| Technical summary | An information point (PIP) for orders: shop, amount, status. Set when the order is created, never by the person asking. | Orders සඳහා information point එකක් (PIP): shop එක, මුදල, status එක. Order එක හදනකොට දානවා, අහන කෙනා කවදාවත් දාන්නේ නැහැ. |
| How it works      | The engine, or the API, loads the order by its ID. The shop and the amount come from here, never from the request.      | Engine එක හරි API එක හරි order එක ID එකෙන් load කරනවා. Shop එකයි මුදලයි එන්නේ මෙතනින්, කවදාවත් request එකෙන් නෙවෙයි.             |
| Responsibilities  | Keep each order’s properties; Never let the asker change them                                                           | හැම order එකකම properties තියාගන්න; අහන කෙනාට ඒවා වෙනස් කරන්න ඉඩ දෙන්න එපා                                                |
| Inputs            | New orders; Refunds                                                                                                     | අලුත් orders; Refunds                                                                                                  |
| Outputs           | Properties of orders                                                                                                    | Orders වල properties                                                                                                 |
| Examples          | 2041: Colombo, Rs 4,500; 3017: Kandy                                                                                    | 2041: Colombo, Rs 4,500; 3017: Kandy                                                                                 |
| Advantages        | Properties nobody can fake from the browser                                                                             | Browser එකෙන් බොරුවට හදන්න බැරි properties                                                                               |
| Limitations       | One more lookup for every decision                                                                                      | හැම තීරණයකටම තවත් හෙවීමක්                                                                                                |
| Technologies      | PostgreSQL, MySQL                                                                                                       |                                                                                                                      |

### Policies (policies)

|                   | English                                                                                                                                                    | සිංහල                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Document                                                                                                                                                   | Document                                                                                                                                                  |
| Simple summary    | The rule card on the fridge.                                                                                                                               | Fridge එකේ තියෙන rule card එක.                                                                                                                             |
| Like in real life | Like a card of house rules that everyone follows.                                                                                                          | හැමෝම අනුගමනය කරන ගෙදර නීති card එකක් වගේ.                                                                                                                    |
| What it does      | Says who may do what; Says what’s never allowed; Changes rarely                                                                                            | කාට මොනවද කරන්න පුළුවන් කියනවා; කවදාවත් ඉඩ නැති දේ කියනවා; කලාතුරකින් වෙනස් වෙනවා                                                                                     |
| Talks to          | Policy engine                                                                                                                                              | Policy engine                                                                                                                                             |
| Technical summary | The administration point (PAP). The rules, kept in version control, reviewed, and tested with a table of cases before they go live.                        | Administration point එක (PAP). Rules, version control එකේ තියාගෙන, review කරලා, live යන්න කලින් cases table එකකින් test කරලා.                                   |
| How it works      | Permit rules say what’s allowed and when. Forbid rules are guardrails that always win. A new shop needs no new rule, because the rules compare properties. | Permit rules කියන්නේ මොකකටද, කවදාද ඉඩ තියෙන්නේ කියලා. Forbid rules හැමවෙලේම දිනන guardrails. අලුත් shop එකකට අලුත් rule එකක් ඕනේ නැහැ, මොකද rules properties සසඳනවා. |
| Responsibilities  | Hold the rules; Be reviewed and tested; Record who changed what                                                                                            | Rules තියාගන්න; Review සහ test වෙන්න; කවුද මොනවද වෙනස් කළේ කියලා ලියාගන්න                                                                                         |
| Inputs            | Changes, after review                                                                                                                                      | Review එකකට පස්සේ වෙනස්කම්                                                                                                                                   |
| Outputs           | Rules for the engine                                                                                                                                       | Engine එකට rules                                                                                                                                          |
| Examples          | helper + same shop; never refund twice                                                                                                                     | helper + එකම shop; දෙපාරක් refund නැහැ                                                                                                                     |
| Advantages        | Few rules for many cases; Easy to read and test                                                                                                            | Cases ගොඩකට rules ටිකයි; කියවන්නත් test කරන්නත් ලේසියි                                                                                                             |
| Limitations       | Mistakes in a rule apply everywhere at once                                                                                                                | Rule එකක වැරැද්දක් එකපාරටම හැම තැනම අදාළ වෙනවා                                                                                                              |
| Technologies      | Cedar policy files, Rego (Open Policy Agent), XACML                                                                                                        |                                                                                                                                                           |

## Words to know

| Term                              | English                                                                                                          | සිංහල                                                                                   |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Attribute                         | A property with a name and a value, such as shop = Colombo.                                                      | නමකුයි value එකකුයි තියෙන property එකක්, shop = Colombo වගේ.                                 |
| Attribute-based access control    | Deciding access from the properties of the person, the thing, the action and the situation, with a set of rules. | කෙනාගේ, දේවල් වල, action එකේ, තත්ත්වයේ properties බලලා, rules ටිකක් අනුව access තීරණය කරන එක. |
| Subject attribute                 | A property of whoever asks: their job, shop or limit.                                                            | අහන කෙනාගේ property එකක්: එයාගේ රැකියාව, shop එක, limit එක.                              |
| Object attribute                  | A property of the thing asked about: its shop, amount or status.                                                 | අහන දේ ගැන property එකක්: ඒකේ shop එක, මුදල, status එක.                                  |
| Environment condition             | A property of the moment, not of the person or the thing: time, place, network.                                  | කෙනාගේවත් දේවත් නෙවෙයි, ඒ මොහොතේ property එකක්: වෙලාව, තැන, network එක.                    |
| Policy                            | A rule that says who may do what, written in terms of properties.                                                | කාට මොනවද කරන්න පුළුවන් කියලා properties වලින් ලියපු rule එකක්.                                  |
| Policy enforcement point          | The part that asks for a decision and keeps to it, such as the API.                                              | තීරණයක් ඉල්ලලා ඒකට අනුව යන කොටස, API එක වගේ.                                               |
| Policy decision point             | The part that checks the rules and decides: the policy engine.                                                   | Rules check කරලා තීරණය කරන කොටස: policy engine එක.                                      |
| Policy administration point       | Where rules are written, tested and stored.                                                                      | Rules ලියන, test කරන, තියාගන්න තැන.                                                       |
| Policy information point          | A place the decision point gets properties from, such as a database.                                             | Decision point එකට properties ලැබෙන තැනක්, database එකක් වගේ.                            |
| Authoritative source              | The one place that owns a property, and is trusted for it.                                                       | Property එකක් අයිති, ඒකට විශ්වාස කරන එකම තැන.                                               |
| Request context                   | What’s true when the request arrives, such as the time, set by the server.                                       | Request එක එනකොට ඇත්ත දේවල්, වෙලාව වගේ, server එක දාන ඒවා.                               |
| Default deny                      | Nothing is allowed unless a rule allows it.                                                                      | Rule එකක් ඉඩ දෙන්නේ නැත්නම් කිසිම දෙයකට ඉඩ නැහැ.                                             |
| Deny overrides                    | When rules disagree, the refusal wins.                                                                           | Rules එකඟ නොවෙනකොට ප්‍රතික්ෂේප කිරීම දිනනවා.                                                 |
| Allowed actions                   | The list of what someone may do with an item, sent with the item.                                                | කෙනෙක්ට item එකකින් කරන්න පුළුවන් දේවල් list එක, item එකත් එක්කම යවන.                            |
| Relationship-based access control | Deciding access from relationships, such as “works in this shop” or “owns this file”.                            | “මේ shop එකේ වැඩ කරනවා”, “මේ file එක අයිතියි” වගේ සම්බන්ධතා බලලා access තීරණය කරන එක.        |
| Decision log                      | A record of every decision: who asked, for what, the answer, and the rule behind it.                             | හැම තීරණයකම record එකක්: කවුද ඇහුවේ, මොකකටද, උත්තරය, ඒකට හේතු වුණු rule එක.                    |
| Untrusted input                   | Anything the person asking can change, so it must never decide access.                                           | අහන කෙනාට වෙනස් කරන්න පුළුවන් ඕනම දෙයක්, ඒ නිසා ඒකෙන් කවදාවත් access තීරණය කරන්න බැහැ.            |
| Stale attribute                   | A copy of a property that has changed at its source since it was made.                                           | හදපු වෙලාවෙන් පස්සේ මූලාශ්‍රයේ වෙනස් වෙච්ච property එකක copy එකක්.                             |

## Message captions

| Message             | English                                              | සිංහල                                                      |
| ------------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| forbidden           | 403: I know you, and no                              | 403: මම ඔයාව දන්නවා, ඒත් බැහැ                               |
| refund-made         | The refund is created                                | Refund එක හැදුවා                                           |
| labels-of-kai       | What do we know about Kai?                           | Kai ගැන අපි මොනවද දන්නේ?                                    |
| kai-labels          | Kai: helper, Colombo, up to Rs 10,000                | Kai: helper, Colombo, Rs 10,000 දක්වා                      |
| labels-of-order     | What do we know about the order?                     | Order එක ගැන අපි මොනවද දන්නේ?                               |
| rules-for-refund    | Which rules are about refunds?                       | Refunds ගැන තියෙන rules මොනවද?                             |
| refund-rules        | Three rules about refunds                            | Refunds ගැන rules තුනක්                                     |
| allow-why           | Allow, because of helpers-own-shop                   | Allow, helpers-own-shop නිසා                               |
| deny                | Deny                                                 | Deny                                                      |
| refund-2041         | Refund order 2041                                    | Order 2041 refund කරන්න                                    |
| refund-3017         | Refund order 3017                                    | Order 3017 refund කරන්න                                    |
| refund-2058         | Refund order 2058                                    | Order 2058 refund කරන්න                                    |
| refund-2077         | Refund order 2077                                    | Order 2077 refund කරන්න                                    |
| may-2041            | May Kai refund 2041, at 10:00?                       | Kai ට 10:00 ට 2041 refund කරන්න පුළුවන්ද?                     |
| may-3017            | May Kai refund 3017, at 10:00?                       | Kai ට 10:00 ට 3017 refund කරන්න පුළුවන්ද?                     |
| may-2058            | May Kai refund 2058, at 10:00?                       | Kai ට 10:00 ට 2058 refund කරන්න පුළුවන්ද?                     |
| may-2077            | May Kai refund 2077, at 10:00?                       | Kai ට 10:00 ට 2077 refund කරන්න පුළුවන්ද?                     |
| may-2041-late       | May Kai refund 2041, at 20:00?                       | Kai ට 20:00 ට 2041 refund කරන්න පුළුවන්ද?                     |
| order-2041          | 2041: Colombo, Rs 4,500, paid                        | 2041: Colombo, Rs 4,500, ගෙවලා                            |
| order-3017          | 3017: Kandy, Rs 3,200, paid                          | 3017: Kandy, Rs 3,200, ගෙවලා                              |
| order-2058          | 2058: Colombo, Rs 25,000, paid                       | 2058: Colombo, Rs 25,000, ගෙවලා                           |
| order-2077          | 2077: Colombo, already refunded                      | 2077: Colombo, කලින්ම refund කරලා                           |
| deny-forbid         | Deny, because of never-twice                         | Deny, never-twice නිසා                                     |
| set-price           | Make the lamp cost 3900                              | Lamp එකේ ගාණ 3900 කරන්න                                    |
| may-price           | May Kai change a price?                              | Kai ට ගාණක් මාරු කරන්න පුළුවන්ද?                                |
| rules-for-price     | Which rules are about prices?                        | ගාණ ගැන තියෙන rules මොනවද?                                 |
| no-rules            | None for helpers                                     | Helpers ලාට එකක්වත් නැහැ                                    |
| deny-none           | Deny: no rule matched                                | Deny: ගැළපෙන rule එකක් නැහැ                                |
| list-orders         | Show me the orders                                   | Orders ටික පෙන්නන්න                                          |
| batch-4             | May Kai refund each of these four?                   | Kai ට මේ හතරෙන් එකින් එක refund කරන්න පුළුවන්ද?                  |
| labels-of-orders    | What do we know about the four orders?               | Orders හතර ගැන අපි මොනවද දන්නේ?                             |
| orders-4            | Four orders and their properties                     | Orders හතරක් සහ ඒවායේ properties                           |
| batch-answer        | Only 2041                                            | 2041 විතරයි                                                 |
| orders-with-actions | The orders, with what Kai may do                     | Orders, Kai ට කරන්න පුළුවන් දේවල් එක්ක                          |
| refund-3017-shop    | Refund 3017. It’s from Colombo (says the page)       | 3017 refund කරන්න. ඒක Colombo වල (page එක කියනවා)           |
| may-3017-colombo    | May Kai refund an order from Colombo?                | Kai ට Colombo order එකක් refund කරන්න පුළුවන්ද?                |
| refund-made-3017    | The Kandy order is refunded                          | Kandy order එක refund වුණා                                 |
| may-token           | May Kai, from Colombo (says the token), refund 2041? | Colombo වල Kai ට (token එක කියනවා) 2041 refund කරන්න පුළුවන්ද? |
| kai-labels-kandy    | Kai: helper, Kandy, up to Rs 10,000                  | Kai: helper, Kandy, Rs 10,000 දක්වා                        |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge                    | English                  | සිංහල                    |
| ------------------------ | ------------------------ | ----------------------- |
| roles-36-to-3            | 36 roles → 3 jobs        | roles 36 → jobs 3       |
| kai-helper-colombo       | Kai: helper, Colombo     | Kai: helper, Colombo    |
| order-2041               | 2041: Colombo, Rs 4,500  | 2041: Colombo, Rs 4,500 |
| one-rule                 | 1 rule for all shops     | හැම shop එකටම rule 1    |
| do-refund-2041           | do: refund 2041          | කරන්නේ: refund 2041      |
| when-10                  | when: 10:00, shop Wi-Fi  | කවදා: 10:00, shop Wi-Fi |
| who-helper-colombo       | who: helper, Colombo     | කවුද: helper, Colombo    |
| what-colombo-4500        | what: Colombo, Rs 4,500  | මොකක්ද: Colombo, 4,500   |
| helper-same-shop         | helper + same shop       | helper + එකම shop       |
| colombo-eq-colombo       | Colombo = Colombo ✓      | Colombo = Colombo ✓     |
| refund-created           | refund created ✓         | refund එක හැදුවා ✓       |
| kandy-ne-colombo         | Kandy ≠ Colombo ✗        | Kandy ≠ Colombo ✗       |
| not-your-shop            | 403: not your shop       | 403: ඔයාගේ shop නෙවෙයි   |
| galle-no-change          | Galle: no change         | Galle: වෙනසක් නැහැ       |
| asks-not-decides         | asks, doesn’t decide     | අහනවා, තීරණය නෙවෙයි       |
| allow-helpers-own-shop   | allow: helpers-own-shop  | allow: helpers-own-shop |
| do-refund-3017           | do: refund 3017          | කරන්නේ: refund 3017      |
| order-3017-kandy         | 3017: Kandy              | 3017: Kandy             |
| limit-shift              | + limit + shift hours    | + limit + shift පැය     |
| kai-limit                | Kai: limit Rs 10,000     | Kai: limit Rs 10,000    |
| order-2058               | 2058: Rs 25,000          | 2058: Rs 25,000         |
| over-limit               | 25,000 > 10,000 ✗        | 25,000 > 10,000 ✗       |
| over-your-limit          | 403: over your limit     | 403: limit එකට වැඩියි     |
| after-shift              | 20:00: after shift ✗     | 20:00: shift ඉවරයි ✗     |
| outside-shift            | 403: outside shift hours | 403: shift වෙලාව නෙවෙයි  |
| own-shop-limit           | own shop ✓ · limit ✓     | shop ✓ · limit ✓        |
| never-twice              | never refund twice       | දෙපාරක් refund නැහැ      |
| forbid-wins              | a forbid wins: deny      | forbid දිනනවා: deny      |
| already-refunded         | 403: already refunded    | 403: කලින්ම refund කළා    |
| no-rule-matched          | no rule matched: deny    | ගැළපෙන rule නැහැ: deny  |
| not-allowed              | 403: not allowed         | 403: අවසර නැහැ          |
| four-orders-one-question | 4 orders, 1 question     | orders 4ට ප්‍රශ්නය 1යි     |
| one-of-four              | 1 of 4 refundable        | refund කරන්න 4න් 1යි       |
| refund-only-2041         | Refund only on 2041      | Refund 2041 ට විතරයි      |
| checked-again            | checked again: allow     | ආයෙත් check කළා: allow   |
| logged                   | logged: who, what, why   | log: කවුද, මොකද, ඇයි      |
| refund-3017-colombo      | refund 3017, Colombo     | refund 3017, Colombo    |
| shop-from-request        | shop from the request    | shop එක request එකෙන්    |
| kandy-refunded           | Kandy order refunded     | Kandy order එක refund   |
| shop-from-orders-db      | shop from Orders DB      | shop එක Orders DB එකෙන්  |
| kai-helper-kandy         | Kai: helper, Kandy       | Kai: helper, Kandy      |
| token-colombo            | token: shop Colombo      | token: shop Colombo     |
| shop-from-token          | shop from the token      | shop එක token එකෙන්      |
| allowed-on-old-shop      | allowed on old shop      | පරණ shop එකට allow      |
| colombo-ne-kandy         | Colombo ≠ Kandy ✗        | Colombo ≠ Kandy ✗       |
