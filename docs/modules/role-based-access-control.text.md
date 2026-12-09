# Role-Based Access Control (RBAC) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/role-based-access-control/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [role-based-access-control.md](role-based-access-control.md).

---

## Main path

## Jobs, not people · රැකියා, මිනිස්සු නෙවෙයි

### 1. A key for every person · හැම කෙනෙක්ටම key එකක්

**Watch:** Mia gives Kai his rights, one by one (“Kai: 3 keys”). The shop has twenty helpers, and each has a list of their own. Now there’s something new: refunds. Mia has to add it to twenty lists (“20 lists to change”). She misses one. Kai tries to create a refund (“403: you were missed”).

**බලන්න:** Mia Kai ට එයාගේ අවසර එකින් එක දෙනවා (“Kai: keys 3යි”). Shop එකේ helpers විස්සක් ඉන්නවා, හැම කෙනෙක්ටම තමන්ගේම list එකක් තියෙනවා. දැන් අලුත් දෙයක් එනවා: refunds. Mia ට lists විස්සකටම ඒක එකතු කරන්න වෙනවා (“lists 20ක් මාරු කරන්න”). එකක් අමතක වෙනවා. Kai refund එකක් හදන්න හදනවා (“403: ඔයාව අමතක වුණා”).

#### Beginner

**In simple words**

Imagine a big house with lots of doors. Every helper gets a key for each door: kitchen, garden, shed. Then Mum builds a new door. Now she has to give a new key to every single helper. Twenty helpers! She forgets Kai. Poor Kai stands at the new door, and it won’t open.

**Like in real life**

A school where every new teacher gets every key, one at a time, from the caretaker.

**සරලව කිව්වොත්**

දොරවල් ගොඩක් තියෙන ලොකු ගෙයක් හිතන්න. හැම helper කෙනෙක්ටම හැම දොරකටම key එකක් ලැබෙනවා: kitchen එකට, garden එකට, ගබඩාවට. එතකොට අම්මා අලුත් දොරක් හදනවා. දැන් එයාට හැම helper කෙනෙක්ටම අලුත් key එකක් දෙන්න වෙනවා. Helpers විස්සක්! එයාට Kai අමතක වෙනවා. අහිංසක Kai අලුත් දොර ළඟ හිටගෙන ඉන්නවා, දොර ඇරෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් teacher කෙනෙක්ට caretaker හැම key එකක්ම එකින් එක දෙන school එකක් වගේ.

#### Advanced

**How it works**

- **Rights given to each person:** that’s how many systems start: an access list for every user.
- **It doesn’t grow well:** twenty helpers and one new right make twenty changes, and every change is a chance to make a mistake.
- **It’s hard to check:** “What may Kai do?” means reading his list. “Why may he?” has no answer.
- **Mistakes go both ways:** someone is missed, and someone keeps rights they no longer need. NIST calls lists for each user “costly and prone to error”.
- **RBAC’s starting point:** people and rights are many, and change often. Jobs change rarely (NIST). So manage the jobs.

**Example**

_One list for each person_

```
kai   order:view  order:cancel
nila  order:view  order:cancel
sam   order:view
… 20 people, 20 lists
```

**මෙය වැඩ කරන හැටි**

- **හැම කෙනෙක්ටම වෙන වෙනම අවසර:** ගොඩක් systems පටන් ගන්නේ ඔහොමයි: හැම user කෙනෙක්ටම access list එකක්.
- **ඒක හොඳට ලොකු වෙන්නේ නැහැ:** helpers විස්සයි අලුත් අවසරයක් එකයි කියන්නේ වෙනස් කිරීම් විස්සක්. හැම වෙනස් කිරීමක්ම වැරැද්දකට අවස්ථාවක්.
- **Check කරන්න අමාරුයි:** “Kai ට මොනවද කරන්න පුළුවන්?” කියලා දැනගන්න එයාගේ list එක කියවන්න ඕනේ. “ඇයි?” කියන එකට උත්තරයක් නැහැ.
- **වැරදි දෙපැත්තටම වෙනවා:** කෙනෙක්ව අමතක වෙනවා, තව කෙනෙක්ට තවදුරටත් ඕනේ නැති අවසර තියෙනවා. හැම user කෙනෙක්ටම lists තියන එක NIST කියන්නේ “වියදම් අධිකයි, වැරදි වෙන්න ලේසියි” කියලා.
- **RBAC පටන් ගන්න තැන:** මිනිස්සුයි අවසරයි ගොඩක්, ඉක්මනට වෙනස් වෙනවා. රැකියා වෙනස් වෙන්නේ කලාතුරකින් (NIST). ඒ නිසා රැකියා manage කරන්න.

**උදාහරණය**

_හැම කෙනෙක්ටම list එකක්_

```
kai   order:view  order:cancel
nila  order:view  order:cancel
sam   order:view
… 20 people, 20 lists
```

_Words to know:_ Permission, Access control list · _Message:_ Kai’s keys: no refunds

---

### 2. A ring for every job · හැම රැකියාවකටම ring එකක්

**Watch:** The shop writes the jobs into the Role book (“helper: 3 keys”). Mia gives Kai one ring (“Kai: helper”). Kai creates a refund. The API looks up his rings, then the keys on them (“helper: refund ✓”), and it works (“refund created ✓”). Next, a new key is added once, to the ring (“helper: +1 key”), and all twenty helpers have it.

**බලන්න:** Shop එක රැකියා Role book එකේ ලියනවා (“helper: keys 3යි”). Mia Kai ට ring එකක් දෙනවා (“Kai: helper”). Kai refund එකක් හදනවා. API එක එයාගේ rings, ඊට පස්සේ ඒවායේ තියෙන keys බලනවා (“helper: refund ✓”), වැඩේ හරි (“refund එක හැදුවා ✓”). ඊළඟට අලුත් key එකක් ring එකට එක පාරක් එකතු කරනවා (“helper: +key 1ක්”), helpers විස්සටම ඒක ලැබෙනවා.

#### Beginner

**In simple words**

Mum has a better idea: key rings! The “helper ring” holds the kitchen key, the garden key and the shed key. A new helper simply gets the helper ring. And a new door? Mum puts one new key on the helper ring, and every helper has it at once.

**Like in real life**

All teachers get the same teachers’ card. A new teacher gets one too, and it opens the staff room.

**සරලව කිව්වොත්**

අම්මට හොඳ අදහසක් එනවා: key rings! “Helper ring” එකේ kitchen key එක, garden key එක, ගබඩා key එක තියෙනවා. අලුත් helper කෙනෙක්ට helper ring එක දුන්නම ඇති. අලුත් දොරක්? අම්මා helper ring එකට අලුත් key එකක් දානවා, එතකොටම හැම helper කෙනෙක්ටම ඒක ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම teacher කෙනෙක්ටම එකම teachers’ card එක ලැබෙනවා වගේ. අලුත් teacher කෙනෙක්ටත් එකක් ලැබෙනවා, ඒකෙන් staff room එක ඇරෙනවා.

#### Advanced

**How it works**

- **Two lists instead of one:** people get roles, and roles get permissions (NIST). Nobody gets a permission directly.
- **A role is a job:** like helper or manager, and its permissions are what that job needs.
- **A permission is an action on a kind of thing:** “refund:create”, “price:change”. Not “read” or “write”, but the words of your business (Sandhu, 1996).
- **Many to many:** a person can have several roles, and a role has many people.
- **Roles are not groups:** a group collects people, and often rights can still be given to each person. RBAC allows rights only through roles (NIST).
- **Standardised:** the NIST model became ANSI/INCITS 359 in 2004, revised in 2012 (NIST).

**Example**

_People get roles, roles get keys_

```
const roles = {
  helper: ["order:view",
    "order:cancel", "refund:create"],
};
const users = { kai: ["helper"] };
```

**මෙය වැඩ කරන හැටි**

- **එක list එකක් වෙනුවට දෙකක්:** මිනිස්සුන්ට roles, roles වලට permissions (NIST). කාටවත් permission එකක් කෙලින්ම ලැබෙන්නේ නැහැ.
- **Role එකක් කියන්නේ රැකියාවක්:** helper, manager වගේ. ඒකේ permissions කියන්නේ ඒ රැකියාවට ඕනේ දේවල්.
- **Permission එකක් කියන්නේ යම් වර්ගයක දෙයකට කරන action එකක්:** “refund:create”, “price:change”. “read”, “write” නෙවෙයි, ඔයාගේ business එකේ වචන (Sandhu, 1996).
- **Many to many:** කෙනෙක්ට roles කීපයක් තියෙන්න පුළුවන්, role එකකට මිනිස්සු ගොඩක්.
- **Roles කියන්නේ groups නෙවෙයි:** group එකක් මිනිස්සු එකතු කරනවා, ගොඩක් වෙලාවට එක එක්කෙනාටත් අවසර දෙන්න පුළුවන්. RBAC අවසර දෙන්නේ roles හරහා විතරයි (NIST).
- **Standard එකක්:** NIST model එක 2004 දී ANSI/INCITS 359 වුණා, 2012 දී update කළා (NIST).

**උදාහරණය**

_මිනිස්සුන්ට roles, roles වලට keys_

```
const roles = {
  helper: ["order:view",
    "order:cancel", "refund:create"],
};
const users = { kai: ["helper"] };
```

_Words to know:_ Role, Role assignment · _Message:_ Kai: helper

---

### 3. Ask about the key, not the ring · Ring එක ගැන නෙවෙයි, key එක ගැන අහන්න

**Watch:** The API checks prices like this: is it a manager? (“is it a manager?”). The shop creates a new ring for Kai, with just the price key (“Kai: helper, pricing”). But Kai isn’t a manager (“403: not a manager”). The code changes, and asks for the key (“price:change?”). The Role book says yes (“pricing: yes”), and it works (“price changed ✓”).

**බලන්න:** API එක ගාණවල් check කරන්නේ මෙහෙමයි: manager කෙනෙක්ද? (“manager කෙනෙක්ද?”). Shop එක Kai ට price key එක විතරක් තියෙන අලුත් ring එකක් හදනවා (“Kai: helper, pricing”). ඒත් Kai manager කෙනෙක් නෙවෙයි (“403: manager නෙවෙයි”). Code එක වෙනස් කරලා key එක ගැන අහනවා (“price:change?”). Role book එක ඔව් කියනවා (“pricing: ඔව්”), වැඩේ හරි (“ගාණ මාරු කළා ✓”).

#### Beginner

**In simple words**

The door shouldn’t ask: “Are you a gardener?” It should ask: “Have you got my key?” Why? Because one day Mum makes a new ring, the “little gardener ring”, with just the shed key. A door that asks about gardeners doesn’t know this ring. A door that asks for its key doesn’t care which ring the key hangs on.

**Like in real life**

The bus driver wants to see a ticket. Whether you’re a pupil or a grandma doesn’t matter, if you have one.

**සරලව කිව්වොත්**

දොර අහන්න ඕනේ “ඔයා gardener කෙනෙක්ද?” කියලා නෙවෙයි. “මගේ key එක ඔයා ළඟ තියෙනවද?” කියලා. ඇයි? දවසක අම්මා අලුත් ring එකක් හදනවා, “පොඩි gardener ring” එක, ගබඩා key එක විතරක් තියෙන. Gardeners ගැන අහන දොරට මේ ring එක තේරෙන්නේ නැහැ. තමන්ගේ key එක ගැන අහන දොරට key එක එල්ලිලා තියෙන්නේ මොන ring එකේද කියන එක වැඩක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bus driver ට ඕනේ ticket එක බලන්න. ඔයා ළමයෙක්ද ආච්චි කෙනෙක්ද කියන එක වැඩක් නැහැ, ticket එකක් තියෙනවා නම්.

#### Advanced

**How it works**

- **Check for the permission:** not for a role’s name. A new role then needs no code change, only a change in the Role book.
- **Role names in code pile up:** “admin or manager or accounts…”. OWASP names such chained role checks as a cause of both too much and too little access.
- **Many guides check role === "admin":** the Next.js guide too, to keep examples short. In an app that grows, that’s the first thing to change.
- **One function decides:** as in the rule book of the Authentication and Authorization module.
- **Deny by default:** an unknown person, role or key gets no (tried out).
- **Easy to test:** a table of roles, keys and the expected answer (OWASP).

**Example**

_Ask for the key_

```
// breaks when roles change
if (user.role === "manager") …

// keeps working
if (can(user, "price:change")) …
```

**මෙය වැඩ කරන හැටි**

- **Permission එක check කරන්න:** role එකේ නම නෙවෙයි. එතකොට අලුත් role එකකට code වෙනස් කරන්න ඕනේ නැහැ, Role book එක විතරයි.
- **Code එකේ role නම් ගොඩ ගැහෙනවා:** “admin හරි manager හරි accounts හරි…”. ඔහොම එකට ගැටගහපු role checks නිසා අවසර වැඩි වෙන්නත් අඩු වෙන්නත් පුළුවන් කියලා OWASP කියනවා.
- **ගොඩක් guides role === "admin" check කරනවා:** Next.js guide එකත්, examples කෙටි කරන්න. ලොකු වෙන app එකක මුලින්ම වෙනස් කරන්න ඕනේ ඒක.
- **එක function එකක් තීරණය කරනවා:** Authentication and Authorization module එකේ rule book එක වගේ.
- **Deny by default:** දන්නේ නැති කෙනෙක්ට, role එකකට, key එකකට උත්තරේ බැහැ (try කරලා බැලුවා).
- **Test කරන්න ලේසියි:** roles, keys, බලාපොරොත්තු වෙන උත්තරේ තියෙන table එකක් (OWASP).

**උදාහරණය**

_Key එක ගැන අහන්න_

```
// breaks when roles change
if (user.role === "manager") …

// keeps working
if (can(user, "price:change")) …
```

_Words to know:_ Permission check · _Message:_ May Kai change prices?

---

## Roles in the app · App එකේ roles

### 4. Rings inside rings · Rings ඇතුළේ rings

**Watch:** The Role book shows that the manager’s ring holds the whole helper ring, and two keys more (“manager = helper + 2”). Mia cancels an order. She has no helper ring, but her manager ring includes it (“via helper: yes”), so it works (“2041 cancelled ✓”). Kai has two rings, and the keys of both count (“Kai: helper, pricing”).

**බලන්න:** Manager ගේ ring එකේ මුළු helper ring එකයි, තව keys දෙකකුයි තියෙනවා කියලා Role book එක පෙන්නනවා (“manager = helper + 2”). Mia order එකක් cancel කරනවා. එයාට helper ring එකක් නැහැ, ඒත් manager ring එකේ ඒක තියෙනවා (“helper හරහා: ඔව්”), ඒ නිසා වැඩේ හරි (“2041 cancel කළා ✓”). Kai ට rings දෙකක් තියෙනවා, දෙකේම keys ගණන් ගන්නවා (“Kai: helper, pricing”).

#### Beginner

**In simple words**

The head gardener has a big ring. And on it hangs… the whole gardener ring! Plus the key to the tool room. So she can open everything a gardener can, and a bit more. Kai has two small rings: the gardener ring and the little painter ring. He can open all the doors of both.

**Like in real life**

The head teacher can do everything a teacher can, and a few things more.

**සරලව කිව්වොත්**

ලොකු gardener ට ලොකු ring එකක් තියෙනවා. ඒකේ එල්ලිලා තියෙන්නේ… මුළු gardener ring එකම! ඊට අමතරව tool room key එක. ඉතින් gardener කෙනෙක්ට අරින්න පුළුවන් හැමදේම එයාටත් පුළුවන්, ටිකක් වැඩියෙනුත්. Kai ට පොඩි rings දෙකක් තියෙනවා: gardener ring එකයි පොඩි painter ring එකයි. දෙකේම දොරවල් ඔක්කොම එයාට අරින්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Principal ට teacher කෙනෙක්ට කරන්න පුළුවන් හැමදේම කරන්න පුළුවන්, තව දේවල් කීපයකුත්.

#### Advanced

**How it works**

- **A role hierarchy:** a senior role inherits the permissions of a junior one (NIST, Hierarchical RBAC).
- **It saves repeating keys:** and keeps the two roles in step: a new helper key reaches managers too (tried out).
- **A role may inherit from several (Sandhu, 1996):** but keep the tree shallow. Deep trees are hard to read: why may Mia do this?
- **Several roles add up:** a person may do whatever any of their roles allows.
- **Roles can be switched on per session:** in the standard, Mia could work as a helper, and switch to manager only when she needs to. Few web apps do this.
- **Show the result:** an admin page that lists a person’s effective keys, and where each one comes from, saves a lot of guessing.

**Example**

_The manager inherits the helper_

```
manager: {
  inherits: ["helper"],
  keys: ["price:change",
         "role:assign"],
}
```

**මෙය වැඩ කරන හැටි**

- **Role hierarchy එකක්:** ඉහළ role එකකට පහළ role එකක permissions උරුම වෙනවා (NIST, Hierarchical RBAC).
- **Keys ආයේ ආයේ ලියන්න ඕනේ නැහැ:** roles දෙක එකට තියාගන්නත් පුළුවන්: අලුත් helper key එකක් managers ලාටත් ලැබෙනවා (try කරලා බැලුවා).
- **Role එකකට roles කීපයකින් උරුම වෙන්න පුළුවන් (Sandhu, 1996):** ඒත් tree එක නොගැඹුරුව තියාගන්න. ගැඹුරු trees කියවන්න අමාරුයි: Mia ට මේක කරන්න පුළුවන් ඇයි?
- **Roles කීපයක් එකතු වෙනවා:** කෙනෙක්ගේ ඕනම role එකක් ඉඩ දෙන දෙයක් එයාට කරන්න පුළුවන්.
- **Session එකකට roles on කරන්න පුළුවන්:** standard එකේ හැටියට Mia ට helper විදිහට වැඩ කරලා, ඕනේ වෙලාවට විතරක් manager වෙන්න පුළුවන්. Web apps වල මේක කරන්නේ ටික දෙනයි.
- **Result එක පෙන්නන්න:** කෙනෙක්ගේ effective keys, ඒ හැම එකක්ම ආවේ කොහෙන්ද කියලා පෙන්නන admin page එකකින් ගොඩක් අනුමාන අඩු වෙනවා.

**උදාහරණය**

_Manager ට helper උරුමයි_

```
manager: {
  inherits: ["helper"],
  keys: ["price:change",
         "role:assign"],
}
```

_Words to know:_ Role hierarchy, Effective permissions · _Message:_ May a manager cancel orders?

---

### 5. Show only what you may use · පාවිච්චි කරන්න පුළුවන් දේ විතරක් පෙන්නන්න

**Watch:** Kai opens the shop’s admin page. It asks what he may do. The API looks up his rings and keys, and sends back a list of keys (“menu: 4 of 6 buttons”). The buttons for prices and roles aren’t shown. Kai clicks “Refund”. The API checks again anyway (“refund:create? yes”), and it works (“refund created ✓”).

**බලන්න:** Kai shop එකේ admin page එක open කරනවා. ඒක අහනවා එයාට මොනවද කරන්න පුළුවන් කියලා. API එක එයාගේ rings, keys බලලා keys list එකක් ආපහු යවනවා (“menu: buttons 6න් 4යි”). ගාණවල්, roles වල buttons පෙන්නන්නේ නැහැ. Kai “Refund” click කරනවා. API එක ආයෙත් check කරනවා (“refund:create? ඔව්”), වැඩේ හරි (“refund එක හැදුවා ✓”).

#### Beginner

**In simple words**

In Kai’s room hangs a board with pictures of doors. But only the doors that his keys can open! So he doesn’t keep running to doors that won’t open. That’s nice. But careful: the board doesn’t open anything. Every door still looks at the key.

**Like in real life**

A TV remote for children, with only the cartoon buttons on it.

**සරලව කිව්වොත්**

Kai ගේ කාමරේ දොරවල්වල පින්තූර තියෙන board එකක් එල්ලලා තියෙනවා. ඒත් එයාගේ keys වලින් ඇරෙන දොරවල් විතරයි! ඉතින් එයා ඇරෙන්නේ නැති දොරවල් ළඟට දුවන්නේ නැහැ. ඒක හොඳයි. ඒත් පරිස්සමෙන්: board එකෙන් මුකුත් ඇරෙන්නේ නැහැ. හැම දොරක්ම තාමත් key එක බලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cartoon buttons විතරක් තියෙන ළමයින්ගේ TV remote එකක් වගේ.

#### Advanced

**How it works**

- **Send keys, not roles:** to the front end. “refund:create” says what to show. “helper” would make the page learn the Role book.
- **Hide or disable?** hide what someone will never need. Disable, with a short reason, what they might ask for: “Ask a manager”.
- **The list is a convenience, not protection:** client-side checks may improve the experience, but must never decide access (OWASP). The server checks every request.
- **Next.js calls this an optimistic check:** fine for showing a menu. The secure check sits next to the data.
- **Work it out on the server:** a Server Component can read the keys and render only the buttons that fit. The browser never sees the Role book.
- **The list can grow old:** that’s the scenario “The old menu”.

**Example**

_Only the buttons that fit_

```
const keys = await getKeys();

{keys.has("price:change") && (
  <ChangePriceButton />
)}
```

**මෙය වැඩ කරන හැටි**

- **Roles නෙවෙයි, keys යවන්න:** front end එකට. “refund:create” කියන්නේ මොනවද පෙන්නන්න ඕනේ කියලා. “helper” කිව්වොත් page එකට Role book එක ඉගෙනගන්න වෙනවා.
- **හංගනවද disable කරනවද?** කවදාවත් ඕනේ නොවෙන දේ හංගන්න. ඉල්ලන්න පුළුවන් දේ කෙටි හේතුවක් එක්ක disable කරන්න: “Manager කෙනෙක්ගෙන් අහන්න”.
- **List එක පහසුවක්, ආරක්ෂාවක් නෙවෙයි:** client-side checks වලින් අත්දැකීම හොඳ කරන්න පුළුවන්, ඒත් කවදාවත් access තීරණය කරන්න බැහැ (OWASP). Server එක හැම request එකක්ම check කරනවා.
- **Next.js මේකට කියන්නේ optimistic check එකක් කියලා:** menu එකක් පෙන්නන්න ඇති. Secure check එක තියෙන්නේ data ළඟ.
- **Server එකේ හොයාගන්න:** Server Component එකකට keys කියවලා ගැලපෙන buttons විතරක් render කරන්න පුළුවන්. Browser එකට Role book එක පේන්නේම නැහැ.
- **List එක පරණ වෙන්න පුළුවන්:** ඒ තමයි “පරණ menu එක” scenario එක.

**උදාහරණය**

_ගැලපෙන buttons විතරයි_

```
const keys = await getKeys();

{keys.has("price:change") && (
  <ChangePriceButton />
)}
```

_Words to know:_ Permission-based UI, Optimistic check · _Message:_ Kai’s four keys

---

### 6. Two people for one big thing · ලොකු වැඩකට දෙන්නෙක්

**Watch:** A refund has two halves: Kai creates it, and Ravi the cashier pays it out. Mia wants to make Kai a cashier too (“Kai: + cashier?”). The Role book says no (“helper + cashier: no”), and Mia is told (“not allowed together”). Kai creates refund 2041 (“refund 2041 made”), and it waits for the cashier (“waits for cashier”).

**බලන්න:** Refund එකකට කොටස් දෙකක් තියෙනවා: Kai ඒක හදනවා, cashier Ravi ඒක ගෙවනවා. Mia ට Kai වත් cashier කරන්න ඕනේ (“Kai: + cashier?”). Role book එක බැහැ කියනවා (“helper + cashier: බැහැ”), Mia ට ඒක කියනවා (“දෙකම එකට බැහැ”). Kai refund 2041 හදනවා (“refund 2041 හැදුවා”), ඒක cashier එනකම් ඉන්නවා (“cashier එනකම් ඉන්නවා”).

#### Beginner

**In simple words**

At the cake sale, one child takes the money, and another counts it in the evening. Nobody gets both the cash box key and the counting book key. Otherwise one child could take a coin and write that nothing was missing. With two children, that doesn’t work so easily.

**Like in real life**

At a bank, the big safe needs two people with two keys.

**සරලව කිව්වොත්**

Cake sale එකේදී එක ළමයෙක් සල්ලි ගන්නවා, තව ළමයෙක් හවසට ඒවා ගණන් කරනවා. සල්ලි පෙට්ටියේ key එකයි ගණන් පොතේ key එකයි දෙකම එක්කෙනෙක්ට දෙන්නේ නැහැ. නැත්නම් එක ළමයෙක්ට කාසියක් අරගෙන මුකුත් අඩු නැහැ කියලා ලියන්න පුළුවන්. ළමයි දෙන්නෙක් ඉන්නකොට ඒක එච්චර ලේසි නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bank එකක ලොකු safe එක අරින්න keys දෙකක් එක්ක දෙන්නෙක් ඕනේ වගේ.

#### Advanced

**How it works**

- **Separation of duties (SoD):** for some pairs of tasks, no one person may do both. The classic pair is starting a payment and approving it (Ferraiolo and Kuhn, 1992).
- **Static SoD:** two roles that nobody may hold together. Checked when roles are given (NIST).
- **Dynamic SoD:** someone may hold both, but not use both in the same session (NIST).
- **The hierarchy carries the rule:** a manager inherits the helper ring, so Mia can’t be a cashier either (tried out).
- **Only a few tasks need it:** money, prices, giving roles. Not every button (Ferraiolo and Kuhn).
- **“Not your own” is different:** “nobody approves their own refund” needs to know who made it. That’s a property of the refund (step 8).

**Example**

_Two roles kept apart_

```
const apart = [["helper", "cashier"]];

assignRole(kai, "cashier");
// Error: helper and cashier
// can’t be held together
```

**මෙය වැඩ කරන හැටි**

- **Separation of duties (SoD):** සමහර වැඩ ජෝඩු දෙකම එක්කෙනෙක්ට කරන්න බැහැ. සම්ප්‍රදායික උදාහරණය ගෙවීමක් පටන් ගන්න එකයි approve කරන එකයි (Ferraiolo and Kuhn, 1992).
- **Static SoD:** කාටවත් එකට තියාගන්න බැරි roles දෙකක්. Roles දෙනකොට check කරනවා (NIST).
- **Dynamic SoD:** කෙනෙක්ට දෙකම තියෙන්න පුළුවන්, ඒත් එකම session එකේ දෙකම පාවිච්චි කරන්න බැහැ (NIST).
- **Hierarchy එක rule එකත් අරගෙන යනවා:** manager ට helper ring එක උරුමයි, ඒ නිසා Mia ටත් cashier වෙන්න බැහැ (try කරලා බැලුවා).
- **ඕනේ වැඩ කීපයකට විතරයි:** සල්ලි, ගාණවල්, roles දෙන එක. හැම button එකකටම නෙවෙයි (Ferraiolo and Kuhn).
- **“තමන්ගේ එක නෙවෙයි” කියන්නේ වෙන දෙයක්:** “කවුරුත් තමන්ගේම refund එක approve කරන්නේ නැහැ” කියන්න නම් ඒක හැදුවේ කවුද කියලා දැනගන්න ඕනේ. ඒක refund එකේ property එකක් (step 8).

**උදාහරණය**

_වෙන් කරලා තියන roles දෙකක්_

```
const apart = [["helper", "cashier"]];

assignRole(kai, "cashier");
// Error: helper and cashier
// can’t be held together
```

_Words to know:_ Separation of duties · _Message:_ 409: these two roles stay apart

---

## Where roles stop · Roles නවතින තැන

### 7. Too many rings · Rings ගොඩක්

**Watch:** The shop opens in Kandy. Helpers should refund only their own shop’s orders, so new rings appear: “helper Colombo”, “helper Kandy” and so on (“36 roles, and growing”). Kai now has several (“Kai: 5 roles”). Then the shop goes back to three jobs (“3 roles”), and notes the shop as a property of each person and each order instead (“Kai: helper, Colombo”).

**බලන්න:** Shop එක Kandy වලත් open කරනවා. Helpers ලා refund කරන්න ඕනේ තමන්ගේ shop එකේ orders විතරයි, ඒ නිසා අලුත් rings එනවා: “helper Colombo”, “helper Kandy” වගේ (“roles 36ක්, තව එනවා”). දැන් Kai ට ගොඩක් තියෙනවා (“Kai: roles 5ක්”). ඊට පස්සේ shop එක ආපහු රැකියා තුනට යනවා (“roles 3යි”), shop එක හැම කෙනෙක්ගෙම හැම order එකකම property එකක් විදිහට ලියනවා (“Kai: helper, Colombo”).

#### Beginner

**In simple words**

First there was one gardener ring. Then one for the front garden, one for the back garden, one for the left half of the back garden… Soon there are more rings than children, and nobody knows which is which. So Mum goes back to one gardener ring. And on each child’s door, she writes which garden is theirs.

**Like in real life**

A key chain so full that you can’t find the right key any more.

**සරලව කිව්වොත්**

මුලින් තිබ්බේ එක gardener ring එකයි. ඊට පස්සේ ඉස්සරහ වත්තට එකක්, පිටිපස්සේ වත්තට එකක්, පිටිපස්සේ වත්තේ වම් පැත්තට එකක්… ටික කාලෙකින් ළමයින්ට වඩා rings වැඩියි, මොකක් මොකක්ද කියලා කාටවත් තේරෙන්නේ නැහැ. ඉතින් අම්මා ආයෙත් එක gardener ring එකකට යනවා. හැම ළමයෙක්ගෙම දොරේ එයාගේ වත්ත මොකක්ද කියලා ලියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හරි key එක හොයාගන්න බැරි තරම් පිරිච්ච key chain එකක් වගේ.

#### Advanced

**How it works**

- **Role explosion:** roles multiply when they try to say which things, not which job. Three jobs in twelve shops make 36 roles.
- **OWASP’s warnings:** roles grow hard to test and audit, and long role lists don’t fit into HTTP headers or tokens.
- **Least privilege:** each role gets only what its job needs (Ferraiolo and Kuhn). OWASP adds: it’s easier to give more later than to take away.
- **Review regularly:** who has which role, and which roles nobody needs. Give temporary roles an end date.
- **A sign:** if the difference between two roles is a place, a team or a customer, it’s not a job. It’s a property.
- **OWASP prefers attribute- or relationship-based access for apps:** because RBAC alone can’t say “which thing”. In practice, many apps keep roles for jobs, and add a few properties.

**Example**

_Fewer roles, one property_

```
before  helper-colombo
        helper-kandy …
        36 roles

after   helper + shop
        3 roles
```

**මෙය වැඩ කරන හැටි**

- **Role explosion:** roles වැඩි වෙන්නේ ඒවා රැකියාව වෙනුවට මොන දේවල්ද කියලා කියන්න හදනකොට. Shops දොළහක රැකියා තුනක් කියන්නේ roles 36ක්.
- **OWASP ගේ අනතුරු ඇඟවීම්:** roles test කරන්නයි audit කරන්නයි අමාරු වෙනවා, දිග role lists HTTP headers වලට, tokens වලට ගැලපෙන්නේ නැහැ.
- **Least privilege:** හැම role එකකටම ලැබෙන්නේ ඒ රැකියාවට ඕනේ දේ විතරයි (Ferraiolo and Kuhn). OWASP එකතු කරනවා: පස්සේ වැඩිපුර දෙන එක අරගන්න එකට වඩා ලේසියි.
- **නිතර review කරන්න:** කාට මොන role එකද, කාටවත් ඕනේ නැති roles මොනවද. තාවකාලික roles වලට අවසන් දවසක් දෙන්න.
- **ලකුණක්:** roles දෙකක් අතර වෙනස තැනක්, team එකක්, customer කෙනෙක් නම් ඒක රැකියාවක් නෙවෙයි. ඒක property එකක්.
- **Apps වලට OWASP කැමති attribute- හෝ relationship-based access වලට:** මොකද RBAC විතරකට “මොන දේද” කියන්න බැහැ. ප්‍රායෝගිකව ගොඩක් apps රැකියා වලට roles තියාගෙන properties කීපයක් එකතු කරනවා.

**උදාහරණය**

_Roles අඩුයි, property එකයි_

```
කලින්  helper-colombo
        helper-kandy …
        36 roles

පස්සේ   helper + shop
        3 roles
```

_Words to know:_ Role explosion, Least privilege · _Message:_ Kai’s five roles

---

### 8. Only your shop · ඔයාගේ shop එක විතරයි

**Watch:** Kai refunds order 2041 from Colombo. The API asks two things: is he a helper, and is it his shop? (“helper ✓ · Colombo ✓”). It works (“refund created ✓”). Then order 3017 from Kandy: the ring is right, the shop isn’t (“helper ✓ · Kandy ✗”), so no (“403: not your shop”).

**බලන්න:** Kai Colombo වල order 2041 refund කරනවා. API එක දේවල් දෙකක් අහනවා: එයා helper කෙනෙක්ද, ඒ එයාගේ shop එකද? (“helper ✓ · Colombo ✓”). වැඩේ හරි (“refund එක හැදුවා ✓”). ඊට පස්සේ Kandy වල order 3017: ring එක හරි, shop එක වැරදියි (“helper ✓ · Kandy ✗”), ඒ නිසා බැහැ (“403: ඔයාගේ shop නෙවෙයි”).

#### Beginner

**In simple words**

The gardener ring opens the garden gate. But Kai looks after the Colombo garden, not the one in Kandy. The ring can’t know that! So the gate asks two things: “Have you got the gardener ring? And is this your garden?” Only if both are yes, Kai may come in.

**Like in real life**

A library card works in your own town’s library, not in every library.

**සරලව කිව්වොත්**

Gardener ring එකෙන් වත්තේ gate එක ඇරෙනවා. ඒත් Kai බලාගන්නේ Colombo වත්ත, Kandy වත්ත නෙවෙයි. Ring එක ඒක දන්නේ නැහැ! ඉතින් gate එක දේවල් දෙකක් අහනවා: “ඔයා ළඟ gardener ring එක තියෙනවද? මේ ඔයාගේ වත්තද?” දෙකටම ඔව් නම් විතරයි Kai ට ඇතුළට එන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Library card එක වැඩ කරන්නේ ඔයාගේ නගරේ library එකේ විතරයි, හැම library එකකම නෙවෙයි.

#### Advanced

**How it works**

- **A role says which kind of action:** not which thing. “Helpers may refund orders”, but which orders?
- **The role is needed, but not always enough:** the 1992 model grants access only if the role allows it, so that more conditions can be added (NIST).
- **The thing decides the rest:** its shop, its owner, its amount. This is the object-level check from the Secure API Communication module (BOLA).
- **Where RBAC ends:** rules about properties are ABAC, which has its own module. It also introduces relationship-based access (ReBAC), for rules such as “Kai works in this shop”.
- **Ready-made rule books that combine roles and conditions:** CASL, Cedar, OpenFGA, Open Policy Agent.

**Example**

_The role, and the shop_

```
can(kai, "refund:create", o2041);
// true
can(kai, "refund:create", o3017);
// false: Kandy
```

**මෙය වැඩ කරන හැටි**

- **Role එකක් කියන්නේ මොන වගේ action එකක්ද කියලා:** මොන දේද කියලා නෙවෙයි. “Helpers ලාට orders refund කරන්න පුළුවන්”, ඒත් මොන orders ද?
- **Role එක ඕනේ, ඒත් හැමවෙලේම ඇති නැහැ:** 1992 model එක access දෙන්නේ role එක ඉඩ දෙනවා නම් විතරයි (“only if”), තව කොන්දේසි එකතු කරන්න පුළුවන් වෙන්න (NIST).
- **ඉතුරු ටික තීරණය කරන්නේ ඒ දේ:** ඒකේ shop එක, අයිතිකාරයා, මුදල. මේ තමයි Secure API Communication module එකේ object-level check එක (BOLA).
- **RBAC ඉවර වෙන තැන:** properties ගැන rules කියන්නේ ABAC, ඒකට වෙනම module එකක් තියෙනවා. “Kai මේ shop එකේ වැඩ කරනවා” වගේ සම්බන්ධතා ගැන rules, ඒ කියන්නේ relationship-based access (ReBAC), ගැනත් ඒ module එකේ කියලා දෙනවා.
- **Roles සහ කොන්දේසි එකට තියෙන හදපු rule books:** CASL, Cedar, OpenFGA, Open Policy Agent.

**උදාහරණය**

_Role එකයි shop එකයි_

```
can(kai, "refund:create", o2041);
// true
can(kai, "refund:create", o3017);
// false: Kandy
```

_Words to know:_ Object-level check · _Message:_ Refund order 3017, from Kandy

---

## Scenarios

## Scenario: The forgotten back door · අමතක වුණු පිටිපස්සේ දොර

A new route checks that someone is signed in, but not what they may do.

අලුත් route එකක් කවුරුහරි sign in වෙලාද කියලා බලනවා, ඒත් එයාට මොනවද කරන්න පුළුවන් කියලා බලන්නේ නැහැ.

### 1. A new door, no lock · අලුත් දොරක්, lock එකක් නැහැ

**Watch:** The team adds a route for paying refunds out. It checks only that someone is signed in (“signed in? fine”). Kai calls it, and pays refund 2041 out himself (“paid, unchecked”). The team changes the API: every route must name its key, and a route without one is refused (“no key listed: refused”). Kai tries again (“helper: no refund:pay”), and the answer is no (“403: not allowed”).

**බලන්න:** Team එක refunds ගෙවන්න route එකක් එකතු කරනවා. ඒක check කරන්නේ කවුරුහරි sign in වෙලාද කියලා විතරයි (“sign in වෙලාද? හරි”). Kai ඒක call කරලා refund 2041 තමන්ම ගෙවනවා (“check නොකර ගෙව්වා”). Team එක API එක වෙනස් කරනවා: හැම route එකක්ම තමන්ගේ key එක කියන්න ඕනේ, key එකක් නැති route එකක් reject කරනවා (“key එකක් නැහැ: බැහැ”). Kai ආයෙත් try කරනවා (“helper: refund:pay නැහැ”), උත්තරේ බැහැ (“403: අවසර නැහැ”).

#### Beginner

**In simple words**

Mum builds a new door to the cash box. She’s in a hurry, and forgets the lock! Kai walks straight in. So Mum makes a rule: no door without a lock. A door without a lock isn’t opened at all, until it gets one.

**Like in real life**

A new back door, and nobody fitted a lock.

**සරලව කිව්වොත්**

අම්මා සල්ලි පෙට්ටියට අලුත් දොරක් හදනවා. එයා හදිස්සියෙන් ඉන්නේ, lock එක දාන්න අමතක වෙනවා! Kai කෙලින්ම ඇතුළට යනවා. ඉතින් අම්මා rule එකක් දානවා: lock එකක් නැති දොරක් නැහැ. Lock එකක් නැති දොරක් lock එකක් දානකම් අරින්නේම නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් පිටිපස්සේ දොරක්, කවුරුවත් lock එකක් දාලා නැහැ.

#### Advanced

**How it works**

- **Broken function level authorization:** number 5 in OWASP’s API Security Top 10 (2023).
- **Signed in isn’t allowed:** the route checked authentication, not the permission.
- **Don’t judge by the address:** admin functions often sit among normal ones, and another HTTP method on a known path can be another function (OWASP).
- **Deny by default:** a route that names no permission is refused (OWASP).
- **Check every request:** with one central mechanism, not route by route (OWASP). In Next.js, every Route Handler and every Server Action is a door of its own.
- **Test it:** a table of routes, roles and expected answers.

**Example**

_Every route names its key_

```
route("POST /refunds/:id/pay", {
  key: "refund:pay",
}, payRefund);
// no key: refused at start
```

**මෙය වැඩ කරන හැටි**

- **Broken function level authorization:** OWASP API Security Top 10 (2023) එකේ අංක 5.
- **Sign in වෙලා කියන්නේ අවසර තියෙනවා කියන එක නෙවෙයි:** route එක check කළේ authentication, permission එක නෙවෙයි.
- **Address එකෙන් තීරණය කරන්න එපා:** admin functions ගොඩක් වෙලාවට සාමාන්‍ය ඒවා අතරේ තියෙනවා, දන්න path එකක වෙන HTTP method එකක් වෙන function එකක් වෙන්න පුළුවන් (OWASP).
- **Deny by default:** permission එකක් නොකියන route එකක් reject කරනවා (OWASP).
- **හැම request එකක්ම check කරන්න:** route එකින් එක නෙවෙයි, එක මධ්‍යම ක්‍රමයකින් (OWASP). Next.js වල හැම Route Handler එකක්ම, හැම Server Action එකක්ම තනි දොරවල්.
- **Test කරන්න:** routes, roles, බලාපොරොත්තු වෙන උත්තර තියෙන table එකක්.

**උදාහරණය**

_හැම route එකක්ම key එක කියනවා_

```
route("POST /refunds/:id/pay", {
  key: "refund:pay",
}, payRefund);
// no key: refused at start
```

_Words to know:_ Function-level authorization · _Message:_ Pay refund 2041 out

---

## Scenario: The old menu · පරණ menu එක

Kai’s role changes while his page is open. The page still shows the old buttons.

Kai ගේ page එක open වෙලා තියෙද්දී එයාගේ role එක වෙනස් වෙනවා. Page එක තාමත් පරණ buttons පෙන්නනවා.

### 1. The board on the wall · බිත්තියේ board එක

**Watch:** Mia moves Kai to the warehouse (“Kai: warehouse”). Kai’s page is still open, and still shows “Refund” (“menu: still Refund”). He clicks. The API checks (“warehouse: no refund”) and says no (“403: not allowed”). The page fetches the keys again, and the button disappears (“menu updated”).

**බලන්න:** Mia Kai ව warehouse එකට මාරු කරනවා (“Kai: warehouse”). Kai ගේ page එක තාම open, තාමත් “Refund” පෙන්නනවා (“menu: තාම Refund”). එයා click කරනවා. API එක check කරනවා (“warehouse: refund නැහැ”), බැහැ කියනවා (“403: අවසර නැහැ”). Page එක ආයෙත් keys අරගන්නවා, button එක නැති වෙනවා (“menu එක update වුණා”).

#### Beginner

**In simple words**

Kai’s board with the door pictures is from yesterday. Today he works in the storeroom, and his gardener ring is gone. The board still shows the garden gate! He walks there, and the gate stays shut. No harm done. But now someone should change the board.

**Like in real life**

A timetable on the wall that still shows last term’s lessons.

**සරලව කිව්වොත්**

Kai ගේ දොර පින්තූර තියෙන board එක ඊයේ එකක්. අද එයා වැඩ කරන්නේ ගබඩාවේ, gardener ring එක දැන් නැහැ. Board එකේ තාමත් වත්තේ gate එක පෙන්නනවා! එයා එතනට යනවා, gate එක ඇරෙන්නේ නැහැ. කිසි හානියක් නැහැ. ඒත් දැන් කවුරුහරි board එක මාරු කරන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පහුගිය term එකේ lessons තාමත් පෙන්නන බිත්තියේ timetable එකක් වගේ.

#### Advanced

**How it works**

- **The page’s list of keys is a snapshot:** it was true when it was loaded.
- **The server is right:** so nothing bad happens, but the page is confusing.
- **On a 403:** fetch the keys again, refresh the page (in Next.js, router.refresh()), and say what changed. Don’t retry: a 403 won’t change by itself.
- **When roles change:** end or refresh the person’s sessions. Tokens that carry roles stay as they are until they expire (the JWT module).
- **Short cache times:** for the list keep surprises rare.

**Example**

_After a 403_

```
if (res.status === 403) {
  await reloadKeys();
  router.refresh();
}
```

**මෙය වැඩ කරන හැටි**

- **Page එකේ keys list එක snapshot එකක්:** ඒක load කරපු වෙලාවේ ඇත්ත.
- **Server එක හරි:** ඒ නිසා නරක දෙයක් වෙන්නේ නැහැ, ඒත් page එක අවුල්.
- **403 එකක් ආවොත්:** keys ආයෙත් අරගන්න, page එක refresh කරන්න (Next.js වල router.refresh()), මොකක්ද වෙනස් වුණේ කියලා කියන්න. ආයෙත් try කරන්න එපා: 403 එකක් ඉබේ වෙනස් වෙන්නේ නැහැ.
- **Roles වෙනස් වෙනකොට:** ඒ කෙනාගේ sessions ඉවර කරන්න හරි refresh කරන්න හරි. Roles තියෙන tokens expire වෙනකම් එහෙමම තියෙනවා (JWT module එක).
- **කෙටි cache times:** list එකට තිබ්බොත් පුදුම අඩුයි.

**උදාහරණය**

_403 එකකට පස්සේ_

```
if (res.status === 403) {
  await reloadKeys();
  router.refresh();
}
```

_Words to know:_ Stale permissions · _Message:_ Kai’s one key now

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                                                                              | සිංහල                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                              | Browser                                                                                                                                                        |
| Simple summary    | Kai, the helper, with his key rings.                                                                                                                                                 | Helper Kai, එයාගේ key rings එක්ක.                                                                                                                               |
| Like in real life | Like a helper with a key ring on his belt.                                                                                                                                           | Belt එකේ key ring එකක් එල්ලගත්තු helper කෙනෙක් වගේ.                                                                                                                 |
| What it does      | Does his work; Uses the doors his keys open; Looks at his board                                                                                                                      | එයාගේ වැඩ කරනවා; එයාගේ keys වලින් ඇරෙන දොරවල් පාවිච්චි කරනවා; එයාගේ board එක බලනවා                                                                                   |
| Talks to          | Shop API                                                                                                                                                                             | Shop API                                                                                                                                                       |
| Technical summary | The admin page of a helper: shows what his keys allow, and sends requests. Nothing here protects anything.                                                                           | Helper කෙනෙක්ගේ admin page එක: එයාගේ keys ඉඩ දෙන දේ පෙන්නනවා, requests යවනවා. මෙතන මුකුත් ආරක්ෂා කරන්නේ නැහැ.                                                         |
| How it works      | When the page loads, it asks the API for Kai’s keys, and shows only the buttons that fit. Each click is a request that the API checks again. After a 403, it fetches the keys again. | Page එක load වෙනකොට API එකෙන් Kai ගේ keys ඉල්ලලා ගැලපෙන buttons විතරක් පෙන්නනවා. හැම click එකක්ම API එක ආයෙත් check කරන request එකක්. 403 එකකට පස්සේ keys ආයෙත් අරගන්නවා. |
| Responsibilities  | Show only useful buttons; Send requests with the session; Reload the keys after a 403                                                                                                | ප්‍රයෝජනවත් buttons විතරක් පෙන්නන්න; Session එක එක්ක requests යවන්න; 403 එකකට පස්සේ keys ආයෙත් load කරන්න                                                                 |
| Inputs            | What Kai clicks; Kai’s list of keys                                                                                                                                                  | Kai click කරන දේ; Kai ගේ keys list එක                                                                                                                          |
| Outputs           | Requests                                                                                                                                                                             | Requests                                                                                                                                                       |
| Examples          | menu: 4 of 6 buttons; 403: not your shop                                                                                                                                             | menu: buttons 6න් 4යි; 403: ඔයාගේ shop නෙවෙයි                                                                                                                     |
| Advantages        | Kai doesn’t see buttons he can’t use                                                                                                                                                 | Kai ට පාවිච්චි කරන්න බැරි buttons පේන්නේ නැහැ                                                                                                                        |
| Limitations       | Can’t enforce any rule; Its list of keys can grow old                                                                                                                                | කිසිම rule එකක් බලාත්මක කරන්න බැහැ; Keys list එක පරණ වෙන්න පුළුවන්                                                                                                      |
| Technologies      | Any modern browser, A Next.js admin app                                                                                                                                              |                                                                                                                                                                |

### Mia’s browser (mia)

|                   | English                                                                                                                                                                        | සිංහල                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                        | Browser                                                                                                                                                                 |
| Simple summary    | Mia, who hands out the key rings.                                                                                                                                              | Key rings බෙදන Mia.                                                                                                                                                     |
| Like in real life | Like the person with the box of key rings at the front desk.                                                                                                                   | Front desk එකේ key rings පෙට්ටිය තියෙන කෙනා වගේ.                                                                                                                           |
| What it does      | Gives rings; Takes rings back; Does her own work                                                                                                                               | Rings දෙනවා; Rings ආපහු ගන්නවා; එයාගේම වැඩත් කරනවා                                                                                                                         |
| Talks to          | Shop API                                                                                                                                                                       | Shop API                                                                                                                                                                |
| Technical summary | The manager’s admin page: gives and takes roles, and does her own work.                                                                                                        | Manager ගේ admin page එක: roles දෙනවා, ගන්නවා, එයාගේම වැඩත් කරනවා.                                                                                                        |
| How it works      | Giving a role is a request like any other: the API checks Mia’s key for it (“role:assign”), and the Role book checks that the new role doesn’t clash with one Kai already has. | Role එකක් දෙන එකත් වෙන ඕනම request එකක් වගේමයි: API එක ඒකට Mia ගේ key එක (“role:assign”) check කරනවා, Role book එක අලුත් role එක Kai ට දැනටම තියෙන එකක් එක්ක ගැටෙනවද කියලා බලනවා. |
| Responsibilities  | Give people the roles their job needs; Take away what they no longer need                                                                                                      | මිනිස්සුන්ට රැකියාවට ඕනේ roles දෙන්න; තවදුරටත් ඕනේ නැති ඒවා ගන්න                                                                                                                   |
| Inputs            | What Mia clicks                                                                                                                                                                | Mia click කරන දේ                                                                                                                                                        |
| Outputs           | Role changes; Her own requests                                                                                                                                                 | Role වෙනස් කිරීම්; එයාගේම requests                                                                                                                                          |
| Examples          | Kai: + cashier?; 2041 cancelled ✓                                                                                                                                              | Kai: + cashier?; 2041 cancel කළා ✓                                                                                                                                      |
| Advantages        | One role change instead of many key changes                                                                                                                                    | Key වෙනස් කිරීම් ගොඩක් වෙනුවට එක role වෙනස් කිරීමක්                                                                                                                               |
| Limitations       | Giving roles is powerful too, so it needs a key of its own                                                                                                                     | Roles දෙන එකත් බලවත් දෙයක්, ඒ නිසා ඒකටත් වෙනම key එකක් ඕනේ                                                                                                                    |
| Technologies      | Any modern browser, A Next.js admin app                                                                                                                                        |                                                                                                                                                                         |

### Shop API (api)

|                   | English                                                                                                                                                                                                      | සිංහල                                                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Service                                                                                                                                                                                                      | Service                                                                                                                                                                              |
| Simple summary    | The doors. Each one looks at the key.                                                                                                                                                                        | දොරවල්. හැම එකක්ම key එක බලනවා.                                                                                                                                                        |
| Like in real life | Like a door that opens only for the right key.                                                                                                                                                               | හරි key එකට විතරක් ඇරෙන දොරක් වගේ.                                                                                                                                                       |
| What it does      | Asks which rings someone has; Asks whether its key is on them; Has no door without a lock                                                                                                                    | කෙනෙක්ට මොන rings ද කියලා අහනවා; තමන්ගේ key එක ඒවායේ තියෙනවද කියලා අහනවා; Lock නැති දොරක් නැහැ                                                                                              |
| Talks to          | Kai’s browser; Mia’s browser; Users DB; Role book                                                                                                                                                            | Kai’s browser; Mia’s browser; Users DB; Role book                                                                                                                                    |
| Technical summary | Asks which roles the person has and which keys they give, with every request, and keeps to the answer. Refuses routes that name no key.                                                                      | හැම request එකකදීම කෙනාට තියෙන roles මොනවද, ඒවායෙන් ලැබෙන keys මොනවද කියලා අහලා, ඒ උත්තරේට අනුව වැඩ කරනවා. Key එකක් නොකියන routes reject කරනවා.                                              |
| How it works      | From the session, it knows who’s asking. It looks up their roles, asks whether the route’s permission is among their keys, and then looks at the thing itself: its shop or its owner. Only then does it act. | Session එකෙන් අහන්නේ කවුද කියලා දන්නවා. එයාගේ roles බලලා, route එකේ permission එක එයාගේ keys අතරේ තියෙනවද කියලා අහනවා, ඊට පස්සේ ඒ දේ ගැනත් බලනවා: ඒකේ shop එක, අයිතිකාරයා. ඊට පස්සෙයි වැඩේ කරන්නේ. |
| Responsibilities  | Check every request; Ask for permissions, not role names; Refuse routes without a permission; Check the thing, too                                                                                           | හැම request එකක්ම check කරන්න; Role නම් නෙවෙයි, permissions අහන්න; Permission එකක් නැති routes reject කරන්න; ඒ දේත් check කරන්න                                                                |
| Inputs            | Requests with a session                                                                                                                                                                                      | Session එක්ක එන requests                                                                                                                                                              |
| Outputs           | What’s allowed; 403 if it isn’t                                                                                                                                                                              | අවසර තියෙන දේ; නැත්නම් 403                                                                                                                                                              |
| Examples          | price:change?; helper ✓ · Kandy ✗                                                                                                                                                                            | price:change?; helper ✓ · Kandy ✗                                                                                                                                                    |
| Advantages        | Holds, whatever the page shows                                                                                                                                                                               | Page එක මොනවා පෙන්නුවත් ස්ථිරයි                                                                                                                                                            |
| Limitations       | One route without a check is enough                                                                                                                                                                          | Check එකක් නැති එක route එකක් ඇති                                                                                                                                                        |
| Technologies      | Next.js Route Handlers and Server Actions, Express, Spring Security                                                                                                                                          |                                                                                                                                                                                      |

### Users DB (users)

|                   | English                                                                                                                                                                  | සිංහල                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                                 | Database                                                                                                                                       |
| Simple summary    | The list of which child has which ring.                                                                                                                                  | කාට මොන ring එකද කියන list එක.                                                                                                                  |
| Like in real life | Like the list at the front desk: who borrowed which ring.                                                                                                                | Front desk එකේ list එක වගේ: කවුද මොන ring එක ගත්තේ කියලා.                                                                                         |
| What it does      | Remembers who has which ring; Remembers which garden is whose                                                                                                            | කාට මොන ring එකද කියලා මතක තියාගන්නවා; මොන වත්ත කාගෙද කියලා මතක තියාගන්නවා                                                                            |
| Talks to          | Shop API                                                                                                                                                                 | Shop API                                                                                                                                       |
| Technical summary | Keeps who has which role, and properties such as the shop.                                                                                                               | කාට මොන role එකද, shop එක වගේ properties එක්ක තියාගන්නවා.                                                                                         |
| How it works      | A table of people and their roles, many to many. Properties that roles shouldn’t carry, such as the shop, sit next to them. Every change to it should be logged (OWASP). | මිනිස්සුයි ඒ අයගේ roles යි තියෙන table එකක්, many to many. Shop එක වගේ roles වලට නොදිය යුතු properties ඒ ළඟින් තියෙනවා. ඒකේ හැම වෙනසක්ම log කරන්න ඕනේ (OWASP). |
| Responsibilities  | Store role assignments; Store properties; Keep a log of changes                                                                                                          | Role assignments තියාගන්න; Properties තියාගන්න; වෙනස් කිරීම් log කරන්න                                                                                  |
| Inputs            | Role changes; Lookups from the API                                                                                                                                       | Role වෙනස් කිරීම්; API එකෙන් එන lookups                                                                                                             |
| Outputs           | A person’s roles                                                                                                                                                         | කෙනෙක්ගේ roles                                                                                                                                  |
| Examples          | Kai: helper; Kai: helper, Colombo                                                                                                                                        | Kai: helper; Kai: helper, Colombo                                                                                                              |
| Advantages        | One change gives a person a whole job                                                                                                                                    | එක වෙනසකින් කෙනෙක්ට මුළු රැකියාවම ලැබෙනවා                                                                                                            |
| Limitations       | Rights pile up, unless someone reviews them                                                                                                                              | කවුරුහරි review කරන්නේ නැත්නම් අවසර ගොඩ ගැහෙනවා                                                                                                      |
| Technologies      | PostgreSQL, MySQL, Keycloak, Microsoft Entra ID                                                                                                                          |                                                                                                                                                |

### Role book (roles)

|                   | English                                                                                                                                                                                                                 | සිංහල                                                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Policy                                                                                                                                                                                                                  | Policy                                                                                                                                                                 |
| Simple summary    | The board with all the key rings, and which rings nobody may have together.                                                                                                                                             | හැම key ring එකක්ම, කාටවත් එකට තියාගන්න බැරි rings මොනවද කියලත් තියෙන board එක.                                                                                                |
| Like in real life | Like a board in the caretaker’s room, with a hook for every ring.                                                                                                                                                       | හැම ring එකටම hook එකක් තියෙන caretaker ගේ කාමරේ board එක වගේ.                                                                                                           |
| What it does      | Says which keys hang on each ring; Says which rings go inside others; Keeps two rings apart                                                                                                                             | හැම ring එකකම මොන keys ද කියලා කියනවා; මොන rings ද අනිත් ඒවා ඇතුළේ තියෙන්නේ කියනවා; Rings දෙකක් වෙන් කරලා තියනවා                                                                  |
| Talks to          | Shop API                                                                                                                                                                                                                | Shop API                                                                                                                                                               |
| Technical summary | The roles, their permissions, the hierarchy and the separation-of-duty rules. Changed rarely, and reviewed.                                                                                                             | Roles, ඒවායේ permissions, hierarchy එක, separation-of-duty rules. කලාතුරකින් වෙනස් කරනවා, review කරනවා.                                                                    |
| How it works      | For a role, it lists the permissions, including those it inherits. Asked about a permission, it answers yes or no, and no for anything it doesn’t know. When a role is given, it checks the pairs that must stay apart. | Role එකකට, උරුම වෙන ඒවත් එක්ක permissions list කරනවා. Permission එකක් ගැන ඇහුවම ඔව් හරි නැහැ හරි කියනවා, දන්නේ නැති දේකට නැහැ. Role එකක් දෙනකොට වෙන් කරලා තියන්න ඕනේ ජෝඩු check කරනවා. |
| Responsibilities  | Map roles to permissions; Resolve the hierarchy; Keep conflicting roles apart; Deny by default                                                                                                                          | Roles permissions වලට සම්බන්ධ කරන්න; Hierarchy එක විසඳන්න; ගැටෙන roles වෙන් කරලා තියන්න; Deny by default                                                                       |
| Inputs            | Roles and a permission                                                                                                                                                                                                  | Roles සහ permission එකක්                                                                                                                                                |
| Outputs           | Yes or no                                                                                                                                                                                                               | ඔව් හරි නැහැ හරි                                                                                                                                                          |
| Examples          | manager = helper + 2; helper + cashier: no                                                                                                                                                                              | manager = helper + 2; helper + cashier: බැහැ                                                                                                                           |
| Advantages        | Easy to read, test and review                                                                                                                                                                                           | කියවන්න, test කරන්න, review කරන්න ලේසියි                                                                                                                                     |
| Limitations       | Can’t say which thing: that needs properties                                                                                                                                                                            | මොන දේද කියන්න බැහැ: ඒකට properties ඕනේ                                                                                                                                  |
| Technologies      | Your own table or file, CASL, Cedar, OpenFGA, Open Policy Agent                                                                                                                                                         |                                                                                                                                                                        |

## Words to know

| Term                         | English                                                                         | සිංහල                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Permission                   | The right to do one action on one kind of thing, such as “refund:create”.       | එක වර්ගයක දෙයකට එක action එකක් කරන්න තියෙන අවසරය, “refund:create” වගේ.             |
| Access control list          | A list of who may do what, kept for each person or each thing.                  | කාට මොනවද කරන්න පුළුවන් කියන list එකක්, හැම කෙනෙක්ටම හරි හැම දේකටම හරි.                 |
| Role                         | A job, such as helper or manager, with the permissions that job needs.          | Helper, manager වගේ රැකියාවක්, ඒ රැකියාවට ඕනේ permissions එක්ක.                    |
| Role assignment              | Giving a person a role, and with it all of its permissions.                     | කෙනෙක්ට role එකක් දෙන එක, ඒකත් එක්ක ඒකේ permissions ඔක්කොම.                         |
| Permission check             | Asking whether someone holds a permission, instead of asking for a role’s name. | Role එකේ නම අහනවා වෙනුවට කෙනෙක් ළඟ permission එකක් තියෙනවද කියලා අහන එක.            |
| Role hierarchy               | Roles that inherit the permissions of other roles.                              | වෙන roles වල permissions උරුම වෙන roles.                                        |
| Effective permissions        | Everything a person may do, from all their roles and what those inherit.        | කෙනෙක්ට කරන්න පුළුවන් හැමදේම, එයාගේ roles ඔක්කොමෙන්, ඒවාට උරුම වෙන දේවලුත් එක්ක.          |
| Permission-based UI          | A front end that shows only what the person’s permissions allow.                | කෙනෙක්ගේ permissions ඉඩ දෙන දේ විතරක් පෙන්නන front end එකක්.                        |
| Optimistic check             | A quick check for showing things, which the server checks again for real.       | දේවල් පෙන්නන්න කරන ඉක්මන් check එකක්. ඇත්ත check එක server එක ආයෙත් කරනවා.             |
| Separation of duties         | Some pairs of tasks must be done by two different people.                       | සමහර වැඩ ජෝඩු දෙන්නෙක් කරන්න ඕනේ.                                                  |
| Role explosion               | So many roles that nobody can keep track of them.                               | කාටවත් මතක තියාගන්න බැරි තරම් roles ගොඩක්.                                           |
| Least privilege              | Giving each person only what their job needs.                                   | හැම කෙනෙක්ටම එයාගේ රැකියාවට ඕනේ දේ විතරක් දෙන එක.                                  |
| Object-level check           | Checking the thing itself: whose it is, or where it belongs.                    | ඒ දේම check කරන එක: ඒක කාගෙද, කොහෙටද අයිති කියලා.                                 |
| Function-level authorization | Checking whether someone may use a function at all, such as paying refunds out. | කෙනෙක්ට function එකක් පාවිච්චි කරන්නවත් පුළුවන්ද කියලා check කරන එක, refunds ගෙවන එක වගේ. |
| Stale permissions            | A copy of someone’s permissions that is out of date.                            | කෙනෙක්ගේ permissions වල පරණ වෙච්ච copy එකක්.                                      |

## Message captions

| Message             | English                           | සිංහල                                      |
| ------------------- | --------------------------------- | ----------------------------------------- |
| saved               | Saved                             | Save කළා                                  |
| yes                 | Yes, that’s allowed               | ඔව්, ඒකට අවසර තියෙනවා                       |
| no                  | No, that isn’t allowed            | නැහැ, ඒකට අවසර නැහැ                       |
| forbidden           | 403: I know you, and no           | 403: මම ඔයාව දන්නවා, ඒත් බැහැ               |
| create-refund       | Create a refund for order 2041    | Order 2041 ට refund එකක් හදන්න              |
| refund-made         | The refund is created             | Refund එක හැදුවා                           |
| roles-of-kai        | Which roles does Kai have?        | Kai ට මොන roles ද තියෙන්නේ?                 |
| kai-roles           | Kai: helper                       | Kai: helper                               |
| kai-roles-2         | Kai: helper and pricing           | Kai: helper සහ pricing                    |
| may-refund          | May Kai create refunds?           | Kai ට refunds හදන්න පුළුවන්ද?                 |
| give-keys           | Give Kai three keys               | Kai ට keys තුනක් දෙන්න                       |
| save-keys           | Kai’s own list of keys            | Kai ගේම keys list එක                      |
| keys-of-kai         | Which keys does Kai have?         | Kai ළඟ මොන keys ද තියෙන්නේ?                 |
| kai-keys            | Kai’s keys: no refunds            | Kai ගේ keys: refunds නැහැ                 |
| give-helper         | Give Kai the helper role          | Kai ට helper role එක දෙන්න                 |
| save-helper         | Kai is a helper                   | Kai helper කෙනෙක්                          |
| give-pricing        | Give Kai the pricing role         | Kai ට pricing role එක දෙන්න                |
| save-pricing        | Kai is a helper, and does pricing | Kai helper කෙනෙක්, pricing කරනවා           |
| set-price           | Make the lamp cost 3900           | Lamp එකේ ගාණ 3900 කරන්න                    |
| may-price           | May Kai change prices?            | Kai ට ගාණවල් මාරු කරන්න පුළුවන්ද?               |
| price-set           | Done: the lamp costs 3900         | හරි: lamp එකේ ගාණ 3900යි                    |
| cancel-2041         | Cancel order 2041                 | Order 2041 cancel කරන්න                    |
| roles-of-mia        | Which roles does Mia have?        | Mia ට මොන roles ද තියෙන්නේ?                 |
| mia-roles           | Mia: manager                      | Mia: manager                              |
| may-cancel          | May a manager cancel orders?      | Manager කෙනෙක්ට orders cancel කරන්න පුළුවන්ද?  |
| cancelled           | Order 2041 is cancelled           | Order 2041 cancel කළා                     |
| get-keys            | What may I do?                    | මට මොනවද කරන්න පුළුවන්?                       |
| keys-of-roles       | Which keys are on these roles?    | මේ roles වල තියෙන්නේ මොන keys ද?            |
| key-list            | Kai’s four keys                   | Kai ගේ keys හතර                           |
| give-cashier        | Make Kai a cashier as well        | Kai වත් cashier කරන්න                       |
| may-both            | May anyone be helper and cashier? | කාටහරි helper යි cashier යි දෙකම වෙන්න පුළුවන්ද? |
| refused-together    | 409: these two roles stay apart   | 409: මේ roles දෙක වෙන් කරලා                |
| kai-roles-5         | Kai’s five roles                  | Kai ගේ roles පහ                           |
| refund-2041         | Refund order 2041, from Colombo   | Colombo වල order 2041 refund කරන්න         |
| refund-3017         | Refund order 3017, from Kandy     | Kandy වල order 3017 refund කරන්න           |
| kai-roles-shop      | Kai: helper, in Colombo           | Kai: helper, Colombo වල                   |
| pay-2041            | Pay refund 2041 out               | Refund 2041 ගෙවන්න                         |
| paid                | Refund 2041 is paid out           | Refund 2041 ගෙව්වා                         |
| may-pay             | May Kai pay refunds out?          | Kai ට refunds ගෙවන්න පුළුවන්ද?                |
| move-kai            | Kai works in the warehouse now    | Kai දැන් වැඩ කරන්නේ warehouse එකේ           |
| save-warehouse      | Kai: warehouse, nothing else      | Kai: warehouse, වෙන මුකුත් නැහැ              |
| kai-roles-warehouse | Kai: warehouse                    | Kai: warehouse                            |
| key-list-warehouse  | Kai’s one key now                 | Kai ගේ දැන් තියෙන එකම key එක                |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge               | English                | සිංහල                    |
| ------------------- | ---------------------- | ----------------------- |
| kai-3-keys          | Kai: 3 keys            | Kai: keys 3යි            |
| twenty-lists        | 20 lists to change     | lists 20ක් මාරු කරන්න      |
| missed              | 403: you were missed   | 403: ඔයාව අමතක වුණා      |
| helper-3-keys       | helper: 3 keys         | helper: keys 3යි         |
| kai-helper          | Kai: helper            | Kai: helper             |
| helper-refund-yes   | helper: refund ✓       | helper: refund ✓        |
| refund-created      | refund created ✓       | refund එක හැදුවා ✓       |
| helper-plus-one     | helper: +1 key         | helper: +key 1ක්         |
| is-manager          | is it a manager?       | manager කෙනෙක්ද?         |
| kai-helper-pricing  | Kai: helper, pricing   | Kai: helper, pricing    |
| not-a-manager       | 403: not a manager     | 403: manager නෙවෙයි      |
| asks-price-key      | price:change?          | price:change?           |
| pricing-yes         | pricing: yes           | pricing: ඔව්             |
| price-changed       | price changed ✓        | ගාණ මාරු කළා ✓           |
| manager-helper-2    | manager = helper + 2   | manager = helper + 2    |
| via-helper          | via helper: yes        | helper හරහා: ඔව්         |
| cancelled-2041      | 2041 cancelled ✓       | 2041 cancel කළා ✓       |
| menu-4-of-6         | menu: 4 of 6 buttons   | menu: buttons 6න් 4යි     |
| check-refund        | refund:create? yes     | refund:create? ඔව්       |
| plus-cashier        | Kai: + cashier?        | Kai: + cashier?         |
| helper-cashier-no   | helper + cashier: no   | helper + cashier: බැහැ  |
| not-together        | not allowed together   | දෙකම එකට බැහැ           |
| refund-2041-made    | refund 2041 made       | refund 2041 හැදුවා       |
| waits-cashier       | waits for cashier      | cashier එනකම් ඉන්නවා      |
| roles-36            | 36 roles, and growing  | roles 36ක්, තව එනවා      |
| kai-5-roles         | Kai: 5 roles           | Kai: roles 5ක්           |
| roles-3             | 3 roles                | roles 3යි                |
| kai-helper-colombo  | Kai: helper, Colombo   | Kai: helper, Colombo    |
| colombo-ok          | helper ✓ · Colombo ✓   | helper ✓ · Colombo ✓    |
| kandy-no            | helper ✓ · Kandy ✗     | helper ✓ · Kandy ✗      |
| not-your-shop       | 403: not your shop     | 403: ඔයාගේ shop නෙවෙයි   |
| signed-in-fine      | signed in? fine        | sign in වෙලාද? හරි       |
| paid-unchecked      | paid, unchecked        | check නොකර ගෙව්වා        |
| no-key-refused      | no key listed: refused | key එකක් නැහැ: බැහැ      |
| helper-no-pay       | helper: no refund:pay  | helper: refund:pay නැහැ |
| not-allowed         | 403: not allowed       | 403: අවසර නැහැ          |
| kai-warehouse       | Kai: warehouse         | Kai: warehouse          |
| menu-still-refund   | menu: still Refund     | menu: තාම Refund        |
| warehouse-no-refund | warehouse: no refund   | warehouse: refund නැහැ  |
| menu-updated        | menu updated           | menu එක update වුණා      |
