# Access Tokens and Refresh Tokens module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/access-tokens-and-refresh-tokens/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [access-tokens-and-refresh-tokens.md](access-tokens-and-refresh-tokens.md).

---

## Main path

## Two tokens, two jobs · Tokens දෙකක්, වැඩ දෙකක්

### 1. Why two? · ඇයි දෙකක්?

**Watch:** Tab 1 has both tokens (“access 10 min · refresh 8 h”). It calls the Orders API with one of them (“gets: access token”). Ten minutes later it sends the other to Shop Accounts (“gets: refresh token”), which finds it in its records (“rt_1 · active”) and sends back new tokens.

**බලන්න:** Tab 1 ළඟ tokens දෙකම තියෙනවා (“access මි. 10 · refresh පැ. 8”). ඒකෙන් එකක් එක්ක Orders API එකට call කරනවා (“ලැබෙන්නේ: access token”). විනාඩි දහයකට පස්සේ අනිත් එක Shop Accounts ට යවනවා (“ලැබෙන්නේ: refresh token”). Shop Accounts ඒක තමන්ගේ records වල හොයාගෙන (“rt_1 · active”) අලුත් tokens යවනවා.

#### Beginner

**In simple words**

At the fun fair you get two things: a wristband and a renewal card. You show the wristband at every ride, but it only works for ten minutes. You keep the renewal card in your pocket and show it only at the ticket desk, to get a fresh wristband.

**Like in real life**

You show your bus ticket to every driver, but you only show your bank card at the ticket machine.

**සරලව කිව්වොත්**

Carnival එකේදී ඔයාට දේවල් දෙකක් ලැබෙනවා: wristband එකකුයි renewal card එකකුයි. හැම ride එකකටම wristband එක පෙන්නනවා, හැබැයි ඒක වැඩ කරන්නේ විනාඩි දහයයි. Renewal card එක සාක්කුවේ තියාගෙන, අලුත් wristband එකක් ගන්න ticket desk එකට විතරක් පෙන්නනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bus ticket එක හැම driver කෙනෙක්ටම පෙන්නනවා, හැබැයි bank card එක පෙන්නන්නේ ticket machine එකට විතරයි වගේ.

#### Advanced

**How it works**

- **The access token is for APIs:** it’s sent on every call, so it has many chances to leak. It’s short-lived, and limited to what the app was allowed.
- **The refresh token is for the authorization server only (RFC 6749 §1.5):** it’s never sent to an API. It gets new access tokens without asking the user to sign in again.
- **Why not one long-lived token?** Anyone who stole it, anywhere, could use it for hours. With two, the one that travels is worth little, and the one that’s worth a lot hardly travels.
- **Refresh tokens are optional:** the server MUST decide, based on risk, whether a client gets one (RFC 9700 §4.14.2).

**Example**

_Two tokens, two jobs_

```
access token → Orders API
  sent on every call
  10 min: stolen, it’s soon useless
refresh token → Shop Accounts
  sent every 10 minutes
  8 h: stolen, it’s serious
```

**මෙය වැඩ කරන හැටි**

- **Access token එක APIs වලට:** ඒක හැම call එකකම යවනවා, ඒ නිසා leak වෙන්න අවස්ථා ගොඩයි. ඒක කෙටි කාලෙකට වලංගුයි, app එකට ඉඩ දීපු දේට විතරක් සීමා වෙලා.
- **Refresh token එක authorization server එකට විතරයි (RFC 6749 §1.5):** ඒක කවදාවත් API එකකට යවන්නේ නැහැ. User ට ආයෙත් sign in වෙන්න කියන්නේ නැතුව අලුත් access tokens ගන්නවා.
- **ඇයි වැඩි කාලයක් තියෙන එක token එකක් මදි?** ඒක කොහෙන් හරි හොරකම් කරන ඕනම කෙනෙක්ට පැය ගාණක් පාවිච්චි කරන්න පුළුවන්. දෙකක් තියෙද්දී, එහෙ මෙහෙ යන එක වටින්නේ ටිකයි, ගොඩක් වටින එක යන්නේ බොහොම කලාතුරකින්.
- **Refresh tokens අනිවාර්ය නැහැ:** client එකකට එකක් දෙනවද කියලා server එක risk එක බලලා තීරණය කරන්නම ඕනේ (MUST) (RFC 9700 §4.14.2).

**උදාහරණය**

_Tokens දෙකක්, වැඩ දෙකක්_

```
access token → Orders API
  හැම call එකකම යවනවා
  විනාඩි 10: හොරකම් කළත් ඉක්මනට ඉවරයි
refresh token → Shop Accounts
  විනාඩි 10 කට සැරයක් යවනවා
  පැය 8: හොරකම් කළොත් බරපතලයි
```

_Words to know:_ Access token, Refresh token · _Message:_ POST /token, with refresh token rt_1

---

### 2. Choosing lifetimes · කොච්චර කල් වලංගුද

**Watch:** First, a long-lived access token (“access token: 8 h”): a thief who copies one can use it all day (“stolen: good for 8 h”). Then a short one (“access token: 10 min”): the same thief gets much less (“stolen: good for 10 min”). The price shows at Shop Accounts (“about 48 refreshes in 8 h”).

**බලන්න:** මුලින්ම, වැඩි කාලයක් තියෙන access token එකක් (“access token: පැ. 8”): ඒක copy කරන හොරෙක්ට මුළු දවසම පාවිච්චි කරන්න පුළුවන් (“හොරකම්: පැ. 8 ක් වැඩ”). ඊට පස්සේ කෙටි එකක් (“access token: මි. 10”): ඒ හොරාටම ලැබෙන්නේ ටිකයි (“හොරකම්: මි. 10 ක් වැඩ”). ගෙවන මිල Shop Accounts එකේ පේනවා (“පැ. 8 ට refresh 48 ක් විතර”).

#### Beginner

**In simple words**

If wristbands lasted all day, anyone who found yours could go on rides all day. If they last ten minutes, a found one is soon useless. But then you walk to the ticket desk more often.

**Like in real life**

A hotel changes your room card’s code when you check out, so a lost card is only a problem for a day or two.

**සරලව කිව්වොත්**

Wristbands මුළු දවසම වැඩ කළොත්, ඔයාගේ එක හම්බවෙන ඕනම කෙනෙක්ට මුළු දවසම rides යන්න පුළුවන්. විනාඩි දහයක් විතරක් වැඩ කළොත්, හම්බවුණ එකකින් ඉක්මනටම වැඩක් නැති වෙනවා. හැබැයි එතකොට ඔයාට ticket desk එකට වැඩිපුර යන්න වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා hotel එකෙන් යද්දී room card එකේ code එක මාරු කරනවා වගේ, ඒ නිසා නැති වුණ card එකක් ප්‍රශ්නයක් වෙන්නේ දවසකට දෙකකට විතරයි.

#### Advanced

**How it works**

- **A short access token limits the damage:** a leaked one soon stops working, and so does one whose rights have changed. The price is more refreshes. Minutes to an hour is usual.
- **A refresh token needs an end, too:** for browser apps the server MUST set a maximum lifetime, or expire it when it’s unused (RFC 10017 §6.3.2.3).
- **Rotation doesn’t extend it:** if the refresh token has a fixed end, a new one MUST NOT outlive the first (§6.3.2.3). After 10 minutes the second one has 7 h 50 min left.
- **Tie it to the sign-in:** the refresh token’s life SHOULD follow the user’s session at the authorization server, so signing out there ends it.

**Example**

_Tokens, from 9 to 5_

```
09:00  at_1 → 09:10  rt_1 → 17:00
09:10  at_2 → 09:20  rt_2 → 17:00
09:20  at_3 → 09:30  rt_3 → 17:00
…
17:00  sign in again
```

**මෙය වැඩ කරන හැටි**

- **කෙටි access token එකකින් හානිය අඩු වෙනවා:** leak එකක් වුණත්, දුන්නට පස්සේ අයිතිවාසිකම් වෙනස් වුණත්. ගෙවන මිල වැඩිපුර refresh කරන එක. සාමාන්‍යයෙන් විනාඩි කීපයක් ඉඳන් පැයක් වෙනකම්.
- **Refresh token එකකටත් අවසානයක් ඕනේ:** browser apps වලට server එක උපරිම කාලයක් දාන්න, නැත්නම් පාවිච්චි නොකළොත් expire කරන්නම ඕනේ (MUST) (RFC 10017 §6.3.2.3).
- **Rotation එකෙන් ඒක දික් වෙන්නේ නැහැ:** refresh token එකට ස්ථිර අවසානයක් තියෙනවා නම්, අලුත් එකක් පළවෙනි එකට වඩා කල් තියෙන්න බැහැ (MUST NOT) (§6.3.2.3). විනාඩි 10 කට පස්සේ දෙවෙනි එකට ඉතුරු පැය 7 විනාඩි 50 යි.
- **Sign-in එකට බඳින්න:** refresh token එකේ කාලය authorization server එකේ user ගේ session එකත් එක්ක යන්න ඕනේ (SHOULD), එතකොට එතනින් sign out වුණාම ඒකත් ඉවරයි.

**උදාහරණය**

_උදේ 9 ඉඳන් හවස 5 වෙනකම් tokens_

```
09:00  at_1 → 09:10  rt_1 → 17:00
09:10  at_2 → 09:20  rt_2 → 17:00
09:20  at_3 → 09:30  rt_3 → 17:00
…
17:00  ආයෙත් sign in වෙන්න
```

_Words to know:_ Token lifetime, Idle timeout, Maximum lifetime · _Message:_ New tokens: at_2 and rt_2

---

## Refreshing well · හරියට refresh කරනවා

### 3. Refresh in time · වෙලාවට refresh කරනවා

**Watch:** Tab 1 refreshes just before the access token runs out (“30 s left · refresh now”), so the next call simply works. Later a call fails anyway (“401 · token refused”). Tab 1 refreshes and tries again, once (“refreshed · retry once”).

**බලන්න:** Access token එක ඉවර වෙන්න ටිකකට කලින් Tab 1 refresh කරනවා (“තව ත. 30 · දැන් refresh”), ඒ නිසා ඊළඟ call එක ප්‍රශ්නයක් නැතුව යනවා. පස්සේ call එකක් කොහොමත් fail වෙනවා (“401 · token එක ගත්තේ නැහැ”). Tab 1 refresh කරලා, එක පාරක් විතරක් ආයෙත් try කරනවා (“refresh කළා · එක පාරයි”).

#### Beginner

**In simple words**

Look at your wristband before you queue for a ride. If it’s about to run out, get a new one first, so you aren’t sent away at the gate. And if you’re sent away anyway, get a new one and try once more.

**Like in real life**

Filling up the car when the light comes on, not when the engine stops.

**සරලව කිව්වොත්**

Ride එකකට පෝලිමේ ඉන්න කලින් wristband එක බලන්න. ඒක ඉවර වෙන්න ළඟ නම්, මුලින්ම අලුත් එකක් ගන්න, එතකොට gate එකෙන් ආපහු හරවන්නේ නැහැ. ඒත් හැරෙව්වොත්, අලුත් එකක් අරගෙන තව එක පාරක් try කරන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Engine එක නැවතුණාම නෙවෙයි, light එක පත්තු වුණාම car එකට petrol ගහනවා වගේ.

#### Advanced

**How it works**

- **Before it expires:** note when the token arrived and its expires_in, and refresh a little early (30–60 seconds) to allow for slow networks and clocks. Don’t read the token itself for this: to the client it’s opaque (RFC 9068 §6).
- **Check when you need it:** not only with a timer: background tabs slow timers down, and laptops sleep.
- **After a 401, too:** a token can be cancelled at any time, and a client must be prepared for that (RFC 7009 §2.1). Refresh, then retry once. If it fails again, stop (scenario “The refresh loop”).
- **Not after a 403:** that means the token is fine but isn’t allowed to do this. A new one won’t help.

**Example**

_Refresh and retry, once_

```
async function api(url) {
  let res = await send(
    url, await freshToken());
  if (res.status === 401) {
    res = await send(
      url, await refresh());
  }
  return res;  // still 401? sign in
}
```

**මෙය වැඩ කරන හැටි**

- **Expire වෙන්න කලින්:** token එක ආපු වෙලාවයි expires_in එකයි මතක තියාගෙන, ටිකක් කලින් (තත්පර 30–60) refresh කරන්න, network සහ ඔරලෝසු ප්‍රමාද වලට ඉඩ දීලා. මේකට token එක කියවන්න එපා: client එකට ඒක opaque (RFC 9068 §6).
- **ඕන වෙලාවේ බලන්න:** timer එකකින් විතරක් මදි: background tabs වල timers හෙමින් යනවා, laptops නිදාගන්නවා.
- **401 එකකට පස්සෙත්:** token එකක් ඕනම වෙලාවක cancel වෙන්න පුළුවන්, client එකක් ඒකට ලෑස්ති වෙලා ඉන්න ඕනේ (RFC 7009 §2.1). Refresh කරලා, එක පාරක් ආයෙත් try කරන්න. ආයෙත් fail වුණොත් නවත්තන්න (scenario “Refresh loop එක”).
- **403 එකකට පස්සේ එපා:** ඒකෙන් කියන්නේ token එක හරි, හැබැයි මේක කරන්න ඉඩ නැහැ කියලා. අලුත් එකකින් වැඩක් නැහැ.

**උදාහරණය**

_Refresh කරලා, එක පාරක් try කරනවා_

```
async function api(url) {
  let res = await send(
    url, await freshToken());
  if (res.status === 401) {
    res = await send(
      url, await refresh());
  }
  return res;  // still 401? sign in
}
```

_Words to know:_ Proactive refresh · _Message:_ 401: the access token isn’t accepted

---

### 4. Five requests, one refresh · Requests පහක්, refresh එකයි

**Watch:** Tab 1 sends five requests at once, just after the token expired, and all five come back (“5 × 401”). Instead of refreshing five times, it refreshes once while the others wait (“1 refresh · 5 waiting”). Then all five try again (“5 × 200”).

**බලන්න:** Token එක expire වුණ ගමන් Tab 1 එකපාර requests පහක් යවනවා, පහම ආපහු එනවා (“5 × 401”). පස් පාරක් refresh කරන්නේ නැතුව, අනිත් ඒවා බලන් ඉද්දී එක පාරයි refresh කරන්නේ (“refresh 1 · 5 ක් බලන් ඉන්නවා”). ඊට පස්සේ පහම ආයෙත් try කරනවා (“5 × 200”).

#### Beginner

**In simple words**

Five friends are sent away from five rides at the same moment, because their shared wristband ran out. They don’t all run to the ticket desk. One goes, the others wait, and they all use the new one.

**Like in real life**

One person gets the drinks for the whole table.

**සරලව කිව්වොත්**

යාළුවෝ පස් දෙනෙක් share කරගත්තු wristband එක ඉවර වෙලා, එකම වෙලාවේ rides පහකින් ආපහු හරවනවා. එයාලා ඔක්කොම ticket desk එකට දුවන්නේ නැහැ. එක්කෙනෙක් යනවා, අනිත් අය ඉන්නවා, ඊට පස්සේ ඔක්කොම අලුත් එක පාවිච්චි කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුළු මේසෙටම බීම ගේන්න එක්කෙනෙක් යනවා වගේ.

#### Advanced

**How it works**

- **Keep the refresh as one shared promise:** the first caller starts it, everyone else awaits the same one, and it’s cleared when it finishes (a “single-flight” refresh).
- **With rotation it’s not only tidier:** each refresh token works once, so a second refresh with the same one looks like theft (step 6).
- **If the refresh fails:** all the waiting requests fail together, and the user signs in once.
- **Libraries do this:** OAuth client libraries and HTTP interceptors often have it built in; check before writing your own.

**Example**

_A single-flight refresh_

```
let refreshing = null;

function refresh() {
  refreshing ??= requestNewTokens()
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}
```

**මෙය වැඩ කරන හැටි**

- **Refresh එක share කරන එක promise එකක් විදිහට තියාගන්න:** පළවෙනි කෙනා ඒක පටන් ගන්නවා, අනිත් හැමෝම ඒකටම await කරනවා, ඉවර වුණාම ඒක අයින් කරනවා (“single-flight” refresh එකක්).
- **Rotation එක්ක මේක පිළිවෙලට විතරක් නෙවෙයි:** හැම refresh token එකක්ම වැඩ කරන්නේ එක පාරයි, ඒ නිසා ඒකෙන්ම දෙවෙනි refresh එකක් හොරකමක් වගේ පේනවා (පියවර 6).
- **Refresh එක fail වුණොත්:** බලන් ඉන්න requests ඔක්කොම එකටම fail වෙනවා, user එක පාරක් sign in වෙනවා.
- **Libraries මේක කරනවා:** OAuth client libraries වලයි HTTP interceptors වලයි මේක ගොඩක් වෙලාවට තියෙනවා; තමන්ගේම එකක් ලියන්න කලින් බලන්න.

**උදාහරණය**

_Single-flight refresh එකක්_

```
let refreshing = null;

function refresh() {
  refreshing ??= requestNewTokens()
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}
```

_Words to know:_ Single-flight refresh · _Message:_ POST /token, with refresh token rt_1

---

### 5. Two tabs, one refresh · Tabs දෙකක්, refresh එකයි

**Watch:** Both tabs share the same tokens, and both notice they’ve run out. Tab 1 takes a lock (“has the lock”), so Tab 2 has to wait (“waiting for the lock”). Tab 1 refreshes (“rt_1 → rt_2 saved”) and lets go. Tab 2 looks in the shared storage and finds new tokens already there (“already fresh · no call”).

**බලන්න:** Tabs දෙකම share කරන්නේ එකම tokens, දෙකම දකිනවා ඒවා ඉවරයි කියලා. Tab 1 lock එකක් ගන්නවා (“lock එක ළඟ”), ඒ නිසා Tab 2 ට ඉන්න වෙනවා (“lock එක එනකම් ඉන්නවා”). Tab 1 refresh කරලා (“rt_1 → rt_2 save කළා”) lock එක අතහරිනවා. Tab 2 share කරන storage එක බලලා, අලුත් tokens දැනටමත් එතන තියෙනවා කියලා දකිනවා (“දැනටමත් අලුත් · call නැහැ”).

#### Beginner

**In simple words**

You and your sister share one renewal card. If you both hand it in at the same time, the desk gets cross. So you make a rule: only whoever holds the teddy may go to the desk. The other one waits, then checks: is there a new wristband already?

**Like in real life**

A shop with one fitting-room key: whoever has the key goes in.

**සරලව කිව්වොත්**

ඔයයි නංගියි එකම renewal card එක share කරනවා. දෙන්නම එකම වෙලාවේ ඒක දුන්නොත් desk එකට තරහ යනවා. ඒ නිසා නීතියක් හදාගන්නවා: teddy එක අතේ තියෙන කෙනාට විතරයි desk එකට යන්න පුළුවන්. අනිත් කෙනා ඉඳලා, ඊට පස්සේ බලනවා: දැනටමත් අලුත් wristband එකක් තියෙනවද?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fitting room එකට එක යතුරක් තියෙන කඩයක් වගේ: යතුර තියෙන කෙනා ඇතුළට යනවා.

#### Advanced

**How it works**

- **A promise in one tab can’t stop another tab:** tabs that share stored tokens also share the problem: both could send rt_1 at the same moment.
- **The Web Locks API (navigator.locks):** it works across an origin’s tabs and workers. There’s one holder at a time, the rest queue, and the lock is released when the callback finishes. It’s been in all major browsers since March 2022, on HTTPS pages.
- **Look again once you have the lock:** another tab may have refreshed while you waited; using the old refresh token now would spend it twice.
- **Shared storage has a price:** any script on the page can read it (step 6). Tokens kept only in memory aren’t shared, so each tab signs in on its own.
- **A backend has the same race:** two requests can reach a BFF together, so it needs a lock too.

**Example**

_One refresh for all tabs_

```
navigator.locks.request(
  "refresh",
  async () => {
    const saved = loadTokens();
    if (isFresh(saved)) return saved;
    return saveTokens(
      await refresh(saved));
  });
```

**මෙය වැඩ කරන හැටි**

- **එක tab එකක promise එකකට තව tab එකක් නවත්තන්න බැහැ:** store කරපු tokens share කරන tabs ප්‍රශ්නෙත් share කරනවා: දෙකටම එකම මොහොතේ rt_1 යවන්න පුළුවන්.
- **Web Locks API එක (navigator.locks):** origin එකක tabs සහ workers හැමෝටම වැඩ. එක වෙලාවකට එක්කෙනයි, අනිත් අය පෝලිමේ, callback එක ඉවර වුණාම lock එක නිදහස් වෙනවා. 2022 මාර්තු ඉඳන් ප්‍රධාන browsers ඔක්කොගෙම තියෙනවා, HTTPS pages වල.
- **Lock එක ලැබුණාම ආයෙත් බලන්න:** ඔයා බලන් ඉද්දී තව tab එකක් refresh කරලා ඇති; දැන් පරණ refresh token එක පාවිච්චි කළොත් ඒක දෙපාරක් වියදම් වෙනවා.
- **Share කරන storage එකට මිලක් තියෙනවා:** page එකේ ඕනම script එකකට ඒක කියවන්න පුළුවන් (පියවර 6). Memory එකේ විතරක් තියෙන tokens share වෙන්නේ නැහැ, ඒ නිසා හැම tab එකක්ම තනියම sign in වෙනවා.
- **Backend එකකටත් මේ ප්‍රශ්නේම තියෙනවා:** requests දෙකක් එකටම BFF එකකට එන්න පුළුවන්, ඒ නිසා ඒකටත් lock එකක් ඕනේ.

**උදාහරණය**

_Tabs ඔක්කොටම එක refresh එකයි_

```
navigator.locks.request(
  "refresh",
  async () => {
    const saved = loadTokens();
    if (isFresh(saved)) return saved;
    return saveTokens(
      await refresh(saved));
  });
```

_Words to know:_ Race condition, Web Locks API · _Message:_ New tokens: at_2 and rt_2

---

## Keeping them safe · ආරක්ෂිතව තියාගන්නවා

### 6. Catching a thief · හොරෙක්ව අල්ලනවා

**Watch:** An injected script copies Tab 1’s refresh token (“copied rt_2”), and the attacker uses it first (“rt_2 used → rt_3”). Later Tab 1 sends the same rt_2. Shop Accounts sees it twice (“rt_2 again? · stop”) and cancels everything that came from it (“whole chain cancelled”). Ana has to sign in again (“please sign in again”), and the attacker’s token is worthless (“invalid_grant”).

**බලන්න:** Inject කරපු script එකක් Tab 1 ගේ refresh token එක copy කරනවා (“rt_2 copy කළා”), attacker ඒක මුලින්ම පාවිච්චි කරනවා (“rt_2 ඉවරයි → rt_3”). පස්සේ Tab 1 ඒ rt_2 ම යවනවා. Shop Accounts ඒක දෙවෙනි පාරට දකිනවා (“ආයෙත් rt_2? · නවත්තන්න”), ඒකෙන් ආපු ඔක්කොම cancel කරනවා (“මුළු chain එකම cancel”). Ana ට ආයෙත් sign in වෙන්න වෙනවා (“ආයෙත් sign in වෙන්න”), attacker ගේ token එකෙනුත් වැඩක් නැහැ (“invalid_grant”).

#### Beginner

**In simple words**

Someone secretly copied your renewal card and used the copy. Then you hand in yours. The desk says: “This number was already used! One of you isn’t honest, and I can’t tell who.” So it cancels both cards, and asks you to show who you are again.

**Like in real life**

Two people turn up with the same seat number, so the usher checks everyone’s ticket again.

**සරලව කිව්වොත්**

කවුරුහරි හොරෙන් ඔයාගේ renewal card එක copy කරලා, ඒ copy එක පාවිච්චි කළා. ඊට පස්සේ ඔයා ඔයාගේ එක දෙනවා. Desk එක කියනවා: “මේ අංකය දැනටමත් පාවිච්චි කරලා! ඔයාලගෙන් එක්කෙනෙක් අවංක නැහැ, ඒ කවුද කියලා මට කියන්න බැහැ.” ඒ නිසා cards දෙකම cancel කරලා, ඔයා කවුද කියලා ආයෙත් පෙන්නන්න කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දෙන්නෙක් එකම seat number එක අරන් එනවා, ඒ නිසා usher හැමෝගෙම tickets ආයෙත් බලනවා වගේ.

#### Advanced

**How it works**

- **Rotation:** each refresh returns a new refresh token and uses up the old one; the server remembers how they’re related (RFC 9700 §4.14.2). Public clients MUST have this, or sender-constrained tokens (§2.2.2).
- **Reuse is the alarm:** if a used token comes back, two parties have it. The server can’t tell which is the real one, so it revokes the active token, and the user signs in again.
- **It works whoever goes first:** if Ana’s tab had refreshed first, the attacker’s attempt would have set off the alarm instead.
- **It isn’t instant:** access tokens the thief already got work until they expire.
- **The client’s duty:** once a new refresh token arrives, it MUST throw the old one away (RFC 6749 §6).

**Example**

_One token, used twice_

```
rt_1  → rt_2
rt_2  → rt_3   (the attacker)
rt_2  again!
      ✗ rt_1, rt_2, rt_3: cancelled
```

**මෙය වැඩ කරන හැටි**

- **Rotation:** හැම refresh එකකදීම අලුත් refresh token එකක් ලැබිලා පරණ එක ඉවර වෙනවා; ඒවා සම්බන්ධ විදිහ server එක මතක තියාගන්නවා (RFC 9700 §4.14.2). Public clients වලට මේක, නැත්නම් sender-constrained tokens තියෙන්නම ඕනේ (MUST) (§2.2.2).
- **ආයෙත් පාවිච්චි කරන එක තමයි alarm එක:** පාවිච්චි කරපු token එකක් ආපහු ආවොත්, ඒක දෙන්නෙක් ළඟ තියෙනවා. ඇත්ත කෙනා කවුද කියලා server එකට කියන්න බැහැ, ඒ නිසා active token එක revoke කරනවා, user ආයෙත් sign in වෙනවා.
- **මුලින්ම ගියේ කවුරු වුණත් වැඩ:** Ana ගේ tab එක මුලින් refresh කළා නම්, alarm එක වදින්නේ attacker try කරද්දී.
- **එවෙලේම නෙවෙයි:** හොරාට දැනටමත් ලැබුණු access tokens expire වෙනකම් වැඩ කරනවා.
- **Client එකේ යුතුකම:** අලුත් refresh token එකක් ආපු ගමන් පරණ එක විසි කරන්නම ඕනේ (MUST) (RFC 6749 §6).

**උදාහරණය**

_දෙපාරක් පාවිච්චි කරපු එක token එකක්_

```
rt_1  → rt_2
rt_2  → rt_3   (attacker)
rt_2  ආයෙත්!
      ✗ rt_1, rt_2, rt_3: cancel
```

_Words to know:_ Refresh token rotation, Reuse detection, Token family · _Message:_ 400: invalid_grant

---

### 7. What rotation misses · Rotation එකට මඟ හැරෙන දේ

**Watch:** The script keeps copying the newest token (“copied rt_9”). At noon Ana closes Price Tracker (“12:00 · closed”), so her browser won’t use that token again. The attacker does, and nothing looks wrong (“no reuse · not noticed”). It works until the limit (“17:00 · ends at last”). The safer way is to keep no tokens in the browser (“better: tokens on a server”).

**බලන්න:** Script එක අලුත්ම token එක දිගටම copy කරනවා (“rt_9 copy කළා”). දවල් 12 ට Ana Price Tracker වහනවා (“12:00 · වැහුවා”), ඒ නිසා එයාගේ browser එක ඒ token එක ආයෙත් පාවිච්චි කරන්නේ නැහැ. Attacker පාවිච්චි කරනවා, කිසිම වැරැද්දක් පේන්නේ නැහැ (“දෙපාරක් නැහැ · අහුවෙන්නේ නැහැ”). සීමාව වෙනකම් ඒක වැඩ (“17:00 · අන්තිමට ඉවරයි”). වඩා ආරක්ෂිත විදිහ browser එකේ tokens නොතියාගන්න එක (“හොඳ විදිහ: tokens server එකක”).

#### Beginner

**In simple words**

A clever thief waits until you’ve gone home. You won’t hand in your card again today, so the desk never sees the same number twice and never notices. The card only stops when the fair closes. It’s safer not to carry the card at all, and leave it with a grown-up.

**Like in real life**

A burglar who waits until the family is on holiday.

**සරලව කිව්වොත්**

බුද්ධිමත් හොරෙක් ඔයා ගෙදර යනකම් ඉන්නවා. අද ඔයා ආයෙත් card එක දෙන්නේ නැහැ, ඒ නිසා desk එක එකම අංකය දෙපාරක් දකින්නේ නැහැ, අහුවෙන්නෙත් නැහැ. Card එක නවතින්නේ carnival එක වැහුවාම විතරයි. Card එක අරන් යන්නේ නැතුව, ලොකු කෙනෙක් ළඟ තියන එක වඩා ආරක්ෂිතයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර අය නිවාඩු යනකම් ඉන්න හොරෙක් වගේ.

#### Advanced

**How it works**

- **Rotation needs two users of one token:** an attacker who always has the latest one can wait until the app is closed or offline, or clear the app’s copy. Then there’s no reuse to detect (RFC 10017 §5.1.2).
- **So the maximum lifetime matters:** here it’s what ends the attack, at 17:00.
- **Keep tokens out of the browser:** with a BFF there’s no refresh token to steal (RFC 10017 §6.1, and the OAuth 2.0 module).
- **Or tie them to a key:** sender-constrained tokens (DPoP, RFC 9449) are useless without the client’s private key.
- **And stop the script:** every one of these attacks starts with injected code (XSS).

**Example**

_A patient thief_

```
11:50  the script copies rt_9
12:00  Ana closes the tab
12:05  the attacker uses rt_9
…      nobody sends rt_9 again
17:00  maximum lifetime: over
```

**මෙය වැඩ කරන හැටි**

- **Rotation වැඩ කරන්න එක token එකක් දෙන්නෙක් පාවිච්චි කරන්න ඕනේ:** හැමවෙලේම අලුත්ම එක ළඟ තියෙන attacker කෙනෙක්ට app එක වහනකම්, offline වෙනකම් ඉන්න, නැත්නම් app එකේ copy එක මකන්න පුළුවන්. එතකොට අල්ලගන්න දෙවෙනි පාවිච්චියක් නැහැ (RFC 10017 §5.1.2).
- **ඒ නිසා උපරිම කාලය වැදගත්:** මෙතන 17:00 ට attack එක ඉවර කරන්නේ ඒකයි.
- **Tokens browser එකෙන් එළියේ තියන්න:** BFF එකක් එක්ක හොරකම් කරන්න refresh token එකක් නැහැ (RFC 10017 §6.1, සහ OAuth 2.0 module එක).
- **නැත්නම් key එකකට බඳින්න:** sender-constrained tokens (DPoP, RFC 9449) client එකේ private key එක නැතුව වැඩක් නැහැ.
- **Script එකත් නවත්තන්න:** මේ හැම attack එකක්ම පටන් ගන්නේ inject කරපු code එකකින් (XSS).

**උදාහරණය**

_ඉවසිලිවන්ත හොරෙක්_

```
11:50  script එක rt_9 copy කරනවා
12:00  Ana tab එක වහනවා
12:05  attacker rt_9 පාවිච්චි කරනවා
…      කවුරුත් ආයෙත් rt_9 යවන්නේ නැහැ
17:00  උපරිම කාලය: ඉවරයි
```

_Words to know:_ Sender-constrained token, Backend for Frontend (OAuth) · _Message:_ POST /token, with the stolen rt_9

---

### 8. Ending it · ඉවර කරනවා

**Watch:** Ana signs out. Tab 1 deletes its tokens and asks Shop Accounts to cancel the refresh token (“rt_7 cancelled”), so nobody can make new access tokens with it (“signed out”). But the last access token is still good for a few minutes, wherever it is (“at_7 · up to 10 min left”).

**බලන්න:** Ana sign out වෙනවා. Tab 1 තමන්ගේ tokens මකලා, refresh token එක cancel කරන්න කියලා Shop Accounts ට කියනවා (“rt_7 cancel කළා”), ඒ නිසා ඒකෙන් කාටවත් අලුත් access tokens හදන්න බැහැ (“sign out වුණා”). හැබැයි අන්තිම access token එක, කොහේ තිබ්බත්, තව විනාඩි කීපයක් වැඩ (“at_7 · තව මි. 10 ක් විතර”).

#### Beginner

**In simple words**

When you leave the fair, you hand your renewal card back, and the desk tears it up. Nobody can get a new wristband with it. The wristband itself still works for a few minutes, until it runs out.

**Like in real life**

Handing back a library card: you can’t borrow more, but the book in your bag is still in your bag.

**සරලව කිව්වොත්**

Carnival එකෙන් යද්දී renewal card එක ආපහු දෙනවා, desk එක ඒක ඉරලා දානවා. ඒකෙන් කාටවත් අලුත් wristband එකක් ගන්න බැහැ. Wristband එක ඉවර වෙනකම් තව විනාඩි කීපයක් වැඩ කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Library card එක ආපහු දෙනවා වගේ: ආයෙ පොත් ගන්න බැහැ, හැබැයි බෑග් එකේ තියෙන පොත තාම බෑග් එකේ.

#### Advanced

**How it works**

- **Delete and revoke:** throwing away your own copy doesn’t cancel a stolen one. POST /revoke with the refresh token does (RFC 7009 §2.1).
- **What happens to the access tokens?** The server SHOULD cancel them too, if it can. With JWTs it usually can’t, so they run out by themselves: one more reason to keep them short (§3).
- **It answers 200 even for an unknown token (§2.2):** because the goal is already reached.
- **Other endings:** the server may also revoke refresh tokens after a password change, or a sign-out at the provider (RFC 9700 §4.14.2).

**Example**

_Cancelling a refresh token_

```http
POST /revoke HTTP/1.1
Host: accounts.shop.example
Content-Type:
  application/x-www-form-urlencoded

token=rt_7…
&token_type_hint=refresh_token
&client_id=price-tracker

HTTP/1.1 200 OK
```

**මෙය වැඩ කරන හැටි**

- **මකලා, revoke කරන්න:** තමන්ගේ copy එක විසි කළාට හොරකම් කරපු එකක් cancel වෙන්නේ නැහැ. Refresh token එක එක්ක POST /revoke යැව්වම cancel වෙනවා (RFC 7009 §2.1).
- **Access tokens වලට මොකද වෙන්නේ?** Server එකට පුළුවන් නම් ඒවත් cancel කරන්න ඕනේ (SHOULD). JWTs එක්ක සාමාන්‍යයෙන් බැහැ, ඒ නිසා ඒවා ඉබේම ඉවර වෙනවා: ඒවා කෙටි කරන්න තව හේතුවක් (§3).
- **නොදන්න token එකකටත් 200 කියනවා (§2.2):** මොකද ඕන කරපු දේ දැනටමත් වෙලා.
- **ඉවර වෙන වෙනත් විදි:** password එක මාරු කළාම, නැත්නම් provider එකෙන් sign out වුණාම server එකට refresh tokens revoke කරන්න පුළුවන් (RFC 9700 §4.14.2).

**උදාහරණය**

_Refresh token එකක් cancel කරනවා_

```http
POST /revoke HTTP/1.1
Host: accounts.shop.example
Content-Type:
  application/x-www-form-urlencoded

token=rt_7…
&token_type_hint=refresh_token
&client_id=price-tracker

HTTP/1.1 200 OK
```

_Words to know:_ Token revocation · _Message:_ POST /revoke: cancel rt_7

---

## Scenarios

## Scenario: The refresh loop · Refresh loop එක

The refresh token was cancelled, but the app keeps trying: call, refresh, fail, and again. Ana sees only a spinner.

Refresh token එක cancel කරලා, හැබැයි app එක දිගටම try කරනවා: call, refresh, fail, ආයෙත්. Ana දකින්නේ spinner එකක් විතරයි.

### 1. Asking forever · දිගටම ඉල්ලනවා

**Watch:** Ana’s refresh token was cancelled. A call fails, so Tab 1 refreshes; that fails too. This version of Price Tracker doesn’t look at why, and starts again (“401 → refresh → 400 → …”). Shop Accounts sees a flood (“300 requests a minute”), and Ana sees only a spinner (“still loading…”).

**බලන්න:** Ana ගේ refresh token එක cancel කරලා. Call එකක් fail වෙනවා, ඒ නිසා Tab 1 refresh කරනවා; ඒකත් fail. Price Tracker ගේ මේ version එක ඒ ඇයි කියලා බලන්නේ නැතුව ආයෙත් පටන් ගන්නවා (“401 → refresh → 400 → …”). Shop Accounts ට requests ගලාගෙන එනවා (“විනාඩියට requests 300”), Ana දකින්නේ spinner එකක් විතරයි (“තාම load වෙනවා…”).

#### Beginner

**In simple words**

Your renewal card was cancelled, but you keep running between the ride and the desk, hoping someone says yes.

**Like in real life**

Pressing the lift button again and again when the lift is out of order.

**සරලව කිව්වොත්**

ඔයාගේ renewal card එක cancel කරලා, හැබැයි කවුරුහරි හා කියයි කියලා ඔයා ride එකයි desk එකයි අතර දිගටම දුවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lift එක කැඩිලා තියෙද්දී button එක ආයෙ ආයෙ ඔබනවා වගේ.

#### Advanced

**How it works**

- **invalid_grant is final:** the refresh token is invalid, expired or revoked (RFC 6749 §5.2), so trying again can’t help. Delete the tokens and send the user to sign in.
- **Two limits:** retry a request once at most, and never refresh because a refresh failed.
- **Network errors and 5xx are different:** those may be retried, with a growing wait (the Retry and Exponential Backoff module).

**Example**

_Knowing when to stop_

```
const res = await requestNewTokens();
if (res.error === "invalid_grant") {
  deleteTokens();
  goToSignIn();  // don't try again
}
```

**මෙය වැඩ කරන හැටි**

- **invalid_grant කියන්නේ අන්තිම තීරණය:** refresh token එක වැරදියි, expire වෙලා, නැත්නම් revoke කරලා (RFC 6749 §5.2), ඒ නිසා ආයෙත් try කරලා වැඩක් නැහැ. Tokens මකලා user ව sign in වෙන්න යවන්න.
- **සීමා දෙකක්:** request එකක් උපරිම එක පාරක් ආයෙත් try කරන්න, refresh එකක් fail වුණා කියලා කවදාවත් ආයෙත් refresh කරන්න එපා.
- **Network errors සහ 5xx වෙනස්:** ඒවා, හැම පාරම වැඩිපුර ඉඳලා, ආයෙත් try කරන්න පුළුවන් (Retry and Exponential Backoff module එක).

**උදාහරණය**

_නවත්තන්න ඕන වෙලාව දන්නවා_

```
const res = await requestNewTokens();
if (res.error === "invalid_grant") {
  deleteTokens();
  goToSignIn();  // don't try again
}
```

_Words to know:_ Refresh token · _Message:_ 400: invalid_grant

---

## Scenario: Signed out by mistake · වැරදිලා sign out වෙනවා

Two tabs refresh at the same moment with the same token. Shop Accounts takes it for theft and signs Ana out.

Tabs දෙකක් එකම මොහොතේ එකම token එකෙන් refresh කරනවා. Shop Accounts ඒක හොරකමක් කියලා හිතලා Ana ව sign out කරනවා.

### 1. It looks like theft · හොරකමක් වගේ පේනවා

**Watch:** This version has no lock, so both tabs send rt_1 at the same moment. Tab 1’s arrives first. Tab 2’s arrives second, with a token that’s already used up, and Shop Accounts can’t tell it from a thief (“rt_1 twice · theft?”). It cancels everything (“whole chain cancelled”), and both tabs are “signed out”.

**බලන්න:** මේ version එකේ lock එකක් නැහැ, ඒ නිසා tabs දෙකම එකම මොහොතේ rt_1 යවනවා. Tab 1 ගේ එක මුලින් එනවා. Tab 2 ගේ එක දෙවෙනියට, දැනටමත් ඉවර වුණ token එකක් එක්ක එනවා, හොරෙක්ගෙන් ඒක වෙන් කරගන්න Shop Accounts ට බැහැ (“rt_1 දෙපාරක් · හොරෙක්ද?”). ඔක්කොම cancel කරනවා (“මුළු chain එකම cancel”), tabs දෙකම “sign out වුණා”.

#### Beginner

**In simple words**

You and your sister both handed in the same card at once, and the desk thought one of you had stolen it.

**Like in real life**

A bank blocks your card, because you and your partner both used it at the same time in two cities.

**සරලව කිව්වොත්**

ඔයයි නංගියි දෙන්නම එකපාර එකම card එක දුන්නා, desk එක හිතුවා ඔයාලගෙන් එක්කෙනෙක් ඒක හොරකම් කළා කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයයි ඔයාගේ සහකරුයි එකම වෙලාවේ නගර දෙකකදී එකම card එක පාවිච්චි කළ නිසා bank එක ඒක block කරනවා වගේ.

#### Advanced

**How it works**

- **Reuse detection can’t tell a race from an attack:** so the client has to prevent the race: a shared promise within a tab (step 4) and a lock across tabs (step 5).
- **A lost response does the same:** the server has rotated, but the client never got the new token, and sends the old one again.
- **Some providers allow a short grace period:** they accept the previous token again for a few seconds. That’s their own feature, and it gives a thief the same few seconds.

**Example**

_Two tabs, no lock_

```
Tab 1  rt_1  → rt_2  (first)
Tab 2  rt_1  → ✗     (second)
       both tabs signed out
```

**මෙය වැඩ කරන හැටි**

- **Reuse detection එකට race එකක් attack එකකින් වෙන් කරන්න බැහැ:** ඒ නිසා client එක race එක වළක්වන්න ඕනේ: tab එකක් ඇතුළේ share කරන promise එකක් (පියවර 4), tabs අතරේ lock එකක් (පියවර 5).
- **නැති වුණ response එකකිනුත් මේක වෙනවා:** server එක rotate කරලා, හැබැයි client එකට අලුත් token එක ආවේ නැහැ, ඒක පරණ එක ආයෙත් යවනවා.
- **සමහර providers ලා පොඩි grace period එකක් දෙනවා:** තත්පර කීපයක් කලින් token එක ආයෙත් පිළිගන්නවා. ඒක එයාලගේම feature එකක්, හොරෙක්ටත් ඒ තත්පර කීපයම ලැබෙනවා.

**උදාහරණය**

_Tabs දෙකක්, lock එකක් නැහැ_

```
Tab 1  rt_1  → rt_2  (මුලින්)
Tab 2  rt_1  → ✗     (දෙවෙනියට)
       tabs දෙකම sign out වුණා
```

_Words to know:_ Race condition, Reuse detection, Web Locks API · _Message:_ POST /token, with the same rt_1

---

## Parts of the scene

### Tab 1 (tab-one)

|                   | English                                                                                                                                                                                                            | සිංහල                                                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Price Tracker in the browser                                                                                                                                                                                       | Browser එකේ Price Tracker                                                                                                                                                                      |
| Simple summary    | Price Tracker, open in your browser.                                                                                                                                                                               | ඔයාගේ browser එකේ open කරලා තියෙන Price Tracker.                                                                                                                                                |
| Like in real life | Like two windows looking into the same room.                                                                                                                                                                       | එකම කාමරේ දිහා බලන ජනෙල් දෙකක් වගේ.                                                                                                                                                               |
| What it does      | Shows you your orders; Keeps the wristband and the renewal card                                                                                                                                                    | ඔයාගේ orders පෙන්නනවා; Wristband එකයි renewal card එකයි තියාගන්නවා                                                                                                                                  |
| Talks to          | Shop Accounts; Orders API                                                                                                                                                                                          | Shop Accounts; Orders API                                                                                                                                                                      |
| Technical summary | A public OAuth client. Both tabs run the same app on the same origin, so they share the browser’s storage and the tokens in it.                                                                                    | Public OAuth client එකක්. Tabs දෙකම එකම origin එකේ එකම app එක run කරනවා, ඒ නිසා browser එකේ storage එකයි ඒකේ තියෙන tokens ටයි share කරනවා.                                                          |
| How it works      | It sends the access token with every API call. Shortly before that expires, or after a 401, it takes a lock, checks whether another tab has already refreshed, and if not, swaps the refresh token for a new pair. | ඒක හැම API call එකකම access token එක යවනවා. ඒක expire වෙන්න ටිකකට කලින්, නැත්නම් 401 එකකට පස්සේ, lock එකක් අරගෙන, තව tab එකක් දැනටමත් refresh කරලද බලලා, නැත්නම් refresh token එක අලුත් pair එකකට මාරු කරනවා. |
| Responsibilities  | Send each token only where it belongs; Refresh in time, and only once; Throw away used tokens                                                                                                                      | හැම token එකක්ම යන්න ඕන තැනට විතරක් යවනවා; වෙලාවට, එක පාරක් විතරක් refresh කරනවා; පාවිච්චි කරපු tokens විසි කරනවා                                                                                           |
| Inputs            | Access and refresh tokens; 401 and 400 errors                                                                                                                                                                      | Access සහ refresh tokens; 401 සහ 400 errors                                                                                                                                                    |
| Outputs           | API calls; Refresh and revoke requests                                                                                                                                                                             | API calls; Refresh සහ revoke requests                                                                                                                                                          |
| Examples          | access 10 min · refresh 8 h; has the lock                                                                                                                                                                          | access මි. 10 · refresh පැ. 8; lock එක ළඟ                                                                                                                                                       |
| Advantages        | Ana stays signed in without noticing                                                                                                                                                                               | Ana ට දැනෙන්නේ නැතුව sign in වෙලා ඉන්නවා                                                                                                                                                          |
| Limitations       | Injected script can read whatever it stores                                                                                                                                                                        | ඒක තියාගන්න ඕනම දෙයක් inject කරපු script එකකට කියවන්න පුළුවන්                                                                                                                                           |
| Technologies      | Any browser, oidc-client-ts, Web Locks API                                                                                                                                                                         |                                                                                                                                                                                                |

### Tab 2 (tab-two)

|                   | English                                                                                                                                                                                                            | සිංහල                                                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Price Tracker in the browser                                                                                                                                                                                       | Browser එකේ Price Tracker                                                                                                                                                                      |
| Simple summary    | Price Tracker again, open a second time on the same computer.                                                                                                                                                      | එකම computer එකේ දෙවෙනි පාරට open කරපු Price Tracker.                                                                                                                                            |
| Like in real life | Like two windows looking into the same room.                                                                                                                                                                       | එකම කාමරේ දිහා බලන ජනෙල් දෙකක් වගේ.                                                                                                                                                               |
| What it does      | Shows you your orders; Keeps the wristband and the renewal card                                                                                                                                                    | ඔයාගේ orders පෙන්නනවා; Wristband එකයි renewal card එකයි තියාගන්නවා                                                                                                                                  |
| Talks to          | Shop Accounts; Orders API                                                                                                                                                                                          | Shop Accounts; Orders API                                                                                                                                                                      |
| Technical summary | A public OAuth client. Both tabs run the same app on the same origin, so they share the browser’s storage and the tokens in it.                                                                                    | Public OAuth client එකක්. Tabs දෙකම එකම origin එකේ එකම app එක run කරනවා, ඒ නිසා browser එකේ storage එකයි ඒකේ තියෙන tokens ටයි share කරනවා.                                                          |
| How it works      | It sends the access token with every API call. Shortly before that expires, or after a 401, it takes a lock, checks whether another tab has already refreshed, and if not, swaps the refresh token for a new pair. | ඒක හැම API call එකකම access token එක යවනවා. ඒක expire වෙන්න ටිකකට කලින්, නැත්නම් 401 එකකට පස්සේ, lock එකක් අරගෙන, තව tab එකක් දැනටමත් refresh කරලද බලලා, නැත්නම් refresh token එක අලුත් pair එකකට මාරු කරනවා. |
| Responsibilities  | Send each token only where it belongs; Refresh in time, and only once; Throw away used tokens                                                                                                                      | හැම token එකක්ම යන්න ඕන තැනට විතරක් යවනවා; වෙලාවට, එක පාරක් විතරක් refresh කරනවා; පාවිච්චි කරපු tokens විසි කරනවා                                                                                           |
| Inputs            | Access and refresh tokens; 401 and 400 errors                                                                                                                                                                      | Access සහ refresh tokens; 401 සහ 400 errors                                                                                                                                                    |
| Outputs           | API calls; Refresh and revoke requests                                                                                                                                                                             | API calls; Refresh සහ revoke requests                                                                                                                                                          |
| Examples          | access 10 min · refresh 8 h; has the lock                                                                                                                                                                          | access මි. 10 · refresh පැ. 8; lock එක ළඟ                                                                                                                                                       |
| Advantages        | Ana stays signed in without noticing                                                                                                                                                                               | Ana ට දැනෙන්නේ නැතුව sign in වෙලා ඉන්නවා                                                                                                                                                          |
| Limitations       | Injected script can read whatever it stores                                                                                                                                                                        | ඒක තියාගන්න ඕනම දෙයක් inject කරපු script එකකට කියවන්න පුළුවන්                                                                                                                                           |
| Technologies      | Any browser, oidc-client-ts, Web Locks API                                                                                                                                                                         |                                                                                                                                                                                                |

### Shop Accounts (accounts)

|                   | English                                                                                                                                                                                                                 | සිංහල                                                                                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Authorization server                                                                                                                                                                                                    | Authorization server                                                                                                                                                                    |
| Simple summary    | The ticket desk that gives out wristbands and renewal cards.                                                                                                                                                            | Wristbands සහ renewal cards දෙන ticket desk එක.                                                                                                                                         |
| Like in real life | Like the desk at a fun fair’s entrance.                                                                                                                                                                                 | Carnival එකක දොරටුවේ තියෙන desk එක වගේ.                                                                                                                                                   |
| What it does      | Swaps a renewal card for a fresh wristband; Notices if a card comes back twice                                                                                                                                          | Renewal card එකක් අලුත් wristband එකකට මාරු කරනවා; Card එකක් දෙපාරක් ආවොත් දැනගන්නවා                                                                                                            |
| Talks to          | Tab 1; Tab 2; Token records                                                                                                                                                                                             | Tab 1; Tab 2; Token records                                                                                                                                                             |
| Technical summary | The authorization server: issues, rotates and revokes tokens, and watches for reuse.                                                                                                                                    | Authorization server එක: tokens දෙනවා, rotate කරනවා, revoke කරනවා, ආයෙත් පාවිච්චි කරනවද බලනවා.                                                                                              |
| How it works      | On a refresh it finds the token’s record, checks that it’s active, belongs to this client and hasn’t reached its limit, marks it as used and issues the next one. A used token that comes back cancels the whole chain. | Refresh එකකදී token එකේ record එක හොයලා, ඒක active ද, මේ client එකේද, සීමාව ඉවරද කියලා check කරලා, ඉවර කියලා ලකුණු කරලා ඊළඟ එක දෙනවා. පාවිච්චි කරපු token එකක් ආපහු ආවොත් මුළු chain එකම cancel වෙනවා. |
| Responsibilities  | Issue short-lived access tokens; Rotate refresh tokens; Detect reuse, and revoke; Enforce the maximum lifetime                                                                                                          | කෙටි කාලෙකට වලංගු access tokens දෙනවා; Refresh tokens rotate කරනවා; ආයෙත් පාවිච්චි කිරීම් අල්ලලා revoke කරනවා; උපරිම කාලය බලාත්මක කරනවා                                                             |
| Inputs            | Refresh requests; Revocation requests                                                                                                                                                                                   | Refresh requests; Revocation requests                                                                                                                                                   |
| Outputs           | New token pairs; invalid_grant errors                                                                                                                                                                                   | අලුත් token pairs; invalid_grant errors                                                                                                                                                   |
| Examples          | rt_2 again? · stop; 17:00 · ends at last                                                                                                                                                                                | ආයෙත් rt_2? · නවත්තන්න; 17:00 · අන්තිමට ඉවරයි                                                                                                                                                 |
| Advantages        | One place to end a session                                                                                                                                                                                              | Session එකක් ඉවර කරන්න එක තැනයි                                                                                                                                                            |
| Limitations       | Can’t tell a thief from a second tab                                                                                                                                                                                    | හොරෙක් දෙවෙනි tab එකකින් වෙන් කරගන්න බැහැ                                                                                                                                                     |
| Technologies      | Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito                                                                                                                                                               |                                                                                                                                                                                         |

### Token records (records)

|                   | English                                                                                                                                                                      | සිංහල                                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                                     | Database                                                                                                                                                                              |
| Simple summary    | The desk’s notebook of renewal cards, with the used ones crossed out.                                                                                                        | පාවිච්චි කරපු ඒවා කපලා දාපු, desk එකේ renewal cards පොත.                                                                                                                                   |
| Like in real life | Like a register where each name is ticked off.                                                                                                                               | හැම නමක්ම ලකුණු කරන register එකක් වගේ.                                                                                                                                                    |
| What it does      | Remembers every card; Remembers which are used up                                                                                                                            | හැම card එකක්ම මතක තියාගන්නවා; ඉවර වුණ ඒවා මොනවද කියලා මතක තියාගන්නවා                                                                                                                        |
| Talks to          | Shop Accounts                                                                                                                                                                | Shop Accounts                                                                                                                                                                         |
| Technical summary | The issued refresh tokens, which sign-in each belongs to, and whether it’s active, used or revoked.                                                                          | දීපු refresh tokens, ඒවා අයිති මොන sign-in එකටද, active ද, ඉවරද, revoke කරලද කියන එක.                                                                                                      |
| How it works      | Each row holds a hash of one refresh token, its sign-in, its status and when it ends. All the tokens from one sign-in form a family, so one update can cancel them together. | හැම row එකකම එක refresh token එකක hash එක, ඒකේ sign-in එක, status එක සහ ඉවර වෙන වෙලාව තියෙනවා. එක sign-in එකක tokens ඔක්කොම එක family එකක්, ඒ නිසා එක update එකකින් ඔක්කොම cancel කරන්න පුළුවන්. |
| Responsibilities  | Keep each token’s status; Keep families together                                                                                                                             | හැම token එකකම status එක තියාගන්නවා; Families එකට තියාගන්නවා                                                                                                                              |
| Inputs            | Lookups and updates from Shop Accounts                                                                                                                                       | Shop Accounts ගෙන් එන lookups සහ updates                                                                                                                                               |
| Outputs           | A token’s status                                                                                                                                                             | Token එකක status එක                                                                                                                                                                   |
| Examples          | rt_1 · active; whole chain cancelled                                                                                                                                         | rt_1 · active; මුළු chain එකම cancel                                                                                                                                                    |
| Advantages        | Makes refresh tokens easy to cancel, unlike JWTs                                                                                                                             | JWTs වගේ නෙවෙයි, refresh tokens ලේසියෙන් cancel කරන්න පුළුවන්                                                                                                                                |
| Limitations       | Every refresh needs a lookup and a write                                                                                                                                     | හැම refresh එකකටම lookup එකකුයි write එකකුයි ඕනේ                                                                                                                                          |
| Technologies      | PostgreSQL, Redis, Any database                                                                                                                                              |                                                                                                                                                                                       |

### Orders API (api)

|                   | English                                                                                                                                   | සිංහල                                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Resource server                                                                                                                           | Resource server                                                                                                                       |
| Simple summary    | The ride, where you show your wristband.                                                                                                  | ඔයා wristband එක පෙන්නන ride එක.                                                                                                       |
| Like in real life | Like the person at the ride’s gate, who only looks at wristbands.                                                                         | Wristbands දිහා විතරක් බලන, ride එකේ gate එකේ ඉන්න කෙනා වගේ.                                                                              |
| What it does      | Checks the wristband; Shows you your orders                                                                                               | Wristband එක check කරනවා; ඔයාගේ orders පෙන්නනවා                                                                                        |
| Talks to          | Tab 1                                                                                                                                     | Tab 1                                                                                                                                 |
| Technical summary | The resource server: accepts access tokens and never sees a refresh token.                                                                | Resource server එක: access tokens පිළිගන්නවා, කවදාවත් refresh token එකක් දකින්නේ නැහැ.                                                       |
| How it works      | It checks the access token on every request and answers 401 when it’s expired or invalid. It doesn’t know how the client gets its tokens. | ඒක හැම request එකකදීම access token එක check කරලා, expire වෙලා නැත්නම් වැරදි නම් 401 කියනවා. Client එක tokens ගන්නේ කොහොමද කියලා ඒක දන්නේ නැහැ. |
| Responsibilities  | Validate access tokens; Answer 401 when one isn’t good any more                                                                           | Access tokens validate කරනවා; තවත් හොඳ නැති එකකට 401 කියනවා                                                                              |
| Inputs            | Requests with an access token                                                                                                             | Access token එකක් එක්ක requests                                                                                                         |
| Outputs           | Orders; 401 errors                                                                                                                        | Orders; 401 errors                                                                                                                    |
| Examples          | gets: access token                                                                                                                        | ලැබෙන්නේ: access token                                                                                                                 |
| Advantages        | A leak here exposes only short-lived tokens                                                                                               | මෙතනින් leak වුණත් එළියට යන්නේ කෙටි කාලෙකට වලංගු tokens විතරයි                                                                                  |
| Limitations       | May not hear about a sign-out until the token expires                                                                                     | Token එක expire වෙනකම් sign-out එකක් ගැන ආරංචි නොවෙන්න පුළුවන්                                                                               |
| Technologies      | Any HTTP API with token validation                                                                                                        |                                                                                                                                       |

### Attacker (attacker)

|                   | English                                                                                                                                                         | සිංහල                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Attacker                                                                                                                                                        | Attacker                                                                                                                                       |
| Simple summary    | Someone with a secret copy of your card.                                                                                                                        | ඔයාගේ card එකේ හොර copy එකක් තියෙන කෙනෙක්.                                                                                                        |
| Like in real life | Like a pickpocket who puts your wallet back, so you don’t notice.                                                                                               | ඔයාට දැනෙන්නේ නැති වෙන්න purse එක ආපහු තියන pickpocket කෙනෙක් වගේ.                                                                                   |
| What it does      | Copies your card; Tries to use it before you notice                                                                                                             | ඔයාගේ card එක copy කරනවා; ඔයාට දැනෙන්න කලින් පාවිච්චි කරන්න හදනවා                                                                                     |
| Talks to          | Shop Accounts                                                                                                                                                   | Shop Accounts                                                                                                                                  |
| Technical summary | Receives tokens copied by injected script and uses them from elsewhere.                                                                                         | Inject කරපු script එකක් copy කරපු tokens අරගෙන, වෙන තැනක ඉඳන් පාවිච්චි කරනවා.                                                                         |
| How it works      | A public client has no secret, so a copied refresh token is all that’s needed to ask for new access tokens, until it’s used up, cancelled or reaches its limit. | Public client එකකට secret එකක් නැහැ, ඒ නිසා copy කරපු refresh token එකක් අලුත් access tokens ඉල්ලන්න ඇති, ඒක ඉවර වෙනකම්, cancel වෙනකම්, නැත්නම් සීමාව වෙනකම්. |
| Responsibilities  | Use stolen tokens                                                                                                                                               | හොරකම් කරපු tokens පාවිච්චි කරනවා                                                                                                                   |
| Inputs            | Copied tokens                                                                                                                                                   | Copy කරපු tokens                                                                                                                                |
| Outputs           | Refresh requests                                                                                                                                                | Refresh requests                                                                                                                               |
| Examples          | copied rt_2; no reuse · not noticed                                                                                                                             | rt_2 copy කළා; දෙපාරක් නැහැ · අහුවෙන්නේ නැහැ                                                                                                      |
| Advantages        | None: it’s here to show what the protections stop                                                                                                               | කිසිවක් නැහැ: ආරක්ෂාවන් නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ                                                                                                  |
| Limitations       | Gets nothing if the tokens aren’t in the browser                                                                                                                | Browser එකේ tokens නැත්නම් මුකුත් ලැබෙන්නේ නැහැ                                                                                                      |
| Technologies      | Anything that can send HTTP requests                                                                                                                            |                                                                                                                                                |

## Words to know

| Term                         | English                                                                                           | සිංහල                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Access token                 | A short-lived pass the app shows the API on each call.                                            | App එක හැම call එකකදීම API එකට පෙන්නන, කෙටි කාලෙකට වලංගු pass එකක්.                             |
| Refresh token                | A longer-lived token used only at the authorization server, to get new tokens.                    | අලුත් tokens ගන්න authorization server එකේ විතරක් පාවිච්චි කරන, වැඩි කාලයක් වලංගු token එකක්.          |
| Token lifetime               | How long a token works after it’s issued.                                                         | Token එකක් දුන්නට පස්සේ කොච්චර වෙලා වැඩ කරනවද කියන එක.                                           |
| Idle timeout                 | Ending a session when it hasn’t been used for a while.                                            | ටික වෙලාවක් පාවිච්චි නොකළොත් session එකක් ඉවර කරන එක.                                             |
| Maximum lifetime             | The time after which a session ends, however much it’s used.                                      | කොච්චර පාවිච්චි කළත් session එකක් ඉවර වෙන කාලය.                                                  |
| Proactive refresh            | Getting a new access token shortly before the old one expires.                                    | පරණ එක expire වෙන්න ටිකකට කලින් අලුත් access token එකක් ගන්න එක.                                   |
| Single-flight refresh        | One refresh at a time, whose result everyone waiting shares.                                      | එක වෙලාවකට එක refresh එකයි, බලන් ඉන්න හැමෝම ඒකේ ප්‍රතිඵලය share කරනවා.                          |
| Race condition               | A bug that depends on which of two things happens first.                                          | දේවල් දෙකෙන් මුලින්ම වෙන්නේ මොකක්ද කියන එක මත තීරණය වෙන bug එකක්.                                    |
| Web Locks API                | A browser feature that lets only one of a site’s tabs do something at a time.                     | Site එකක tabs වලින් එක වෙලාවකට එකකට විතරක් දෙයක් කරන්න දෙන browser feature එකක්.                  |
| Refresh token rotation       | A new refresh token on each refresh, the old one used up.                                         | හැම refresh එකකදීම අලුත් refresh token එකක්, පරණ එක ඉවරයි.                                      |
| Reuse detection              | Treating a used refresh token that comes back as a sign of theft.                                 | පාවිච්චි කරපු refresh token එකක් ආපහු ආවොත් ඒක හොරකමක ලකුණක් විදිහට ගන්න එක.                           |
| Token family                 | All the refresh tokens that came from one sign-in, cancelled together.                            | එක sign-in එකකින් ආපු refresh tokens ඔක්කොම; ඒවා cancel කරන්නේ එකටම.                            |
| Sender-constrained token     | A token that only works for whoever holds a matching private key.                                 | ගැළපෙන private key එකක් තියෙන කෙනාට විතරක් වැඩ කරන token එකක්.                                  |
| Backend for Frontend (OAuth) | A server that is the OAuth client for a browser app, keeps the tokens and forwards its API calls. | Browser app එකක OAuth client එක වෙලා, tokens තියාගෙන, ඒකේ API calls forward කරන server එකක්. |
| Token revocation             | Making a token stop working before it expires.                                                    | Token එකක් expire වෙන්න කලින් නවත්තන එක.                                                        |

## Message captions

| Message         | English                                         | සිංහල                                       |
| --------------- | ----------------------------------------------- | ------------------------------------------ |
| orders-call     | GET /orders, with the access token              | GET /orders, access token එක එක්ක           |
| orders-call-2   | GET /orders, with the new access token          | GET /orders, අලුත් access token එක එක්ක       |
| orders-call-3   | GET /orders again, with the newest access token | ආයෙත් GET /orders, අලුත්ම access token එක එක්ක |
| orders-200      | The orders                                      | Orders ටික                                  |
| 401-refused     | 401: the access token isn’t accepted            | 401: access token එක පිළිගන්නේ නැහැ           |
| refresh-request | POST /token, with refresh token rt_1            | POST /token, refresh token rt_1 එක්ක        |
| new-tokens      | New tokens: at_2 and rt_2                       | අලුත් tokens: at_2 සහ rt_2                   |
| refresh-2       | POST /token, with refresh token rt_2            | POST /token, refresh token rt_2 එක්ක        |
| tokens-3        | New tokens: at_3 and rt_3                       | අලුත් tokens: at_3 සහ rt_3                   |
| find-token      | Look up the refresh token                       | Refresh token එක හොයනවා                    |
| token-row       | Found: it’s active                              | හම්බවුණා: ඒක active                          |
| copied          | A copy of the tokens                            | Tokens වල copy එකක්                         |
| cancel-chain    | Cancel every token from this sign-in            | මේ sign-in එකේ හැම token එකක්ම cancel කරනවා |
| invalid-grant   | 400: invalid_grant                              | 400: invalid_grant                         |
| refresh-3       | POST /token, with refresh token rt_3            | POST /token, refresh token rt_3 එක්ක        |
| copied-latest   | A copy of the newest tokens                     | අලුත්ම tokens වල copy එකක්                    |
| refresh-9       | POST /token, with the stolen rt_9               | POST /token, හොරකම් කරපු rt_9 එක්ක            |
| tokens-10       | New tokens, for the attacker                    | Attacker ට අලුත් tokens                      |
| refresh-late    | POST /token, after the limit                    | POST /token, සීමාවට පස්සේ                    |
| revoke-request  | POST /revoke: cancel rt_7                       | POST /revoke: rt_7 cancel කරන්න             |
| cancel-one      | Mark rt_7 as cancelled                          | rt_7 cancel කියලා ලකුණු කරනවා                 |
| revoke-200      | 200: cancelled                                  | 200: cancel කළා                            |
| refresh-tab-two | POST /token, with the same rt_1                 | POST /token, ඒ rt_1 ම එක්ක                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                     | සිංහල                         |
| ------------- | --------------------------- | ---------------------------- |
| pair          | access 10 min · refresh 8 h | access මි. 10 · refresh පැ. 8 |
| gets-access   | gets: access token          | ලැබෙන්නේ: access token        |
| gets-refresh  | gets: refresh token         | ලැබෙන්නේ: refresh token       |
| active        | rt_1 · active               | rt_1 · active                |
| access-long   | access token: 8 h           | access token: පැ. 8          |
| stolen-long   | stolen: good for 8 h        | හොරකම්: පැ. 8 ක් වැඩ           |
| access-short  | access token: 10 min        | access token: මි. 10          |
| stolen-short  | stolen: good for 10 min     | හොරකම්: මි. 10 ක් වැඩ           |
| refreshes     | about 48 refreshes in 8 h   | පැ. 8 ට refresh 48 ක් විතර     |
| early         | 30 s left · refresh now     | තව ත. 30 · දැන් refresh       |
| refused       | 401 · token refused         | 401 · token එක ගත්තේ නැහැ     |
| retry         | refreshed · retry once      | refresh කළා · එක පාරයි        |
| five-401      | 5 × 401                     | 5 × 401                      |
| one-refresh   | 1 refresh · 5 waiting       | refresh 1 · 5 ක් බලන් ඉන්නවා    |
| five-200      | 5 × 200                     | 5 × 200                      |
| has-lock      | has the lock                | lock එක ළඟ                   |
| waiting       | waiting for the lock        | lock එක එනකම් ඉන්නවා           |
| saved         | rt_1 → rt_2 saved           | rt_1 → rt_2 save කළා         |
| already-fresh | already fresh · no call     | දැනටමත් අලුත් · call නැහැ       |
| copied        | copied rt_2                 | rt_2 copy කළා                |
| used          | rt_2 used → rt_3            | rt_2 ඉවරයි → rt_3             |
| again         | rt_2 again? · stop          | ආයෙත් rt_2? · නවත්තන්න          |
| cancelled     | whole chain cancelled       | මුළු chain එකම cancel          |
| sign-in-again | please sign in again        | ආයෙත් sign in වෙන්න            |
| useless       | invalid_grant               | invalid_grant                |
| copied-latest | copied rt_9                 | rt_9 copy කළා                |
| closed        | 12:00 · closed              | 12:00 · වැහුවා                |
| unnoticed     | no reuse · not noticed      | දෙපාරක් නැහැ · අහුවෙන්නේ නැහැ   |
| limit         | 17:00 · ends at last        | 17:00 · අන්තිමට ඉවරයි           |
| better        | better: tokens on a server  | හොඳ විදිහ: tokens server එකක   |
| revoked       | rt_7 cancelled              | rt_7 cancel කළා              |
| signed-out    | signed out                  | sign out වුණා                 |
| lingers       | at_7 · up to 10 min left    | at_7 · තව මි. 10 ක් විතර        |
| loop          | 401 → refresh → 400 → …     | 401 → refresh → 400 → …      |
| flood         | 300 requests a minute       | විනාඩියට requests 300          |
| loading       | still loading…              | තාම load වෙනවා…              |
| twice         | rt_1 twice · theft?         | rt_1 දෙපාරක් · හොරෙක්ද?        |
