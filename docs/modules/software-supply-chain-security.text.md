# Software Supply Chain Security module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/software-supply-chain-security/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [software-supply-chain-security.md](software-supply-chain-security.md).

---

## Main path

## What’s in the cake? · Cake එකේ තියෙන්නේ මොනවද?

### 1. One cake, many cooks · එක cake එකයි, cooks ලා ගොඩයි

**Watch:** The laptop asks the registry for one package (“asks for 1”). Three come back, one after the other (“gets 3”). The laptop passes the recipe on. The build server fetches the same three and builds the shop, and it reaches Ana (“the shop ✓”).

**බලන්න:** Laptop එක registry එකෙන් package එකක් ඉල්ලනවා (“1ක් ඉල්ලනවා”). එකින් එක තුනක් එනවා (“3ක් ආවා”). Laptop එක recipe එක ඉස්සරහට දෙනවා. Build server එකත් ඒ තුනම අරන් shop එක හදනවා, ඒක Ana ට එනවා (“shop එක ✓”).

#### Beginner

**In simple words**

Mia wants to bake a cake. She buys icing at the market. But the icing is made with cream, and the cream with sugar! Mia only wanted one thing, and now three cooks have a hand in her cake. She’s never met any of them.

**Like in real life**

You invite one friend to your birthday, and he brings his friends.

**සරලව කිව්වොත්**

Mia ට cake එකක් හදන්න ඕනේ. එයා market එකෙන් icing ගන්නවා. හැබැයි icing හදන්නේ cream වලින්, cream හදන්නේ සීනි වලින්! Mia ට ඕන වුණේ එක දෙයයි, දැන් එයාගේ cake එකට cooks ලා තුන් දෙනෙක් අත ගහලා. එයාලා එක්කෙනෙක්වත් Mia දැකලා නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා birthday එකට යාළුවෙක්ට කතා කරනවා, එයා එයාගේ යාළුවොත් එක්කන් එනවා වගේ.

#### Advanced

**How it works**

- **You choose a few packages, and they choose the rest:** these are transitive dependencies. This app’s own project lists 40 packages, and its lockfile has 835 entries (December 2026).
- **No walls between them:** parts usually have the same rights as the app itself (OWASP): on the laptop, on the build server and in Ana’s browser.
- **The supply chain is everything on the way:** packages, their authors, the registry, the build tools and the build server. It’s number 3 in OWASP’s Top 10 of 2025.
- **Each package is a decision to trust someone:** is it looked after? What does it bring along? Would ten lines of your own do?
- **Who brought this?** npm explain and npm ls tell you.

**Example**

_Where does demo-sugar come from?_

```
$ npm ls demo-sugar
shop
└─ demo-icing@1.4.2
   └─ demo-cream@2.1.0
      └─ demo-sugar@1.0.0
```

**මෙය වැඩ කරන හැටි**

- **Packages ටිකක් තෝරන්නේ ඔයා, අනිත් ඒවා තෝරන්නේ ඒ packages:** ඒවාට කියන්නේ transitive dependencies. මේ app එකේම project එකේ packages 40යි, lockfile එකේ entries 835යි (2026 දෙසැම්බර්).
- **ඒවා අතර බිත්ති නැහැ:** සාමාන්‍යයෙන් app එකට පුළුවන් හැමදේම ඒවාටත් පුළුවන් (OWASP): laptop එකේ, build server එකේ, Ana ගේ browser එකේ.
- **Supply chain කියන්නේ මඟ තියෙන ඔක්කොම:** packages, ඒවා ලියන අය, registry එක, build tools, build server එක. OWASP Top 10 (2025) එකේ අංක 3.
- **හැම package එකක්ම කියන්නේ කෙනෙක්ව විශ්වාස කරනවා කියන එක:** ඒක බලාගන්න කෙනෙක් ඉන්නවද? ඒක තව මොනවද ගේන්නේ? තමන්ම පේළි දහයක් ලිව්වොත් මදිද?
- **මේක ගෙනාවේ කවුද?** npm explain, npm ls වලින් බලන්න පුළුවන්.

**උදාහරණය**

_demo-sugar ආවේ කොහෙන්ද?_

```
$ npm ls demo-sugar
shop
└─ demo-icing@1.4.2
   └─ demo-cream@2.1.0
      └─ demo-sugar@1.0.0
```

_Words to know:_ Supply chain, Transitive dependency · _Message:_ demo-icing 1.4.2

---

### 2. A bad ingredient · නරක එක දෙයක්

**Watch:** The attacker gets hold of the author’s account (“account stolen”). In the author’s name, they publish a new version (“new: 1.4.3”). The build server takes the newest that fits (“takes 1.4.3”). The shop is built, and reaches Ana (“bad code inside”).

**බලන්න:** Attacker author ගේ account එක අල්ලගන්නවා (“account එක ගියා!”). Author ගේ නමින් අලුත් version එකක් publish කරනවා (“අලුත්: 1.4.3”). Build server එක ගැළපෙන අලුත්ම එක ගන්නවා (“1.4.3 ගන්නවා”). Shop එක හදලා, Ana ට එනවා (“ඇතුළේ නරක code”).

#### Beginner

**In simple words**

A thief takes the icing cook’s apron and hat. At the market, he puts a new jar on the shelf: “Fresh icing!” It looks the same as always. Mia’s kitchen takes it, because it’s the newest. Now the whole cake tastes horrible, and Ana has bitten into it.

**Like in real life**

Someone in a postman’s uniform. You open the door without thinking.

**සරලව කිව්වොත්**

හොරෙක් icing හදන cook ගේ apron එකයි තොප්පියයි ගන්නවා. එයා market එකේ රාක්කෙට අලුත් බෝතලයක් තියනවා: “Fresh icing!” පේන්නේ හැමදාම වගේමයි. අලුත්ම එක නිසා Mia ගේ kitchen එක ඒක ගන්නවා. දැන් මුළු cake එකම නරකයි, Ana ත් කටක් කාලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තැපැල් ඇඳුමක් ඇඳගත්ත කෙනෙක් වගේ. ඔයා හිතන්නෙවත් නැතුව දොර අරිනවා.

#### Advanced

**How it works**

- **^1.4.0 means:** 1.4.0 or anything newer, below 2.0.0. So the author decides what you get, or whoever has their account.
- **Without a lockfile, npm takes 1.4.3 at once:** nobody in the shop’s team has to change a line.
- **In the browser, it’s like XSS (that module):** the code runs as the shop, so it can read what Ana types.
- **A Content Security Policy doesn’t stop it from running:** it’s part of the shop’s own files. The policy can only limit where data is sent.
- **It happened to axios:** in March 2026, two bad versions were published through a maintainer’s account. They were online for about three hours.
- **If you publish packages:** sign in with a security key as well. A fake sign-in page can hardly get around that (npm).

**Example**

_The newest that fits_

```
package.json
  "demo-icing": "^1.4.0"

yesterday → 1.4.2
today → 1.4.3 ✗
```

**මෙය වැඩ කරන හැටි**

- **^1.4.0 කියන්නේ:** 1.4.0 හෝ ඊට අලුත් ඕනම එකක්, 2.0.0 ට අඩු. ඒ නිසා ඔයාට එන දේ තීරණය කරන්නේ author, නැත්නම් එයාගේ account එක තියෙන කෙනා.
- **Lockfile එකක් නැත්නම් npm එක 1.4.3 එකපාරටම ගන්නවා:** shop team එකේ කවුරුත් පේළියක්වත් වෙනස් කරන්න ඕනේ නැහැ.
- **Browser එකේදී මේක XSS වගේ (ඒ module එක):** code එක run වෙන්නේ shop එක විදිහට, ඒ නිසා Ana type කරන දේ කියවන්න පුළුවන්.
- **Content Security Policy එකකින් ඒක run වෙන එක නවතින්නේ නැහැ:** ඒක shop එකේම files වල කොටසක්. Data යවන තැන් සීමා කරන්න විතරයි පුළුවන්.
- **axios එකට මේක වුණා:** 2026 මාර්තු වල, maintainer කෙනෙක්ගේ account එකකින් නරක versions දෙකක් publish කළා. පැය තුනක් විතර online තිබ්බා.
- **ඔයා packages publish කරනවා නම්:** security key එකකුත් එක්ක sign in වෙන්න. බොරු sign-in page එකකට ඒක මඟහරින්න හරිම අමාරුයි (npm).

**උදාහරණය**

_ගැළපෙන අලුත්ම එක_

```
package.json
  "demo-icing": "^1.4.0"

ඊයේ → 1.4.2
අද → 1.4.3 ✗
```

_Words to know:_ Version range · _Message:_ demo-icing 1.4.3, with bad code in it

---

### 3. The look-alike jar · එක වගේ බෝතලේ

**Watch:** The attacker publishes a package with almost the same name (“new: demo-icng”). The developer mistypes (“npm i demo-icng”) and gets the wrong one (“wrong package!”). Second try: the developer copies the name from the author’s page (“name checked ✓”), and the right one arrives.

**බලන්න:** Attacker නම හරියටම වගේ package එකක් publish කරනවා (“අලුත්: demo-icng”). Developer වැරදිලා type කරනවා (“npm i demo-icng”), වැරදි එක එනවා (“වැරදි package එක!”). දෙවෙනි පාර: developer නම author ගේ page එකෙන් copy කරනවා (“නම බැලුවා ✓”), හරි එක එනවා.

#### Beginner

**In simple words**

Next to the good icing, the thief puts a jar with nearly the same label. One little letter is missing! Mia is in a hurry and grabs the wrong one. From now on, she reads every label slowly, letter by letter.

**Like in real life**

Salt and sugar look the same. Better read what’s on the box.

**සරලව කිව්වොත්**

හොඳ icing බෝතලේ ළඟින්, හොරා label එක එක වගේම බෝතලයක් තියනවා. එක පොඩි අකුරක් අඩුයි! Mia හදිසියේ වැරදි එක ගන්නවා. දැන් ඉතින් එයා හැම label එකක්ම හිමින් කියවනවා, අකුරෙන් අකුර.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලුණුයි සීනියි පේන්නේ එක වගේ. පෙට්ටියේ ලියලා තියෙන දේ කියවන එක හොඳයි.

#### Advanced

**How it works**

- **Typosquatting:** a name that’s one slip of the finger away. npm tries to block these names.
- **Slopsquatting:** an AI assistant suggests a package that doesn’t exist, and an attacker registers that name (OWASP).
- **Dependency confusion:** your company has a private package called recipes. Somebody publishes a public recipes with a higher version, and npm may take that one (OWASP).
- **Give private packages a scope, and the scope a registry:** then npm doesn’t ask the public registry for them at all.
- **New names show up in the lockfile:** so look at its changes in every pull request.

**Example**

_Where @shop packages come from_

```
# .npmrc
@shop:registry=https://npm.example
```

**මෙය වැඩ කරන හැටි**

- **Typosquatting:** ඇඟිල්ල ටිකක් ලිස්සුවොත් type වෙන නමක්. npm එක මේ වගේ නම් block කරන්න බලනවා.
- **Slopsquatting:** AI assistant කෙනෙක් නැති package එකක් කියනවා, attacker කෙනෙක් ඒ නම register කරනවා (OWASP).
- **Dependency confusion:** ඔයාලගේ company එකේ recipes කියලා private package එකක් තියෙනවා. කවුරුහරි public recipes එකක් ලොකු version එකකින් publish කරනවා, npm එක ඒක ගන්න පුළුවන් (OWASP).
- **Private packages වලට scope එකක් දෙන්න, scope එකට registry එකක් දෙන්න:** එතකොට npm එක ඒවා public registry එකෙන් අහන්නෙම නැහැ.
- **අලුත් නම් lockfile එකේ පේනවා:** ඒ නිසා හැම pull request එකකම ඒකේ වෙනස්කම් බලන්න.

**උදාහරණය**

_@shop packages එන තැන_

```
# .npmrc
@shop:registry=https://npm.example
```

_Words to know:_ Typosquatting, Slopsquatting, Dependency confusion · _Message:_ demo-icng, the look-alike

---

## At the kitchen door · Kitchen දොර ළඟ

### 4. The sealed shopping list · Seal කරපු බඩු list එක

**Watch:** The laptop writes down exactly what it got, and passes the list on (“list: 1.4.2 + seal”). Again, the attacker publishes a bad version (“new: 1.4.3”). The build server still takes 1.4.2 (“seal fits ✓”), and Ana gets a good shop (“the shop ✓”). Next time, a changed file comes as 1.4.2. The build server compares, and stops (“seal broken: stop”).

**බලන්න:** Laptop එක ගත්ත දේ හරියටම ලියලා, list එක ඉස්සරහට දෙනවා (“list: 1.4.2 + seal”). Attacker ආයෙත් නරක version එකක් publish කරනවා (“අලුත්: 1.4.3”). Build server එක තාම ගන්නේ 1.4.2 (“seal එක හරි ✓”), Ana ට හොඳ shop එකක් එනවා (“shop එක ✓”). ඊළඟ පාර, මාරු කරපු file එකක් 1.4.2 විදිහට එනවා. Build server එක බලලා නවතිනවා (“seal කැඩිලා: බැහැ”).

#### Beginner

**In simple words**

Mia writes a very exact list: “Icing, jar number 142, with the red seal.” Now the kitchen takes only that jar. A newer one? Not on the list! And jar 142 with a broken seal? It goes straight back.

**Like in real life**

The lid on a jam jar that goes “pop”. No pop? Then somebody has opened it.

**සරලව කිව්වොත්**

Mia හරිම හරියට list එකක් ලියනවා: “Icing, බෝතල් අංක 142, රතු seal එකත් එක්ක.” දැන් kitchen එක ගන්නේ ඒ බෝතලේ විතරයි. අලුත් එකක්? List එකේ නැහැ! Seal එක කැඩුණ 142? ඒකත් කෙලින්ම ආපහු.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අරිද්දී “ටොක්” ගාන jam බෝතල් මූඩිය වගේ. “ටොක්” ගෑවේ නැද්ද? එහෙනම් කවුරුහරි ඇරලා.

#### Advanced

**How it works**

- **The lockfile (package-lock.json):** the exact version and the hash of every package, including those you never chose. Commit it.
- **On the build server, use npm ci:** it installs exactly that, changes nothing, and stops if package.json says something else.
- **One changed byte, and it stops:** the error is called EINTEGRITY.
- **npm install follows the lockfile too:** but npm update, or npm install demo-icing, fetches the newest version that fits.
- **It says “the same as before”, not “good”:** if the first jar was bad, you’ll get the same bad jar every time.
- **A package’s own lockfile doesn’t count:** only yours does.

**Example**

_One entry in the lockfile_

```json
"node_modules/demo-icing": {
  "version": "1.4.2",
  "integrity": "sha512-MmK+9W…"
}
```

**මෙය වැඩ කරන හැටි**

- **Lockfile එක (package-lock.json):** හැම package එකකම හරියටම version එකයි hash එකයි, ඔයා තෝරපු නැති ඒවාත් එක්ක. ඒක commit කරන්න.
- **Build server එකේ npm ci පාවිච්චි කරන්න:** ඒ දේම install කරනවා, මුකුත් වෙනස් කරන්නේ නැහැ, package.json එකේ වෙන දෙයක් තිබ්බොත් නවතිනවා.
- **එක byte එකක් මාරු වුණත් නවතිනවා:** error එකට කියන්නේ EINTEGRITY.
- **npm install එකත් lockfile එක අහනවා:** හැබැයි npm update, නැත්නම් npm install demo-icing කළොත්, ගැළපෙන අලුත්ම version එක ගන්නවා.
- **ඒකෙන් කියන්නේ “කලින් වගේමයි” කියලා, “හොඳයි” කියලා නෙවෙයි:** පළවෙනි බෝතලේ නරක නම්, හැමදාම එන්නේ ඒ නරක බෝතලේමයි.
- **Package එකක තියෙන lockfile එක ගණන් ගන්නේ නැහැ:** ඔයාගේ එක විතරයි.

**උදාහරණය**

_Lockfile එකේ එක entry එකක්_

```json
"node_modules/demo-icing": {
  "version": "1.4.2",
  "integrity": "sha512-MmK+9W…"
}
```

_Words to know:_ Lockfile, Integrity hash · _Message:_ The lockfile: exact versions and hashes

---

### 5. The keys in the kitchen · Kitchen එකේ යතුරු

**Watch:** This time, the bad version did get onto the list. It runs a program while it’s being installed (“install script runs”). That finds the shop’s key and sends it out (“has the key!”). The team changes the key and two habits (“scripts off, no keys”). The same package comes again, and the old key is worth nothing (“gets nothing”).

**බලන්න:** මේ පාර නරක version එක list එකට ඇවිල්ලා. Install වෙද්දීම ඒක program එකක් run කරනවා (“script එක run වෙනවා”). ඒක shop එකේ key එක හොයාගෙන එළියට යවනවා (“key එක ගත්තා!”). Team එක key එකයි පුරුදු දෙකකුයි මාරු කරනවා (“scripts, keys නැහැ”). ඒ package එකම ආයෙත් එනවා, පරණ key එකෙන් වැඩක් නැහැ (“මුකුත් නැහැ”).

#### Beginner

**In simple words**

The man who brings the icing walks right into the kitchen. Nobody has even opened the jar yet! But on a hook hangs the key to the shop, and, whoops, it’s gone. So Mia gets a new lock, and makes two rules: deliveries stay at the door. And no keys on the hook.

**Like in real life**

When the plumber comes, your piggy bank isn’t standing on the sink.

**සරලව කිව්වොත්**

Icing ගේන මාමා කෙලින්ම kitchen එක ඇතුළට එනවා. තාම කවුරුත් බෝතලේ ඇරලවත් නැහැ! හැබැයි කොක්කේ shop එකේ යතුර එල්ලලා තිබ්බා, අයියෝ, දැන් නැහැ. ඒ නිසා Mia අලුත් lock එකක් දාලා නීති දෙකක් හදනවා: ගේන බඩු දොර ළඟින් තියන්න. කොක්කේ යතුරු එල්ලන්න එපා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Pipe හදන මාමා එද්දී, ඔයාගේ කැටේ sink එක උඩ තියන්නේ නැහැ වගේ.

#### Advanced

**How it works**

- **Packages can run programs while they’re installed:** preinstall, install and postinstall. npm 10 simply lets them, and they can read every environment variable.
- **npm 12 blocks them:** until you allow a package with npm approve-scripts. In older versions, set ignore-scripts=true. Few packages need them: in this app’s project, 1 of 835.
- **That isn’t enough:** the package’s code also runs when the build uses it, or the tests do.
- **So keep the secrets away:** install, build and test without any. Only the last job, which deploys, gets a key: short-lived, and able to do very little.
- **Laptops count as well:** they hold sign-ins, SSH keys and .env files.
- **Shai-Hulud (September 2025) was a worm:** an install script stole sign-ins, and used them to infect the next packages: more than 500 (CISA).
- **If it did run:** assume that every secret there is known. Replace them all.

**Example**

_Scripts off, secrets apart_

```
.npmrc
  ignore-scripts=true

install, build, test: no secrets
deploy: one key
```

**මෙය වැඩ කරන හැටි**

- **Install වෙද්දීම packages වලට programs run කරන්න පුළුවන්:** preinstall, install, postinstall. npm 10 නිකන්ම ඉඩ දෙනවා, ඒවාට හැම environment variable එකක්ම කියවන්න පුළුවන්.
- **npm 12 ඒවා block කරනවා:** ඔයා npm approve-scripts වලින් package එකකට ඉඩ දෙනකම්. පරණ versions වල ignore-scripts=true දාන්න. ඒවා ඕන packages ටිකයි: මේ app එකේ project එකේ 835න් 1යි.
- **ඒක විතරක් මදි:** build එක, tests, package එක පාවිච්චි කරද්දීත් ඒකේ code එක run වෙනවා.
- **ඒ නිසා රහස් ඈතින් තියන්න:** install, build, test කරන්නේ ඒවා නැතුව. Deploy කරන අන්තිම job එකට විතරක් key එකක්: ටික වෙලාවකට, ටික දෙයක් කරන්න විතරක්.
- **Laptops ත් එහෙමයි:** ඒවායේ sign-ins, SSH keys, .env files තියෙනවා.
- **Shai-Hulud (2025 සැප්තැම්බර්) කියන්නේ worm එකක්:** install script එකකින් sign-ins හොරකම් කරලා, ඒවායින් ඊළඟ packages වලටත් ගියා: 500කට වඩා (CISA).
- **Run වුණා නම්:** එතන තිබ්බ හැම රහසක්ම එළියට ගිහින් කියලා හිතන්න. ඔක්කොම මාරු කරන්න.

**උදාහරණය**

_Scripts නැහැ, රහස් වෙනම_

```
.npmrc
  ignore-scripts=true

install, build, test: රහස් නැහැ
deploy: එක key එකයි
```

_Words to know:_ Install script · _Message:_ The shop’s key, on its way out

---

### 6. Not too new, not too old · අලුත් වැඩියි, පරණ වැඩියි

**Watch:** A new version appears (“1.4.3: 1 hour old”). The team doesn’t take it yet (“waits 3 days”). Meanwhile, others notice that it’s bad (“1.4.3: removed”). Then comes other news: the cream they already use has a hole (“demo-cream: hole!”). Now they don’t wait. The fixed cream goes to the build server and to Ana (“fixed ✓”).

**බලන්න:** අලුත් version එකක් එනවා (“1.4.3: පැයක් පරණයි”). Team එක තාම ගන්නේ නැහැ (“දවස් 3ක් ඉන්නවා”). ඒ අතරේ අනිත් අය ඒක නරකයි කියලා දැනගන්නවා (“1.4.3: අයින් කළා”). ඊට පස්සේ තව ආරංචියක්: දැනටමත් පාවිච්චි කරන cream එකේ hole එකක් (“hole: demo-cream”). දැන් එයාලා ඉන්නේ නැහැ. හදපු cream එක build server එකටයි Ana ටයි යනවා (“හැදුවා ✓”).

#### Beginner

**In simple words**

New icing at the market! Mia waits a few days. If it made anybody’s tummy ache, she’d hear about it. But what if somebody calls: “Your old cream has gone bad!”? Then she doesn’t wait. She changes it straight away.

**Like in real life**

Let Dad try the soup first, in case it’s hot. But don’t eat last month’s yoghurt.

**සරලව කිව්වොත්**

Market එකේ අලුත් icing! Mia දවස් කීපයක් ඉන්නවා. කාගෙහරි බඩ රිදුණොත් එයාට ආරංචි වෙනවා. හැබැයි කවුරුහරි call කරලා “ඔයාගේ පරණ cream එක නරක් වෙලා!” කිව්වොත්? එතකොට ඉන්නේ නැහැ. එවෙලේම මාරු කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Soup එක රස්නෙද කියලා මුලින් තාත්තා බලනවා වගේ. හැබැයි ගිය මාසේ yoghurt එක කන්න එපා.

#### Advanced

**How it works**

- **A cooldown:** only take versions that are a few days old. By then, others have often noticed. The bad axios (step 2) was gone after three hours.
- **npm 12 has a setting for it:** min-release-age=3, in days. In npm 10, there’s --before with a date.
- **Check that a setting works:** npm 10 ignores the new one without a word, and installs the bad version.
- **Security fixes skip the queue:** waiting too long is a risk as well, because known holes are tried on everyone. In npm 12, min-release-age-exclude makes an exception.
- **npm audit:** sends your packages’ names and versions to the registry, and lists known holes. It can’t know about a bad release that nobody has noticed, and not every hole it lists affects you.
- **Let a bot suggest updates:** such as Dependabot or Renovate. Tests run, and a person looks.

**Example**

_Only what’s at least 3 days old_

```
# .npmrc, npm 12
min-release-age=3

demo-icing 1.4.3: 1 hour ✗
demo-icing 1.4.2: 1 year ✓
```

**මෙය වැඩ කරන හැටි**

- **Cooldown එකක්:** දවස් කීපයක් පරණ versions විතරක් ගන්න. ඒ වෙද්දී ගොඩක් වෙලාවට අනිත් අය දැනගෙන. නරක axios එක (පියවර 2) පැය තුනකින් අයින් කළා.
- **npm 12 වල ඒකට setting එකක් තියෙනවා:** min-release-age=3, දවස් වලින්. npm 10 වල දිනයක් එක්ක --before තියෙනවා.
- **Setting එක වැඩද කියලා බලන්න:** npm 10 මුකුත් නොකියා අලුත් එක ගණන් ගන්නේ නැහැ, නරක version එකත් install කරනවා.
- **Security fixes වලට පෝලිමක් නැහැ:** වැඩිය හිටියොත් ඒකත් risk එකක්, දන්න holes හැමෝටම try කරන නිසා. npm 12 වල min-release-age-exclude වලින් ඉඩ දෙන්න පුළුවන්.
- **npm audit:** ඔයාගේ packages වල නම්, versions registry එකට යවලා, දන්න holes පෙන්නනවා. කවුරුත් තාම දන්නේ නැති නරක එකක් ඒකටත් පේන්නේ නැහැ, පෙන්නන හැම hole එකක්ම ඔයාට බලපාන්නෙත් නැහැ.
- **Updates කියන්න bot කෙනෙක්ට දෙන්න:** Dependabot, Renovate වගේ. Tests run වෙනවා, මනුස්සයෙක් බලනවා.

**උදාහරණය**

_අඩුම දවස් 3ක් පරණ ඒවා විතරයි_

```
# .npmrc, npm 12
min-release-age=3

demo-icing 1.4.3: පැය 1 ✗
demo-icing 1.4.2: අවුරුදු 1 ✓
```

_Words to know:_ Cooldown, Known vulnerability · _Message:_ News: demo-cream has a hole

---

## Out of the kitchen · Kitchen එකෙන් එළියට

### 7. Who made this? · මේක හැදුවේ කවුද?

**Watch:** The author now publishes in a different way: not by hand, but from a build server of their own (“from my own CI”). The package arrives with a label (“1.5.0 + label”). The shop’s build server checks it (“label fits ✓”). Then the attacker tries with a stolen token, and the registry says no (“stolen token: refused”).

**බලන්න:** Author දැන් publish කරන්නේ වෙන විදිහකට: අතින් නෙවෙයි, එයාගෙම build server එකකින් (“මගේම CI එකෙන්”). Package එක එන්නේ label එකක් එක්ක (“1.5.0 + label”). Shop එකේ build server එක ඒක බලනවා (“label එක හරි ✓”). ඊට පස්සේ attacker හොරකම් කරපු token එකකින් try කරනවා, registry එක බැහැ කියනවා (“හොර token: බැහැ”).

#### Beginner

**In simple words**

The icing cook has an idea. Every jar gets a label that can’t be copied: “Made in my kitchen, from this recipe.” And the old market passes, which anybody could steal? They don’t count any more. The thief comes with one anyway. “Sorry, no.”

**Like in real life**

The stamp on an egg tells you which farm it’s from.

**සරලව කිව්වොත්**

Icing හදන cook ට අදහසක් එනවා. හැම බෝතලේටම copy කරන්න බැරි label එකක්: “මගේ kitchen එකේ, මේ recipe එකෙන් හැදුවා.” ඕනම කෙනෙක්ට හොරකම් කරන්න පුළුවන් වුණ පරණ market passes? දැන් ඒවා වලංගු නැහැ. හොරා එකක් අරන් එනවා. “සමාවෙන්න, බැහැ.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බිත්තරේ මුද්‍රාවෙන් ඒක ආවේ කොයි farm එකෙන්ද කියලා දැනගන්නවා වගේ.

#### Advanced

**How it works**

- **Provenance is a signed statement:** built from this source code, at this commit, by this build system. It’s also written into a public log (npm).
- **Trusted publishing:** the author’s CI shows who it is, with a short-lived token (see the OpenID Connect module). So there’s no long-lived token left to steal. The author has to forbid the old tokens as well (npm).
- **Staged publishing:** a person has to approve each version before it’s public (npm).
- **Check it:** npm audit signatures verifies the registry’s signatures and the provenance.
- **It says where from, not how good (npm):** if the author’s source code or CI was broken into, the bad package gets a genuine label.
- **SLSA has levels for such labels:** 1: there is one, but it’s easy to fake. 2: it’s signed. 3: the build itself is protected, too.

**Example**

_What’s on the label_

```
demo-icing 1.5.0
  source: example.org/demo-icing
  commit: 9c1f…
  built by the author’s CI
  signed ✓
```

**මෙය වැඩ කරන හැටි**

- **Provenance කියන්නේ sign කරපු ප්‍රකාශයක්:** මේ source code එකෙන්, මේ commit එකෙන්, මේ build system එකෙන් හැදුවා කියලා. ඒක public log එකකත් ලියනවා (npm).
- **Trusted publishing:** author ගේ CI එක තමන් කවුද කියලා පෙන්නන්නේ ටික වෙලාවක token එකකින් (OpenID Connect module එක බලන්න). ඒ නිසා හොරකම් කරන්න දිගුකාලීන token එකක් නැහැ. Author පරණ tokens තහනම් කරන්නත් ඕනේ (npm).
- **Staged publishing:** හැම version එකක්ම public වෙන්න කලින් මනුස්සයෙක් approve කරන්න ඕනේ (npm).
- **බලන්න:** npm audit signatures වලින් registry එකේ signatures, provenance දෙකම බලනවා.
- **ඒකෙන් කියන්නේ කොහෙන්ද කියලා, හොඳද කියලා නෙවෙයි (npm):** author ගේ source code එකට, CI එකට කවුරුහරි පැන්නොත්, නරක package එකටත් ඇත්ත label එකක් එනවා.
- **මේ labels වලට SLSA එකේ levels තියෙනවා:** 1: label එකක් තියෙනවා, බොරුවට හදන්න ලේසියි. 2: sign කරලා. 3: build එකත් ආරක්ෂා කරලා.

**උදාහරණය**

_Label එකේ තියෙන දේ_

```
demo-icing 1.5.0
  source: example.org/demo-icing
  commit: 9c1f…
  author ගේ CI එක හැදුවා
  sign කරලා ✓
```

_Words to know:_ Provenance, Trusted publishing · _Message:_ demo-icing 1.5.0, with its label

---

### 8. The list on the box · පෙට්ටියේ තියෙන list එක

**Watch:** The build server builds the shop and writes down everything that’s in it (“list: 3 packages”). Ana gets the shop. Weeks later, there’s news (“demo-sugar: hole!”). The team looks at the lists of all its apps (“in 2 of 20 apps”). They know where to go, and the fixed shop reaches Ana (“fixed ✓”).

**බලන්න:** Build server එක shop එක හදලා, ඒකේ තියෙන ඔක්කොම ලියනවා (“list: packages 3ක්”). Ana ට shop එක එනවා. සති කීපයකට පස්සේ ආරංචියක් (“hole: demo-sugar”). Team එක එයාලගේ apps ඔක්කොගෙම lists බලනවා (“apps 20න් 2ක”). යන්න ඕන තැන දන්නවා, හදපු shop එක Ana ට එනවා (“හැදුවා ✓”).

#### Beginner

**In simple words**

On every cake box, Mia writes what’s inside: icing, cream, sugar. One day, somebody calls: “The sugar is bad!” Mia has baked twenty cakes. Must she taste them all? No! She reads the boxes: it’s in two of them.

**Like in real life**

The ingredients on a packet of biscuits. Someone who can’t eat nuts looks there first.

**සරලව කිව්වොත්**

හැම cake පෙට්ටියකම Mia ඇතුළේ තියෙන දේ ලියනවා: icing, cream, සීනි. දවසක් කවුරුහරි call කරනවා: “සීනි නරකයි!” Mia cakes විස්සක් හදලා. ඔක්කොම කාලා බලන්න ඕනද? නැහැ! පෙට්ටි කියවනවා: දෙකක විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Biscuit packet එකේ ලියලා තියෙන දේවල් වගේ. රටකජු කන්න බැරි කෙනෙක් මුලින්ම බලන්නේ එතන.

#### Advanced

**How it works**

- **An SBOM (software bill of materials) is that list, for machines:** every package with its version. Two common formats are CycloneDX and SPDX.
- **npm can write it:** the command is npm sbom.
- **Make one with every release, and keep it:** the lockfile in the repository has moved on by the time you ask.
- **It answers “are we affected?”:** when a hole was found in Log4j in 2021 (Log4Shell), that was the first thing everyone had to find out.
- **What’s missing:** code that somebody copied by hand, and scripts that the page loads from other sites.
- **A list doesn’t fix anything:** someone has to be responsible, and an urgent release has to be quick.

**Example**

_Part of an SBOM_

```json
"bomFormat": "CycloneDX",
"components": [
  { "name": "demo-sugar",
    "version": "1.0.0" }
]
```

**මෙය වැඩ කරන හැටි**

- **SBOM (software bill of materials) කියන්නේ machines වලට ලියපු ඒ list එක:** හැම package එකක්ම version එකත් එක්ක. ගොඩක් පාවිච්චි කරන formats දෙක CycloneDX, SPDX.
- **npm එකට ඒක ලියන්න පුළුවන්:** command එක npm sbom.
- **හැම release එකකටම එකක් හදලා තියාගන්න:** ඔයා අහන වෙලාව වෙද්දී repository එකේ lockfile එක මාරු වෙලා.
- **“අපිටත් බලපානවද?” කියන එකට උත්තරේ:** 2021 Log4j වල hole එකක් (Log4Shell) හම්බවුණාම, හැමෝටම මුලින්ම දැනගන්න ඕන වුණේ ඒක.
- **ඒකේ නැති දේ:** කවුරුහරි අතින් copy කරපු code, page එක වෙන sites වලින් ගේන scripts.
- **List එකකින් මුකුත් හැදෙන්නේ නැහැ:** ඒක බලාගන්න කෙනෙක් ඕනේ, හදිසි release එකක් ඉක්මනට යවන්නත් පුළුවන් වෙන්න ඕනේ.

**උදාහරණය**

_SBOM එකක කොටසක්_

```json
"bomFormat": "CycloneDX",
"components": [
  { "name": "demo-sugar",
    "version": "1.0.0" }
]
```

_Words to know:_ SBOM · _Message:_ News: demo-sugar has a hole

---

## Scenarios

## Scenario: A script from someone else · වෙන කෙනෙක්ගේ script එකක්

The shop’s page loads a script from another site. Then that site gets a new owner.

Shop එකේ page එක වෙන site එකකින් script එකක් ගේනවා. ඊට පස්සේ ඒ site එකට අලුත් අයිතිකාරයෙක් එනවා.

### 1. The seal in the page · Page එකේ seal එක

**Watch:** The shop’s page also loads a little script directly from another site. That site now belongs to the attacker (“new owner”). They change the script, and Ana’s browser runs it (“changed script runs”). The lockfile never saw it. Then the build server puts a seal into the page (“adds a seal”). The changed script comes again, and the browser refuses (“seal broken: blocked”).

**බලන්න:** Shop එකේ page එක පොඩි script එකක් කෙලින්ම වෙන site එකකින් ගේනවා. දැන් ඒ site එක attacker ගේ (“අලුත් අයිතිකාරයා”). එයා script එක මාරු කරනවා, Ana ගේ browser එක ඒක run කරනවා (“මාරු කරපු script එක”). Lockfile එක ඒක දැක්කෙම නැහැ. ඊට පස්සේ build server එක page එකට seal එකක් දානවා (“seal එකක් දානවා”). මාරු කරපු script එක ආයෙත් එනවා, browser එක බැහැ කියනවා (“seal කැඩිලා: block”).

#### Beginner

**In simple words**

The cake leaves the kitchen, and it’s perfect. But at Ana’s table, a stranger sprinkles something on top! He didn’t come through the kitchen, so nobody checked him. Now Ana has a little card: “Only the sprinkles with this seal.”

**Like in real life**

The sticker on a pizza box. If it’s torn, somebody has looked inside.

**සරලව කිව්වොත්**

Cake එක kitchen එකෙන් යනවා, හරිම හොඳට. හැබැයි Ana ගේ මේසෙදී නාඳුනන කෙනෙක් උඩින් මොනවදෝ ඉහිනවා! එයා ආවේ kitchen එක හරහා නෙවෙයි, ඒ නිසා කවුරුත් බැලුවේ නැහැ. දැන් Ana ළඟ පොඩි card එකක් තියෙනවා: “මේ seal එක තියෙන sprinkles විතරයි.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Pizza පෙට්ටියේ sticker එක වගේ. ඉරිලා නම්, කවුරුහරි ඇරලා බලලා.

#### Advanced

**How it works**

- **The lockfile isn’t enough:** it only covers what npm installs.
- **Subresource Integrity (SRI):** the hash is in the script tag. If the file doesn’t fit, the browser doesn’t run it.
- **It needs crossorigin:** and a server that allows it (CORS). Without that attribute, even the right file from another site is blocked.
- **It only fits files that never change:** every update needs a new hash.
- **The simplest way:** serve the file yourself.
- **It happened to polyfill.io:** in 2024, the site was sold, and its script began to redirect visitors to other sites (Cloudflare).

**Example**

_A script tag with a seal_

```
<script
  src="https://cdn.example/w.js"
  integrity="sha384-Vz8…"
  crossorigin="anonymous">
</script>
```

**මෙය වැඩ කරන හැටි**

- **Lockfile එක මදි:** ඒකෙන් බලන්නේ npm install කරන දේ විතරයි.
- **Subresource Integrity (SRI):** hash එක script tag එකේ. File එක ගැළපෙන්නේ නැත්නම් browser එක run කරන්නේ නැහැ.
- **ඒකට crossorigin ඕනේ:** ඒකට ඉඩ දෙන server එකකුත් ඕනේ (CORS). ඒ attribute එක නැත්නම්, වෙන site එකක හරි file එකත් block වෙනවා.
- **කවදාවත් මාරු නොවෙන files වලට විතරයි:** හැම update එකකටම අලුත් hash එකක් ඕනේ.
- **ලේසිම විදිහ:** file එක ඔයාම serve කරන්න.
- **polyfill.io එකට මේක වුණා:** 2024 site එක වික්කා, ඒකේ script එකෙන් එන අයව වෙන sites වලට යවන්න ගත්තා (Cloudflare).

**උදාහරණය**

_Seal එකක් තියෙන script tag එකක්_

```
<script
  src="https://cdn.example/w.js"
  integrity="sha384-Vz8…"
  crossorigin="anonymous">
</script>
```

_Words to know:_ Subresource Integrity (SRI) · _Message:_ The page, with a seal for the script

---

## Scenario: The borrowed tool · ඉල්ලගත්ත tool එක

The build server uses a tool from someone else. Overnight, its name points to another one.

Build server එක වෙන කෙනෙක්ගේ tool එකක් පාවිච්චි කරනවා. එක රැයකින් ඒ නම වෙන tool එකකට යනවා.

### 1. Yesterday’s tool · ඊයේ tool එක

**Watch:** The build server uses a tool from someone else, under the name “v4” (“tool: v4”). The attacker breaks in there, and hangs the name “v4” on a tool of their own. The next build runs it (“runs another tool”), and the key leaves (“has the key!”). The team changes the key, and names the tool by its fingerprint (“tool: exactly 3f9c”). The attacker’s tool doesn’t get in (“gets nothing”).

**බලන්න:** Build server එක වෙන කෙනෙක්ගේ tool එකක් “v4” කියන නමින් පාවිච්චි කරනවා (“tool: v4”). Attacker එතනට පැනලා, “v4” කියන නම එයාගෙම tool එකකට දානවා. ඊළඟ build එක ඒක run කරනවා (“වෙන tool එකක්”), key එක එළියට යනවා (“key එක ගත්තා!”). Team එක key එක මාරු කරලා, tool එක fingerprint එකෙන් කියනවා (“tool: 3f9c විතරයි”). Attacker ගේ tool එකට ඇතුළට එන්න බැහැ (“මුකුත් නැහැ”).

#### Beginner

**In simple words**

Every day, Mia borrows the mixer with the sticker “4”. At night, the thief peels the sticker off and puts it on his mixer. So Mia now looks at the number that’s scratched into the metal. That one can’t be peeled off.

**Like in real life**

At the cloakroom, they go by the number on your ticket, not by “the blue coat”.

**සරලව කිව්වොත්**

හැමදාම Mia “4” sticker එක තියෙන mixer එක ඉල්ලගන්නවා. රෑට හොරා sticker එක ගලවලා එයාගේ mixer එකේ අලවනවා. ඒ නිසා Mia දැන් බලන්නේ යකඩේ කොටලා තියෙන අංකේ. ඒක ගලවන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bags තියන තැනකින් ඔයාගේ bag එක දෙන්නේ “නිල් පාට එක” කියලා නෙවෙයි, ticket එකේ අංකෙන් වගේ.

#### Advanced

**How it works**

- **A tag can be moved:** in GitHub Actions, example/tool@v4 is a tag. Whoever gets into that repository can point it at other code (GitHub).
- **A full commit hash can’t:** it always means the same code.
- **Even better, a lockfile for workflows:** GitHub now has one. It also covers the tools that your tools use (GitHub).
- **Few rights:** give the job’s token only what it needs: contents: read, for example.
- **Not the whole answer:** a fixed hash doesn’t help if that tool itself downloads something new.
- **It happened to tj-actions/changed-files:** in March 2025, this popular action was altered and revealed secrets (CISA).

**Example**

_In the workflow file_

```
permissions:
  contents: read

✗ uses: example/tool@v4
✓ uses: example/tool@3f9c…
```

**මෙය වැඩ කරන හැටි**

- **Tag එකක් මාරු කරන්න පුළුවන්:** GitHub Actions වල example/tool@v4 කියන්නේ tag එකක්. ඒ repository එකට පනින කෙනෙක්ට ඒක වෙන code එකකට හරවන්න පුළුවන් (GitHub).
- **සම්පූර්ණ commit hash එකක් බැහැ:** ඒකෙන් හැමදාම කියන්නේ එකම code එක.
- **ඊටත් හොඳයි, workflows වලට lockfile එකක්:** GitHub එකේ දැන් ඒක තියෙනවා. ඔයාගේ tools පාවිච්චි කරන tools ත් ඒකට අහු වෙනවා (GitHub).
- **අවසර ටිකයි:** job එකේ token එකට ඕන දේ විතරක් දෙන්න: contents: read වගේ.
- **සම්පූර්ණ විසඳුම නෙවෙයි:** ඒ tool එකම අලුත් දෙයක් download කරනවා නම් hash එකෙන් වැඩක් නැහැ.
- **tj-actions/changed-files එකට මේක වුණා:** 2025 මාර්තු වල, ගොඩක් අය පාවිච්චි කරන මේ action එක මාරු කරලා රහස් එළියට ගියා (CISA).

**උදාහරණය**

_Workflow file එකේ_

```
permissions:
  contents: read

✗ uses: example/tool@v4
✓ uses: example/tool@3f9c…
```

_Words to know:_ Pinning · _Message:_ The name v4, now on another tool

---

## Parts of the scene

### Package author (author)

|                   | English                                                                                                                                                                                                                                      | සිංහල                                                                                                                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Maintainer                                                                                                                                                                                                                                   | Maintainer                                                                                                                                                                                                                       |
| Simple summary    | The cook who makes the icing.                                                                                                                                                                                                                | Icing හදන cook.                                                                                                                                                                                                                  |
| Like in real life | Like a baker whose name is on the jar.                                                                                                                                                                                                       | බෝතලේ තමන්ගේ නම තියෙන baker කෙනෙක් වගේ.                                                                                                                                                                                             |
| What it does      | Makes the icing; Brings it to the market; Keeps the apron safe                                                                                                                                                                               | Icing හදනවා; Market එකට ගේනවා; Apron එක පරිස්සම් කරනවා                                                                                                                                                                              |
| Talks to          | Package registry                                                                                                                                                                                                                             | Package registry                                                                                                                                                                                                                 |
| Technical summary | Maintains a package. Whoever controls this account decides what others install.                                                                                                                                                              | Package එකක් බලාගන්නවා. අනිත් අය install කරන දේ තීරණය කරන්නේ මේ account එක තියෙන කෙනා.                                                                                                                                                  |
| How it works      | The author changes the source code and publishes a new version. With a token or by hand, a stolen sign-in is enough to do the same. With trusted publishing, the version is built and published by the author’s CI, and gets a signed label. | Author source code එක වෙනස් කරලා අලුත් version එකක් publish කරනවා. Token එකකින් හෝ අතින් නම්, හොරකම් කරපු sign-in එකකින් වෙන කෙනෙක්ටත් ඒක පුළුවන්. Trusted publishing වලදී version එක හදලා publish කරන්නේ author ගේ CI එක, sign කරපු label එකකුත් එනවා. |
| Responsibilities  | Protect the account; Publish from CI; Forbid old tokens; Fix holes quickly                                                                                                                                                                   | Account එක ආරක්ෂා කරනවා; CI එකෙන් publish කරනවා; පරණ tokens තහනම් කරනවා; Holes ඉක්මනට හදනවා                                                                                                                                          |
| Inputs            | Source code; Reports about holes                                                                                                                                                                                                             | Source code; Holes ගැන reports                                                                                                                                                                                                   |
| Outputs           | New versions                                                                                                                                                                                                                                 | අලුත් versions                                                                                                                                                                                                                     |
| Examples          | account stolen; from my own CI                                                                                                                                                                                                               | account එක ගියා!; මගේම CI එකෙන්                                                                                                                                                                                                    |
| Advantages        | Saves thousands of others the work                                                                                                                                                                                                           | දහස් ගාණකට වැඩේ ඉතිරි කරනවා                                                                                                                                                                                                         |
| Limitations       | Often one person, in their free time                                                                                                                                                                                                         | ගොඩක් වෙලාවට එක්කෙනයි, නිවාඩු වෙලාවට කරන්නේ                                                                                                                                                                                            |
| Technologies      | npm account, Security key, GitHub Actions                                                                                                                                                                                                    |                                                                                                                                                                                                                                  |

### Package registry (registry)

|                   | English                                                                                                                                                                                                  | සිංහල                                                                                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Registry (npm)                                                                                                                                                                                           | Registry (npm)                                                                                                                                                                                         |
| Simple summary    | The market, with every jar from every cook.                                                                                                                                                              | හැම cook කෙනෙක්ගෙම හැම බෝතලයක්ම තියෙන market එක.                                                                                                                                                          |
| Like in real life | Like a huge shelf where anyone may put something.                                                                                                                                                        | ඕනම කෙනෙක්ට මොනවාහරි තියන්න පුළුවන් ලොකු රාක්කයක් වගේ.                                                                                                                                                           |
| What it does      | Keeps all the jars; Hands them out; Takes bad ones away                                                                                                                                                  | බෝතල් ඔක්කොම තියාගන්නවා; ඒවා දෙනවා; නරක ඒවා අයින් කරනවා                                                                                                                                                      |
| Talks to          | Package author; Developer’s laptop; Build server; Attacker                                                                                                                                               | Package author; Developer’s laptop; Build server; Attacker                                                                                                                                             |
| Technical summary | Stores all versions, and serves them with their hashes. It doesn’t promise that they’re harmless.                                                                                                        | Versions ඔක්කොම තියාගෙන, hashes එක්ක දෙනවා. ඒවා හොඳයි කියලා පොරොන්දු වෙන්නේ නැහැ.                                                                                                                              |
| How it works      | Anyone can publish a package under a free name. The registry keeps each version and its hash, and signs it. It looks for malware and removes what’s reported, but a bad version can be online for hours. | නිදහස් නමක් යටතේ ඕනම කෙනෙක්ට package එකක් publish කරන්න පුළුවන්. Registry එක හැම version එකක්ම hash එකත් එක්ක තියාගෙන sign කරනවා. Malware හොයනවා, කියන ඒවා අයින් කරනවා, ඒත් නරක version එකක් පැය ගාණක් online තියෙන්න පුළුවන්. |
| Responsibilities  | Serve each version unchanged; Check who publishes; Remove malware; Spread news about holes                                                                                                               | හැම version එකක්ම මාරු නොකර දෙනවා; Publish කරන්නේ කවුද බලනවා; Malware අයින් කරනවා; Holes ගැන ආරංචි දෙනවා                                                                                                      |
| Inputs            | New versions from authors                                                                                                                                                                                | Authors ලගේ අලුත් versions                                                                                                                                                                               |
| Outputs           | Packages, hashes and signatures; Lists of known holes                                                                                                                                                    | Packages, hashes, signatures; දන්න holes list                                                                                                                                                           |
| Examples          | new: 1.4.3; 1.4.3: removed                                                                                                                                                                               | අලුත්: 1.4.3; 1.4.3: අයින් කළා                                                                                                                                                                             |
| Advantages        | One place for almost everything                                                                                                                                                                          | හැමදේම වගේ එක තැනක                                                                                                                                                                                     |
| Limitations       | Nobody checks each version before it’s public                                                                                                                                                            | Public වෙන්න කලින් කවුරුත් හැම version එකක්ම බලන්නේ නැහැ                                                                                                                                                       |
| Technologies      | npm, GitHub Packages, Verdaccio                                                                                                                                                                          |                                                                                                                                                                                                        |

### Developer’s laptop (laptop)

|                   | English                                                                                                                                                                                                     | සිංහල                                                                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Computer                                                                                                                                                                                                    | Computer                                                                                                                                                                   |
| Simple summary    | Mia, who writes the shopping list.                                                                                                                                                                          | බඩු list එක ලියන Mia.                                                                                                                                                        |
| Like in real life | Like someone who reads every label first.                                                                                                                                                                   | මුලින්ම හැම label එකක්ම කියවන කෙනෙක් වගේ.                                                                                                                                        |
| What it does      | Picks the ingredients; Writes the exact list; Listens to the news                                                                                                                                           | ඕන දේවල් තෝරනවා; හරියටම list එක ලියනවා; ආරංචි අහනවා                                                                                                                            |
| Talks to          | Package registry; Build server                                                                                                                                                                              | Package registry; Build server                                                                                                                                             |
| Technical summary | Where packages are chosen and updated, and where the lockfile comes from. Holds valuable sign-ins.                                                                                                          | Packages තෝරන, update කරන, lockfile එක හැදෙන තැන. වටින sign-ins තියෙනවා.                                                                                                     |
| How it works      | npm install or npm update fetches packages and writes the lockfile. The changes go through a pull request, where somebody looks at them. Install scripts can run here too, next to SSH keys and .env files. | npm install, npm update වලින් packages අරන් lockfile එක ලියනවා. වෙනස්කම් pull request එකකින් යනවා, එතන කවුරුහරි බලනවා. Install scripts මෙතනත් run වෙන්න පුළුවන්, SSH keys, .env files ළඟම. |
| Responsibilities  | Choose packages with care; Review lockfile changes; Wait with new versions; Hurry with security fixes                                                                                                       | පරිස්සමට packages තෝරනවා; Lockfile එකේ වෙනස්කම් බලනවා; අලුත් versions වලට ටිකක් ඉන්නවා; Security fixes ඉක්මනට ගන්නවා                                                                  |
| Inputs            | Packages; News about holes                                                                                                                                                                                  | Packages; Holes ගැන ආරංචි                                                                                                                                                   |
| Outputs           | package.json and the lockfile                                                                                                                                                                               | package.json, lockfile                                                                                                                                                     |
| Examples          | list: 1.4.2 + seal; waits 3 days                                                                                                                                                                            | list: 1.4.2 + seal; දවස් 3ක් ඉන්නවා                                                                                                                                           |
| Advantages        | A person can still ask: do we need this?                                                                                                                                                                    | මනුස්සයෙක්ට තාම අහන්න පුළුවන්: මේක ඕනද?                                                                                                                                           |
| Limitations       | Full of secrets, so it’s worth attacking                                                                                                                                                                    | රහස් ගොඩයි, ඒ නිසා attack කරන්න වටින තැනක්                                                                                                                                       |
| Technologies      | npm, pnpm, Yarn, Renovate                                                                                                                                                                                   |                                                                                                                                                                            |

### Build server (build)

|                   | English                                                                                                                                                                 | සිංහල                                                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | CI                                                                                                                                                                      | CI                                                                                                                                       |
| Simple summary    | The kitchen where the cake is baked.                                                                                                                                    | Cake එක හදන kitchen එක.                                                                                                                  |
| Like in real life | Like a kitchen with a doorman.                                                                                                                                          | දොර ළඟ මුරකාරයෙක් ඉන්න kitchen එකක් වගේ.                                                                                                     |
| What it does      | Checks the seals; Bakes the cake; Writes the list on the box                                                                                                            | Seals බලනවා; Cake එක හදනවා; පෙට්ටියේ list එක ලියනවා                                                                                         |
| Talks to          | Package registry; Developer’s laptop; Ana’s browser                                                                                                                     | Package registry; Developer’s laptop; Ana’s browser                                                                                      |
| Technical summary | Installs the packages, builds, tests and deploys. Runs other people’s code, so it needs as few secrets as possible.                                                     | Packages install කරලා, build, test, deploy කරනවා. අනිත් අයගේ code run කරන නිසා රහස් පුළුවන් තරම් අඩුවෙන් ඕනේ.                                      |
| How it works      | For each change, it starts fresh, runs npm ci, builds and tests. A separate job with a short-lived key deploys the result. It can also check labels, and write an SBOM. | හැම වෙනසකටම අලුතින් පටන් අරන්, npm ci, build, test කරනවා. ටික වෙලාවක key එකක් තියෙන වෙනම job එකක් deploy කරනවා. Labels බලන්න, SBOM එකක් ලියන්නත් පුළුවන්. |
| Responsibilities  | Install exactly what’s in the lockfile; Keep secrets in the last job; Pin the tools it uses; Keep an SBOM for each release                                              | Lockfile එකේ තියෙන දේම install කරනවා; රහස් අන්තිම job එකේ විතරයි; පාවිච්චි කරන tools pin කරනවා; හැම release එකකටම SBOM එකක් තියාගන්නවා               |
| Inputs            | package.json and the lockfile; Packages; Tools from others                                                                                                              | package.json, lockfile; Packages; අනිත් අයගේ tools                                                                                         |
| Outputs           | The finished shop; An SBOM                                                                                                                                              | හදපු shop එක; SBOM එකක්                                                                                                                    |
| Examples          | seal fits ✓; scripts off, no keys                                                                                                                                       | seal එක හරි ✓; scripts, keys නැහැ                                                                                                         |
| Advantages        | Every build goes through the same checks                                                                                                                                | හැම build එකකටම එකම checks                                                                                                               |
| Limitations       | Whoever gets in here reaches every customer                                                                                                                             | මෙතනට පනින කෙනෙක්ට හැම customer කෙනෙක් ළඟටම යන්න පුළුවන්                                                                                        |
| Technologies      | GitHub Actions, GitLab CI, Jenkins                                                                                                                                      |                                                                                                                                          |

### Ana’s browser (browser)

|                   | English                                                                                                                                                                  | සිංහල                                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                  | Browser                                                                                                                                                           |
| Simple summary    | Ana, who eats the cake.                                                                                                                                                  | Cake එක කන Ana.                                                                                                                                                   |
| Like in real life | Like a guest who trusts the baker.                                                                                                                                       | Baker ව විශ්වාස කරන අමුත්තෙක් වගේ.                                                                                                                                     |
| What it does      | Gets the finished cake; Looks at the seal on the sprinkles                                                                                                               | හදපු cake එක ගන්නවා; Sprinkles වල seal එක බලනවා                                                                                                                     |
| Talks to          | Build server; Attacker                                                                                                                                                   | Build server; Attacker                                                                                                                                            |
| Technical summary | Runs everything that was built in, with the shop’s rights.                                                                                                               | Build එකේ තියෙන ඔක්කොම run කරනවා, shop එකේ අවසර එක්ක.                                                                                                                |
| How it works      | It can’t tell the shop’s own code from a package’s code: both are in the same files. It can only compare a script with a hash (SRI), and limit where data is sent (CSP). | Shop එකේ code එකයි package එකක code එකයි වෙන් කරලා අඳුරන්න බැහැ: දෙකම එකම files වල. Script එකක් hash එකකට ගැළපෙනවද බලන්නයි (SRI), data යවන තැන් සීමා කරන්නයි (CSP) විතරයි පුළුවන්. |
| Responsibilities  | Run the page; Check hashes, if there are any                                                                                                                             | Page එක run කරනවා; Hashes තියෙනවා නම් බලනවා                                                                                                                         |
| Inputs            | The shop’s files; Scripts from other sites                                                                                                                               | Shop එකේ files; වෙන sites වල scripts                                                                                                                              |
| Outputs           | What Ana sees and does                                                                                                                                                   | Ana දකින, කරන දේ                                                                                                                                                   |
| Examples          | bad code inside; seal broken: blocked                                                                                                                                    | ඇතුළේ නරක code; seal කැඩිලා: block                                                                                                                                  |
| Advantages        | Gets a fix with the next visit                                                                                                                                           | ඊළඟ visit එකේදීම fix එක එනවා                                                                                                                                       |
| Limitations       | Trusts whatever the shop delivers                                                                                                                                        | Shop එක දෙන ඕනම දෙයක් විශ්වාස කරනවා                                                                                                                                  |
| Technologies      | Chrome, Edge, Firefox, Safari                                                                                                                                            |                                                                                                                                                                   |

### Attacker (attacker)

|                   | English                                                                                                                                                                                           | සිංහල                                                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Somebody outside                                                                                                                                                                                  | එළියේ ඉන්න කෙනෙක්                                                                                                                                                                                          |
| Simple summary    | The thief who wants to spoil the cake.                                                                                                                                                            | Cake එක නරක් කරන්න බලන හොරා.                                                                                                                                                                              |
| Like in real life | Like a wolf in grandma’s nightgown.                                                                                                                                                               | ආච්චිගේ ඇඳුම ඇඳගත්ත වෘකයා වගේ.                                                                                                                                                                              |
| What it does      | Dresses up as the cook; Paints similar labels; Looks for keys                                                                                                                                     | Cook වගේ අඳිනවා; එක වගේ labels අඳිනවා; යතුරු හොයනවා                                                                                                                                                         |
| Talks to          | Package registry; Build server; Ana’s browser                                                                                                                                                     | Package registry; Build server; Ana’s browser                                                                                                                                                           |
| Technical summary | Doesn’t attack the shop itself, but something it trusts.                                                                                                                                          | Attack කරන්නේ shop එකට නෙවෙයි, shop එක විශ්වාස කරන දේකට.                                                                                                                                                    |
| How it works      | One package is used by thousands of apps, so one stolen account reaches all of them. They take over accounts, register similar names, change tools and scripts, and use stolen sign-ins to go on. | එක package එකක් apps දහස් ගාණක් පාවිච්චි කරනවා, ඒ නිසා හොරකම් කරපු එක account එකකින් ඒ ඔක්කොටම යන්න පුළුවන්. Accounts අල්ලගන්නවා, එක වගේ නම් register කරනවා, tools, scripts මාරු කරනවා, හොරකම් කරපු sign-ins වලින් ඉස්සරහට යනවා. |
| Responsibilities  | None: they don’t belong to the shop                                                                                                                                                               | මුකුත් නැහැ: මෙයා shop එකේ නෙවෙයි                                                                                                                                                                           |
| Inputs            | Stolen sign-ins; Free names and sites                                                                                                                                                             | හොරකම් කරපු sign-ins; නිදහස් නම්, sites                                                                                                                                                                      |
| Outputs           | Bad versions; Changed tools and scripts                                                                                                                                                           | නරක versions; මාරු කරපු tools, scripts                                                                                                                                                                    |
| Examples          | new owner; has the key!                                                                                                                                                                           | අලුත් අයිතිකාරයා; key එක ගත්තා!                                                                                                                                                                              |
| Advantages        | One weak spot is enough                                                                                                                                                                           | එක දුර්වල තැනක් ඇති                                                                                                                                                                                         |
| Limitations       | Often noticed within hours or days, so they’re in a hurry                                                                                                                                         | ගොඩක් වෙලාවට පැය, දවස් කීපයකින් අහුවෙනවා, ඒ නිසා හදිසියි                                                                                                                                                          |
| Technologies      | Any computer                                                                                                                                                                                      |                                                                                                                                                                                                         |

## Words to know

| Term                        | English                                                                    | සිංහල                                                                         |
| --------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Supply chain                | Everything your software is made from and with, and everyone behind it.    | ඔයාගේ software එක හැදිලා තියෙන ඔක්කොම දේවල්, ඒ හැමදේම පිටිපස්සේ ඉන්න අය.             |
| Transitive dependency       | A package that you didn’t choose, but one of your packages needs.          | ඔයා තෝරපු නැති, ඒත් ඔයාගේ package එකකට ඕන package එකක්.                          |
| Version range               | Which versions of a package are fine, such as ^1.4.0.                      | Package එකක කොයි versions ද හොඳ කියලා, ^1.4.0 වගේ.                             |
| Typosquatting               | Publishing something bad under a name that people might mistype.           | වැරදිලා type වෙන්න පුළුවන් නමකින් නරක දෙයක් publish කරන එක.                          |
| Slopsquatting               | Publishing something bad under a name that an AI assistant made up.        | AI assistant කෙනෙක් හිතලා කියපු නමකින් නරක දෙයක් publish කරන එක.                    |
| Dependency confusion        | A public package is installed instead of a private one with the same name. | Private package එකක් වෙනුවට ඒ නමම තියෙන public එකක් install වෙන එක.              |
| Lockfile                    | A list of the exact version and hash of every installed package.           | Install කරපු හැම package එකකම හරියටම version එකයි hash එකයි තියෙන list එක.        |
| Integrity hash              | A file’s fingerprint. If the file changes, the fingerprint doesn’t fit.    | File එකක fingerprint එක. File එක මාරු වුණොත් ඒක ගැළපෙන්නේ නැහැ.                  |
| Install script              | A program that a package runs while it’s being installed.                  | Package එකක් install වෙද්දී run කරන program එකක්.                                |
| Cooldown                    | Waiting a few days before you install a new version.                       | අලුත් version එකක් install කරන්න කලින් දවස් කීපයක් ඉන්න එක.                            |
| Known vulnerability         | A security hole that’s already public, often with a fix.                   | දැනටමත් හැමෝම දන්න security hole එකක්, ගොඩක් වෙලාවට fix එකකුත් එක්ක.                |
| Provenance                  | A signed statement of where and from what a package was built.             | Package එක හැදුවේ කොහෙද, මොකෙන්ද කියලා sign කරපු ප්‍රකාශයක්.                       |
| Trusted publishing          | A package is published by its author’s CI, without a long-lived token.     | දිගුකාලීන token එකක් නැතුව, author ගේ CI එකම package එක publish කරන එක.           |
| SBOM                        | Software bill of materials: the list of everything that’s in an app.       | Software bill of materials: app එකක තියෙන ඔක්කොම දේවල් list එක.                 |
| Subresource Integrity (SRI) | A hash in the script tag, so the browser runs the file only if it fits.    | Script tag එකේ තියෙන hash එකක්, ගැළපෙනවා නම් විතරයි browser එක file එක run කරන්නේ. |
| Pinning                     | Naming one exact version, so that nothing else can take its place.         | හරියටම එක version එකක් කියන එක, වෙන මුකුත් ඒ වෙනුවට එන්න බැරි වෙන්න.                   |

## Message captions

| Message         | English                                        | සිංහල                                         |
| --------------- | ---------------------------------------------- | -------------------------------------------- |
| ask-icing       | GET demo-icing                                 | demo-icing GET කරනවා                         |
| pkg-icing       | demo-icing 1.4.2                               | demo-icing 1.4.2                             |
| pkg-cream       | demo-cream 2.1.0                               | demo-cream 2.1.0                             |
| pkg-sugar       | demo-sugar 1.0.0                               | demo-sugar 1.0.0                             |
| recipe          | The recipe: what the shop needs                | Recipe එක: shop එකට ඕන දේ                    |
| page            | The shop’s page                                | Shop එකේ page එක                             |
| pkg-bad         | demo-icing 1.4.3, with bad code in it          | නරක code එකක් තියෙන demo-icing 1.4.3           |
| ask-range       | The newest demo-icing from 1.4.0 on            | 1.4.0 ඉඳන් අලුත්ම demo-icing එක                 |
| page-bad        | The shop’s page, with bad code in it           | නරක code එකක් තියෙන shop page එක               |
| pkg-lookalike   | demo-icng, the look-alike                      | එක වගේ පේන demo-icng                         |
| ask-lookalike   | GET demo-icng, mistyped                        | වැරදිලා demo-icng GET කරනවා                   |
| lockfile        | The lockfile: exact versions and hashes        | Lockfile එක: හරියටම versions, hashes          |
| ask-exact       | GET exactly demo-icing 1.4.2                   | හරියටම demo-icing 1.4.2 GET කරනවා             |
| pkg-changed     | demo-icing 1.4.2, but with another hash        | demo-icing 1.4.2, හැබැයි වෙන hash එකක්         |
| ask-bad         | GET demo-icing 1.4.3, because it’s on the list | List එකේ තියෙන නිසා demo-icing 1.4.3 GET කරනවා |
| secret          | The shop’s key, on its way out                 | එළියට යන shop එකේ key එක                      |
| old-key         | The attacker tries the old key                 | Attacker පරණ key එක try කරනවා                |
| key-refused     | 401: this key doesn’t work any more            | 401: මේ key එක දැන් වැඩ නැහැ                  |
| advisory-cream  | News: demo-cream has a hole                    | ආරංචියක්: demo-cream එකේ hole එකක්              |
| ask-cream       | GET the fixed demo-cream                       | හදපු demo-cream එක GET කරනවා                  |
| pkg-cream-fixed | demo-cream 2.1.1, fixed                        | හදපු demo-cream 2.1.1                         |
| lockfile-new    | The updated lockfile                           | අලුත් කරපු lockfile එක                          |
| pkg-labelled    | demo-icing 1.5.0, with its label               | demo-icing 1.5.0, label එකත් එක්ක              |
| ask-labelled    | GET demo-icing 1.5.0                           | demo-icing 1.5.0 GET කරනවා                   |
| token-publish   | A bad version, with a stolen token             | හොරකම් කරපු token එකකින් නරක version එකක්         |
| publish-refused | 403: tokens aren’t allowed here                | 403: මෙතන tokens බැහැ                        |
| advisory-sugar  | News: demo-sugar has a hole                    | ආරංචියක්: demo-sugar එකේ hole එකක්              |
| ask-sugar       | GET the fixed demo-sugar                       | හදපු demo-sugar එක GET කරනවා                  |
| pkg-sugar-fixed | demo-sugar 1.0.1, fixed                        | හදපු demo-sugar 1.0.1                         |
| page-script     | The page, with a script from another site      | වෙන site එකක script එකක් තියෙන page එක         |
| ask-script      | GET the script                                 | Script එක GET කරනවා                          |
| script-changed  | The script, changed                            | මාරු කරපු script එක                            |
| page-seal       | The page, with a seal for the script           | Script එකට seal එකක් තියෙන page එක             |
| tool-moved      | The name v4, now on another tool               | v4 කියන නම, දැන් වෙන tool එකක                  |
| tool-refused    | Only the tool with this fingerprint            | මේ fingerprint එක තියෙන tool එක විතරයි          |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English               | සිංහල                |
| -------------- | --------------------- | ------------------- |
| asks-1         | asks for 1            | 1ක් ඉල්ලනවා           |
| gets-3         | gets 3                | 3ක් ආවා              |
| shop-ok        | the shop ✓            | shop එක ✓           |
| account-stolen | account stolen        | account එක ගියා!     |
| new-143        | new: 1.4.3            | අලුත්: 1.4.3          |
| takes-143      | takes 1.4.3           | 1.4.3 ගන්නවා         |
| bad-inside     | bad code inside       | ඇතුළේ නරක code       |
| new-icng       | new: demo-icng        | අලුත්: demo-icng      |
| mistyped       | npm i demo-icng       | npm i demo-icng     |
| wrong-package  | wrong package!        | වැරදි package එක!    |
| name-checked   | name checked ✓        | නම බැලුවා ✓          |
| list-seal      | list: 1.4.2 + seal    | list: 1.4.2 + seal  |
| seal-fits      | seal fits ✓           | seal එක හරි ✓        |
| seal-broken    | seal broken: stop     | seal කැඩිලා: බැහැ    |
| script-runs    | install script runs   | script එක run වෙනවා |
| has-key        | has the key!          | key එක ගත්තා!        |
| scripts-off    | scripts off, no keys  | scripts, keys නැහැ  |
| gets-nothing   | gets nothing          | මුකුත් නැහැ            |
| hour-old       | 1.4.3: 1 hour old     | 1.4.3: පැයක් පරණයි    |
| waits          | waits 3 days          | දවස් 3ක් ඉන්නවා        |
| removed        | 1.4.3: removed        | 1.4.3: අයින් කළා      |
| hole-cream     | demo-cream: hole!     | hole: demo-cream    |
| fixed          | fixed ✓               | හැදුවා ✓             |
| own-ci         | from my own CI        | මගේම CI එකෙන්        |
| label          | 1.5.0 + label         | 1.5.0 + label       |
| label-fits     | label fits ✓          | label එක හරි ✓       |
| token-refused  | stolen token: refused | හොර token: බැහැ     |
| list-3         | list: 3 packages      | list: packages 3ක්   |
| hole-sugar     | demo-sugar: hole!     | hole: demo-sugar    |
| two-of-20      | in 2 of 20 apps       | apps 20න් 2ක         |
| new-owner      | new owner             | අලුත් අයිතිකාරයා        |
| changed-runs   | changed script runs   | මාරු කරපු script එක   |
| adds-seal      | adds a seal           | seal එකක් දානවා      |
| seal-blocked   | seal broken: blocked  | seal කැඩිලා: block   |
| tool-v4        | tool: v4              | tool: v4            |
| other-tool     | runs another tool     | වෙන tool එකක්        |
| tool-exact     | tool: exactly 3f9c    | tool: 3f9c විතරයි     |
