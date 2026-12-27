# Logging module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/logging/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [logging.md](logging.md).

---

## Main path

## Notes worth reading · කියවන්න වටින notes

### 1. What happened yesterday? · ඊයේ මොකද වුණේ?

**Watch:** Yesterday evening, Kai brought a bike back (“bringing it back…”). Today, the shop still wants money for it (“you still have it ✗”). Mia asks the Bike shop, but the program has forgotten all about yesterday (“yesterday? No idea”). Luckily, the Lock service wrote something down, and the Log store has kept it (“18:42: lock 7 jammed”). So the bike was there, and only the lock didn’t close (“so it is back! ✓”). Kai doesn’t have to pay any more (“rental ended ✓”).

**බලන්න:** ඊයේ හවස Kai bike එකක් ආපහු ගෙනාවා (“ආපහු ගේනවා…”). ඒත් අද shop එක තාම ඒකට සල්ලි ඉල්ලනවා (“තාම ඔයා ළඟ ✗”). Mia Bike shop එකෙන් අහනවා, ඒත් program එකට ඊයේ ගැන මුකුත් මතක නැහැ (“ඊයේ? දන්නේ නැහැ”). හොඳ වෙලාවට Lock service එක මොකක්ද ලියලා, Log store එක ඒක තියාගෙන (“18:42: lock 7 හිර වුණා”). ඉතින් bike එක තිබිලා තියෙනවා, වැහුණේ නැත්තේ lock එක විතරයි (“එහෙනම් ඇවිත් ✓”). Kai ට තවත් ගෙවන්න ඕනේ නැහැ (“rental එක ඉවරයි ✓”).

#### Beginner

**In simple words**

The family’s on holiday, and the neighbours are looking after Biscuit, the hamster. Today, Biscuit won’t eat. Is he ill? Ask him! But hamsters don’t talk. Luckily, there’s a notebook next to the cage: “This morning: three nuts, a slice of apple, and half my sandwich.” Aha! Biscuit isn’t ill. He’s just full.

**Like in real life**

Grandpa writes on the calendar when he watered the cactus. Otherwise, it gets water every day.

**සරලව කිව්වොත්**

පවුලේ අය trip එකක් ගිහින්. Biscuit කියන hamster ව බලාගන්නේ අල්ලපු ගෙවල් වල අය. අද Biscuit කන්නේ නැහැ. ලෙඩ වෙලාද? එයාගෙන්ම අහන්න! ඒත් hamsters කතා කරන්නේ නැහැනේ. හොඳ වෙලාවට කූඩුව ළඟ පොතක් තියෙනවා: “අද උදේ: nuts තුනක්, apple කෑල්ලක්, මගේ sandwich එකෙන් බාගයක්.” ආ! Biscuit ලෙඩ නැහැ. බඩ පිරිලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cactus එකට වතුර දැම්ම දවස සීයා calendar එකේ ලියනවා. නැත්නම් ඒකට හැමදාම වතුර.

#### Advanced

**How it works**

- **A log is a list of events, each with a time,** in the order in which they happened (12-factor).
- **A program forgets.** What’s in its memory is gone after a restart. It can’t be asked about yesterday (general).
- **You can’t stop a program that thousands of people are using,** just to look inside. So it has to tell you by itself (general).
- **Logs are for what has already happened:** finding faults, explaining a single case, and noticing attacks (OWASP).
- **A log isn’t the truth about your data.** Whether a bike is back belongs in the database. The log says how it came to that (general).
- **One of three kinds of clue:** metrics show that something’s wrong, and traces show where (general). See Observability.

**Example**

_What was written down after 18:41?_

```
const log = [
  { at: "18:40", what: "bike here" },
  { at: "18:42", what: "jammed" },
  { at: "18:43", what: "gave up" },
];

// what happened after 18:41?
log.filter((l) => l.at > "18:41")
  .map((l) => l.what);
// ["jammed", "gave up"]
```

**මෙය වැඩ කරන හැටි**

- **Log එකක් කියන්නේ වෙලාව එක්ක තියෙන events list එකක්:** ඒවා තියෙන්නේ වුණ පිළිවෙළට (12-factor).
- **Program එකකට අමතක වෙනවා:** Memory එකේ තියෙන දේ restart එකකින් පස්සේ නැහැ. ඊයේ ගැන අහන්න බැහැ (general).
- **දහස් ගාණක් පාවිච්චි කරන program එකක්, ඇතුළ බලන්න කියලා නවත්තන්න බැහැ:** ඉතින් ඒක තමන්ම කියන්න ඕනේ (general).
- **Logs තියෙන්නේ දැනටමත් වුණ දේවල් වලට:** වැරදි හොයන්න, එක සිද්ධියක් පැහැදිලි කරන්න, attacks අඳුරගන්න (OWASP).
- **ඔයාගේ data ගැන ඇත්ත තියෙන්නේ log එකේ නෙවෙයි:** Bike එකක් ඇවිත්ද කියන එක තියෙන්න ඕනේ database එකේ. Log එකෙන් කියන්නේ ඒක එහෙම වුණේ කොහොමද කියලා (general).
- **මේක clue වර්ග තුනෙන් එකක්:** Metrics වලින් පේන්නේ මොකක්හරි වැරදියි කියලා, traces වලින් පේන්නේ කොහෙද කියලා (general). Observability බලන්න.

**උදාහරණය**

_18:41න් පස්සේ ලියලා තියෙන්නේ මොනවද?_

```
const log = [
  { at: "18:40", what: "bike here" },
  { at: "18:42", what: "jammed" },
  { at: "18:43", what: "gave up" },
];

// what happened after 18:41?
log.filter((l) => l.at > "18:41")
  .map((l) => l.what);
// ["jammed", "gave up"]
```

_Words to know:_ Log, Event, Timestamp · _Message:_ A note: lock 7 jammed

---

### 2. A note with everything in it · ඔක්කොම තියෙන note එකක්

**Watch:** A return goes wrong, and the Bike shop writes it down (“didn’t work”). Mia reads that the next morning (“what didn’t? Whose?”). So the notes get names for everything that matters (“rental 42, bike 7”). The Lock service does the same, with the same names (“rental 42, lock 7”). Now the Log store can sort and search (“rental 42: 4 notes ✓”), and Mia sees the whole story (“now I get it ✓”).

**බලන්න:** Bike එකක් බාර ගන්න එක වරදිනවා, Bike shop එක ඒක ලියලා තියනවා (“හරි ගියේ නැහැ”). Mia ඒක කියවන්නේ ඊළඟ දවසේ උදේ (“මොකක්ද? කාගෙද?”). ඉතින් දැන් notes වල වැදගත් හැම දේකටම නමක් තියෙනවා (“rental 42, bike 7”). Lock service එකත් ඒකම කරනවා, ඒ නම් වලින්ම (“rental 42, lock 7”). දැන් Log store එකට පෙළගස්සන්න, හොයන්න පුළුවන් (“rental 42: notes 4යි ✓”), Mia ට මුළු කතාවම පේනවා (“දැන් තේරුණා ✓”).

#### Beginner

**In simple words**

In the notebook, it says: “Did it.” Did what? Fed Biscuit? Cleaned the cage? Or did Biscuit do something on the carpet? And who wrote that, and when? A good note says: “Tuesday, 8 o’clock, Mrs Green: Biscuit’s had two nuts.” Then nobody feeds him twice.

**Like in real life**

On the box in the attic, it says “things”. But which things? And whose?

**සරලව කිව්වොත්**

පොතේ තියෙනවා: “කළා.” මොකක්ද කළේ? Biscuit ට කන්න දුන්නද? කූඩුව හේදුවද? නැත්නම් Biscuit carpet එකට මොකක්හරි කළාද? අනික ඒක ලිව්වේ කවුද, කවද්ද? හොඳ note එකක තියෙන්නේ: “අඟහරුවාදා, 8ට, Mrs Green: Biscuit nuts දෙකක් කෑවා.” එතකොට කවුරුත් දෙපාරක් කන්න දෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Attic එකේ තියෙන පෙට්ටියේ ලියලා තියෙන්නේ “බඩු” කියලා. ඒත් මොන බඩුද? කාගෙද?

#### Advanced

**How it works**

- **A name for the event, and named details,** instead of a sentence. A machine can search, count and sort that (general). It’s called a structured log, and it’s often JSON. Nobody can sneak in a made-up line with a line break, either (OWASP).
- **What it saves:** there were 4 notes for each of 1,000 rentals. Searching sentences for “42” found 207 and 186 lines, but only 3 were about rental 42, and the fourth was missed. With rental = 42, it was exactly 4 (tried out).
- **What belongs in a line:** the time, how important it is, what happened, and where it comes from. OpenTelemetry has fixed names for these, but doesn’t make you fill them in (OpenTelemetry).
- **Write the time in UTC,** such as 2026-10-25T00:30:00Z. When the clocks go back, 2:30 comes twice in one night (general).
- **The trace ID, too.** Then the notes of all the parts belong together (OpenTelemetry). See Observability.
- **No passwords, no card numbers** (OWASP). See Observability.

**Example**

_One line, full of named details_

```
const line = JSON.stringify({
  time: "2026-10-25T00:30:00Z",
  level: "warn",
  event: "return_failed",
  rental: 42, bike: 7,
  reason: "lock doesn't answer",
});

JSON.parse(line).rental; // 42
line.includes("\n");    // false
```

**මෙය වැඩ කරන හැටි**

- **වාක්‍යයක් වෙනුවට, event එකට නමකුයි, නම් තියෙන විස්තරයි:** Machine එකකට ඒවා හොයන්න, ගණන් කරන්න, පෙළගස්සන්න පුළුවන් (general). ඒකට කියන්නේ structured log කියලා, ගොඩක් වෙලාවට ඒක JSON. Line break එකකින් බොරු line එකක් රිංගවන්නත් කාටවත් බැහැ (OWASP).
- **ඉතුරු වෙන වැඩ:** Rentals 1,000කට notes 4 ගාණේ තිබුණා. වාක්‍ය වල “42” හෙව්වම lines 207කුයි 186කුයි ආවා, ඒත් rental 42 ගැන තිබුණේ 3යි, හතරවෙනි එක මග ඇරුණා. rental = 42 කියලා හෙව්වම හරියටම 4යි (try කරලා බැලුවා).
- **Line එකක තියෙන්න ඕනේ දේ:** වෙලාව, කොච්චර වැදගත්ද, මොකද වුණේ, ආවේ කොහෙන්ද. OpenTelemetry එකේ මේවට ස්ථිර නම් තියෙනවා, ඒත් පුරවන්නම ඕනේ කියලා නැහැ (OpenTelemetry).
- **වෙලාව UTC වලින් ලියන්න:** උදාහරණයක් විදිහට 2026-10-25T00:30:00Z. සමහර රටවල ඔරලෝසු පස්සට හරවන දවසට, එකම රෑ 2:30 දෙපාරක් එනවා (general).
- **Trace ID එකත් ලියන්න:** එතකොට හැම කොටසකම notes එකට යනවා (OpenTelemetry). Observability බලන්න.
- **Passwords, card numbers ලියන්න එපා:** ඒවා log එකක තියෙන්න හොඳ නැහැ (OWASP). Observability බලන්න.

**උදාහරණය**

_නම් තියෙන විස්තර පිරුණු එක line එකක්_

```
const line = JSON.stringify({
  time: "2026-10-25T00:30:00Z",
  level: "warn",
  event: "return_failed",
  rental: 42, bike: 7,
  reason: "lock doesn't answer",
});

JSON.parse(line).rental; // 42
line.includes("\n");    // false
```

_Words to know:_ Structured log, Event, UTC · _Message:_ A note with everything in it

---

### 3. How loud? · කොච්චර සද්දෙන්ද?

**Watch:** The Bike shop writes down every little thing (“debug: 12 notes each”). The Log store fills up (“14,010 notes”), and Mia can’t find what’s important (“where’s the error?”). So every note gets a level, and on normal days, only the louder ones are kept (“info and louder ✓”). The Log store has room again (“2,010 notes”). Now something really goes wrong (“error: no answer ✗”), and Mia sees it straight away (“there it is ✓”).

**බලන්න:** Bike shop එක පුංචි පුංචි හැම දෙයක්ම ලියනවා (“debug: එකකට notes 12යි”). Log store එක පිරෙනවා (“notes 14,010යි”), Mia ට වැදගත් දේ හොයාගන්න බැහැ (“error එක කෝ?”). ඉතින් හැම note එකකටම level එකක් දෙනවා, සාමාන්‍ය දවස් වලට තියාගන්නේ සද්දේ වැඩි ඒවා විතරයි (“info ඉඳන් උඩට ✓”). Log store එකේ ආයෙත් ඉඩ තියෙනවා (“notes 2,010යි”). දැන් ඇත්තටම මොකක්හරි වරදිනවා (“error: උත්තරයක් නැහැ ✗”), Mia එවෙලේම ඒක දකිනවා (“ආ, මෙන්න ✓”).

#### Beginner

**In simple words**

“Biscuit’s asleep.” “Biscuit’s still asleep.” “Biscuit’s turned over.” “BISCUIT’S GONE!” “Biscuit’s cage smells a bit.” Did you see it? The important one was hidden in the middle! So there are colours now. Grey is for “nice to know”, yellow’s for “hm, strange”, and red’s for “come quickly!”

**Like in real life**

A cat has different meows. One means “I’m bored”, and another one means “I’m stuck in the wardrobe”.

**සරලව කිව්වොත්**

“Biscuit නිදි.” “Biscuit තාම නිදි.” “Biscuit අනිත් පැත්ත හැරුණා.” “BISCUIT නැහැ!” “Biscuit ගේ කූඩුව ටිකක් ගඳයි.” දැක්කද? වැදගත් එක හැංගිලා තිබුණේ මැද! ඉතින් දැන් පාට තියෙනවා. “දැනගත්තට කමක් නැහැ” කියන ඒවා අළු පාටයි, “හ්ම්, අමුතුයි” කියන ඒවා කහ පාටයි, “ඉක්මනට එන්න!” කියන ඒවා රතු පාටයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පූසෙක් ඤාව් ගාන විදි ගොඩක් තියෙනවා. එකකින් කියන්නේ “මට කම්මැලියි” කියලා, තව එකකින් කියන්නේ “මම almirah එකේ හිර වෙලා” කියලා.

#### Advanced

**How it works**

- **The usual levels,** from quiet to loud: trace, debug, info, warn, error and fatal (OpenTelemetry).
- **What they mean:** debug is for whoever’s writing the program. Info says what normally happens. Warn means that something’s strange, but it went on. Error means that something failed, and somebody should look at it (general).
- **A threshold decides what’s written.** With 1,000 rentals, it was 14,010 lines from debug on, 2,010 from info on, and 10 from warn on. The 10 errors were always there (tried out).
- **Make it possible to change the level without a new release.** Then you can turn debug on for ten minutes when you need it (general).
- **A customer’s typing mistake isn’t an error of the shop.** If everything’s an error, nobody looks any more (general).
- **Numbers behind the names:** in OpenTelemetry, info starts at 9 and error at 17. So different programs can be compared (OpenTelemetry).

**Example**

_Which notes are kept?_

```
const LOUD = {
  debug: 5, info: 9,
  warn: 13, error: 17 };
const keep = (level, from) =>
  LOUD[level] >= LOUD[from];

keep("debug", "info"); // false
keep("info", "info");  // true
keep("error", "warn"); // true
```

**මෙය වැඩ කරන හැටි**

- **සාමාන්‍යයෙන් තියෙන levels:** සද්දේ අඩු එකේ ඉඳන් වැඩි එකට: trace, debug, info, warn, error, fatal (OpenTelemetry).
- **ඒවායේ තේරුම:** Debug තියෙන්නේ program එක ලියන කෙනාට. Info කියන්නේ සාමාන්‍යයෙන් වෙන දේ. Warn කියන්නේ මොකක්ද අමුතුයි, ඒත් වැඩේ ගියා කියලා. Error කියන්නේ මොකක්හරි fail වුණා, කවුරුහරි බලන්න ඕනේ කියලා (general).
- **ලියන්නේ මොනවද කියලා threshold එකකින් තීරණය වෙනවා:** Rentals 1,000කට, debug ඉඳන් lines 14,010යි, info ඉඳන් 2,010යි, warn ඉඳන් 10යි. Errors 10 හැම වෙලේම තිබුණා (try කරලා බැලුවා).
- **අලුත් release එකක් නැතුව level එක මාරු කරන්න පුළුවන් වෙන්න හදන්න:** එතකොට ඕනේ වෙලාවට විනාඩි දහයකට debug on කරන්න පුළුවන් (general).
- **Customer කෙනෙක් type කරද්දී වරද්දන එක shop එකේ error එකක් නෙවෙයි:** ඔක්කොම errors නම්, අන්තිමට කවුරුත් බලන්නේ නැහැ (general).
- **නම් පිටිපස්සේ ගණන් තියෙනවා:** OpenTelemetry වල info පටන් ගන්නේ 9න්, error 17න්. ඉතින් වෙන වෙන programs සංසන්දනය කරන්න පුළුවන් (OpenTelemetry).

**උදාහරණය**

_තියාගන්නේ මොන notes ද?_

```
const LOUD = {
  debug: 5, info: 9,
  warn: 13, error: 17 };
const keep = (level, from) =>
  LOUD[level] >= LOUD[from];

keep("debug", "info"); // false
keep("info", "info");  // true
keep("error", "warn"); // true
```

_Words to know:_ Log level, Threshold, Debug log · _Message:_ Lock 7 doesn’t answer

---

## Good habits · හොඳ පුරුදු

### 4. One line for the whole job · මුළු වැඩේටම එක line එකක්

**Watch:** Kai brings a bike back, and the Bike shop writes a note for each little thing that it does (“20 little notes…”). Lots of others are doing the same right now, so they get all mixed up (“50 returns, all mixed”). Mia has to pick them out one by one (“reading 972 lines…”). From now on, the Bike shop collects everything about one return, and writes it down when it’s finished (“one note at the end ✓”). There’s exactly one for each return (“50 returns, 50 notes ✓”), and Mia only needs one look (“all in one line ✓”).

**බලන්න:** Kai bike එකක් ගේනවා, Bike shop එක තමන් කරන පුංචි හැම දේකටම note එකක් ලියනවා (“පුංචි notes 20ක්…”). ඒ වෙලාවෙම තව ගොඩක් අය ගේනවා, ඉතින් notes ඔක්කොම කලවම් (“bikes 50ක්, කලවම්”). Mia ට ඒවා එකින් එක තෝරන්න වෙනවා (“lines 972ක් කියවනවා…”). දැන් ඉඳන් Bike shop එක එක bike එකක් ගැන ඔක්කොම එකතු කරලා, ඉවර වුණාම ලියනවා (“අන්තිමට එක note එකයි ✓”). හැම bike එකකටම හරියටම එකයි (“bikes 50යි, notes 50යි ✓”), Mia ට එක පාරක් බැලුවම ඇති (“ඔක්කොම එක line එකක ✓”).

#### Beginner

**In simple words**

“Opened the cage.” “Took a nut.” “Biscuit’s sniffing.” “Biscuit’s eating.” “Closed the cage.” That’s five notes for one nut! And in between, somebody else wrote about the goldfish. Better wait until you’ve finished, and then write: “Fed Biscuit: one nut, two minutes, he was happy.”

**Like in real life**

After the holidays, you tell your friend about the whole trip. You don’t ring up after every ice cream.

**සරලව කිව්වොත්**

“කූඩුව ඇරියා.” “Nut එකක් ගත්තා.” “Biscuit ඉඹලා බලනවා.” “Biscuit කනවා.” “කූඩුව වැහුවා.” එක nut එකකට notes පහක්! ඒ මදිවට, මැද්දෙන් තව කෙනෙක් goldfish ගැන ලියලා. ඉවර වෙනකම් ඉඳලා මෙහෙම ලියන එක හොඳයි: “Biscuit ට කන්න දුන්නා: nut එකයි, විනාඩි දෙකයි, හරිම සතුටුයි.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නිවාඩුව ඉවර වුණාම යාළුවට මුළු trip එකම කියනවා. Ice cream එකක් කන හැම පාරම call කරන්නේ නැහැ.

#### Advanced

**How it works**

- **One wide line at the end of each job,** with everything that’s known by then: who, what, how long, how it ended. It’s sometimes called a canonical log line (general).
- **What it saves:** 50 jobs at the same time wrote 20 lines each. The 20 lines of one job were spread over 972 and 942 lines. With one line for each job, there were 50 in all (tried out).
- **It answers questions with one search:** all returns over 5 seconds, at lock 7, from app 2.3. No lines have to be put together first (general).
- **Collect the details on the way,** in an object that belongs to this one job. In Node, AsyncLocalStorage can hold it (general). See Observability.
- **Write it in finally,** so that it’s written even if the job fails (general).
- **The weak spot:** if the program is killed in the middle, the line is never written. So one short line at the start is useful for long jobs (general).

**Example**

_One note for each bike_

```
const lines = [];
function giveBack(bike) {
  const note = { what: "back", bike };
  try {
    note.lock = bike === 7
      ? "jammed" : "closed";
    note.ok = note.lock === "closed";
  } finally {
    lines.push(JSON.stringify(note));
  }
}

[7, 8].forEach(giveBack);
lines.length; // 2
lines[0].includes("jammed"); // true
```

**මෙය වැඩ කරන හැටි**

- **හැම වැඩක්ම ඉවර වෙනකොට විස්තර පිරුණු එක line එකක්:** ඒ වෙනකොට දන්න ඔක්කොම එක්ක: කවුද, මොකක්ද, කොච්චර වෙලාද, ඉවර වුණේ කොහොමද. සමහර අය ඒකට canonical log line කියනවා (general).
- **ඉතුරු වෙන වැඩ:** එක වෙලාවෙම වැඩ 50ක් lines 20 ගාණේ ලිව්වා. එක වැඩක lines 20, lines 972කයි 942කයි අතරේ විසිරිලා තිබුණා. වැඩකට එක line එක ගාණේ නම්, ඔක්කොම 50යි (try කරලා බැලුවා).
- **එක search එකකින් ප්‍රශ්න වලට උත්තර:** තත්පර 5කට වඩා ගිය, lock 7 එකේ, app 2.3 එකෙන් ආපු ඔක්කොම bikes. කලින් lines එකතු කරන්න ඕනේ නැහැ (general).
- **යන ගමන් විස්තර එකතු කරන්න:** ඒ, මේ වැඩේට විතරක් අයිති object එකක. Node වල ඒක AsyncLocalStorage එකේ තියන්න පුළුවන් (general). Observability බලන්න.
- **ඒක finally ඇතුළේ ලියන්න:** එතකොට වැඩේ fail වුණත් line එක ලියවෙනවා (general).
- **දුර්වල තැන:** මැද්දේදී program එක නැවතුණොත් line එක ලියවෙන්නේම නැහැ. ඉතින් දිග වැඩ වලට, පටන් ගන්නකොට පුංචි line එකක් ලියන එකත් හොඳයි (general).

**උදාහරණය**

_හැම bike එකකටම එක note එකයි_

```
const lines = [];
function giveBack(bike) {
  const note = { what: "back", bike };
  try {
    note.lock = bike === 7
      ? "jammed" : "closed";
    note.ok = note.lock === "closed";
  } finally {
    lines.push(JSON.stringify(note));
  }
}

[7, 8].forEach(giveBack);
lines.length; // 2
lines[0].includes("jammed"); // true
```

_Words to know:_ Canonical log line, Structured log, AsyncLocalStorage · _Message:_ Everything about one return, in one line

---

### 5. Write an error down once · Error එකක් එක පාරක් ලියන්න

**Watch:** Lock 7 doesn’t answer, and the Lock service writes that down (“lock 7: no answer ✗”). It tells the Bike shop, which writes it down as well, twice even (“return failed ✗”). So one jammed lock has become three errors (“3 errors”), and Mia thinks that everything’s broken (“3 things broken?!”). So now, the Lock service only passes it on (“I’ll pass it on”). The Bike shop writes it down once, with the reason (“once, with its cause ✓”). There’s one problem and one error (“1 error ✓”), and Mia knows what to do (“lock 7 needs oil ✓”).

**බලන්න:** Lock 7 එකෙන් උත්තරයක් නැහැ, Lock service එක ඒක ලියනවා (“lock 7: උත්තරයක් නැහැ ✗”). ඒක Bike shop එකට කියනවා, ඒකත් ලියනවා, ඒ මදිවට දෙපාරක් (“බාර ගන්න එක fail ✗”). ඉතින් හිර වුණ එක lock එකක් errors තුනක් වෙලා (“errors 3යි”), Mia හිතන්නේ ඔක්කොම කැඩිලා කියලා (“කැඩිලා තුනක්?!”). ඉතින් දැන් Lock service එක ඒක ඉස්සරහට දෙනවා විතරයි (“මම ඉස්සරහට දෙනවා”). Bike shop එක ඒක එක පාරක් ලියනවා, හේතුවත් එක්කම (“එක පාරයි, හේතුවත් ✓”). ප්‍රශ්නේ එකයි, error එකත් එකයි (“error 1යි ✓”), කරන්න ඕනේ දේ Mia දන්නවා (“lock 7ට තෙල් ඕනේ ✓”).

#### Beginner

**In simple words**

Biscuit’s wheel squeaks. Mrs Green writes: “It squeaks!” She tells Mr Brown, and he writes: “It squeaks!” He tells the twins, and they write: “IT SQUEAKS!” In the evening, the family reads it on the phone: three broken wheels! No, just one. Whoever fetches the oil writes it down.

**Like in real life**

One person rings the fire brigade, and tells them everything. Not all the neighbours one after the other.

**සරලව කිව්වොත්**

Biscuit ගේ රෝදේ කීරි කීරි ගානවා. Mrs Green ලියනවා: “ඒක කීරි ගානවා!” එයා Mr Brown ට කියනවා, එයත් ලියනවා: “ඒක කීරි ගානවා!” එයා නිවුන්නු දෙන්නට කියනවා, එයාලත් ලියනවා: “ඒක කීරි ගානවාආආ!” හවසට පවුලේ අය phone එකෙන් ඒක කියවනවා: කැඩිච්ච රෝද තුනක්! නැහැ, එකයි. ලියන්න ඕනේ තෙල් ගේන කෙනා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගිනි නිවන හමුදාවට call කරලා ඔක්කොම කියන්නේ එක්කෙනයි. අල්ලපු ගෙවල් වල ඔක්කොම එකාට පස්සේ එකා නෙවෙයි.

#### Advanced

**How it works**

- **Either write it down, or pass it on.** If you do both on every floor, 100 failures become 300 error lines (tried out).
- **Write it down where it’s decided what happens next:** where the customer gets an answer, or where it’s tried again (general).
- **Add what you know when you pass it on:** new Error("return failed", { cause: error }). So nothing of the first error is lost (general).
- **Careful with JSON:** JSON.stringify(error) gives {}. The message, the cause and the stack trace are missing (tried out). So take them out yourself, or let a library such as Pino do it (general).
- **The stack trace** shows the way through the program to the spot where it happened. Keep it in the log, and don’t show it to customers (general).
- **Errors that nobody catches** should be written down, too. After that, it’s safest to let the program stop and start again (Node docs).

**Example**

_An error, together with its cause_

```
const first = new Error("no answer");
const error = new Error(
  "return failed", { cause: first });

JSON.stringify(error); // {}

const note = (e) => e && {
  message: e.message,
  cause: note(e.cause),
};
note(error).message; // return failed
note(error).cause;
// { message: "no answer" }
```

**මෙය වැඩ කරන හැටි**

- **එක්කෝ ලියන්න, නැත්නම් ඉස්සරහට දෙන්න:** හැම තට්ටුවකම දෙකම කළොත්, failures 100ක් error lines 300ක් වෙනවා (try කරලා බැලුවා).
- **ඊළඟට මොකද කරන්නේ කියලා තීරණය වෙන තැන ලියන්න:** ඒ, customer ට උත්තරයක් දෙන තැන, නැත්නම් ආයෙත් try කරන තැන (general).
- **ඉස්සරහට දෙනකොට, දන්න දේත් එකතු කරන්න:** new Error("return failed", { cause: error }). එතකොට මුල් error එකේ මුකුත් නැති වෙන්නේ නැහැ (general).
- **JSON එක්ක පරිස්සම් වෙන්න:** JSON.stringify(error) කළාම එන්නේ {}. Message එක, cause එක, stack trace එක නැහැ (try කරලා බැලුවා). ඉතින් ඒවා ඔයාම ගන්න, නැත්නම් Pino වගේ library එකකට දෙන්න (general).
- **Stack trace එක:** ඒකෙන් පෙන්නන්නේ error එක වුණ තැනට program එක ඇතුළෙන් ආපු පාර. ඒක log එකේ තියාගන්න, customers ලාට පෙන්නන්න එපා (general).
- **කවුරුත් අල්ලගත්තේ නැති errors:** ඒවත් ලියන්න ඕනේ. ඊට පස්සේ program එක නවත්තලා ආයෙ පටන් ගන්න එක තමයි ආරක්ෂිතම (Node docs).

**උදාහරණය**

_Error එකක්, හේතුවත් එක්කම_

```
const first = new Error("no answer");
const error = new Error(
  "return failed", { cause: first });

JSON.stringify(error); // {}

const note = (e) => e && {
  message: e.message,
  cause: note(e.cause),
};
note(error).message; // return failed
note(error).cause;
// { message: "no answer" }
```

_Words to know:_ Stack trace, Error cause, Uncaught error · _Message:_ One error, together with its cause

---

### 6. Out of the program · Program එකෙන් එළියට

**Watch:** The Bike shop keeps its notes in a file of its own (“notes stay with me”). At night, its machine is replaced by a new one, and the file’s gone with the old one (“machine replaced ✗”). Kai’s question comes the next morning, and there’s nothing left (“no notes at all ✗”). So now, the Bike shop just says what it’s doing, and doesn’t care who’s listening (“I just say it ✓”). The Log collector picks up every line (“I’m listening ✓”), and takes it to the Log store (“kept safe ✓”). The next time a machine’s replaced, everything’s still there (“all still here ✓”).

**බලන්න:** Bike shop එක තමන්ගේ notes තියාගන්නේ තමන්ගේම file එකක (“notes තියෙන්නේ මා ළඟ”). රෑ, ඒකේ machine එක අලුත් එකකට මාරු කරනවා, පරණ එකත් එක්ක file එකත් නැති වෙනවා (“machine එක මාරු කළා ✗”). Kai ගේ ප්‍රශ්නේ එන්නේ ඊළඟ දවසේ උදේ, ඒ වෙනකොට මුකුත් ඉතුරු නැහැ (“එක note එකක්වත් නැහැ ✗”). ඉතින් දැන් Bike shop එක කරන දේ කියනවා විතරයි, අහන්නේ කවුද කියලා බලන්නේ නැහැ (“මම කියනවා විතරයි ✓”). Log collector එක හැම line එකක්ම ගන්නවා (“මම අහගෙන ඉන්නේ ✓”), ඒවා Log store එකට ගෙනියනවා (“පරිස්සමට තියෙනවා ✓”). ඊළඟ පාර machine එකක් මාරු කළත් ඔක්කොම තියෙනවා (“ඔක්කොම තාම තියෙනවා ✓”).

#### Beginner

**In simple words**

The notebook lies in the cage. That’s handy, isn’t it? Until Biscuit’s hungry. Crunch, crunch, and Tuesday’s gone! So the notebook doesn’t stay in the cage any more. Whoever has something to say says it out loud, and Grandma writes it down in the next room. Biscuit can’t get at it there.

**Like in real life**

An umbrella in the car is no help when the car’s gone.

**සරලව කිව්වොත්**

පොත තියෙන්නේ කූඩුව ඇතුළේ. ලේසියි නේද? Biscuit ට බඩගිනි වෙනකම්. කරස් කරස්, අඟහරුවාදා ඉවරයි! ඉතින් දැන් පොත කූඩුවේ තියන්නේ නැහැ. මොකක්හරි කියන්න තියෙන කෙනා හයියෙන් කියනවා, ආච්චි අල්ලපු කාමරේ ඉඳන් ඒක ලියනවා. Biscuit ට එතනට යන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එකේ තියෙන කුඩෙන් වැඩක් නැහැ, car එකම නැති වුණොත්.

#### Advanced

**How it works**

- **The program only writes to standard output,** usually one event for each line, and straight away. It doesn’t care about files, or where the lines end up (12-factor).
- **Whatever runs the program collects the lines,** and takes them to where they’re kept (12-factor). That’s Docker, Kubernetes or a cloud, for example (general).
- **While you’re developing,** you simply see the same lines in your terminal (12-factor).
- **The last lines are in danger,** and often they’re the important ones. A program wrote 5,000 lines in one go through a buffer, and stopped at once with process.exit(). None of them arrived. When it wrote bit by bit, the last 50 were missing (tried out).
- **Let it finish.** With process.exitCode = 1 instead, all 5,000 arrived (tried out). The Node docs recommend that, too (Node docs).
- **console.log doesn’t always wait.** Into a file, it does. Into a pipe, it waits on Windows, but not on Linux. So there, process.exit() can cut off the last lines (Node docs).

**Example**

_What’s still in the box_

```
const arrived = [];
let box = [];
const flush = () => {
  arrived.push(...box); box = []; };
const write = (line) => {
  box.push(line);
  if (box.length === 50) flush();
};

const all = Array(120).fill("line");
all.forEach(write);
// and now it crashes
arrived.length; // 100
box.length;     // 20 are lost
```

**මෙය වැඩ කරන හැටි**

- **Program එක ලියන්නේ standard output එකට විතරයි:** ගොඩක් වෙලාවට event එකකට එක line එකක්, ඒත් එවෙලේම. Files ගැනවත්, lines අන්තිමට යන තැන ගැනවත් ඒක හොයන්නේ නැහැ (12-factor).
- **Program එක දුවවන දේ lines එකතු කරනවා:** ඒවා තියාගන්න තැනට ගෙනියන්නෙත් ඒකයි (12-factor). උදාහරණයක් විදිහට Docker, Kubernetes, නැත්නම් cloud එකක් (general).
- **ඔයා develop කරන අතරේ:** ඒ lines ටිකම ඔයාගේ terminal එකේ පේනවා (12-factor).
- **අවදානම තියෙන්නේ අන්තිම lines වලට:** ගොඩක් වෙලාවට වැදගත්ම ඒවත් ඒවායි. Program එකක් buffer එකක් හරහා එක පාරටම lines 5,000ක් ලියලා, process.exit() එකෙන් එවෙලේම නැවතුණා. එකක්වත් ආවේ නැහැ. ටික ටික ලිව්වම, අන්තිම 50 නැති වුණා (try කරලා බැලුවා).
- **ඉවර කරන්න ඉඩ දෙන්න:** ඒ වෙනුවට process.exitCode = 1 දැම්මම, 5,000ම ආවා (try කරලා බැලුවා). Node docs වලත් කියන්නේ ඒක කරන්න කියලා (Node docs).
- **console.log හැම වෙලේම බලන් ඉන්නේ නැහැ:** File එකකට නම් ඉන්නවා. Pipe එකකට නම් Windows වල ඉන්නවා, ඒත් Linux වල නැහැ. ඉතින් එතනදී process.exit() එකෙන් අන්තිම lines කැපෙන්න පුළුවන් (Node docs).

**උදාහරණය**

_පෙට්ටියේ තාම ඉතුරු වෙලා තියෙන දේ_

```
const arrived = [];
let box = [];
const flush = () => {
  arrived.push(...box); box = []; };
const write = (line) => {
  box.push(line);
  if (box.length === 50) flush();
};

const all = Array(120).fill("line");
all.forEach(write);
// and now it crashes
arrived.length; // 100
box.length;     // 20 are lost
```

_Words to know:_ Standard output, Log collector, Buffer · _Message:_ Everything about one return, in one line

---

## Too many notes · Notes වැඩි වුණාම

### 7. When writing gets in the way · ලියන එකම කරදරයක් වුණාම

**Watch:** Lock 7 is jammed again, and the Lock service keeps trying (“lock 7: again, again…”). Each time, the Bike shop writes a line (“1,000 lines each time”). It’s so busy writing that Kai has to wait (“slow today…”), and all that’s left in the Log store is lock 7 (“lock 7, lock 7, lock 7”). So from now on, the Bike shop counts instead of repeating itself (“same again: 999 times ✓”). Kai gets an answer quickly (“quick again ✓”), and Mia finds something that nobody had noticed (“oh, a flat tyre! ✓”).

**බලන්න:** Lock 7 ආයෙත් හිර වෙලා, Lock service එක දිගටම try කරනවා (“lock 7: ආයෙ, ආයෙත්…”). හැම පාරම Bike shop එක line එකක් ලියනවා (“හැම පාරම lines 1,000”). ලියන එකේම busy නිසා Kai ට බලන් ඉන්න වෙනවා (“අද හෙමින්…”), Log store එකේ තියෙන්නේ lock 7 විතරයි (“lock 7, lock 7, lock 7”). ඉතින් දැන් ඉඳන් Bike shop එක ආයෙ ආයෙ කියන්නේ නැතුව ගණන් කරනවා (“ආයෙත් ඒකම: 999 පාරක් ✓”). Kai ට ඉක්මනට උත්තරයක් එනවා (“ආයෙත් ඉක්මන් ✓”), කවුරුත් දැක්කේ නැති දෙයක් Mia ට හම්බ වෙනවා (“ආ, tyre එකක හුළං නැහැ ✓”).

#### Beginner

**In simple words**

The twins are looking after Biscuit today, and they write down everything: “He’s running.” “He’s running.” “He’s running.” Page after page! Biscuit’s hungry, but the twins have no time. They’re writing. And that the water bottle’s empty? That’s on page 40, right at the bottom. “He ran for an hour” would’ve been enough.

**Like in real life**

Next door’s dog barks at every leaf. When somebody really comes over the fence, nobody gets up.

**සරලව කිව්වොත්**

අද Biscuit ව බලාගන්නේ නිවුන්නු දෙන්නා, එයාලා ඔක්කොම ලියනවා: “එයා දුවනවා.” “එයා දුවනවා.” “එයා දුවනවා.” පිටු පිටු ගණන්! Biscuit ට බඩගිනියි, ඒත් නිවුන්නු දෙන්නට වෙලාවක් නැහැ. එයාලා ලියනවා. වතුර බෝතලේ හිස් කියලා තියෙන්නෙත් 40 වෙනි පිටුවේ, යටින්ම. “පැයක් දිව්වා” කියලා ලිව්වා නම් ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අල්ලපු ගෙදර බල්ලා හැම කොළේකටම බුරනවා. ඇත්තටම කවුරුහරි වැටෙන් පැන්නම කවුරුත් නැගිටින්නේ නැහැ.

#### Advanced

**How it works**

- **Writing takes time, too.** With 1 line for each request, the answer took 0.6 and 2.1 ms. With 1,000 lines, it was 4.6 and 8.8 ms (tried out). While Node waits for a line to be written, it can’t do anything else (Node docs).
- **Count repeated lines:** “the same again, 999 times”. 300 requests then wrote 600 lines instead of 300,000, and took no longer than with one line (tried out).
- **Limit how many lines of one kind** are written each minute, and say how many were left out (general).
- **Keep only a part of what’s normal,** but every error (general). See “One in a hundred” in Observability.
- **Decide what happens if nobody picks the lines up.** Normally, Docker lets the program wait. It can also put the lines in a box of 1 MB. When that’s full, new lines are thrown away (Docker docs).
- **No line for each turn of a loop.** One line after the loop is nearly always enough (general).

**Example**

_Counting instead of repeating_

```
const lines = [];
let last, times = 0;
function note(text) {
  if (text === last) return times++;
  if (times) lines.push(
    `same again: ${times} times`);
  lines.push(text);
  last = text; times = 0;
}
const all = [..."77777", "flat tyre"];
all.forEach(note);

lines.length; // 3 instead of 6
lines[1];     // same again: 4 times
```

**මෙය වැඩ කරන හැටි**

- **ලියන එකටත් වෙලාව යනවා:** Request එකකට line එකක් ගාණේ, උත්තරේට 0.6 msයි 2.1 msයි ගියා. Lines 1,000ක් එක්ක 4.6 msයි 8.8 msයි (try කරලා බැලුවා). Line එකක් ලියවෙනකම් Node බලන් ඉන්න වෙලාවට, ඒකට වෙන මුකුත් කරන්න බැහැ (Node docs).
- **ආයෙ ආයෙ එන lines ගණන් කරන්න:** “ආයෙත් ඒකම, 999 පාරක්”. එතකොට requests 300කින් lines 300,000ක් වෙනුවට ලියවුණේ 600යි, ගිය වෙලාව එක line එකක් ලියනකොට ගිය වෙලාවට වඩා වැඩි වුණෙත් නැහැ (try කරලා බැලුවා).
- **එකම වර්ගේ lines වලට සීමාවක් දාන්න:** විනාඩියකට කීයක්ද කියලා, කීයක් අත ඇරියද කියලත් ලියන්න (general).
- **සාමාන්‍ය ඒවායින් කොටසක් විතරක් තියාගන්න:** ඒත් errors ඔක්කොම තියාගන්න (general). Observability එකේ “සීයෙන් එකක්” බලන්න.
- **කවුරුත් lines ගන්නේ නැත්නම් මොකද කරන්නේ කියලා තීරණය කරන්න:** සාමාන්‍යයෙන් Docker program එකව බලන් ඉන්න තියනවා. නැත්නම් lines 1 MB පෙට්ටියකට දාන්නත් පුළුවන්. ඒක පිරුණාම අලුත් lines විසි කරනවා (Docker docs).
- **Loop එකක් කැරකෙන හැම පාරටම line එකක් එපා:** Loop එකෙන් පස්සේ එක line එකක්, ගොඩක් වෙලාවට ඒක ඇති (general).

**උදාහරණය**

_ආයෙ ආයෙ කියන්නේ නැතුව ගණන් කරනවා_

```
const lines = [];
let last, times = 0;
function note(text) {
  if (text === last) return times++;
  if (times) lines.push(
    `same again: ${times} times`);
  lines.push(text);
  last = text; times = 0;
}
const all = [..."77777", "flat tyre"];
all.forEach(note);

lines.length; // 3 instead of 6
lines[1];     // same again: 4 times
```

_Words to know:_ Log flood, Rate limit, Back pressure · _Message:_ The same again, 999 times

---

### 8. Find it, and throw it away · හොයාගන්න, විසි කරන්න

**Watch:** The Log store has never thrown anything away (“three years of notes”). When Mia looks for something, it takes ages (“searching…”), and it costs more every month. Who needs to know which bike was rented three years ago on a Tuesday? So Mia makes a rule (“14 days, then gone ✓”). Only the bills are kept for longer, and somewhere else. Kai asks about yesterday (“which bike was mine?”), and Mia finds it at once (“found it at once ✓”).

**බලන්න:** Log store එක කවදාවත් මුකුත් විසි කරලා නැහැ (“අවුරුදු තුනක notes”). Mia මොකක්හරි හොයනකොට හරියට වෙලා යනවා (“හොයනවා…”), හැම මාසෙම වියදමත් වැඩි වෙනවා. අවුරුදු තුනකට කලින් අඟහරුවාදාවක කුලියට ගත්තේ මොන bike එකද කියලා කාට ඕනේද? ඉතින් Mia rule එකක් හදනවා (“දවස් 14කට විතරයි ✓”). Bills විතරක් ඊට වඩා කල් තියාගන්නවා, ඒත් වෙන තැනක. Kai ඊයේ ගැන අහනවා (“මගේ bike එක මොකක්ද?”), Mia එවෙලේම ඒක හොයාගන්නවා (“එවෙලේම හොයාගත්තා ✓”).

#### Beginner

**In simple words**

There are 47 full notebooks next to the cage now. Where does it say what Biscuit weighed last week? You’d have to look through a whole mountain! And who still wants to know what he ate three years ago? So: this week’s notebook stays by the cage. The one from last week goes on the shelf. And the old ones go in the paper bin. Or to Biscuit, for his nest!

**Like in real life**

You keep the receipt for your new shoes for as long as you could take them back. Not the one for every bread roll.

**සරලව කිව්වොත්**

දැන් කූඩුව ළඟ පිරිච්ච පොත් 47ක් තියෙනවා. ගිය සතියේ Biscuit ගේ බර තියෙන්නේ මොන එකේද? කන්දක්ම බලන්න වෙනවා! අවුරුදු තුනකට කලින් එයා කෑවේ මොනවද කියලා දැන් කාට ඕනේද? ඉතින්: මේ සතියේ පොත කූඩුව ළඟ. ගිය සතියේ එක රාක්කේ. පරණ ඒවා කුණු කූඩේට. නැත්නම් Biscuit ට, එයාගේ කැදැල්ලට!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් සපත්තු වල receipt එක තියාගන්නේ ඒවා ආපහු දෙන්න පුළුවන් කාලෙට. හැම පාන් ගෙඩියකම receipt එක තියාගන්නේ නැහැ.

#### Advanced

**How it works**

- **How long you keep logs is called retention.** Decide it on purpose: long enough for what you need, and for what the law asks. And no longer (OWASP).
- **Different kinds, different times.** Debug lines for days, normal ones for weeks, and security events for longer (general).
- **It adds up:** 500 lines a second with 200 bytes each are 8.6 GB a day, and 260 GB in 30 days (worked out).
- **Old logs can be cheap.** They repeat themselves, so they get very small: 260 KB became 31 KB (tried out). Slow, cheap storage is enough for them (general).
- **An index makes searching quick,** but it needs room, too. Some log stores only index a few details, and read through the rest (general).
- **Not everybody may read everything.** Write down who has looked, and protect logs from being changed (OWASP).

**Example**

_How long is a line kept?_

```
const days = {
  debug: 3, info: 14, warn: 14,
  error: 90 };
const keep = (line) =>
  line.age <= days[line.level];

keep({ level: "debug", age: 5 });
// false
keep({ level: "error", age: 60 });
// true

const gb = 500 * 200 * 86400 / 1e9;
gb.toFixed(1); // 8.6 GB a day
```

**මෙය වැඩ කරන හැටි**

- **Logs තියාගන්න කාලෙට කියන්නේ retention කියලා:** ඒක හිතලා තීරණය කරන්න: ඔයාට ඕනේ කාලෙටයි, නීතියෙන් ඉල්ලන කාලෙටයි ඇති වෙන්න. ඊට වඩා එපා (OWASP).
- **වෙනස් වර්ග, වෙනස් කාල:** Debug lines දවස් ගාණකට, සාමාන්‍ය ඒවා සති ගාණකට, security events ඊටත් වඩා කල් (general).
- **ඒවා එකතු වෙනවා:** තත්පරේකට bytes 200 ගාණේ lines 500ක් කියන්නේ දවසකට 8.6 GB, දවස් 30කට 260 GB (ගණන් හදලා).
- **පරණ logs තියාගන්න ලාබයි:** ඒවායේ එකම දේ ආයෙ ආයෙ තියෙන නිසා, හරියට පොඩි වෙනවා: 260 KB, 31 KB වුණා (try කරලා බැලුවා). හෙමින් යන, ලාබ storage එකක් ඒවට ඇති (general).
- **Index එකක් තිබ්බම ඉක්මනට හොයන්න පුළුවන්:** ඒත් ඒකටත් ඉඩ ඕනේ. සමහර log stores විස්තර කීපෙකට විතරක් index එකක් හදලා, ඉතුරු ටික කියවගෙන යනවා (general).
- **හැමෝටම ඔක්කොම කියවන්න දෙන්න හොඳ නැහැ:** බැලුවේ කවුද කියලා ලියන්න, කවුරුත් logs වෙනස් කරන්නේ නැති වෙන්න බලාගන්න (OWASP).

**උදාහරණය**

_Line එකක් කොච්චර කල් තියාගන්නවද?_

```
const days = {
  debug: 3, info: 14, warn: 14,
  error: 90 };
const keep = (line) =>
  line.age <= days[line.level];

keep({ level: "debug", age: 5 });
// false
keep({ level: "error", age: 60 });
// true

const gb = 500 * 200 * 86400 / 1e9;
gb.toFixed(1); // 8.6 GB a day
```

_Words to know:_ Retention, Index, Log store · _Message:_ What happened to rental 42

---

## Scenarios

## Scenario: Only on Kai’s phone · Kai ගේ phone එකේ විතරයි

The page is broken for Kai, but nobody at the shop hears about it.

Kai ට page එක වැඩ කරන්නේ නැහැ, ඒත් shop එකේ කවුරුත් ඒක දන්නේ නැහැ.

### 1. Nobody hears about it · කාටවත් ඇහෙන්නේ නැහැ

**Watch:** Kai taps on a bike, but nothing happens (“nothing happens…”). Something’s broken in the page, and it only says so in Kai’s own browser (“error: no map ✗”). The Bike shop never gets a request (“nobody’s asked me”), so there’s no error in the Log store, either (“0 errors ✓”). Mia thinks that it’s a quiet day (“all quiet today”).

**බලන්න:** Kai bike එකක් tap කරනවා, ඒත් මුකුත් වෙන්නේ නැහැ (“මුකුත් වෙන්නේ නැහැ…”). Page එකේ මොකක්හරි කැඩිලා, ඒත් ඒක කියන්නේ Kai ගේම browser එකේ විතරයි (“error: map එක නැහැ ✗”). Bike shop එකට request එකක් එන්නේම නැහැ (“කවුරුත් ඇහුවේ නැහැ”), ඉතින් Log store එකෙත් error එකක් නැහැ (“errors 0යි ✓”). Mia හිතන්නේ අද නිදහස් දවසක් කියලා (“අද හරිම නිශ්ශබ්දයි”).

#### Beginner

**In simple words**

Biscuit’s staying at your cousin’s for a day. There, he gets hiccups! But the notebook’s at your house. So there’s nothing in it. “He had a lovely day,” says Grandma, and shuts the notebook.

**Like in real life**

You’re stuck in the lift, and press the button with the bell. But it isn’t connected to anything.

**සරලව කිව්වොත්**

Biscuit දවසකට ඔයාගේ cousin ගේ ගෙදර. එහෙදී එයාට ඉක්කාව හැදෙනවා! ඒත් පොත තියෙන්නේ ඔයාගේ ගෙදර. ඉතින් ඒකේ මුකුත් නැහැ. “එයාට හරිම ලස්සන දවසක්” කියලා ආච්චි පොත වහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා lift එකේ හිර වෙලා, bell එක තියෙන button එක ඔබනවා. ඒත් ඒක මුකුත් එක්ක connect කරලා නැහැ.

#### Advanced

**How it works**

- **What’s written to the console in the browser stays there.** Only the person with that phone could see it (general).
- **The page runs on other people’s devices,** with other browsers, old versions and bad connections. Much of what goes wrong there never happens at your desk (general).
- **A silent page looks like a quiet day.** If the request never leaves, the server can’t log anything (general).
- **Two events tell you what nobody caught:** error and unhandledrejection. In the tryout, both of them reported an error, but one that had been caught didn’t turn up (tried out).
- **What the page shows then** is another question. See Error Boundaries.

**Example**

_What does the shop hear about?_

```
const seenAtHome = (error) =>
  error.where === "server" ||
  error.sentHome === true;

seenAtHome({ where: "server" });
// true
seenAtHome({ where: "browser",
  sentHome: false }); // false
```

**මෙය වැඩ කරන හැටි**

- **Browser එකේ console එකට ලියන දේ එතනමයි:** ඒක පේන්නේ ඒ phone එක තියෙන කෙනාට විතරයි (general).
- **Page එක දුවන්නේ වෙන අයගේ devices වල:** වෙන browsers, පරණ versions, හොඳ නැති connections. එහෙ වරදින ගොඩක් දේවල් ඔයාගේ මේසේ උඩදී වෙන්නේ නැහැ (general).
- **සද්ද නැති page එකක් පේන්නේ නිශ්ශබ්ද දවසක් වගේ:** Request එක යන්නේම නැත්නම්, server එකට log කරන්න දෙයක් නැහැ (general).
- **කවුරුත් අල්ලගත්තේ නැති දේ events දෙකකින් කියනවා:** error, unhandledrejection කියන දෙක. Try කරනකොට දෙකෙන්ම error එකක් ආවා, ඒත් කලින් අල්ලගත්ත එකක් ආවේ නැහැ (try කරලා බැලුවා).
- **එතකොට page එක පෙන්නන්නේ මොනවද?** ඒක වෙනම ප්‍රශ්නයක්. Error Boundaries බලන්න.

**උදාහරණය**

_Shop එකට ඇහෙන්නේ මොනවද?_

```
const seenAtHome = (error) =>
  error.where === "server" ||
  error.sentHome === true;

seenAtHome({ where: "server" });
// true
seenAtHome({ where: "browser",
  sentHome: false }); // false
```

_Words to know:_ Uncaught error, Console · _Message:_ Nothing found

---

### 2. The page sends it home · Page එක ඒක ගෙදරට යවනවා

**Watch:** Now Kai’s page reports its errors itself (“error: sent home ✓”). The Bike shop takes the report, with the version of the app (“from app 2.3, thanks ✓”). It goes to the Log store with all the others (“12 times since noon”), and Mia sees what they’ve got in common (“only in app 2.3 ✓”). The map’s repaired (“the map’s back ✓”).

**බලන්න:** දැන් Kai’s page එක තමන්ගේ errors තමන්ම කියනවා (“error: ගෙදරට යැව්වා ✓”). Bike shop එක report එක ගන්නවා, app එකේ version එකත් එක්කම (“app 2.3 එකෙන්, thanks ✓”). ඒක අනිත් ඒවත් එක්ක Log store එකට යනවා (“දවල් ඉඳන් 12 පාරක්”), ඒවා ඔක්කොගෙම එක වගේ තියෙන දේ Mia දකිනවා (“app 2.3 එකේ විතරයි ✓”). Map එක හදනවා (“map එක ආයෙ ආවා ✓”).

#### Beginner

**In simple words**

Your cousin gets a postcard with a stamp on it, ready to post. If anything happens, they write: “Biscuit had hiccups. It was the cucumber.” Into the letterbox it goes, even if they’re just on their way out. Now it’s in the notebook, too!

**Like in real life**

Now the button in the lift rings somebody up, and tells them which lift it is.

**සරලව කිව්වොත්**

ඔයාගේ cousin ට, stamp එකත් ගහපු postcard එකක් දෙනවා, යවන්න විතරයි තියෙන්නේ. මොකක්හරි වුණොත් එයා ලියනවා: “Biscuit ට ඉක්කාව හැදුණා. ඒ පිපිඤ්ඤා නිසා.” එළියට යන ගමන් වුණත් ඒක තැපැල් පෙට්ටියට දානවා. දැන් ඒකත් පොතේ තියෙනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දැන් lift එකේ button එක එබුවම කාට හරි call එකක් යනවා, මොන lift එකද කියලත් කියනවා.

#### Advanced

**How it works**

- **Send it even when the page is being left.** navigator.sendBeacon() hands the report to the browser, which sends it on its own. There’s room for 64 KiB (MDN).
- **Waiting a moment first was too late:** when somebody moved on to another page, 0 of 40 reports arrived. With sendBeacon, it was 40 of 40 (tried out).
- **A plain fetch mostly works, but not always:** when the connections were busy, 14 and 20 of 20 arrived. With keepalive: true, it was all 20 (tried out).
- **Send it when the page is hidden** (visibilitychange), because phones often don’t announce the end of a page (MDN).
- **Send the version, the browser and the page as well,** and keep the source maps, so that the lines can be read again (general).
- **Be careful with what comes in.** Anybody can send you something, so never trust it (OWASP). Limit the size and the number, too (general).

**Example**

_A report, ready to send_

```
const report = (error, app) =>
  JSON.stringify({
    event: "page_error",
    message: error.message, app,
  });
const text = report(
  new Error("no map"), "2.3");

// navigator.sendBeacon("/log", text)
JSON.parse(text).app; // 2.3
```

**මෙය වැඩ කරන හැටි**

- **Page එකෙන් යන වෙලාවේ වුණත් යවන්න:** navigator.sendBeacon() report එක browser එකට දෙනවා, browser එක ඒක තනියම යවනවා. ඉඩ තියෙන්නේ 64 KiB (MDN).
- **මුලින් ටිකක් බලන් ඉඳලා යවන එක පරක්කු වැඩියි:** කෙනෙක් වෙන page එකකට ගියාම reports 40න් 0යි ආවේ. sendBeacon එක්ක 40න් 40ම (try කරලා බැලුවා).
- **සාමාන්‍ය fetch එකක් ගොඩක් වෙලාවට වැඩ, ඒත් හැම වෙලේම නෙවෙයි:** Connections busy වෙලාවට, 20න් ආවේ 14කුයි 20කුයි. keepalive: true එක්ක 20ම ආවා (try කරලා බැලුවා).
- **Page එක හැංගෙනකොට යවන්න:** ඒ visibilitychange එකෙන්. මොකද phones ගොඩක් වෙලාවට page එකක් ඉවර වෙනවා කියලා කියන්නේ නැහැ (MDN).
- **Version එක, browser එක, page එකත් යවන්න:** Source maps තියාගන්න, එතකොට lines ආයෙත් කියවන්න පුළුවන් (general).
- **ඇතුළට එන දේ ගැන පරිස්සම් වෙන්න:** ඕනේ කෙනෙක්ට ඕනේ දෙයක් එවන්න පුළුවන්, ඉතින් ඒක විශ්වාස කරන්න එපා (OWASP). Size එකටයි ගාණටයි සීමාවකුත් දාන්න (general).

**උදාහරණය**

_යවන්න ලෑස්ති report එකක්_

```
const report = (error, app) =>
  JSON.stringify({
    event: "page_error",
    message: error.message, app,
  });
const text = report(
  new Error("no map"), "2.3");

// navigator.sendBeacon("/log", text)
JSON.parse(text).app; // 2.3
```

_Words to know:_ sendBeacon, Error tracking, Source map · _Message:_ Something’s broken in the page

---

## Scenario: The notebook is full · පොත පිරිලා

A log file that nobody shortens fills the disk, and the shop stands still.

කවුරුත් අඩු කරන්නේ නැති log file එකකින් disk එක පිරිලා, shop එක නවතිනවා.

### 1. The file grows and grows · File එක ලොකු වෙනවා, තවත් ලොකු වෙනවා

**Watch:** The Bike shop’s notes are collected, but they stay in a file on its machine as well. Nobody has thought about that (“log file: 40 GB”). One night, there’s no room left (“disk full ✗”). Now it can’t save anything else, either, not even a rental (“can’t rent a bike ✗”). And the notes stop as well, just when Mia needs them (“last note: 03:12 ✗”).

**බලන්න:** Bike shop එකේ notes එකතු කරනවා, ඒත් ඒවා ඒකේ machine එකේ file එකකත් ඉතුරු වෙනවා. කවුරුත් ඒ ගැන හිතුවේ නැහැ (“log file: 40 GB”). දවසක් රෑ, තව ඉඩ නැහැ (“disk එක පිරිලා ✗”). දැන් ඒකට වෙන මුකුත් save කරන්නත් බැහැ, rental එකක්වත් (“bike එකක් ගන්න බැහැ ✗”). Mia ට ඕනේම වෙලාවේ, notes ලියන එකත් නවතිනවා (“අන්තිම note: 03:12 ✗”).

#### Beginner

**In simple words**

The notebooks are piling up around the cage. One more, and another one. One evening, the door of the cage won’t open any more, because the pile’s in the way. Biscuit gets nothing to eat, because there’s so much written about him!

**Like in real life**

The attic’s so full that you can’t get in any more. And that’s where the Christmas tree is.

**සරලව කිව්වොත්**

කූඩුව වටේ පොත් ගොඩ ගැහෙනවා. තව එකක්, තවත් එකක්. දවසක් හවස කූඩුවේ දොර ඇරෙන්නේ නැහැ, පොත් ගොඩ හරස් වෙලා. Biscuit ට කන්න මුකුත් නැහැ, එයා ගැන ලියලා තියෙන දේ වැඩි නිසා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Attic එක පිරිලා, ඇතුළට යන්නවත් බැහැ. Christmas tree එක තියෙන්නෙත් එතන.

#### Advanced

**How it works**

- **A log that nobody shortens takes all the room at some point.** Then other things fail that need the same disk: the database, uploads, temporary files (general).
- **Containers aren’t safe from it, either.** By default, Docker writes the output of each container to a file, and doesn’t limit its size (Docker docs).
- **How quickly?** 500 lines a second with 200 bytes each fill 40 GB in less than 5 days (worked out).
- **The log goes quiet just then,** because it can’t be written, either (general).
- **An attacker can do it on purpose,** by making your program write a lot (OWASP).

**Example**

_How long until 40 GB are full?_

```
const bytes = 500 * 200; // a second
const day = bytes * 86400 / 1e9;

day;                  // 8.64 GB
(40 / day).toFixed(1); // 4.6 days
// the same with debug on: 7 times
(40 / day / 7).toFixed(1); // 0.7
```

**මෙය වැඩ කරන හැටි**

- **කවුරුත් අඩු කරන්නේ නැති log එකක්, කවදාහරි ඉඩ ඔක්කොම ගන්නවා:** එතකොට ඒ disk එකම ඕනේ අනිත් දේවලුත් fail වෙනවා: database එක, uploads, temporary files (general).
- **Containers වලටත් මේක වෙනවා:** සාමාන්‍යයෙන් Docker හැම container එකකම output එක file එකකට ලියනවා, ඒකේ size එකට සීමාවක් නැහැ (Docker docs).
- **කොච්චර ඉක්මනටද?** තත්පරේකට bytes 200 ගාණේ lines 500කින්, 40 GB පිරෙන්න දවස් 5ක්වත් යන්නේ නැහැ (ගණන් හදලා).
- **Log එක නිශ්ශබ්ද වෙන්නෙත් ඒ වෙලාවෙම:** මොකද ඒකත් ලියන්න බැහැනේ (general).
- **Attacker කෙනෙක්ට ඒක හිතලාම කරන්න පුළුවන්:** ඔයාගේ program එකට ගොඩක් ලියන්න සලස්වලා (OWASP).

**උදාහරණය**

_40 GB පිරෙන්න කොච්චර කල් යනවද?_

```
const bytes = 500 * 200; // a second
const day = bytes * 86400 / 1e9;

day;                  // 8.64 GB
(40 / day).toFixed(1); // 4.6 days
// the same with debug on: 7 times
(40 / day / 7).toFixed(1); // 0.7
```

_Words to know:_ Disk space, Log rotation · _Message:_ The last note before the disk was full

---

### 2. Always a fresh page · හැම වෙලේම අලුත් පිටුවක්

**Watch:** From now on, the Bike shop starts a new file when the old one’s big enough (“new file every 10 MB ✓”). The Log collector has already taken the lines away (“already collected ✓”), so the oldest file can go (“oldest one: deleted ✓”). There are never more than three (“3 files, no more ✓”), and Kai can rent a bike again (“bike rented ✓”).

**බලන්න:** දැන් ඉඳන්, පරණ file එක ඇති තරම් ලොකු වුණාම Bike shop එක අලුත් එකක් පටන් ගන්නවා (“10 MBකට අලුත් file ✓”). Log collector එක දැනටම lines අරන් ගිහින් (“දැනටම අරන් ගියා ✓”), ඉතින් පරණම file එකට යන්න පුළුවන් (“පරණම එක delete කළා ✓”). කවදාවත් තුනකට වඩා නැහැ (“files 3යි, වැඩි නැහැ ✓”), Kai ට ආයෙත් bike එකක් ගන්න පුළුවන් (“bike එක ගත්තා ✓”).

#### Beginner

**In simple words**

By the cage, there’s room for three notebooks now. If a new one comes, the oldest one goes. But only after Grandma has copied the important things! So there’s always room, and the cage opens again.

**Like in real life**

There’s room for ten drawings on the string in the classroom. When a new one’s hung up, the oldest one goes home.

**සරලව කිව්වොත්**

දැන් කූඩුව ළඟ ඉඩ තියෙන්නේ පොත් තුනකට. අලුත් එකක් ආවොත් පරණම එක යනවා. ඒත් ඒ, ආච්චි වැදගත් දේ copy කරගත්තට පස්සේ! ඉතින් හැම වෙලේම ඉඩ තියෙනවා, කූඩුව ආයෙත් ඇරෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Class එකේ ලණුවේ චිත්‍ර දහයක් එල්ලන්න ඉඩ තියෙනවා. අලුත් එකක් එල්ලුවම පරණම එක ගෙදර යනවා.

#### Advanced

**How it works**

- **That’s called log rotation.** A new file starts at a certain size or time, and the oldest one is deleted (general).
- **In the tryout,** 20 MB were written with 3 files of 1 MB. There were never more than 3 MB on the disk (tried out).
- **With Docker,** you set max-size and max-file. Or you use the local driver, which does it by itself (Docker docs).
- **Collect first, then delete.** If the collector’s too slow, lines are lost (general).
- **Raise the alarm before the disk is full,** for example if it’ll be full in four hours. See Observability.
- **Put logs on a disk of their own.** A log that can’t be written mustn’t stop the shop (OWASP).

**Example**

_Never more than three files_

```
let files = [];
const write = (mb) => {
  const now = files[0];
  if (!now || now.mb + mb > 10)
    files.unshift({ mb });
  else now.mb += mb;
  files = files.slice(0, 3);
};
const all = Array(100).fill(1);
all.forEach((mb) => write(mb));

files.length; // 3, and not 10
files.reduce((a, f) => a + f.mb, 0);
// 30 MB, and not 100
```

**මෙය වැඩ කරන හැටි**

- **ඒකට කියන්නේ log rotation කියලා:** යම් size එකකදී, නැත්නම් වෙලාවකදී අලුත් file එකක් පටන් ගන්නවා, පරණම එක delete වෙනවා (general).
- **අපි try කරපු විදිහ:** 1 MB files 3කට 20 MB ලිව්වා. Disk එකේ කවදාවත් 3 MBකට වඩා තිබුණේ නැහැ (try කරලා බැලුවා).
- **Docker එක්ක:** max-size, max-file කියන දෙක දාන්න. නැත්නම් local driver එක ගන්න, ඒක තනියම ඒක කරනවා (Docker docs).
- **මුලින් එකතු කරන්න, ඊට පස්සේ delete කරන්න:** Collector එක හෙමින් වැඩි නම් lines නැති වෙනවා (general).
- **Disk එක පිරෙන්න කලින් alarm එක ගහන්න:** උදාහරණයක් විදිහට, තව පැය හතරකින් පිරෙනවා නම්. Observability බලන්න.
- **Logs වලට වෙනම disk එකක් දෙන්න:** ලියන්න බැරි වුණ log එකක් නිසා shop එක නවතින්න හොඳ නැහැ (OWASP).

**උදාහරණය**

_කවදාවත් files තුනකට වඩා නැහැ_

```
let files = [];
const write = (mb) => {
  const now = files[0];
  if (!now || now.mb + mb > 10)
    files.unshift({ mb });
  else now.mb += mb;
  files = files.slice(0, 3);
};
const all = Array(100).fill(1);
all.forEach((mb) => write(mb));

files.length; // 3, and not 10
files.reduce((a, f) => a + f.mb, 0);
// 30 MB, and not 100
```

_Words to know:_ Log rotation, Retention · _Message:_ Everything about one return, in one line

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                                                              | සිංහල                                                                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                                               | Client                                                                                                                                                         |
| Simple summary    | Your cousin’s house. Whatever happens there, nobody at home knows about it, unless somebody writes a postcard.                                                                                       | ඔයාගේ cousin ගේ ගෙදර. එහේ වෙන දේවල්, කවුරුහරි postcard එකක් එව්වේ නැත්නම් ගෙදර කවුරුත් දන්නේ නැහැ.                                                                         |
| Like in real life | Like a friend on holiday: you only know how they are if they tell you.                                                                                                                               | Trip එකක් ගිය යාළුවෙක් වගේ: එයා කිව්වොත් විතරයි කොහොමද කියලා දන්නේ.                                                                                                       |
| What it does      | Rents a bike, and gives it back; Tells the shop when something’s broken                                                                                                                              | Bike එකක් ගන්නවා, ආයෙ දෙනවා; මොකක්හරි කැඩුණොත් shop එකට කියනවා                                                                                                        |
| Talks to          | Bike shop                                                                                                                                                                                            | Bike shop                                                                                                                                                      |
| Technical summary | The page on Kai’s phone. Its errors stay in Kai’s browser, unless the page sends them to the shop.                                                                                                   | Kai ගේ phone එකේ තියෙන page එක. ඒකේ errors, page එක shop එකට එව්වේ නැත්නම්, තියෙන්නේ Kai ගේ browser එකේ විතරයි.                                                        |
| How it works      | It sends rentals and returns to the Bike shop. When something breaks in the page itself, it catches the error event, puts the app’s version next to it, and hands the report to the browser to send. | Bikes ගන්න, දෙන requests Bike shop එකට යවනවා. Page එකේම මොකක්හරි කැඩුණාම ඒ error event එක අල්ලගෙන, app version එකත් ළඟින් දාලා, report එක යවන්න කියලා browser එකට දෙනවා. |
| Responsibilities  | Send rentals and returns; Report its own errors                                                                                                                                                      | Bikes ගන්න, දෙන requests යවන්න; තමන්ගේ errors කියන්න                                                                                                                |
| Inputs            | Kai’s taps; Answers from the shop                                                                                                                                                                    | Kai ගේ taps; Shop එකෙන් එන උත්තර                                                                                                                                 |
| Outputs           | Requests to the Bike shop; Error reports                                                                                                                                                             | Bike shop එකට requests; Error reports                                                                                                                          |
| Examples          | error: no map ✗; error: sent home ✓                                                                                                                                                                  | error: map එක නැහැ ✗; error: ගෙදරට යැව්වා ✓                                                                                                                     |
| Advantages        | Sees errors that never reach a server                                                                                                                                                                | Server එකකට කවදාවත් එන්නේ නැති errors දකිනවා                                                                                                                       |
| Limitations       | Runs on a device that you can’t look into                                                                                                                                                            | දුවන්නේ ඔයාට ඇතුළ බලන්න බැරි device එකක                                                                                                                             |
| Technologies      | HTML, CSS and JavaScript, sendBeacon, Sentry                                                                                                                                                         |                                                                                                                                                                |

### Bike shop (shop)

|                   | English                                                                                                                                                                                                                 | සිංහල                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                                         | Backend service                                                                                                                                                   |
| Simple summary    | The neighbour who feeds Biscuit, and writes down what happened.                                                                                                                                                         | Biscuit ට කන්න දීලා, වුණ දේ ලියලා තියන අල්ලපු ගෙදර කෙනා.                                                                                                                 |
| Like in real life | Like somebody who puts a note on the fridge after each meal.                                                                                                                                                            | හැම කෑම වේලකින්ම පස්සේ fridge එකේ note එකක් ගහන කෙනෙක් වගේ.                                                                                                            |
| What it does      | Rents bikes out; Takes them back; Writes one good note for each job                                                                                                                                                     | Bikes කුලියට දෙනවා; ආයෙ බාර ගන්නවා; හැම වැඩකටම හොඳ note එකක් ලියනවා                                                                                                    |
| Talks to          | Kai’s page; Lock service; Log collector                                                                                                                                                                                 | Kai’s page; Lock service; Log collector                                                                                                                           |
| Technical summary | Rents out bikes and takes them back. It writes one structured line for each job to standard output, and doesn’t care where that goes.                                                                                   | Bikes කුලියට දීලා, ආයෙ බාර ගන්නවා. හැම වැඩකටම structured line එකක් standard output එකට ලියනවා, ඒක යන්නේ කොහෙද කියලා හොයන්නේ නැහැ.                                          |
| How it works      | While it works on a return, it collects the details in one object. At the end, it writes them as one line, even if the job failed. Errors from the Lock service are written down here, once, together with their cause. | Bike එකක් බාර ගන්න අතරේ විස්තර එක object එකකට එකතු කරනවා. අන්තිමට ඒවා එක line එකක් විදිහට ලියනවා, වැඩේ fail වුණත්. Lock service එකෙන් එන errors මෙතන එක පාරයි ලියන්නේ, හේතුවත් එක්කම. |
| Responsibilities  | Write one line for each job; Choose the right level; Write an error down once, with its cause                                                                                                                           | හැම වැඩකටම එක line එකක් ලියන්න; හරි level එක තෝරන්න; Error එකක් එක පාරක් ලියන්න, හේතුවත් එක්ක                                                                                 |
| Inputs            | Requests from Kai’s page; Answers from the Lock service                                                                                                                                                                 | Kai’s page එකෙන් එන requests; Lock service එකෙන් එන උත්තර                                                                                                            |
| Outputs           | Rentals; Log lines on standard output                                                                                                                                                                                   | Rentals; Standard output එකට log lines                                                                                                                            |
| Examples          | one note at the end ✓; same again: 999 times ✓                                                                                                                                                                          | අන්තිමට එක note එකයි ✓; ආයෙත් ඒකම: 999 පාරක් ✓                                                                                                                         |
| Advantages        | Knows the whole job, so its line can tell the whole story                                                                                                                                                               | මුළු වැඩේම දන්නවා, ඉතින් එක line එකකින් ඔක්කොම කියන්න පුළුවන්                                                                                                                  |
| Limitations       | Writing too much makes it slow                                                                                                                                                                                          | ගොඩක් ලිව්වොත් හෙමින් යනවා                                                                                                                                              |
| Technologies      | Node.js, Pino, Winston                                                                                                                                                                                                  |                                                                                                                                                                   |

### Lock service (lock)

|                   | English                                                                                                                                                                                    | සිංහල                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                            | Backend service                                                                                                                                                         |
| Simple summary    | It knows if the cage door is really shut.                                                                                                                                                  | කූඩුවේ දොර ඇත්තටම වැහිලද කියලා දන්නවා.                                                                                                                                        |
| Like in real life | Like the person who goes round in the evening and checks all the doors.                                                                                                                    | හවසට ඇවිදලා, දොරවල් ඔක්කොම වැහිලද කියලා බලන කෙනා වගේ.                                                                                                                        |
| What it does      | Opens and closes the locks; Says when one’s jammed                                                                                                                                         | Locks අරිනවා, වහනවා; එකක් හිර වුණාම කියනවා                                                                                                                                   |
| Talks to          | Bike shop; Log collector                                                                                                                                                                   | Bike shop; Log collector                                                                                                                                                |
| Technical summary | Talks to the locks. It passes its errors on with their cause, and uses the same names for details as the Bike shop.                                                                        | Locks එක්ක කතා කරනවා. තමන්ගේ errors හේතුවත් එක්ක ඉස්සරහට දෙනවා, විස්තර වලට Bike shop එක පාවිච්චි කරන නම්ම පාවිච්චි කරනවා.                                                              |
| How it works      | It sends a command to a lock and waits for an answer. If none comes, it gives the error to the Bike shop, which decides what happens next. So the error isn’t written down on every floor. | Lock එකකට command එකක් යවලා, උත්තරේ එනකම් ඉන්නවා. උත්තරයක් ආවේ නැත්නම් error එක Bike shop එකට දෙනවා, ඊළඟට මොකද කරන්නේ කියලා තීරණය කරන්නේ ඒකයි. ඉතින් error එක හැම තට්ටුවකම ලියවෙන්නේ නැහැ. |
| Responsibilities  | Open and close the locks; Pass errors on, with what it knows; Use the same names as the others                                                                                             | Locks අරින්න, වහන්න; දන්න දේත් එක්ක errors ඉස්සරහට දෙන්න; අනිත් අය පාවිච්චි කරන නම්ම පාවිච්චි කරන්න                                                                                       |
| Inputs            | Commands from the Bike shop                                                                                                                                                                | Bike shop එකෙන් එන commands                                                                                                                                              |
| Outputs           | Open or closed; Log lines on standard output                                                                                                                                               | ඇරලද වහලද කියන එක; Standard output එකට log lines                                                                                                                         |
| Examples          | lock 7: no answer ✗; rental 42, lock 7                                                                                                                                                     | lock 7: උත්තරයක් නැහැ ✗; rental 42, lock 7                                                                                                                                |
| Advantages        | The only part that knows what the lock really did                                                                                                                                          | Lock එක ඇත්තටම කරපු දේ දන්නේ මේක විතරයි                                                                                                                                      |
| Limitations       | Doesn’t know what an error means for the customer                                                                                                                                          | Error එකකින් customer ට මොකද වෙන්නේ කියලා දන්නේ නැහැ                                                                                                                         |
| Technologies      | Node.js, Containers                                                                                                                                                                        |                                                                                                                                                                         |

### Log collector (collector)

|                   | English                                                                                                                                                                                                 | සිංහල                                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Telemetry                                                                                                                                                                                               | Telemetry                                                                                                                                                                      |
| Simple summary    | Grandma in the next room, who listens and writes everything down.                                                                                                                                       | අල්ලපු කාමරේ ඉඳන්, ඇහෙන ඔක්කොම ලියන ආච්චි.                                                                                                                                            |
| Like in real life | Like somebody who picks up all the notes in the house, and puts them on the shelf.                                                                                                                      | ගෙදර තියෙන notes ඔක්කොම එකතු කරලා, රාක්කෙට දාන කෙනෙක් වගේ.                                                                                                                          |
| What it does      | Listens to all the programs; Takes their notes to the shelf                                                                                                                                             | Programs ඔක්කොම කියන දේ අහනවා; ඒ notes රාක්කෙට ගෙනියනවා                                                                                                                            |
| Talks to          | Bike shop; Lock service; Log store                                                                                                                                                                      | Bike shop; Lock service; Log store                                                                                                                                             |
| Technical summary | Picks up the output of all the programs, adds where it comes from, and passes it on in bundles.                                                                                                         | Programs ඔක්කොගෙම output එක අරන්, ඒක ආවේ කොහෙන්ද කියලා එකතු කරලා, මිටි පිටින් ඉස්සරහට යවනවා.                                                                                              |
| How it works      | It reads what the programs write to standard output, usually from the place where Docker or Kubernetes keeps it. It adds the name of the service and the machine, and sends the lines to the Log store. | Programs standard output එකට ලියන දේ කියවනවා. ගොඩක් වෙලාවට ඒ, Docker නැත්නම් Kubernetes ඒක තියාගෙන ඉන්න තැනින්. Service එකේ නමයි machine එකේ නමයි එකතු කරලා, lines ටික Log store එකට යවනවා. |
| Responsibilities  | Pick up every line; Add where it comes from; Take the lines away before they’re deleted                                                                                                                 | හැම line එකක්ම ගන්න; ආවේ කොහෙන්ද කියලා එකතු කරන්න; Delete වෙන්න කලින් lines අරන් යන්න                                                                                                     |
| Inputs            | Output of the Bike shop and the Lock service                                                                                                                                                            | Bike shop, Lock service දෙකේ output එක                                                                                                                                         |
| Outputs           | Bundles of lines for the Log store                                                                                                                                                                      | Log store එකට lines මිටි                                                                                                                                                         |
| Examples          | I’m listening ✓; already collected ✓                                                                                                                                                                    | මම අහගෙන ඉන්නේ ✓; දැනටම අරන් ගියා ✓                                                                                                                                               |
| Advantages        | The programs don’t have to know where logs are kept                                                                                                                                                     | Logs තියෙන්නේ කොහෙද කියලා programs වලට දැනගන්න ඕනේ නැහැ                                                                                                                            |
| Limitations       | If it’s too slow, lines get lost                                                                                                                                                                        | මේක හෙමින් වුණොත් lines නැති වෙනවා                                                                                                                                                  |
| Technologies      | Fluent Bit, Vector, OpenTelemetry Collector                                                                                                                                                             |                                                                                                                                                                                |

### Log store (store)

|                   | English                                                                                                                                                                | සිංහල                                                                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                               | Database                                                                                                                                                 |
| Simple summary    | The shelf with the notebooks, sorted by day.                                                                                                                           | දවස් පිළිවෙළට පොත් තියෙන රාක්කේ.                                                                                                                               |
| Like in real life | Like a shelf with a label on every folder, and a paper bin next to it.                                                                                                 | හැම file එකකම label එකක් තියෙන, ළඟම කුණු කූඩයකුත් තියෙන රාක්කයක් වගේ.                                                                                              |
| What it does      | Keeps the notes; Finds them again; Throws the old ones away                                                                                                            | Notes තියාගන්නවා; ආයෙ හොයලා දෙනවා; පරණ ඒවා විසි කරනවා                                                                                                        |
| Talks to          | Log collector; Mia’s desk                                                                                                                                              | Log collector; Mia’s desk                                                                                                                                |
| Technical summary | Keeps the lines, finds them again by time and by details, and deletes them when their time is up.                                                                      | Lines තියාගෙන, වෙලාවෙනුයි විස්තර වලිනුයි ආයෙ හොයලා දෙනවා, කාලේ ඉවර වුණාම delete කරනවා.                                                                            |
| How it works      | It sorts the lines by time, and keeps an index of some details, so that a search doesn’t have to read everything. A rule for each kind of line says how long it stays. | Lines වෙලාව අනුව පෙළගස්සලා, විස්තර කීපෙකට index එකක් තියාගන්නවා. එතකොට හොයන හැම පාරම ඔක්කොම කියවන්න ඕනේ නැහැ. හැම line වර්ගයක්ම කොච්චර කල් තියෙනවද කියලා rule එකකින් කියනවා. |
| Responsibilities  | Keep lines safe from changes; Find lines by time and by details; Delete what’s too old                                                                                 | කවුරුත් වෙනස් කරන්නේ නැති වෙන්න lines තියාගන්න; වෙලාවෙනුයි විස්තර වලිනුයි lines හොයන්න; පරණ වැඩි ඒවා delete කරන්න                                                           |
| Inputs            | Bundles of lines from the Log collector                                                                                                                                | Log collector එකෙන් එන lines මිටි                                                                                                                           |
| Outputs           | Lines that Mia searches for                                                                                                                                            | Mia හොයන lines                                                                                                                                           |
| Examples          | rental 42: 4 notes ✓; 14 days, then gone ✓                                                                                                                             | rental 42: notes 4යි ✓; දවස් 14කට විතරයි ✓                                                                                                                   |
| Advantages        | Survives when a program or its machine is gone                                                                                                                         | Program එකයි machine එකයි නැති වුණත් මේක ඉතුරුයි                                                                                                                 |
| Limitations       | Costs more with every line that you keep                                                                                                                               | තියාගන්න හැම line එකකටම තව වියදම් යනවා                                                                                                                       |
| Technologies      | Elasticsearch, Grafana Loki, A cloud’s logging service                                                                                                                 |                                                                                                                                                          |

### Mia’s desk (desk)

|                   | English                                                                                                                                                                              | සිංහල                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Dashboard                                                                                                                                                                            | Dashboard                                                                                                                              |
| Simple summary    | The family on holiday, who want to know how Biscuit is.                                                                                                                              | Biscuit කොහොමද කියලා දැනගන්න ආසාවෙන් ඉන්න, trip ගිය පවුල.                                                                                    |
| Like in real life | Like reading a friend’s diary, but you’re allowed to.                                                                                                                                | යාළුවෙක්ගේ diary එක කියවනවා වගේ, ඒත් මේක කියවන්න අවසර තියෙනවා.                                                                                |
| What it does      | Asks what happened; Reads the notes                                                                                                                                                  | මොකද වුණේ කියලා අහනවා; Notes කියවනවා                                                                                                      |
| Talks to          | Log store                                                                                                                                                                            | Log store                                                                                                                              |
| Technical summary | Where Mia searches the lines, filters by level, and follows one rental through all the parts.                                                                                        | Mia lines හොයන, level එකෙන් තෝරන, එක rental එකක පස්සෙන් හැම කොටසක් හරහාම යන තැන.                                                           |
| How it works      | Mia chooses a time and a few details, such as rental = 42 or level from error on. The Log store looks for the lines that fit, and they’re shown in the order in which they happened. | Mia වෙලාවකුයි විස්තර කීපෙකුයි තෝරනවා. උදාහරණයක් විදිහට rental = 42, නැත්නම් error ඉඳන් උඩට. Log store එක ගැලපෙන lines හොයනවා, ඒවා වුණ පිළිවෙළටම පේනවා. |
| Responsibilities  | Search by time, level and details; Show the lines in order                                                                                                                           | වෙලාවෙන්, level එකෙන්, විස්තර වලින් හොයන්න; Lines පිළිවෙළට පෙන්නන්න                                                                               |
| Inputs            | Lines from the Log store                                                                                                                                                             | Log store එකෙන් එන lines                                                                                                                |
| Outputs           | Searches for the Log store                                                                                                                                                           | Log store එකට searches                                                                                                                 |
| Examples          | all in one line ✓; found it at once ✓                                                                                                                                                | ඔක්කොම එක line එකක ✓; එවෙලේම හොයාගත්තා ✓                                                                                                 |
| Advantages        | Explains a single case, down to the details                                                                                                                                          | එක සිද්ධියක්, පුංචි විස්තරේටම පැහැදිලි කරනවා                                                                                                     |
| Limitations       | Can’t show what nobody wrote down                                                                                                                                                    | කවුරුත් ලිව්වේ නැති දෙයක් පෙන්නන්න බැහැ                                                                                                         |
| Technologies      | Kibana, Grafana, A terminal                                                                                                                                                          |                                                                                                                                        |

## Words to know

| Term               | English                                                                        | සිංහල                                                                      |
| ------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Log                | A list of what a program did, with a time next to everything.                  | Program එකක් කරපු දේවල් වල list එකක්, හැම එකක් ළඟම වෙලාවත් එක්ක.                 |
| Event              | Something that happened, such as a bike that was brought back.                 | වුණ දෙයක්. උදාහරණයක් විදිහට, ආපහු ගෙනාපු bike එකක්.                               |
| Timestamp          | The date and time when something happened.                                     | දෙයක් වුණ දවසයි වෙලාවයි.                                                      |
| Structured log     | A log line made of named details, so that a machine can search and count.      | නම් තියෙන විස්තර වලින් හදපු log line එකක්. Machine එකකට හොයන්න, ගණන් කරන්න පුළුවන්.     |
| UTC                | One time for the whole world, without summer and winter time.                  | මුළු ලෝකෙටම එකම වෙලාවක්. Summer time, winter time කියලා මාරු වෙන්නේ නැහැ.       |
| Log level          | How important a line is, for example debug, info, warn or error.               | Line එකක් කොච්චර වැදගත්ද කියන එක. උදාහරණයක් විදිහට debug, info, warn, error.     |
| Threshold          | The level from which lines are written. Everything quieter is left out.        | Lines ලියන්න පටන් ගන්න level එක. ඊට වඩා අඩු ඒවා ලියවෙන්නේ නැහැ.                  |
| Debug log          | Very detailed lines, for whoever’s looking for a fault in the program.         | Program එකේ වැරැද්දක් හොයන කෙනාට තියෙන, හරිම විස්තරාත්මක lines.                  |
| Canonical log line | One line at the end of a job, with everything that’s known about it.           | වැඩක් ඉවර වෙනකොට ලියන එක line එකක්, ඒ ගැන දන්න ඔක්කොම එක්ක.                     |
| AsyncLocalStorage  | A place in Node where each job keeps its own details while it’s running.       | Node වල, හැම වැඩක්ම දුවන අතරේ තමන්ගේම විස්තර තියාගන්න තැනක්.                      |
| Stack trace        | The way through the program to the spot where an error happened.               | Error එක වුණ තැනට, program එක ඇතුළෙන් ආපු පාර.                                |
| Error cause        | The first error, kept inside the one that’s passed on.                         | ඉස්සරහට දෙන error එක ඇතුළේ තියාගෙන ඉන්න, මුල්ම error එක.                        |
| Uncaught error     | An error that no part of the program has dealt with.                           | Program එකේ කිසිම කොටසක් බලාගත්තේ නැති error එකක්.                              |
| Standard output    | Where a program’s text goes. While you’re developing, that’s your terminal.    | Program එකක් ලියන text එක යන තැන. ඔයා develop කරනකොට, ඒක ඔයාගේ terminal එක. |
| Log collector      | A program that picks up the lines of other programs, and passes them on.       | අනිත් programs වල lines අරන්, ඉස්සරහට යවන program එකක්.                        |
| Buffer             | A place with limited room where lines wait until they’re written.              | ලියනකම් lines තියාගෙන ඉන්න, ඉඩ සීමාවක් තියෙන තැනක්.                               |
| Log flood          | So many lines in a short time that they’re in the way.                         | පොඩි වෙලාවකට එන, වැඩ වලට බාධා වෙන තරම් lines ගොඩක්.                          |
| Rate limit         | The most of something that’s allowed in a certain time.                        | යම් වෙලාවකට ඉඩ දෙන උපරිම ගාණ.                                               |
| Back pressure      | Whoever receives something is too slow, so whoever sends it has to wait.       | ගන්න කෙනා හෙමින් නිසා, එවන කෙනාට බලන් ඉන්න වෙන එක.                              |
| Retention          | How long something is kept before it’s deleted.                                | දෙයක් delete කරන්න කලින් කොච්චර කල් තියාගන්නවද කියන එක.                            |
| Index              | A sorted list that shows where to find something, like in a book.              | දේවල් තියෙන්නේ කොහෙද කියලා පෙන්නන, පිළිවෙළට හදපු list එකක්. පොතක අන්තිමට තියෙනවා වගේ. |
| Log store          | A database for log lines, where you can search them.                           | Log lines තියාගෙන, ඒවා හොයන්න පුළුවන් database එකක්.                            |
| Console            | Where a browser shows what a page logs. Only that person can see it.           | Page එකක් log කරන දේ browser එක පෙන්නන තැන. ඒක පේන්නේ ඒ කෙනාට විතරයි.          |
| sendBeacon         | Hands a small report to the browser, which sends it even if the page is left.  | පුංචි report එකක් browser එකට දෙනවා. Page එකෙන් ගියත් browser එක ඒක යවනවා.      |
| Error tracking     | Collecting errors from pages and programs, and putting the same ones together. | Pages වලිනුයි programs වලිනුයි එන errors එකතු කරලා, එක වගේ ඒවා එකට දාන එක.       |
| Source map         | A list that leads from squeezed code back to the code that you wrote.          | හකුළපු code එකෙන්, ඔයා ලියපු code එකට ආපහු යන්න පෙන්නන list එකක්.                  |
| Disk space         | The room on a disk. All the programs on that machine share it.                 | Disk එකක තියෙන ඉඩ. ඒ machine එකේ programs ඔක්කොම ඒක බෙදාගන්නවා.              |
| Log rotation       | Starting a new file regularly, and deleting the oldest one.                    | වරින් වර අලුත් file එකක් පටන් අරන්, පරණම එක delete කරන එක.                       |

## Message captions

| Message      | English                                   | සිංහල                                          |
| ------------ | ----------------------------------------- | --------------------------------------------- |
| rent         | I’d like to rent bike 7                   | මට 7 වෙනි bike එක ඕනේ                          |
| rented       | The bike’s yours                          | Bike එක ඔයාට                                  |
| return       | I’ve brought the bike back                | මම bike එක ගෙනාවා                             |
| ended        | Thanks, your rental’s ended               | Thanks, ඔයාගේ rental එක ඉවරයි                  |
| bill         | You’ve still got the bike                 | Bike එක තාම ඔයා ළඟ                            |
| failed       | Sorry, that didn’t work                   | සමාවෙන්න, ඒක හරි ගියේ නැහැ                       |
| question     | What about my rental?                     | මගේ rental එකට මොකද වුණේ?                      |
| close        | Lock 7, please close                      | Lock 7, වැහෙන්න                                |
| closed       | I’m closed                                | මම වැහුණා                                      |
| no-answer    | The lock doesn’t answer                   | Lock එකෙන් උත්තරයක් නැහැ                         |
| jammed       | A note: lock 7 jammed                     | Note එකක්: lock 7 හිර වුණා                       |
| vague        | A note that doesn’t say much              | වැඩිය මුකුත් කියන්නේ නැති note එකක්                   |
| named        | A note with everything in it              | ඔක්කොම තියෙන note එකක්                           |
| named-lock   | A note from the lock, with the same names | Lock එකෙන් එන note එකක්, ඒ නම් වලින්ම              |
| four-notes   | The four notes about rental 42            | Rental 42 ගැන තියෙන notes හතර                  |
| little-notes | Lots of little notes, all mixed up        | කලවම් වෙච්ච පුංචි notes ගොඩක්                      |
| info-note    | A note about what normally happens        | සාමාන්‍යයෙන් වෙන දෙයක් ගැන note එකක්              |
| error-lock   | Lock 7 doesn’t answer                     | Lock 7 එකෙන් උත්තරයක් නැහැ                       |
| error-shop   | The return failed                         | Bike එක බාර ගන්න එක fail වුණා                   |
| three-errors | Three errors, but only one problem        | Errors තුනක්, ඒත් ප්‍රශ්නේ එකයි                     |
| with-cause   | One error, together with its cause        | එක error එකක්, හේතුවත් එක්කම                      |
| wide         | Everything about one return, in one line  | එක bike එකක් බාර ගත්ත එක ගැන ඔක්කොම, එක line එකක |
| same-line    | The same line, again and again            | එකම line එක, ආයෙ ආයෙත්                         |
| counted      | The same again, 999 times                 | ආයෙත් ඒකම, 999 පාරක්                            |
| flat-tyre    | Bike 3 has a flat tyre                    | Bike 3 එකේ tyre එකේ හුළං බැහැලා                |
| found        | What happened to rental 42                | Rental 42ට වුණ දේ                              |
| last-note    | The last note before the disk was full    | Disk එක පිරෙන්න කලින් අන්තිම note එක                |
| search       | What happened yesterday?                  | ඊයේ මොකද වුණේ?                                 |
| search-42    | Everything about rental 42, please        | Rental 42 ගැන ඔක්කොම දෙන්න                      |
| search-error | Only the errors, please                   | Errors විතරක් දෙන්න                              |
| nothing      | Nothing found                             | මුකුත් හම්බ වුණේ නැහැ                              |
| report       | Something’s broken in the page            | Page එකේ මොකක්හරි කැඩිලා                         |
| report-note  | A note about the broken page              | කැඩිච්ච page එක ගැන note එකක්                    |
| reports      | All the reports, sorted by app version    | Reports ඔක්කොම, app version එකෙන් වෙන් කරලා      |
| new-map      | The repaired page                         | හදපු page එක                                   |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge             | English                 | සිංහල                   |
| ----------------- | ----------------------- | ---------------------- |
| bringing-back     | bringing it back…       | ආපහු ගේනවා…             |
| still-have        | you still have it ✗     | තාම ඔයා ළඟ ✗           |
| no-idea           | yesterday? No idea      | ඊයේ? දන්නේ නැහැ         |
| lock-jammed       | 18:42: lock 7 jammed    | 18:42: lock 7 හිර වුණා   |
| is-back           | so it is back! ✓        | එහෙනම් ඇවිත් ✓            |
| rental-ended      | rental ended ✓          | rental එක ඉවරයි ✓       |
| didnt-work        | didn’t work             | හරි ගියේ නැහැ            |
| what-whose        | what didn’t? Whose?     | මොකක්ද? කාගෙද?          |
| rental-bike       | rental 42, bike 7       | rental 42, bike 7      |
| rental-lock       | rental 42, lock 7       | rental 42, lock 7      |
| four-notes        | rental 42: 4 notes ✓    | rental 42: notes 4යි ✓  |
| now-i-get-it      | now I get it ✓          | දැන් තේරුණා ✓            |
| debug-12          | debug: 12 notes each    | debug: එකකට notes 12යි  |
| 14010-notes       | 14,010 notes            | notes 14,010යි          |
| wheres-error      | where’s the error?      | error එක කෝ?           |
| info-louder       | info and louder ✓       | info ඉඳන් උඩට ✓         |
| 2010-notes        | 2,010 notes             | notes 2,010යි           |
| error-silent      | error: no answer ✗      | error: උත්තරයක් නැහැ ✗   |
| there-it-is       | there it is ✓           | ආ, මෙන්න ✓              |
| 20-little         | 20 little notes…        | පුංචි notes 20ක්…         |
| 50-mixed          | 50 returns, all mixed   | bikes 50ක්, කලවම්        |
| 972-lines         | reading 972 lines…      | lines 972ක් කියවනවා…     |
| one-at-end        | one note at the end ✓   | අන්තිමට එක note එකයි ✓    |
| 50-notes          | 50 returns, 50 notes ✓  | bikes 50යි, notes 50යි ✓ |
| all-in-one        | all in one line ✓       | ඔක්කොම එක line එකක ✓    |
| lock-silent       | lock 7: no answer ✗     | lock 7: උත්තරයක් නැහැ ✗  |
| return-failed     | return failed ✗         | බාර ගන්න එක fail ✗      |
| 3-errors          | 3 errors                | errors 3යි              |
| 3-broken          | 3 things broken?!       | කැඩිලා තුනක්?!            |
| pass-it-on        | I’ll pass it on         | මම ඉස්සරහට දෙනවා        |
| once-cause        | once, with its cause ✓  | එක පාරයි, හේතුවත් ✓       |
| 1-error           | 1 error ✓               | error 1යි ✓             |
| needs-oil         | lock 7 needs oil ✓      | lock 7ට තෙල් ඕනේ ✓      |
| notes-with-me     | notes stay with me      | notes තියෙන්නේ මා ළඟ     |
| machine-replaced  | machine replaced ✗      | machine එක මාරු කළා ✗   |
| no-notes          | no notes at all ✗       | එක note එකක්වත් නැහැ ✗   |
| just-say-it       | I just say it ✓         | මම කියනවා විතරයි ✓        |
| listening         | I’m listening ✓         | මම අහගෙන ඉන්නේ ✓        |
| kept-safe         | kept safe ✓             | පරිස්සමට තියෙනවා ✓        |
| still-here        | all still here ✓        | ඔක්කොම තාම තියෙනවා ✓     |
| again-again       | lock 7: again, again…   | lock 7: ආයෙ, ආයෙත්…     |
| 1000-lines        | 1,000 lines each time   | හැම පාරම lines 1,000   |
| slow-today        | slow today…             | අද හෙමින්…               |
| only-lock-7       | lock 7, lock 7, lock 7  | lock 7, lock 7, lock 7 |
| same-999          | same again: 999 times ✓ | ආයෙත් ඒකම: 999 පාරක් ✓   |
| quick-again       | quick again ✓           | ආයෙත් ඉක්මන් ✓            |
| flat-tyre         | oh, a flat tyre! ✓      | ආ, tyre එකක හුළං නැහැ ✓ |
| three-years       | three years of notes    | අවුරුදු තුනක notes         |
| searching         | searching…              | හොයනවා…                |
| 14-days           | 14 days, then gone ✓    | දවස් 14කට විතරයි ✓        |
| which-bike        | which bike was mine?    | මගේ bike එක මොකක්ද?     |
| found-at-once     | found it at once ✓      | එවෙලේම හොයාගත්තා ✓      |
| nothing-happens   | nothing happens…        | මුකුත් වෙන්නේ නැහැ…        |
| error-no-map      | error: no map ✗         | error: map එක නැහැ ✗   |
| nobody-asked      | nobody’s asked me       | කවුරුත් ඇහුවේ නැහැ         |
| 0-errors          | 0 errors ✓              | errors 0යි ✓            |
| all-quiet         | all quiet today         | අද හරිම නිශ්ශබ්දයි          |
| sent-home         | error: sent home ✓      | error: ගෙදරට යැව්වා ✓   |
| from-app-23       | from app 2.3, thanks ✓  | app 2.3 එකෙන්, thanks ✓ |
| 12-times          | 12 times since noon     | දවල් ඉඳන් 12 පාරක්        |
| only-app-23       | only in app 2.3 ✓       | app 2.3 එකේ විතරයි ✓     |
| map-back          | the map’s back ✓        | map එක ආයෙ ආවා ✓       |
| file-40gb         | log file: 40 GB         | log file: 40 GB        |
| disk-full         | disk full ✗             | disk එක පිරිලා ✗         |
| cant-rent         | can’t rent a bike ✗     | bike එකක් ගන්න බැහැ ✗    |
| last-0312         | last note: 03:12 ✗      | අන්තිම note: 03:12 ✗     |
| new-10mb          | new file every 10 MB ✓  | 10 MBකට අලුත් file ✓     |
| already-collected | already collected ✓     | දැනටම අරන් ගියා ✓        |
| oldest-deleted    | oldest one: deleted ✓   | පරණම එක delete කළා ✓   |
| 3-files           | 3 files, no more ✓      | files 3යි, වැඩි නැහැ ✓   |
| bike-rented       | bike rented ✓           | bike එක ගත්තා ✓         |
