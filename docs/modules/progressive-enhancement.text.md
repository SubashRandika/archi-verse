# Progressive Enhancement module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/progressive-enhancement/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [progressive-enhancement.md](progressive-enhancement.md).

---

## Main path

## Bake the cake · මුලින්ම cake එක

### 1. Only candles · Candles විතරයි

**Watch:** Kai’s phone asks for the kettle’s page. The HTML comes at once, but it’s empty (“nothing in it yet”). The script draws everything (“I’ll draw the page”), and Kai sees the kettle (“kettle ✓”). Then Kai tries the old tablet, in the garden, where the connection’s bad. The same empty HTML comes, but the script doesn’t (“lost on the way ✗”). So there’s nothing to see at all (“blank page ✗”).

**බලන්න:** Kai ගේ phone එක kettle එකේ page එක ඉල්ලනවා. HTML එක එකපාරම එනවා, ඒත් ඒක හිස් (“තාම මුකුත් නැහැ”). හැම දෙයක්ම අඳින්නේ script එක (“page එක මම අඳින්නම්”), Kai ට kettle එක පේනවා (“kettle එක ✓”). ඊට පස්සේ Kai වත්තට ගිහින් පරණ tablet එකෙන් බලනවා. එතන connection එක හොඳ නැහැ. අර හිස් HTML එකම එනවා, ඒත් script එක එන්නේ නැහැ (“එන අතරේ නැති වුණා ✗”). ඉතින් බලන්න කිසිම දෙයක් නැහැ (“හිස් page එකක් ✗”).

#### Beginner

**In simple words**

It’s a birthday! Somebody brings candles. Pretty ones! But where’s the cake? “Oh,” they say, “the cake comes out of the candles.” And today the candles won’t light. So nobody gets anything.

**Like in real life**

A book that you can only read with a special lamp. No lamp, no story.

**සරලව කිව්වොත්**

අද උපන්දිනයක්! කවුරුහරි candles ගේනවා. හරිම ලස්සනයි! ඒත් cake එක කෝ? “ආ,” ඒ අය කියනවා, “cake එක එන්නේ candles ඇතුළෙන්.” අද candles පත්තු වෙන්නේ නැහැ. ඉතින් කාටවත් මුකුත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

විශේෂ lamp එකකින් විතරක් කියවන්න පුළුවන් පොතක්. Lamp එක නැත්නම් කතාවත් නැහැ.

#### Advanced

**How it works**

- **Progressive enhancement:** give everybody the content and the things that matter most, and add the best experience for browsers that can run it (MDN).
- **An empty page has one single hope.** With its script blocked, the test page stayed blank. The same page with real HTML showed everything (tried out).
- **Hardly anybody switches JavaScript off.** Scripts go missing for other reasons: a bad connection, a company’s firewall, a browser extension, or a bug (GOV.UK).
- **A count from 2013:** about 1.1 % of the visits to a UK government site had no working JavaScript, and only 0.2 % because it was off or not supported (GDS blog).
- **It’s an order of work,** and not a list of old browsers: first the content, then the looks, then the extras (general).

**Example**

_An empty page, and a real one_

```
<!-- only candles -->
<div id="root"></div>
<script src="/app.js"></script>

<!-- a cake -->
<h1>Kettle</h1>
<p>30 euros</p>
<a href="/reviews">Reviews</a>
<script defer src="/app.js"></script>
```

**මෙය වැඩ කරන හැටි**

- **Progressive enhancement කියන්නේ මේකටයි:** අන්තර්ගතයයි වැදගත්ම දේවලුයි හැමෝටම දෙනවා. හොඳම අත්දැකීම එකතු කරන්නේ ඒක දුවවන්න පුළුවන් browsers වලට (MDN).
- **හිස් page එකකට තියෙන්නේ එක බලාපොරොත්තුවයි:** Script එක block කළාම, test page එක හිස්වම තිබ්බා. ඇත්ත HTML තියෙන එකේ හැම දෙයක්ම පෙනුණා (try කරලා බැලුවා).
- **JavaScript ඕනකමින් off කරන අය හරිම අඩුයි:** Scripts නැති වෙන්නේ වෙන හේතු වලට: නරක connection එකක්, company එකක firewall එකක්, browser extension එකක්, නැත්නම් bug එකක් (GOV.UK).
- **2013 දී ගණන් කරපු එකක්:** UK රජයේ site එකකට ආපු visits වලින් 1.1 % කට විතර වැඩ කරන JavaScript තිබ්බේ නැහැ. Off කරලා හරි, support නැතුව හරි තිබ්බේ 0.2 % ක විතරයි (GDS blog).
- **මේක වැඩ කරන පිළිවෙළක්, පරණ browsers list එකක් නෙවෙයි:** මුලින් අන්තර්ගතය, ඊළඟට පෙනුම, ඊටත් පස්සේ අමතර දේවල් (general).

**උදාහරණය**

_හිස් page එකකුයි, ඇත්ත එකකුයි_

```
<!-- only candles -->
<div id="root"></div>
<script src="/app.js"></script>

<!-- a cake -->
<h1>Kettle</h1>
<p>30 euros</p>
<a href="/reviews">Reviews</a>
<script defer src="/app.js"></script>
```

_Words to know:_ Progressive enhancement, Baseline · _Message:_ An empty page, and the name of a script

---

### 2. A plain cake · සාමාන්‍ය cake එකක්

**Watch:** The tablet asks again, and this time the Shop server puts the kettle into the HTML (“kettle, price, links”). The script’s still missing (“not here yet”), but Kai can read everything (“I can read it ✓”). Kai taps the link to the reviews, and the browser fetches the next page by itself (“reviews ✓”).

**බලන්න:** Tablet එක ආයෙත් ඉල්ලනවා. මේ පාර Shop server එක kettle එක HTML එකටම දානවා (“kettle, ගාණ, links”). Script එක තාමත් නැහැ (“තාම ආවේ නැහැ”), ඒත් Kai ට හැම දෙයක්ම කියවන්න පුළුවන් (“කියවන්න පුළුවන් ✓”). Kai reviews වලට යන link එක ඔබනවා, browser එක තනියම ඊළඟ page එක ගේනවා (“reviews ✓”).

#### Beginner

**In simple words**

This time, somebody bakes a cake first. It’s plain. No icing, no candles. But it’s a cake! You can eat it, and it tastes good.

**Like in real life**

A letter without a picture on it still tells you the news.

**සරලව කිව්වොත්**

මේ පාර කවුරුහරි මුලින්ම cake එකක් හදනවා. සාමාන්‍ය එකක්. Icing නැහැ, candles නැහැ. ඒත් ඒක cake එකක්! කන්න පුළුවන්, රසයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලියුමක පින්තූරයක් නැති වුණත්, ඒකේ තියෙන ආරංචිය ඔයාට කියවන්න පුළුවන්.

#### Advanced

**How it works**

- **HTML can do a lot by itself:** headings, pictures, links, forms, and boxes that open and close with \<details> (general).
- **A link is a link.** With the script blocked, \<a href> still led to the reviews (tried out). A \<div> that’s only clickable through a script leads nowhere, and a keyboard can’t reach it either (general).
- **The words must be in the HTML that the server sends.** That can happen on each request, or once when the site is built. Server-Side Rendering and Static Site Generation will have the details.
- **Let the script wait its turn.** With defer, it’s fetched while the page is being read, and runs when that’s done (MDN).
- **More people gain from it:** a page that makes sense as plain HTML is a good start for screen readers and search engines, too (general).

**Example**

_The browser knows what a link is_

```
<!-- needs a script -->
<div onclick="go('/reviews')">
  Reviews
</div>

<!-- the browser knows what to do -->
<a href="/reviews">Reviews</a>
```

**මෙය වැඩ කරන හැටි**

- **HTML එකට තනියම ගොඩක් දේවල් පුළුවන්:** Headings, පින්තූර, links, forms, \<details> එක්ක ඇරෙන වැහෙන boxes (general).
- **Link එකක් කියන්නේ link එකක්:** Script එක block කරලා තිබ්බත් \<a href> එකෙන් reviews වලට ගියා (try කරලා බැලුවා). Script එකකින් විතරක් වැඩ කරන \<div> එකකින් කොහෙවත් යන්න බැහැ, keyboard එකෙන් ඒකට යන්නත් බැහැ (general).
- **Server එක එවන HTML එකේම වචන තියෙන්න ඕනේ:** ඒක හැම request එකකදීම කරන්න පුළුවන්, නැත්නම් site එක build කරද්දී එක පාරයි. විස්තර Server-Side Rendering සහ Static Site Generation modules වලින් එයි.
- **Script එකට තමන්ගේ වාරේ එනකම් ඉන්න දෙන්න:** defer දැම්මම, page එක කියවන අතරේ ඒක ගේනවා, කියවලා ඉවර වුණාම දුවනවා (MDN).
- **මේකෙන් තවත් අයට වාසියි:** HTML විතරක් තිබ්බත් තේරෙන page එකක් කියන්නේ, screen readers වලටයි search engines වලටයිත් හොඳ පටන් ගැනීමක් (general).

**උදාහරණය**

_Link එකක් කියන්නේ මොකක්ද කියලා browser එක දන්නවා_

```
<!-- needs a script -->
<div onclick="go('/reviews')">
  Reviews
</div>

<!-- the browser knows what to do -->
<a href="/reviews">Reviews</a>
```

_Words to know:_ Baseline, Semantic HTML · _Message:_ The kettle, its price and a link

---

### 3. A button that needs no help · උදව් ඕනේ නැති button එකක්

**Watch:** Buy is a real form now (“a real form”), and the script isn’t needed (“not needed for this”). Kai forgets to say how many, and the browser asks (“how many? fill it in”). Kai types 2 and taps Buy. The order goes straight to the Shop server (“2 kettles, sold ✓”), and a new page comes back (“thank you ✓”).

**බලන්න:** දැන් Buy කියන්නේ ඇත්ත form එකක් (“ඇත්ත form එකක්”), script එකක් ඕනේ නැහැ (“මේකට ඕනේ නැහැ”). කීයක්ද කියලා ලියන්න Kai ට අමතක වෙනවා, browser එක අහනවා (“කීයක්ද? ලියන්න”). Kai 2 කියලා ලියලා Buy ඔබනවා. Order එක කෙලින්ම Shop server එකට යනවා (“kettles 2ක් විකුණුවා ✓”), අලුත් page එකක් එනවා (“ස්තුතියි ✓”).

#### Beginner

**In simple words**

You’d like a slice. Do you need a machine for that? No! You hold out your plate and say, “Please.” That’s always worked.

**Like in real life**

A door with a handle. It opens even when the doorbell’s broken.

**සරලව කිව්වොත්**

ඔයාට cake කෑල්ලක් ඕනේ. ඒකට machine එකක් ඕනෙද? නැහැ! පිඟාන දික් කරලා “අනේ, කෑල්ලක් දෙන්න” කියනවා. ඒක හැමදාම වැඩ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අල්ලන්න handle එකක් තියෙන දොරක්. Doorbell එක කැඩිලා තිබ්බත් ඒක ඇරෙනවා.

#### Advanced

**How it works**

- **A form knows where to send its fields,** and how: action and method. With the script blocked, the order arrived as item=kettle&n=2 (tried out).
- **The browser checks the simple things.** With required, an empty field was never sent, and the browser asked for it in its own words (tried out).
- **The server checks everything again.** Anybody can send a request without the page. An order for −1 kettles got a 400 (tried out).
- **After an order, send the browser to another page** with 303 See Other. Then loading that page again didn’t order a second time (tried out).
- **A button outside a form does nothing by itself** (general). If it has to work early, give it a form.

**Example**

_A form that needs no script_

```
<form method="post" action="/buy">
  <input type="hidden"
    name="item" value="kettle">
  <label>How many?
    <input name="n" required>
  </label>
  <button>Buy</button>
</form>
```

**මෙය වැඩ කරන හැටි**

- **Fields යවන්නේ කොහාටද, කොහොමද කියලා form එක දන්නවා:** ඒ තමයි action සහ method. Script එක block කරලා තිබ්බත් order එක ආවා, item=kettle&n=2 විදිහට (try කරලා බැලුවා).
- **සරල දේවල් browser එක බලනවා:** required දැම්මම හිස් field එකක් යැව්වේම නැහැ. Browser එක තමන්ගේම වචන වලින් ඒක ඉල්ලුවා (try කරලා බැලුවා).
- **Server එක හැම දෙයක්ම ආයෙත් බලනවා:** Page එක නැතුවත් ඕනේ කෙනෙක්ට request එකක් යවන්න පුළුවන්. Kettles −1ක order එකකට ලැබුණේ 400 එකක් (try කරලා බැලුවා).
- **Order එකකට පස්සේ browser එක වෙන page එකකට යවන්න:** 303 See Other වලින්. එතකොට ඒ page එක ආයෙත් load කළාට දෙවෙනි order එකක් ගියේ නැහැ (try කරලා බැලුවා).
- **Form එකකින් එළියේ තියෙන button එකක් තනියම මුකුත් කරන්නේ නැහැ:** ඒක මුල ඉඳන්ම වැඩ කරන්න ඕනේ නම්, form එකක් දෙන්න (general).

**උදාහරණය**

_Script එකක් ඕනේ නැති form එකක්_

```
<form method="post" action="/buy">
  <input type="hidden"
    name="item" value="kettle">
  <label>How many?
    <input name="n" required>
  </label>
  <button>Buy</button>
</form>
```

_Words to know:_ Form submission, Post/Redirect/Get · _Message:_ Two kettles, from the form

---

## Icing and candles · Icing සහ candles

### 4. Icing on top · උඩින් icing

**Watch:** Now the page gets its looks. The CSS has something simple, and something new (“two columns, if you can”). Kai’s phone knows how that works (“two columns ✓”). The Old tablet doesn’t, and it just carries on reading (“skip what you don’t know”). It shows one thing under the other (“one under the other ✓”). Nobody sees an error.

**බලන්න:** දැන් page එක ලස්සන කරනවා. CSS එකේ සරල දෙයකුයි අලුත් දෙයකුයි තියෙනවා (“පුළුවන් නම් columns 2ක්”). Kai ගේ phone එක ඒ වැඩේ දන්නවා (“columns 2ක් ✓”). Old tablet එක දන්නේ නැහැ, ඒක දිගටම කියවගෙන යනවා (“නොදන්න දේ මඟහරින්න”). ඒකේ එකකට යටින් එකක් පේනවා (“එකකට යටින් එකක් ✓”). කාටවත් error එකක් පේන්නේ නැහැ.

#### Beginner

**In simple words**

Now for the icing! One cake gets roses made of sugar. The other gets a little powdered sugar, because there’s no time for roses. Both are cakes, and both look lovely.

**Like in real life**

A colouring book. With one pencil or with twenty, it’s still the same picture.

**සරලව කිව්වොත්**

දැන් icing දාන වෙලාව! එක cake එකකට සීනි වලින් හදපු රෝස මල්. අනිත් එකට උඩින් සීනි කුඩු ටිකක් විතරයි, මල් හදන්න වෙලාවක් නැහැ. දෙකම cakes, දෙකම ලස්සනයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පාට කරන පොතක්. එක pencil එකක් තිබ්බත්, විස්සක් තිබ්බත්, තියෙන්නේ එකම පින්තූරේ.

#### Advanced

**How it works**

- **A browser skips the CSS that it doesn’t know,** and keeps the rest. An unknown colour left the one before it in place, and an unknown property did no harm (tried out).
- **So write the simple value first,** and then the new one. The last one that the browser understands wins (tried out).
- **@supports asks first.** Everything inside counts only if the browser knows that feature. @supports not is for the others (tried out).
- **Careful with lists of selectors:** one that the browser doesn’t know switches off the whole rule (GOV.UK). Inside :is(), only that one was skipped (tried out).
- **It needn’t look the same everywhere.** It has to be readable, and it has to work (general).

**Example**

_One under the other, or side by side_

```
.kettle {
  display: block;      /* everybody */
}

@supports (display: grid) {
  .kettle {
    display: grid;     /* if it can */
    grid-template-columns: 1fr 1fr;
  }
}
```

**මෙය වැඩ කරන හැටි**

- **නොදන්න CSS browser එක මඟහරිනවා, ඉතුරු ටික තියාගන්නවා:** නොදන්න color එකක් දැම්මම කලින් තිබ්බ එකම තිබ්බා. නොදන්න property එකකින් කිසිම කරදරයක් වුණේ නැහැ (try කරලා බැලුවා).
- **ඉතින් මුලින් සරල value එක ලියන්න, ඊට පස්සේ අලුත් එක:** දිනන්නේ browser එකට තේරෙන අන්තිම එක (try කරලා බැලුවා).
- **@supports මුලින් අහනවා:** ඒක ඇතුළේ තියෙන දේවල් ගණන් ගන්නේ browser එක ඒ feature එක දන්නවා නම් විතරයි. අනිත් අයට තියෙන්නේ @supports not (try කරලා බැලුවා).
- **Selectors කීපයක් එකට ලියද්දී පරිස්සමෙන්:** Browser එක නොදන්න එකක් තිබ්බොත් මුළු rule එකම අයින් වෙනවා (GOV.UK). :is() ඇතුළේ නම් අයින් වුණේ ඒක විතරයි (try කරලා බැලුවා).
- **හැම තැනම එක වගේ පේන්න ඕනේ නැහැ:** කියවන්න පුළුවන් වෙන්න ඕනේ, වැඩ කරන්න ඕනේ. එච්චරයි (general).

**උදාහරණය**

_එකකට යටින් එකක්, නැත්නම් එක ළඟ එක_

```
.kettle {
  display: block;      /* everybody */
}

@supports (display: grid) {
  .kettle {
    display: grid;     /* if it can */
    grid-template-columns: 1fr 1fr;
  }
}
```

_Words to know:_ Feature query, CSS cascade · _Message:_ Something simple, and something new

---

### 5. Ask, don’t guess · අනුමාන කරන්න එපා, අහන්න

**Watch:** The script would like to show the kettle in 3D. First, it asks the wrong question (“which browser are you?”). The Old tablet gives a wrong answer (“I’m a new one!”), and gets a 3D kettle that it can’t show (“an empty box ✗”). Then the script asks a better question (“can you do 3D?”). The tablet can’t, and keeps its photo (“no. A photo ✓”). Kai’s phone can (“yes! 3D ✓”).

**බලන්න:** Script එක kettle එක 3D වලින් පෙන්නන්න කැමතියි. මුලින්ම ඒක අහන්නේ වැරදි ප්‍රශ්නයක් (“ඔයා මොන browser එකද?”). Old tablet එක වැරදි උත්තරයක් දෙනවා (“මම අලුත් එකක්!”), ඒකට පෙන්නන්න බැරි 3D kettle එකක් ලැබෙනවා (“හිස් box එකක් ✗”). ඊට පස්සේ script එක හොඳ ප්‍රශ්නයක් අහනවා (“3D පුළුවන්ද?”). Tablet එකට බැහැ, ඉතින් photo එකම තියාගන්නවා (“බැහැ. Photo එක ✓”). Kai ගේ phone එකට පුළුවන් (“පුළුවන්! 3D ✓”).

#### Beginner

**In simple words**

“You’re five, so you like strawberries!” Not true! Some children who are five don’t like them at all. Don’t guess. Just ask: “Would you like strawberries?”

**Like in real life**

A shoe shop doesn’t ask your name. It asks you to try the shoe on.

**සරලව කිව්වොත්**

“ඔයාට වයස පහයි, ඉතින් ඔයා strawberries වලට කැමතියි!” වැරදියි! වයස පහේ සමහර ළමයි ඒවට කොහෙත්ම කැමති නැහැ. අනුමාන කරන්න එපා. “Strawberries ඕනෙද?” කියලා අහන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සපත්තු කඩේදී ඔයාගේ නම අහන්නේ නැහැ. සපත්තුව දාලා බලන්න කියනවා.

#### Advanced

**How it works**

- **Feature detection:** ask whether the browser can do it (MDN). A list of browsers is out of date the next day (general).
- **A browser can say anything about itself.** One that called itself Internet Explorer 6 had fetch and \<dialog> (tried out).
- **Being there isn’t the same as working.** With 3D switched off, WebGL2RenderingContext was still there, but asking for a 3D canvas gave null (tried out). If you can, try the thing itself.
- **A new word can’t be asked about.** One line that the browser can’t read stops its whole script (GOV.UK), but not the next one (tried out). Build tools translate new JavaScript into older JavaScript for that reason (general).
- **A polyfill adds a missing feature** with JavaScript (MDN). Bring your own copy: in 2024, a well-known site for polyfills started to send harmful code (Cloudflare).

**Example**

_The browser’s name, or what it can do_

```
// guessing
if (navigator.userAgent
      .includes("Chrome")) show3D();

// asking
const canvas =
  document.createElement("canvas");
if (canvas.getContext("webgl2")) {
  show3D();
} // if not: the photo's still there
```

**මෙය වැඩ කරන හැටි**

- **Feature detection කියන්නේ මේකටයි:** ඒක පුළුවන්ද කියලා browser එකෙන්ම අහනවා (MDN). Browsers list එකක් නම් පහුවදාටම පරණයි (general).
- **Browser එකකට තමන් ගැන ඕනේ දෙයක් කියන්න පුළුවන්:** “Internet Explorer 6” කියලා කියපු එකේ fetch එකයි \<dialog> එකයි දෙකම තිබ්බා (try කරලා බැලුවා).
- **තියෙන එකයි වැඩ කරන එකයි දෙකක්:** 3D off කරලා තිබ්බත් WebGL2RenderingContext තිබ්බා, ඒත් 3D canvas එකක් ඉල්ලුවම ආවේ null (try කරලා බැලුවා). පුළුවන් නම් ඒ දේම කරලා බලන්න.
- **අලුත් වචනයක් ගැන අහන්න බැහැ:** Browser එකට කියවන්න බැරි එක පේළියකින් මුළු script එකම නවතිනවා (GOV.UK). ඊළඟ script එක නම් දිව්වා (try කරලා බැලුවා). Build tools අලුත් JavaScript පරණ විදිහට හරවන්නේ ඒකටයි (general).
- **Polyfill එකකින් නැති feature එකක් JavaScript වලින් එකතු කරනවා (MDN):** තමන්ගේම copy එකක් තියාගන්න. 2024 දී, ප්‍රසිද්ධ polyfill site එකක් නරක code යවන්න පටන් ගත්තා (Cloudflare).

**උදාහරණය**

_Browser එකේ නම, නැත්නම් ඒකට පුළුවන් දේ_

```
// guessing
if (navigator.userAgent
      .includes("Chrome")) show3D();

// asking
const canvas =
  document.createElement("canvas");
if (canvas.getContext("webgl2")) {
  show3D();
} // if not: the photo's still there
```

_Words to know:_ Feature detection, User agent, Polyfill · _Message:_ Can you do 3D?

---

### 6. The script lends a hand · Script එක උදව්වට එනවා

**Watch:** Kai buys on the phone. The script’s there, and it takes over the form (“I’ll take it from here”). It sends the order by itself, and the page stays where it is (“ordered, no new page ✓”). The Old tablet does it the plain way, straight from the form (“thank you ✓”). For the Shop server, it’s one and the same thing (“same order, same door”).

**බලන්න:** Kai phone එකෙන් kettle එක ගන්නවා. Script එක ඇවිල්ලා, form එක බාරගන්නවා (“මෙතනින් එහාට මම”). ඒක තනියම order එක යවනවා, page එක තිබ්බ විදිහටම තියෙනවා (“ගත්තා, අලුත් page නැහැ ✓”). Old tablet එක කරන්නේ සාමාන්‍ය විදිහට, form එකෙන් කෙලින්ම (“ස්තුතියි ✓”). Shop server එකට නම් දෙකම එකයි (“එකම order, එකම දොර”).

#### Beginner

**In simple words**

You can walk to the cake and get a slice. Or your big sister brings you one, and you can stay in your seat. It’s nicer, but it’s the same cake!

**Like in real life**

Stairs and a lift. Both go to the same floor.

**සරලව කිව්වොත්**

ඔයාට cake එක ළඟට ගිහින් කෑල්ලක් ගන්න පුළුවන්. නැත්නම් අක්කා එකක් ගෙනත් දෙනවා, ඔයා පුටුවෙන් නැගිටින්නවත් ඕනේ නැහැ. ඒක තවත් හොඳයි, ඒත් එකම cake එක!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පඩිපෙළයි lift එකයි. දෙකම යන්නේ එකම තට්ටුවට.

#### Advanced

**How it works**

- **The form stays the boss.** The script reads the address and the fields from it, so there’s only one place to change them (general).
- **The server got exactly the same text** both ways: item=kettle&n=2 (tried out). One address means that prices, limits and checks are only written once.
- **The answer can differ.** The script asks for JSON with an Accept header, and a browser gets its next page (tried out).
- **A script that takes over has more to do:** say that something’s happening, show errors, and tell screen readers. The browser did all that for you (general). See Fallback UI.
- **What’s it for?** No jump to the top, no flash of a new page, and what Kai typed elsewhere stays (general).

**Example**

_The script sends the form’s own fields_

```
form.addEventListener("submit",
  async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    await fetch(form.action, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: new URLSearchParams(data),
    });
  });
```

**මෙය වැඩ කරන හැටි**

- **ප්‍රධානියා තාමත් form එක:** Address එකයි fields ටිකයි script එක කියවන්නේ form එකෙන්. ඉතින් ඒවා වෙනස් කරන්න තියෙන්නේ එක තැනයි (general).
- **දෙවිදිහටම server එකට ආවේ එකම දේ:** ඒ තමයි item=kettle&n=2 (try කරලා බැලුවා). Address එකක් විතරක් තිබ්බම, ගාණවල් සහ checks ලියන්නේ එක පාරයි.
- **උත්තරේ වෙනස් වෙන්න පුළුවන්:** Script එක Accept header එකකින් JSON ඉල්ලනවා. Browser එකකට ලැබෙන්නේ ඊළඟ page එක (try කරලා බැලුවා).
- **බාරගන්න script එකට වැඩ වැඩියි:** දෙයක් වෙනවා කියලා පෙන්නන්න, errors පෙන්නන්න, screen readers වලට කියන්න ඕනේ. කලින් ඒ ඔක්කොම කළේ browser එක (general). Fallback UI module එක බලන්න.
- **එහෙනම් මොකටද මේක?** Page එක උඩට පනින්නේ නැහැ, අලුත් page එකක් එනකම් හිස් වෙන්නේ නැහැ, Kai වෙන තැන්වල type කරපු දේවලුත් තියෙනවා (general).

**උදාහරණය**

_Script එක යවන්නේ form එකේම fields_

```
form.addEventListener("submit",
  async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    await fetch(form.action, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: new URLSearchParams(data),
    });
  });
```

_Words to know:_ Enhancement, Content negotiation · _Message:_ Two kettles, from the script

---

## A slice for everybody · හැමෝටම කෑල්ලක්

### 7. Tapped too soon · එබුවා ඉක්මන් වැඩියි

**Watch:** Kai’s phone is new, but today the connection is slow. The page is there, and the script isn’t (“still on the way”). Kai taps Buy at once. The button only works with the script, so nothing happens (“I tapped! Hello? ✗”). Then the same page comes with a real form (“a real form”). Kai taps too soon again, and the browser sends the order by itself (“bought ✓”).

**බලන්න:** Kai ගේ phone එක අලුත්, ඒත් අද connection එක හෙමින්. Page එක ආවා, script එක නැහැ (“තාම එන ගමන්”). Kai එකපාරම Buy ඔබනවා. ඒ button එක වැඩ කරන්නේ script එකත් එක්ක විතරයි, ඉතින් මුකුත් වෙන්නේ නැහැ (“එබුවා! හෙලෝ? ✗”). ඊට පස්සේ ඒ page එකම ඇත්ත form එකක් එක්ක එනවා (“ඇත්ත form එකක්”). Kai මේ පාරත් ඉක්මන් වෙනවා, browser එක තනියම order එක යවනවා (“ගත්තා ✓”).

#### Beginner

**In simple words**

The cake’s on the table, but the candles aren’t lit yet. Can you have a slice already? If the grown-ups say, “Wait for the candles!”, you sit and wait. If they say, “Go on!”, you’re already eating.

**Like in real life**

A shop with the lights on, but nobody at the till yet. You can look, but you can’t pay.

**සරලව කිව්වොත්**

Cake එක මේසේ උඩ, ඒත් candles තාම පත්තු කරලා නැහැ. දැන්ම කෑල්ලක් කන්න පුළුවන්ද? “Candles පත්තු කරනකම් ඉන්න!” කිව්වොත් ඔයා බලාගෙන ඉන්නවා. “කන්න, කන්න!” කිව්වොත් ඔයා දැනටමත් කනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lights දාලා තියෙන, ඒත් තාම cashier නැති කඩයක්. බලන්න පුළුවන්, ගෙවන්න බැහැ.

#### Advanced

**How it works**

- **Everybody’s without a script for a moment.** The page can be seen first, and its script comes later, sometimes much later (React). Making the page work is called hydration.
- **A plain button lost the tap.** The script came 1.5 seconds later, and never heard of it. A form sent the order at once (tried out).
- **In React, it’s the same:** a tap on a button with onClick was lost. A form with an address and onSubmit was sent by the browser (tried out).
- **A React form with a function as its action** kept the tap, and did the work when the script arrived. If the script never came, nothing happened (tried out).
- **A Server Action in a Server Component** is sent even before JavaScript has loaded, or without it. In a Client Component, the order waits in a queue until the page is ready (Next.js).

**Example**

_In React: lost, or sent_

```
// lost, if you tap too soon
<button onClick={buy}>Buy</button>

// sent, with or without the script
<form method="post" action="/buy"
      onSubmit={buyWithoutReload}>
  <button>Buy</button>
</form>
```

**මෙය වැඩ කරන හැටි**

- **හැමෝම ටික වෙලාවකට script එකක් නැතුව ඉන්නවා:** මුලින් page එක පේනවා, script එක එන්නේ පස්සේ, සමහර වෙලාවට ගොඩක් පස්සේ (React). Page එක වැඩ කරන තත්ත්වෙට ගන්න එකට කියන්නේ hydration.
- **සාමාන්‍ය button එකක් එබුවම ඒක නැති වුණා:** Script එක ආවේ තත්පර 1.5කට පස්සේ, ඒක දැනගත්තෙවත් නැහැ. Form එකක් නම් order එක එකපාරම යැව්වා (try කරලා බැලුවා).
- **React වලත් එහෙමයි:** onClick තියෙන button එකක් එබුවම ඒක නැති වුණා. Address එකකුයි onSubmit එකයි තියෙන form එකක් browser එක යැව්වා (try කරලා බැලුවා).
- **action එකට function එකක් දීපු React form එකක්:** එබුව එක මතක තියාගෙන, script එක ආවම වැඩේ කළා. Script එක ආවේම නැත්නම් මුකුත් වුණේ නැහැ (try කරලා බැලුවා).
- **Server Component එකක තියෙන Server Action එකක්:** JavaScript load වෙන්න කලින්, නැත්නම් JavaScript නැතුවත් යනවා. Client Component එකක නම්, page එක ලෑස්ති වෙනකම් order එක queue එකක ඉන්නවා (Next.js).

**උදාහරණය**

_React වල: නැති වුණා, නැත්නම් ගියා_

```
// lost, if you tap too soon
<button onClick={buy}>Buy</button>

// sent, with or without the script
<form method="post" action="/buy"
      onSubmit={buyWithoutReload}>
  <button>Buy</button>
</form>
```

_Words to know:_ Hydration, Server Action · _Message:_ The kettle, and a real form

---

### 8. Blow out the candles · Candles නිවලා බලමු

**Watch:** Before the page goes out, the shop’s people switch the script off and try everything (“off, to try it out”). Reading, looking around and buying all work (“read, look, buy ✓”). The 3D kettle doesn’t (“no 3D here”). That’s fine, because there’s a photo and a sentence (“a photo and words ✓”). From now on, a test does that for them (“a test, every time ✓”).

**බලන්න:** Page එක එළියට දාන්න කලින් shop එකේ අය script එක off කරලා හැම දෙයක්ම බලනවා (“බලන්න off කළා”). කියවන එක, හොයන එක, ගන්න එක, ඔක්කොම වැඩ (“කියවන්න, ගන්න පුළුවන් ✓”). 3D kettle එක වැඩ නැහැ (“මෙතන 3D නැහැ”). ඒකට කමක් නැහැ, photo එකකුයි වාක්‍යයකුයි තියෙනවා (“photo එකයි වචනයි ✓”). මෙතනින් පස්සේ test එකක් ඒ අය වෙනුවට මේක කරනවා (“හැම පාරම test එකක් ✓”).

#### Beginner

**In simple words**

Before the guests come, blow out the candles and have a look. Is there still a cake? Yes? Then you can light them again. Happy birthday!

**Like in real life**

Switch off the car’s satnav for a moment. Do you still know the way?

**සරලව කිව්වොත්**

අමුත්තෝ එන්න කලින් candles නිවලා බලන්න. තාමත් cake එකක් තියෙනවද? ඔව්? එහෙනම් ආයෙත් පත්තු කරන්න. සුබ උපන්දිනයක්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එකේ satnav එක පොඩ්ඩකට off කරන්න. තාමත් පාර දන්නවද?

#### Advanced

**How it works**

- **Write down what must work without a script:** read, find, buy. It’s the same list as in Graceful Degradation, but this time you build it first (general).
- **Try it for real.** Browsers can switch JavaScript off in their developer tools. Playwright can do it for a whole test, with javaScriptEnabled: false (tried out).
- **Block the script as well.** “Switched off” and “didn’t arrive” aren’t the same: \<noscript> only showed its message for the first (tried out).
- **Not everything has a plain version.** A photo editor or a 3D scene needs a script. Offer what you can, such as a table instead of a chart (GOV.UK). In this app, the lesson’s text can be read without JavaScript, but the 3D scene can’t be shown (tried out).
- **Is it worth it?** For a shop, a form or a page to read, it’s cheap if you start with it, and expensive if you add it later (general). Every UK government service has to be built like this (GOV.UK).

**Example**

_A test without JavaScript_

```
test.use({
  javaScriptEnabled: false,
});

test("buys a kettle",
  async ({ page }) => {
    await page.goto("/kettle");
    await page.click("text=Buy");
    await expect(page)
      .toHaveURL("/thanks");
  });
```

**මෙය වැඩ කරන හැටි**

- **Script එකක් නැතුව වැඩ කරන්න ඕනේ මොනවද කියලා ලියාගන්න:** කියවන්න, හොයන්න, ගන්න. Graceful Degradation එකේ list එකම තමයි, ඒත් මේ පාර මුලින්ම හදන්නේ ඒක (general).
- **ඇත්තටම කරලා බලන්න:** Browsers වල developer tools වලින් JavaScript off කරන්න පුළුවන්. Playwright එකට javaScriptEnabled: false දීලා මුළු test එකකටම ඒක කරන්න පුළුවන් (try කරලා බැලුවා).
- **Script එක block කරලත් බලන්න:** “Off කරලා” කියන එකයි “ආවේ නැහැ” කියන එකයි දෙකක්. \<noscript> message එක පෙන්නුවේ පළවෙනි එකට විතරයි (try කරලා බැලුවා).
- **හැම දේකටම සරල විදිහක් නැහැ:** Photo editor එකකට, 3D scene එකකට script එකක් ඕනේ. පුළුවන් දෙයක් දෙන්න, chart එකක් වෙනුවට table එකක් වගේ (GOV.UK). මේ app එකේ JavaScript නැතුව පාඩමේ text එක කියවන්න පුළුවන්, ඒත් 3D scene එක පෙන්නන්න බැහැ (try කරලා බැලුවා).
- **මේක වටිනවද?** Shop එකකට, form එකකට, කියවන page එකකට නම්, මුල ඉඳන්ම කළොත් වියදම අඩුයි, පස්සේ දැම්මොත් වැඩියි (general). UK රජයේ හැම service එකක්ම හදන්න ඕනේ මේ විදිහට (GOV.UK).

**උදාහරණය**

_JavaScript නැතුව test එකක්_

```
test.use({
  javaScriptEnabled: false,
});

test("buys a kettle",
  async ({ page }) => {
    await page.goto("/kettle");
    await page.click("text=Buy");
    await expect(page)
      .toHaveURL("/thanks");
  });
```

_Words to know:_ Baseline, Graceful degradation · _Message:_ Two kettles, from the form

---

## Scenarios

## Scenario: Half a script · Script එකෙන් බාගයයි

The script takes over the Buy button, and then it crashes.

Script එක Buy button එක බාරගන්නවා, ඊට පස්සේ crash වෙනවා.

### 1. Taken over, and then gone · බාරගත්තා, ඊට පස්සේ නැහැ

**Watch:** The script arrives and takes over the Buy button first (“the button’s mine!”). A moment later, it crashes (“crashed ✗”). Kai taps Buy. The form would like to send the order, but it isn’t allowed to any more (“I’m not allowed to ✗”). Nothing happens (“Buy does nothing ✗”). That’s worse than no script at all.

**බලන්න:** Script එක ඇවිල්ලා මුලින්ම Buy button එක බාරගන්නවා (“button එක මගේ!”). ටිකකින් ඒක crash වෙනවා (“crash වුණා ✗”). Kai Buy ඔබනවා. Form එක order එක යවන්න කැමතියි, ඒත් දැන් ඒකට අවසර නැහැ (“මට යවන්න දෙන්නේ නැහැ ✗”). මුකුත් වෙන්නේ නැහැ (“Buy එබුවට වැඩක් නැහැ ✗”). මේක script එකක් කොහෙත්ම නැතුව ඉන්නවටත් වඩා නරකයි.

#### Beginner

**In simple words**

“I’ll carry the cake!” says your brother, and takes it off the table. Then he sees a cat, and off he goes. Now where’s the cake?

**Like in real life**

Somebody says “I’ll tell her!”, and then forgets.

**සරලව කිව්වොත්**

“Cake එක මම අරන් යන්නම්!” කියලා මල්ලි ඒක මේසෙන් ගන්නවා. ඊට පස්සේ බළලෙක් දැකලා, ඒ පැත්තට දුවනවා. දැන් cake එක කෝ?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“මම එයාට කියන්නම්!” කියලා කවුරුහරි කියනවා, ඊට පස්සේ අමතක වෙනවා.

#### Advanced

**How it works**

- **preventDefault() tells the browser not to send.** After that, the script has to do it. When it crashed right after taking over, Buy did nothing (tried out).
- **Half a script is worse than none:** without any, the form would have worked (tried out).
- **It’s easy to miss,** because the page looks perfect. Only the taps go nowhere (general).

**Example**

_Takes over first, and then crashes_

```
form.onsubmit = (e) => {
  e.preventDefault();
  send(form);
};

const cart = loadCart(); // crashes
const send = cart.send;  // never runs
```

**මෙය වැඩ කරන හැටි**

- **preventDefault() කියන්නේ browser එකට “යවන්න එපා” කියන එක:** ඊට පස්සේ ඒක කරන්න ඕනේ script එක. බාරගත්ත ගමන්ම crash වුණාම, Buy එකෙන් මුකුත් වුණේ නැහැ (try කරලා බැලුවා).
- **Script එකෙන් බාගයක් කියන්නේ, නැති එකටත් වඩා නරකයි:** Script එකක් නොතිබ්බා නම්, form එක වැඩ (try කරලා බැලුවා).
- **මේක අහු වෙන්නේ නැහැ:** Page එක බැලුවම හරියටම හරි. එබුවට විතරක් මුකුත් වෙන්නේ නැහැ (general).

**උදාහරණය**

_මුලින් බාරගන්නවා, ඊට පස්සේ crash වෙනවා_

```
form.onsubmit = (e) => {
  e.preventDefault();
  send(form);
};

const cart = loadCart(); // crashes
const send = cart.send;  // never runs
```

_Words to know:_ Default action · _Message:_ From now on, tell me when somebody buys

---

### 2. Take over last · බාරගන්නේ අන්තිමට

**Watch:** Now the script gets everything ready first (“first, get ready”). It crashes again (“crashed ✗”), but it hasn’t touched the button yet. So the form still sends the order (“then I’ll send it”), and Kai has a kettle (“bought ✓”).

**බලන්න:** දැන් script එක මුලින්ම හැම දෙයක්ම ලෑස්ති කරගන්නවා (“මුලින් ලෑස්ති වෙනවා”). ඒක ආයෙත් crash වෙනවා (“crash වුණා ✗”), ඒත් තාම button එකට අත තියලා නැහැ. ඉතින් form එක order එක යවනවා (“එහෙනම් මම යවන්නම්”), Kai ට kettle එක ලැබෙනවා (“ගත්තා ✓”).

#### Beginner

**In simple words**

First put your shoes on, open the door, and look for the cat. And only then, pick up the cake!

**Like in real life**

Don’t let go of the old rope until you’re holding the new one.

**සරලව කිව්වොත්**

මුලින් සපත්තු දාගන්න, දොර අරින්න, බළලා ඉන්නවද බලන්න. Cake එක අතට ගන්න ඕනේ ඒ ඔක්කොටම පස්සේ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් ලණුව අල්ලගන්නකම් පරණ එක අතාරින්න එපා.

#### Advanced

**How it works**

- **Get everything ready, and take over in the last line.** The same crash, but Buy worked (tried out).
- **Give the job back if it goes wrong later.** form.submit() sent the order the plain way (tried out).
- **But only if nothing’s been sent yet,** or Kai gets two kettles. An order number that stays the same makes it safe: see Idempotency.
- **Report the crash,** or nobody will know that the extra is gone (general).

**Example**

_Takes over in the last line_

```
const cart = loadCart(); // crashes
const send = cart.send;

// only when all of that worked
form.onsubmit = (e) => {
  e.preventDefault();
  send(form);
};
```

**මෙය වැඩ කරන හැටි**

- **හැම දෙයක්ම ලෑස්ති කරලා, අන්තිම පේළියෙන් බාරගන්න:** Crash වුණේ කලින් විදිහටමයි, ඒත් Buy එක වැඩ කළා (try කරලා බැලුවා).
- **පස්සේ වැරදුණොත් වැඩේ ආපහු දෙන්න:** form.submit() එකෙන් order එක සාමාන්‍ය විදිහට ගියා (try කරලා බැලුවා).
- **ඒත් ඒ, තාම මුකුත් යවලා නැත්නම් විතරයි:** නැත්නම් Kai ට kettles දෙකක් එනවා. වෙනස් නොවෙන order අංකයක් තිබ්බොත් බය වෙන්න දෙයක් නැහැ. Idempotency module එක බලන්න.
- **Crash එක report කරන්න:** නැත්නම් අමතර දේ නැති වුණා කියලා කවුරුත් දැනගන්නේ නැහැ (general).

**උදාහරණය**

_අන්තිම පේළියෙන් බාරගන්නවා_

```
const cart = loadCart(); // crashes
const send = cart.send;

// only when all of that worked
form.onsubmit = (e) => {
  e.preventDefault();
  send(form);
};
```

_Words to know:_ Default action, Idempotency key · _Message:_ Two kettles, from the form

---

## Scenario: Nobody tried the plain way · සාමාන්‍ය විදිහ කවුරුත් බැලුවේ නැහැ

A new server understands the script, but not the form.

අලුත් server එකට script එක තේරෙනවා, form එක තේරෙන්නේ නැහැ.

### 1. The server learned only one language · Server එක ඉගෙනගත්තේ එක භාෂාවයි

**Watch:** The shop has a new server. The script sends its orders as JSON, and that’s all the server knows (“I only read JSON”). On Kai’s phone, it works (“ordered ✓”), so everybody’s happy. But on the Old tablet, the plain form gets an error (“error 415 ✗”). The form’s still there, and looks as good as ever (“looks fine to me”).

**බලන්න:** Shop එකට අලුත් server එකක්. Script එක orders යවන්නේ JSON විදිහට, server එක දන්නෙත් ඒක විතරයි (“මම කියවන්නේ JSON විතරයි”). Kai ගේ phone එකේ වැඩ (“order කළා ✓”), ඉතින් හැමෝම සතුටුයි. ඒත් Old tablet එකේ form එකට එන්නේ error එකක් (“error 415 ✗”). Form එක තාමත් තියෙනවා, බැලුවම කිසිම වෙනසක් නැහැ (“මට නම් හරි වගේ”).

#### Beginner

**In simple words**

Grandpa asks for a slice: “Please!” But the new helper only understands “Cake, now!” So Grandpa gets nothing, and he asked so nicely.

**Like in real life**

The emergency exit is behind a new cupboard.

**සරලව කිව්වොත්**

සීයා කෑල්ලක් ඉල්ලනවා: “අනේ, පොඩ්ඩක් දෙන්න!” ඒත් අලුත් helper ට තේරෙන්නේ “Cake, දැන්ම!” කිව්වොත් විතරයි. ඉතින් සීයට මුකුත් නැහැ, කොච්චර ලස්සනට ඉල්ලුවද.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Emergency exit එක තියෙන්නේ අලුත් අල්මාරියක් පිටිපස්සේ.

#### Advanced

**How it works**

- **A form can’t send JSON.** It sends its fields as application/x-www-form-urlencoded, or as multipart/form-data for files (general). The server that only knew JSON answered 415 Unsupported Media Type (tried out).
- **Nobody in the team saw it,** because everybody in the team has a new phone and a fast connection (general).
- **A plain way that nobody uses breaks quietly,** as in “Practise in the dark” in Graceful Degradation.

**Example**

_A server that only reads JSON_

```
async function POST(request) {
  const type = request.headers
    .get("content-type");

  if (type !== "application/json") {
    return new Response(null,
      { status: 415 }); // the form?
  }
  return sell(await request.json());
}
```

**මෙය වැඩ කරන හැටි**

- **Form එකකට JSON යවන්න බැහැ:** ඒක fields යවන්නේ application/x-www-form-urlencoded විදිහට, files නම් multipart/form-data විදිහට (general). JSON විතරක් දන්න server එක උත්තර දුන්නේ 415 Unsupported Media Type කියලා (try කරලා බැලුවා).
- **Team එකේ කවුරුත් ඒක දැක්කේ නැහැ:** Team එකේ හැමෝටම තියෙන්නේ අලුත් phone එකකුයි වේගවත් connection එකකුයි (general).
- **කවුරුත් පාවිච්චි නොකරන විදිහක් කැඩෙන්නේ සද්ද නැතුව:** Graceful Degradation එකේ කළුවරේ පුරුදු වෙන step එකේ වගේමයි.

**උදාහරණය**

_JSON විතරක් කියවන server එකක්_

```
async function POST(request) {
  const type = request.headers
    .get("content-type");

  if (type !== "application/json") {
    return new Response(null,
      { status: 415 }); // the form?
  }
  return sell(await request.json());
}
```

_Words to know:_ Content type · _Message:_ I can’t read that

---

### 2. One door for both · දෙකටම එක දොරයි

**Watch:** The Shop server reads both now (“form or JSON: both ✓”). Kai buys on the phone (“ordered ✓”) and on the tablet (“thank you ✓”). And there’s a test for each way (“tested both ways ✓”), so it stays like that.

**බලන්න:** දැන් Shop server එක දෙකම කියවනවා (“form, JSON දෙකම ✓”). Kai phone එකෙනුත් (“order කළා ✓”) tablet එකෙනුත් (“ස්තුතියි ✓”) ගන්නවා. එක විදිහකට එක test එකක් ගානේ තියෙනවා (“දෙවිදිහම test කළා ✓”), ඉතින් ඒක දිගටම එහෙමයි.

#### Beginner

**In simple words**

The helper learns to listen to everybody. And before each party, Grandpa comes for a slice first. Just to be sure!

**Like in real life**

A post office that takes parcels at the counter and from the box outside.

**සරලව කිව්වොත්**

Helper හැමෝටම ඇහුම්කන් දෙන්න ඉගෙනගන්නවා. ඒ වගේම හැම party එකකටම කලින් සීයා ඇවිල්ලා මුලින්ම කෑල්ලක් කනවා. නිකමට වගේ බලන්න!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Counter එකෙනුත්, එළියේ තියෙන box එකෙනුත් parcels ගන්න post office එකක්.

#### Advanced

**How it works**

- **Read both kinds, and then do the same with them:** one function checks the order and sells the kettle (tried out).
- **Or let the script send the form’s kind,** as in step 6. Then there’s only one kind to read, and that’s the simplest answer (tried out).
- **Two tests are enough:** one with the script, and one without it (general).
- **Count the plain orders** in the real shop. If there are suddenly none, or very many, something’s broken (general).

**Example**

_One address, both kinds_

```
async function POST(request) {
  const order = isJson(request)
    ? await request.json()
    : Object.fromEntries(
        await request.formData());

  return sell(check(order));
}
```

**මෙය වැඩ කරන හැටි**

- **දෙවිදිහම කියවලා, ඊට පස්සේ එකම දේ කරන්න:** Order එක check කරලා kettle එක විකුණන්නේ එකම function එකකින් (try කරලා බැලුවා).
- **නැත්නම් script එකත් form එකේ විදිහටම යවන්න:** ඒ step 6 වගේ. එතකොට කියවන්න තියෙන්නේ එක විදිහයි, සරලම විසඳුම ඒක (try කරලා බැලුවා).
- **Tests දෙකක් ඇති:** එකක් script එක එක්ක, අනිත් එක ඒක නැතුව (general).
- **ඇත්ත shop එකේ සාමාන්‍ය orders ගණන් කරන්න:** එකපාරටම එකක්වත් නැත්නම්, නැත්නම් ගොඩක් වැඩි නම්, මොකක්හරි කැඩිලා (general).

**උදාහරණය**

_එක address එකයි, දෙවිදිහම_

```
async function POST(request) {
  const order = isJson(request)
    ? await request.json()
    : Object.fromEntries(
        await request.formData());

  return sell(check(order));
}
```

_Words to know:_ Content type, Content negotiation · _Message:_ Two kettles, as JSON

---

## Parts of the scene

### Kai’s phone (phone)

|                   | English                                                                                                                                        | සිංහල                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Kind              | New browser                                                                                                                                    | අලුත් browser එකක්                                                                                                   |
| Simple summary    | A guest who’d like everything: cake, icing and candles.                                                                                        | හැම දෙයක්ම ඕනේ අමුත්තෙක්: cake, icing, candles.                                                                       |
| Like in real life | Like a big box of crayons: every colour’s there.                                                                                               | ලොකු crayons පෙට්ටියක් වගේ: හැම පාටක්ම තියෙනවා.                                                                         |
| What it does      | Shows the page with all its extras                                                                                                             | අමතර දේවල් ඔක්කොමත් එක්ක page එක පෙන්නනවා                                                                              |
| Talks to          | HTML                                                                                                                                           | HTML                                                                                                              |
| Technical summary | A new browser that can do all the extras. On a slow connection, it’s also without a script for a while.                                        | අමතර දේවල් ඔක්කොම පුළුවන් අලුත් browser එකක්. Connection එක හෙමින් නම්, මේකත් ටික වෙලාවක් script එකක් නැතුව ඉන්නවා.                |
| How it works      | It shows the HTML as soon as it arrives. Then it adds the styles, and at last the script. Until the script has run, only links and forms work. | HTML එක ආව ගමන් පෙන්නනවා. ඊට පස්සේ styles එකතු කරනවා, අන්තිමට script එක. Script එක දුවනකම් වැඩ කරන්නේ links සහ forms විතරයි. |
| Responsibilities  | Show the HTML at once; Add each extra when it arrives                                                                                          | HTML එක එකපාරම පෙන්නන්න; අමතර දේවල් එද්දී එකතු කරන්න                                                                     |
| Inputs            | HTML, CSS and JavaScript; Kai’s taps                                                                                                           | HTML, CSS and JavaScript; Kai ඔබන දේවල්                                                                            |
| Outputs           | What Kai sees; Kai’s order                                                                                                                     | Kai ට පේන දේ; Kai ගේ order එක                                                                                     |
| Examples          | yes! 3D ✓; ordered, no new page ✓                                                                                                              | පුළුවන්! 3D ✓; ගත්තා, අලුත් page නැහැ ✓                                                                                 |
| Advantages        | Gets the best version of the page                                                                                                              | Page එකේ හොඳම version එක ලැබෙනවා                                                                                  |
| Limitations       | A tap can come before the script does                                                                                                          | Script එක එන්න කලින් කෙනෙක්ට button එක ඔබන්න පුළුවන්                                                                      |
| Technologies      | A current version of Chrome, Safari or Firefox                                                                                                 |                                                                                                                   |

### Old tablet (tablet)

|                   | English                                                                                                                    | සිංහල                                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Kind              | Old browser                                                                                                                | පරණ browser එකක්                                                                                |
| Simple summary    | A guest who’s happy with a plain slice.                                                                                    | සාමාන්‍ය cake කෑල්ලකින් සතුටු වෙන අමුත්තෙක්.                                                            |
| Like in real life | Like an old bicycle without gears: slower, but it gets you there.                                                          | Gears නැති පරණ bicycle එකක් වගේ: හෙමින්, ඒත් යන තැනට යනවා.                                          |
| What it does      | Shows the page’s words and links; Sends the form                                                                           | Page එකේ වචනයි links ටිකයි පෙන්නනවා; Form එක යවනවා                                                 |
| Talks to          | HTML                                                                                                                       | HTML                                                                                           |
| Technical summary | An older browser. It reads HTML and sends forms, but it doesn’t know every new feature, and it can’t show 3D.              | පරණ browser එකක්. HTML කියවනවා, forms යවනවා, ඒත් හැම අලුත් feature එකක්ම දන්නේ නැහැ, 3D පෙන්නන්නත් බැහැ. |
| How it works      | It skips the HTML and CSS that it doesn’t know. A script is different: one line that it can’t read stops the whole script. | නොදන්න HTML සහ CSS මඟහරිනවා. Script එකක් වෙනස්: කියවන්න බැරි එක පේළියකින් මුළු script එකම නවතිනවා.          |
| Responsibilities  | Show what it understands; Skip the rest, without an error                                                                  | තේරෙන දේ පෙන්නන්න; ඉතුරු ටික error එකක් නැතුව මඟහරින්න                                                  |
| Inputs            | HTML, CSS and JavaScript; Kai’s taps                                                                                       | HTML, CSS and JavaScript; Kai ඔබන දේවල්                                                         |
| Outputs           | A plainer page; The same order                                                                                             | සරල page එකක්; ඒ order එකම                                                                      |
| Examples          | one under the other ✓; no. A photo ✓                                                                                       | එකකට යටින් එකක් ✓; බැහැ. Photo එක ✓                                                               |
| Advantages        | Kai can still read and buy                                                                                                 | Kai ට තාමත් කියවන්නයි ගන්නයි පුළුවන්                                                                    |
| Limitations       | Gets no new features; What it says about itself may be wrong                                                               | අලුත් features ලැබෙන්නේ නැහැ; තමන් ගැන කියන දේ වැරදි වෙන්න පුළුවන්                                       |
| Technologies      | An older browser, Reader modes and text browsers                                                                           |                                                                                                |

### HTML (html)

|                   | English                                                                                                                                | සිංහල                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Kind              | Page                                                                                                                                   | Page එක                                                                                                    |
| Simple summary    | The cake itself.                                                                                                                       | ඇත්තම cake එක තමයි මේක.                                                                                      |
| Like in real life | Like the words in a storybook: without the pictures, you still have the story.                                                         | කතා පොතක වචන වගේ: පින්තූර නැති වුණත් කතාව තියෙනවා.                                                                |
| What it does      | Has the words, the links and the Buy form                                                                                              | වචන, links, Buy form එක තියෙන්නේ මේකේ                                                                        |
| Talks to          | Kai’s phone; Old tablet; CSS; JavaScript; Shop server                                                                                  | Kai’s phone; Old tablet; CSS; JavaScript; Shop server                                                      |
| Technical summary | The content, the links and the forms. It’s the only layer that everybody gets, so everything important is here.                        | අන්තර්ගතය, links, forms. හැමෝටම ලැබෙන එකම layer එක මේක, ඉතින් වැදගත් හැම දෙයක්ම තියෙන්නේ මෙතන.                     |
| How it works      | The server puts the kettle into the HTML before it sends it. The browser knows by itself how to follow a link, and how to send a form. | යවන්න කලින් server එක kettle එක HTML එකට දානවා. Link එකකින් යන හැටියි, form එකක් යවන හැටියි browser එක තනියම දන්නවා.   |
| Responsibilities  | Have all the content that matters; Work without the two other layers; Say where a form goes, with action and method                    | වැදගත් අන්තර්ගතය ඔක්කොම තියාගන්න; අනිත් layers දෙක නැතුව වැඩ කරන්න; Form එක යන්නේ කොහාටද කියලා action, method වලින් කියන්න |
| Inputs            | The kettle’s data, on the server                                                                                                       | Server එකේ තියෙන kettle එකේ data                                                                            |
| Outputs           | A page that can be read and used                                                                                                       | කියවන්නයි පාවිච්චි කරන්නයි පුළුවන් page එකක්                                                                           |
| Examples          | kettle, price, links; a real form                                                                                                      | kettle, ගාණ, links; ඇත්ත form එකක්                                                                           |
| Advantages        | Works nearly everywhere; Comes first, so it can be used first                                                                          | හැම තැනම වගේ වැඩ; මුලින්ම එන නිසා මුලින්ම පාවිච්චි කරන්න පුළුවන්                                                         |
| Limitations       | Each order needs a new page; No 3D, and nothing that moves by itself                                                                   | හැම order එකකටම අලුත් page එකක් ඕනේ; 3D නැහැ, තනියම හෙලවෙන දේවලුත් නැහැ                                          |
| Technologies      | HTML, Server-side rendering, Static site generation                                                                                    |                                                                                                            |

### CSS (css)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Styles                                                                                                                                                                          | Styles                                                                                                                                          |
| Simple summary    | The icing. It makes the cake pretty.                                                                                                                                            | Icing එක. Cake එක ලස්සන කරන්නේ මේකෙන්.                                                                                                             |
| Like in real life | Like clothes: you can change them, and it’s still you.                                                                                                                          | ඇඳුම් වගේ: ඒවා මාරු කළත්, ඉන්නේ ඔයාමයි.                                                                                                               |
| What it does      | Says how the page looks                                                                                                                                                         | Page එක පේන්න ඕනේ කොහොමද කියලා කියනවා                                                                                                              |
| Talks to          | HTML; Shop server                                                                                                                                                               | HTML; Shop server                                                                                                                               |
| Technical summary | The looks. A browser skips what it doesn’t know, so new things can be added without breaking old browsers.                                                                      | පෙනුම. නොදන්න දේවල් browser එක මඟහරිනවා, ඉතින් පරණ browsers කඩන්නේ නැතුව අලුත් දේවල් දාන්න පුළුවන්.                                                            |
| How it works      | The simple value comes first, and the new one after it. The last one that the browser understands wins. With @supports, whole blocks count only if the browser knows a feature. | මුලින් සරල value එක, ඊට පස්සේ අලුත් එක. දිනන්නේ browser එකට තේරෙන අන්තිම එක. @supports එක්ක, මුළු block එකක්ම ගණන් ගන්නේ browser එක ඒ feature එක දන්නවා නම් විතරයි. |
| Responsibilities  | Have a simple layout first; Add new layouts on top of it                                                                                                                        | මුලින් සරල layout එකක් තියාගන්න; අලුත් layouts ඒක උඩට එකතු කරන්න                                                                                          |
| Inputs            | The page’s HTML                                                                                                                                                                 | Page එකේ HTML                                                                                                                                   |
| Outputs           | Colours, sizes and columns                                                                                                                                                      | පාට, ප්‍රමාණ, columns                                                                                                                            |
| Examples          | two columns, if you can; skip what you don’t know                                                                                                                               | පුළුවන් නම් columns 2ක්; නොදන්න දේ මඟහරින්න                                                                                                             |
| Advantages        | What’s unknown is skipped, without an error                                                                                                                                     | නොදන්න දේ මඟහරින්නේ error එකක් නැතුව                                                                                                                 |
| Limitations       | One unknown selector in a list drops the whole rule                                                                                                                             | Selectors list එකක නොදන්න එකක් තිබ්බොත් මුළු rule එකම අයින් වෙනවා                                                                                        |
| Technologies      | CSS, @supports, Media queries                                                                                                                                                   |                                                                                                                                                 |

### JavaScript (js)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Script                                                                                                                                                    | Script එක                                                                                                                            |
| Simple summary    | The candles. Lovely, but nobody’s hungry for them.                                                                                                        | Candles. හරිම ලස්සනයි, ඒත් කවුරුත් ඒවා කන්න බලාගෙන නැහැ.                                                                                     |
| Like in real life | Like a friend who helps you to carry: nice to have, and you can also walk alone.                                                                          | බර උස්සන්න උදව් කරන යාළුවෙක් වගේ: හිටියොත් හොඳයි, තනියමත් යන්න පුළුවන්.                                                                             |
| What it does      | Shows the kettle in 3D; Sends the order without a new page                                                                                                | Kettle එක 3D වලින් පෙන්නනවා; අලුත් page එකක් නැතුව order එක යවනවා                                                                           |
| Talks to          | HTML; Shop server                                                                                                                                         | HTML; Shop server                                                                                                                    |
| Technical summary | The extras. It improves what’s already working, and takes over only when it’s ready.                                                                      | අමතර දේවල්. දැනටමත් වැඩ කරන දේ තවත් හොඳ කරනවා, බාරගන්නේ ලෑස්ති වුණාම විතරයි.                                                                  |
| How it works      | It arrives last. It asks what the browser can do, gets everything ready, and only then takes over the form. It sends the same fields to the same address. | මේක එන්නේ අන්තිමට. Browser එකට පුළුවන් මොනවද කියලා අහලා, හැම දෙයක්ම ලෑස්ති කරලා, ඊට පස්සේ form එක බාරගන්නවා. යවන්නේ ඒ fields ටිකම, ඒ address එකටම. |
| Responsibilities  | Ask before it uses something new; Take over last; Show progress and errors for whatever it takes over                                                     | අලුත් දෙයක් පාවිච්චි කරන්න කලින් අහන්න; බාරගන්නේ අන්තිමට; බාරගත්ත දේවල් වල progress සහ errors පෙන්නන්න                                                |
| Inputs            | The page’s HTML; Kai’s taps                                                                                                                               | Page එකේ HTML; Kai ඔබන දේවල්                                                                                                          |
| Outputs           | Orders, without a new page; The 3D kettle                                                                                                                 | අලුත් page එකක් නැතුව orders; 3D kettle එක                                                                                               |
| Examples          | can you do 3D?; I’ll take it from here                                                                                                                    | 3D පුළුවන්ද?; මෙතනින් එහාට මම                                                                                                             |
| Advantages        | Makes a page quicker and nicer to use                                                                                                                     | Page එක වේගවත්, පාවිච්චි කරන්නත් ලේසියි                                                                                                      |
| Limitations       | It can be late, blocked or broken; One mistake can stop all of it                                                                                         | පරක්කු වෙන්න, block වෙන්න, කැඩෙන්න පුළුවන්; එක වැරැද්දකින් ඔක්කොම නවතින්න පුළුවන්                                                                     |
| Technologies      | JavaScript, React, Next.js                                                                                                                                |                                                                                                                                      |

### Shop server (server)

|                   | English                                                                                                                             | සිංහල                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                          | Web server                                                                                                              |
| Simple summary    | The kitchen that bakes the cake.                                                                                                    | Cake එක හදන kitchen එක.                                                                                                 |
| Like in real life | Like a baker who listens to everybody, whether they whisper or sing.                                                                | හෙමින් කිව්වත්, සිංදුවකින් කිව්වත්, හැමෝටම ඇහුම්කන් දෙන baker කෙනෙක් වගේ.                                                               |
| What it does      | Sends the page with the kettle in it; Takes the orders                                                                              | Kettle එක ඇතුළේ තියෙන page එක යවනවා; Orders ගන්නවා                                                                         |
| Talks to          | HTML; CSS; JavaScript                                                                                                               | HTML; CSS; JavaScript                                                                                                   |
| Technical summary | Sends the page with its content, and takes orders at one address, whether they come from a form or from a script.                   | අන්තර්ගතයත් එක්ක page එක යවනවා. Form එකකින් ආවත්, script එකකින් ආවත්, orders ගන්නේ එකම address එකෙන්.                               |
| How it works      | It reads the order, checks it, and sells the kettle. A script gets JSON back. A browser gets a 303, and goes to the thank-you page. | Order එක කියවලා, check කරලා, kettle එක විකුණනවා. Script එකකට JSON යවනවා. Browser එකකට 303 එකක් යවනවා, ඒක ස්තුති page එකට යනවා. |
| Responsibilities  | Put the content into the HTML; Check every order, whoever sends it; Understand the form as well as the script                       | අන්තර්ගතය HTML එකට දාන්න; කවුරු එව්වත්, හැම order එකක්ම check කරන්න; Script එක වගේම form එකත් තේරුම් ගන්න                            |
| Inputs            | Requests for pages and files; Orders                                                                                                | Pages සහ files ඉල්ලන requests; Orders                                                                                    |
| Outputs           | HTML, CSS and JavaScript; A new page, or JSON                                                                                       | HTML, CSS and JavaScript; අලුත් page එකක්, නැත්නම් JSON                                                                      |
| Examples          | same order, same door; 2 kettles, sold ✓                                                                                            | එකම order, එකම දොර; kettles 2ක් විකුණුවා ✓                                                                                  |
| Advantages        | Prices, limits and checks are written only once                                                                                     | ගාණවල්, සීමා, checks ලියන්නේ එක පාරයි                                                                                        |
| Limitations       | If the plain way isn’t tested, nobody notices when it breaks                                                                        | සාමාන්‍ය විදිහ test කරන්නේ නැත්නම්, ඒක කැඩුණාම කවුරුත් දැනගන්නේ නැහැ                                                               |
| Technologies      | Node.js, Next.js, Any server that can send HTML                                                                                     |                                                                                                                         |

## Words to know

| Term                    | English                                                                                                     | සිංහල                                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Progressive enhancement | Starting with a simple page that works for everybody, and adding more where the browser can do it.          | හැමෝටම වැඩ කරන සරල page එකකින් පටන් අරගෙන, browser එකට පුළුවන් තැන් වල තව දේවල් එකතු කරන එක.                            |
| Baseline                | The simple version that must work for everybody. In this module, the plain cake.                            | හැමෝටම වැඩ කරන්නම ඕනේ සරල version එක. මේ module එකේ නම්, සාමාන්‍ය cake එක.                                        |
| Semantic HTML           | HTML that says what something is, such as a link, a button or a heading, and not only how it looks.         | පේන හැටි විතරක් නෙවෙයි, link එකක්ද, button එකක්ද, heading එකක්ද කියලා තේරුමත් කියන HTML.                                  |
| Form submission         | The browser sends a form’s fields to the address that the form names.                                       | Form එකේ කියලා තියෙන address එකට browser එක ඒකේ fields යවන එක.                                                   |
| Post/Redirect/Get       | After an order, the server sends the browser to another page, so that loading it again doesn’t order twice. | Order එකකට පස්සේ server එක browser එක වෙන page එකකට යවන එක. ඒ page එක ආයෙත් load කළාට order එක දෙපාරක් යන්නේ නැහැ. |
| Feature query           | A block of CSS that counts only if the browser knows a feature: @supports.                                  | Browser එක feature එකක් දන්නවා නම් විතරක් ගණන් ගන්න CSS block එකක්: @supports.                                         |
| CSS cascade             | The rules for which style wins when there’s more than one.                                                  | Styles එකකට වඩා තියෙද්දී දිනන්නේ කොයි එකද කියලා තීරණය කරන නීති.                                                          |
| Feature detection       | Asking the browser whether it can do something, before you use it.                                          | දෙයක් පාවිච්චි කරන්න කලින්, ඒක පුළුවන්ද කියලා browser එකෙන් අහන එක.                                                        |
| User agent              | The program that fetches the page, and the text in which it says what it is.                                | Page එක ගේන program එකයි, තමන් කවුද කියලා ඒක කියන text එකයි.                                                         |
| Polyfill                | JavaScript that adds a feature which the browser doesn’t have by itself.                                    | Browser එකේ නැති feature එකක් එකතු කරන JavaScript.                                                                |
| Enhancement             | Something extra, on top of a page that already works without it.                                            | දැනටමත් වැඩ කරන page එකක් උඩට දාන අමතර දෙයක්. ඒක නැතුවත් page එක වැඩ.                                               |
| Content negotiation     | The browser or script says which kind of answer it would like, and the server chooses one.                  | Browser එක හරි script එක හරි ඕනේ උත්තරේ වර්ගය කියනවා, server එක එකක් තෝරනවා.                                         |
| Hydration               | JavaScript makes HTML that came from the server work, by adding its own logic.                              | Server එකෙන් ආපු HTML එකට JavaScript එක තමන්ගේ logic එකතු කරලා, ඒක වැඩ කරවන එක.                                    |
| Server Action           | A function on the server that a form in React or Next.js can call directly.                                 | React හෝ Next.js form එකකින් කෙලින්ම call කරන්න පුළුවන්, server එකේ තියෙන function එකක්.                                 |
| Graceful degradation    | Doing less when something fails or there’s too much work, but still doing what matters most.                | මොකක්හරි fail වුණාම, නැත්නම් වැඩ වැඩි වුණාම, කරන දේවල් අඩු කරලා, වැදගත්ම දේ දිගටම කරන එක.                                 |
| Default action          | What the browser does by itself, such as sending a form. A script can stop it with preventDefault().        | Form එකක් යවනවා වගේ, browser එක තනියම කරන දේ. Script එකකට preventDefault() වලින් ඒක නවත්තන්න පුළුවන්.                   |
| Idempotency key         | A number that stays the same when an order is sent again, so that it’s only done once.                      | Order එකක් ආයෙත් යැව්වත් වෙනස් නොවෙන අංකයක්. ඒ නිසා ඒක වෙන්නේ එක පාරයි.                                                 |
| Content type            | A header that says what kind of data is being sent, such as a form or JSON.                                 | යවන්නේ මොන වගේ data ද කියලා කියන header එකක්. Form එකක්, JSON වගේ.                                                  |

## Message captions

| Message      | English                                 | සිංහල                               |
| ------------ | --------------------------------------- | ---------------------------------- |
| get-page     | The kettle’s page, please               | Kettle එකේ page එක දෙන්න            |
| empty-page   | An empty page, and the name of a script | හිස් page එකකුයි, script එකක නමකුයි      |
| full-html    | The kettle, its price and a link        | Kettle එකයි, ගාණයි, link එකකුයි        |
| button-page  | The kettle, and a button for the script | Kettle එකයි, script එකට button එකකුයි |
| form-page    | The kettle, and a real form             | Kettle එකයි, ඇත්ත form එකකුයි          |
| drawn        | The page, drawn by the script           | Script එක ඇඳපු page එක              |
| tap-link     | To the reviews, please                  | Reviews වලට යන්න ඕනේ                |
| get-reviews  | The reviews, please                     | Reviews ටික දෙන්න                    |
| reviews-page | The reviews                             | Reviews ටික                         |
| script-tag   | This page has a script                  | මේ page එකට script එකක් තියෙනවා      |
| get-script   | The script, please                      | Script එක දෙන්න                     |
| script       | The script                              | Script එක                          |
| style-tag    | This page has styles                    | මේ page එකට styles තියෙනවා          |
| get-css      | The styles, please                      | Styles ටික දෙන්න                     |
| css          | Something simple, and something new     | සරල දෙයකුයි, අලුත් දෙයකුයි               |
| listen       | From now on, tell me when somebody buys | මෙතනින් පස්සේ කවුරුහරි ගන්නවා නම් මට කියන්න  |
| tap-buy      | Buy!                                    | Buy!                               |
| fill-it-in   | Please fill this in first               | මුලින් මේක පුරවන්න                      |
| order-form   | Two kettles, from the form              | Kettles දෙකක්, form එකෙන්            |
| thanks-page  | Sold! Please go to the thank-you page   | විකුණුවා! ස්තුති page එකට යන්න            |
| submit-event | Somebody wants to buy                   | කවුරුහරි ගන්න හදනවා                    |
| order-fetch  | Two kettles, from the script            | Kettles දෙකක්, script එකෙන්          |
| order-json   | Two kettles, as JSON                    | Kettles දෙකක්, JSON විදිහට            |
| ok-json      | Sold!                                   | විකුණුවා!                             |
| ordered-note | Ordered: 2 kettles                      | Order කළා: kettles 2ක්              |
| unsupported  | I can’t read that                       | මට ඒක කියවන්න බැහැ                   |
| ask-browser  | Which browser are you?                  | ඔයා මොන browser එකද?               |
| user-agent   | I’m a new one!                          | මම අලුත් එකක්!                        |
| show-3d      | Here’s your kettle in 3D                | මේ තියෙන්නේ 3D kettle එක             |
| ask-3d       | Can you do 3D?                          | 3D පුළුවන්ද?                          |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                  | සිංහල                  |
| -------------- | ------------------------ | --------------------- |
| nothing-yet    | nothing in it yet        | තාම මුකුත් නැහැ          |
| draw           | I’ll draw the page       | page එක මම අඳින්නම්      |
| kettle         | kettle ✓                 | kettle එක ✓           |
| lost           | lost on the way ✗        | එන අතරේ නැති වුණා ✗     |
| blank          | blank page ✗             | හිස් page එකක් ✗         |
| has-content    | kettle, price, links     | kettle, ගාණ, links    |
| not-here       | not here yet             | තාම ආවේ නැහැ          |
| can-read       | I can read it ✓          | කියවන්න පුළුවන් ✓          |
| reviews        | reviews ✓                | reviews ✓             |
| real-form      | a real form              | ඇත්ත form එකක්          |
| not-needed     | not needed for this      | මේකට ඕනේ නැහැ         |
| how-many       | how many? fill it in     | කීයක්ද? ලියන්න            |
| sold           | 2 kettles, sold ✓        | kettles 2ක් විකුණුවා ✓    |
| thank-you      | thank you ✓              | ස්තුතියි ✓                |
| two-if-you-can | two columns, if you can  | පුළුවන් නම් columns 2ක්    |
| two-columns    | two columns ✓            | columns 2ක් ✓          |
| skip           | skip what you don’t know | නොදන්න දේ මඟහරින්න       |
| one-under      | one under the other ✓    | එකකට යටින් එකක් ✓        |
| which-browser  | which browser are you?   | ඔයා මොන browser එකද?  |
| im-new         | I’m a new one!           | මම අලුත් එකක්!           |
| empty-box      | an empty box ✗           | හිස් box එකක් ✗          |
| can-3d         | can you do 3D?           | 3D පුළුවන්ද?             |
| no-photo       | no. A photo ✓            | බැහැ. Photo එක ✓      |
| yes-3d         | yes! 3D ✓                | පුළුවන්! 3D ✓            |
| take-it        | I’ll take it from here   | මෙතනින් එහාට මම         |
| no-new-page    | ordered, no new page ✓   | ගත්තා, අලුත් page නැහැ ✓ |
| same-order     | same order, same door    | එකම order, එකම දොර    |
| on-the-way     | still on the way         | තාම එන ගමන්            |
| hello          | I tapped! Hello? ✗       | එබුවා! හෙලෝ? ✗         |
| bought         | bought ✓                 | ගත්තා ✓                |
| off-to-try     | off, to try it out       | බලන්න off කළා          |
| read-look-buy  | read, look, buy ✓        | කියවන්න, ගන්න පුළුවන් ✓     |
| no-3d          | no 3D here               | මෙතන 3D නැහැ          |
| photo-words    | a photo and words ✓      | photo එකයි වචනයි ✓      |
| a-test         | a test, every time ✓     | හැම පාරම test එකක් ✓   |
| mine           | the button’s mine!       | button එක මගේ!        |
| crashed        | crashed ✗                | crash වුණා ✗           |
| not-allowed    | I’m not allowed to ✗     | මට යවන්න දෙන්නේ නැහැ ✗  |
| buy-nothing    | Buy does nothing ✗       | Buy එබුවට වැඩක් නැහැ ✗  |
| get-ready      | first, get ready         | මුලින් ලෑස්ති වෙනවා        |
| ill-send       | then I’ll send it        | එහෙනම් මම යවන්නම්        |
| only-json      | I only read JSON         | මම කියවන්නේ JSON විතරයි   |
| ordered        | ordered ✓                | order කළා ✓           |
| error-415      | error 415 ✗              | error 415 ✗           |
| looks-fine     | looks fine to me         | මට නම් හරි වගේ          |
| both-kinds     | form or JSON: both ✓     | form, JSON දෙකම ✓     |
| tested-both    | tested both ways ✓       | දෙවිදිහම test කළා ✓     |
