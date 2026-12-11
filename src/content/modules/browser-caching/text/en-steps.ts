import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Browser Caching module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/browser-caching.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Three places to look --------------------------------------------------------
  bookshelf: step(
    "The bookshelf",
    "Kai opens the shop for the first time (“needs app.1a2b.js”). The browser hasn’t got it (“not here: MISS”), so the Shop server sends it (“asked, just once”). A copy stays on the disk (“kept on disk ✓”). The next day, Kai comes back, and the copy’s still there (“here it is: HIT”, “there in 2 ms ✓”).",
    {
      body: [
        p(
          "You need the big atlas for your homework. The first time, you walk all the way to the library. Then you put it on your bookshelf at home. Tomorrow, you just reach out, and there it is. No walk!",
        ),
      ],
      example: [p("Saving songs on your phone, so you don’t have to download them every time.")],
    },
    {
      body: [
        leadInList(
          [
            "This is what people usually mean by “the browser cache”.",
            "It’s the HTTP cache, kept on disk, and it follows Cache-Control (HTTP Cache-Control).",
          ],
          [
            "It lasts.",
            "A file took 15 ms the first time. After closing the browser and opening it again, it took 2 ms, and the server had been asked once (tried out).",
          ],
          [
            "It keeps answers, not pages.",
            "Each file is kept on its own, and found by its address.",
          ],
          [
            "With no Cache-Control, the browser guesses:",
            "about a tenth of the time since the file last changed (MDN). The scenario “Works on my computer” shows what can go wrong.",
          ],
        ),
      ],
      example: [code("http", "Kept for a year", exampleCode.bookshelf)],
    },
  ),

  "on-desk": step(
    "On the desk",
    "Kai’s page shows the same logo in three places (“one logo, three times”). The first one comes from the Shop server (“asked, just once”), and now it’s in memory (“logo: on the desk now”). The other two come from there. Then Kai goes to a different site, and it’s cleared away (“gone with the page”).",
    {
      body: [
        p(
          "While you’re doing your homework, the atlas stays open on your desk. Need it again? Just look down! You don’t even have to reach for the shelf. But when you’ve finished, the desk gets cleared.",
        ),
      ],
      example: [
        p(
          "Keeping the remote control next to you while you’re watching, and putting it away afterwards.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "It holds what the page has already loaded",
            "(Perf Calendar). Three <img> tags with one address asked the server once. Another one, added later, took half a millisecond (tried out).",
          ],
          [
            "It ignores Cache-Control",
            "(Perf Calendar). That picture said no-cache, and still wasn’t checked until the next page (tried out).",
          ],
          [
            "It’s soon gone.",
            "In Chromium 159, it could still answer on the shop’s next page. After a visit to another site, or in a new tab, the disk answered instead (tried out).",
          ],
          [
            "You can’t control it.",
            "Its rules are “not well-defined in specifications” (Perf Calendar), so browsers differ.",
          ],
        ),
      ],
      example: [code("text", "One logo, three times", exampleCode.onDesk)],
    },
  ),

  "asked-first": step(
    "Who’s asked first?",
    "Kai’s page needs three things. The logo’s on the desk (“1st: the logo, here”). The shop’s code isn’t, but it’s on the shelf (“2nd: app.1a2b.js, here”). Today’s deals aren’t in either, so only they go all the way to the Shop server (“3rd: only the deals”).",
    {
      body: [
        p(
          "Where’s the atlas? First, you look on the desk. Not there? Look on the shelf. Not there either? All right then, shoes on, and off to the library!",
        ),
      ],
      example: [
        p("Looking for your glasses. On your nose first, then on the table, then upstairs."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Memory, service worker, disk, network.",
            "That’s the order (Perf Calendar). The service worker is only asked if the site has one (Service Worker Cache).",
          ],
          [
            "The first one that can answer, does.",
            "A page used one picture three times, and its service worker was asked once (tried out).",
          ],
          [
            "The further away, the slower.",
            "Memory took under 1 ms here, and the disk 2 ms (tried out). A real network takes tens or hundreds (general).",
          ],
          [
            "An address isn’t always enough.",
            "In memory, the kind of request has to match too (Perf Calendar). The page had a no-cache picture, but fetch() still asked the server about it (tried out).",
          ],
        ),
      ],
      example: [code("text", "From near to far", exampleCode.askedFirst)],
    },
  ),

  // ----- Chapter 2: The buttons -----------------------------------------------------------------
  reload: step(
    "Reload, and really reload",
    "Kai presses Reload (“reload”). The browser asks the Shop server whether the page has changed (“the page: no change”), and takes the files from the disk (“files: from here”). Then Kai presses hard reload (“hard reload”). Now the disk isn’t used (“skipped”), and the Shop server sends everything (“all of it, again”).",
    {
      body: [
        p(
          "Is your atlas still the right one? You phone the library: “Is mine still the newest?” “Yes!” That’s a reload. A hard reload is different. You forget all the books you’ve got, and go and fetch every one of them again. That takes much longer!",
        ),
      ],
      example: [
        p(
          "Asking the waiter whether your soup’s the right one. Or sending the whole meal back, and ordering it again.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Reload checks the page.",
            "It’s sent with max-age=0 and the page’s ETag, even if the copy was still fresh (tried out).",
          ],
          [
            "It doesn’t check fresh files.",
            "The script wasn’t asked about (tried out). Chrome stopped doing that, but other browsers may still do it (MDN).",
          ],
          [
            "A hard reload",
            "(Ctrl+Shift+R, or Cmd+Shift+R) asks for the page and its files again, with no-cache (tried out).",
          ],
          [
            "But not for everything.",
            "A fetch() made after the page had loaded was still answered from the cache (tried out). So a hard reload doesn’t prove that your data is new.",
          ],
        ),
      ],
      example: [code("text", "What each one sends", exampleCode.reload)],
    },
  ),

  "back-button": step(
    "The Back button",
    "Kai’s choosing a kettle, and has picked a colour (“filter: red”). Kai opens one to look at it. The page isn’t thrown away. It’s paused, whole, in the back/forward cache (“paused, just as it was”). Kai presses Back, and there it is (“filter: still red ✓”), with nothing to load (“not asked”).",
    {
      body: [
        p(
          "You’re doing a jigsaw, and somebody calls you for dinner. If you put it back in the box, you’ll have to start again. But if you leave it on the table, just as it is, you can come back and carry on from the very same piece!",
        ),
      ],
      example: [p("Pausing a film. Press play, and it carries on from the same place.")],
    },
    {
      body: [
        leadInList(
          [
            "It keeps the whole page, paused:",
            "“a snapshot of the entire page in memory, including the JavaScript heap” (web.dev). After Back, a running counter carried on from 9, and the server wasn’t asked (tried out).",
          ],
          [
            "It’s worth having.",
            "One page visit in ten on a computer, and one in five on a phone, is Back or Forward (web.dev).",
          ],
          [
            "Without it, the JavaScript starts again.",
            "The page’s files still came from the disk, even though the page said no-cache. But the counter went back to 0 (tried out).",
          ],
          [
            "What can stop it:",
            "a fetch() that isn’t finished, no-store, or in Firefox, an unload listener (web.dev). Chrome doesn’t run unload any more, so use pagehide. DevTools can test a page: Application, then Back/forward cache.",
          ],
        ),
      ],
      example: [code("text", "Notice, and don’t block it", exampleCode.backButton)],
    },
  ),

  // ----- Chapter 3: In a real app ---------------------------------------------------------------
  "own-shelf": step(
    "A shelf for each site",
    "The shop uses a library file, and there’s a copy on the disk (“lib.js, for the shop”). In another tab, Kai reads the news, and that site uses the very same file. But it may not have the shop’s copy (“not for the news: MISS”). The Shop server’s asked again (“asked again”), and the news gets its own (“its own copy ✓”).",
    {
      body: [
        p(
          "Every school subject has its own shelf. The atlas on the history shelf isn’t for geography, so for geography, you fetch another one, exactly the same. It sounds silly! But this way, nobody can peep at your history shelf to find out what you’ve been reading.",
        ),
      ],
      example: [p("Two people sharing a flat, each with their own milk in the fridge.")],
    },
    {
      body: [
        leadInList(
          [
            "The site is part of the key.",
            "In Chrome, a copy is found by the site in the address bar, the site of the frame, and the file’s address (Chrome docs).",
          ],
          [
            "It’s for privacy.",
            "If sites shared copies, one could tell where you’d been by how fast a file arrived (Chrome docs).",
          ],
          [
            "So a popular library isn’t “already there”.",
            "Loading it from a public CDN doesn’t save the download any more. Serving it yourself saves a connection, too (general).",
          ],
          [
            "What’s shared:",
            "shop and www.shop used one copy. news fetched its own, and so did a frame of the shop inside the news (tried out, with Chrome’s setting switched on).",
          ],
        ),
      ],
      example: [code("text", "What a copy is found by", exampleCode.ownShelf)],
    },
  ),

  "shelf-full": step(
    "The shelf is full",
    "Kai looks at page after page of pictures, and they’re all kept, until there’s no more room (“no more room ✗”). Something has to go (“app.1a2b.js: thrown out”). When Kai comes back to the shop, it isn’t there, although it was meant to be kept for a year (“app.1a2b.js: MISS”). So it’s fetched again (“asked again”). It takes longer, but nothing breaks (“slower, but it works ✓”).",
    {
      body: [
        p(
          "The bookshelf’s full! To fit a new book in, an old one has to go back to the library, and you don’t get to choose which. So one day you reach for the atlas, and it’s gone. Never mind. You know the way to the library!",
        ),
      ],
      example: [p("A full wardrobe. To fit in a new coat, an old one has to go.")],
    },
    {
      body: [
        leadInList(
          [
            "max-age is a maximum, not a promise.",
            "A copy can be thrown out early, or the visitor can clear the cache (web.dev).",
          ],
          [
            "Files go one at a time,",
            "when the cache needs the space (Perf Calendar). So part of your site may be there, and part of it not.",
          ],
          [
            "A private window starts empty.",
            "After one was closed, the next one fetched everything again (tried out).",
          ],
          [
            "So a cache is a bonus.",
            "Make sure that the site works, and is quick enough, for somebody who has nothing (general).",
          ],
        ),
      ],
      example: [code("text", "A maximum, not a promise", exampleCode.shelfFull)],
    },
  ),

  "see-yourself": step(
    "See for yourself",
    "Kai opens the browser’s developer tools (“DevTools: open”), which say where each file came from. The logo was in memory (“(memory cache)”), the code was on the disk (“(disk cache)”), and the deals have a size, because they were downloaded (“a size, such as 20 kB”).",
    {
      body: [
        p(
          "Every book has a little sticker on it: “from the desk”, “from the shelf” or “from the library”. Want to know why your homework took so long? Just look at the stickers!",
        ),
      ],
      example: [p("The tracking page that shows you everywhere your parcel has been.")],
    },
    {
      body: [
        leadInList(
          [
            "In DevTools,",
            "look at the Size column in the Network panel: “(memory cache)”, “(disk cache)”, or a size (HTTP Cache-Control).",
          ],
          [
            "In code,",
            "transferSize is 0 for a copy from a cache, 300 for one that was checked, and more for a download (MDN). Here, those were 0, 300 and 20,304 (tried out).",
          ],
          [
            "Beware of other sites’ files.",
            "They say 0 too, unless they send Timing-Allow-Origin (MDN).",
          ],
          [
            "Measure real visitors.",
            "Your own browser has been everywhere before, or has its cache switched off (general).",
          ],
        ),
      ],
      example: [code("text", "Where did it come from?", exampleCode.seeYourself)],
    },
  ),

  // ----- Scenario: the basket that went back ----------------------------------------------------
  "old-basket": step(
    "Back to an old basket",
    "Kai’s page says that the basket’s empty (“basket: 0”). Kai opens the Mug, and the list is paused (“paused, just as it was”). Kai adds the Mug (“basket: 1”), and presses Back. The paused page comes back, just as it was. And that’s the trouble (“basket: 0 ✗”).",
    {
      body: [
        p(
          "You left your jigsaw on the table, with a note: “No biscuits left.” While you were out, somebody bought some. But when you come back, the note still says there aren’t any!",
        ),
      ],
      example: [p("Coming home from holiday to a calendar that still says it’s last month.")],
    },
    {
      body: [
        leadInList(
          [
            "A paused page doesn’t know that time has passed.",
            "With one thing in the basket, it still showed 0 (tried out).",
          ],
          [
            "no-cache doesn’t help.",
            "The page comes from memory, so nothing is checked (web.dev).",
          ],
          [
            "It can be worse than a wrong number:",
            "after signing out, Back might show a private page to the next person (web.dev).",
          ],
        ),
      ],
      example: [code("text", "What happened", exampleCode.oldBasket)],
    },
  ),

  "check-back": step(
    "Check when you’re back",
    "This time, the page notices that it was paused (“I was paused: check!”). It asks the Shop server (“basket: 1”), and shows the right number (“basket: 1 ✓”).",
    {
      body: [
        p(
          "When you come back to your jigsaw, look in the biscuit tin before you believe the note.",
        ),
      ],
      example: [p("Reading your messages when you get back to your desk, before you carry on.")],
    },
    {
      body: [
        leadInList(
          [
            "Listen for pageshow.",
            "If persisted is true, the page was paused, so ask again for anything that might have changed. Then it showed 1 (tried out).",
          ],
          ["If someone has signed out, reload the page", "(web.dev)."],
          [
            "Leave the rest alone.",
            "Refresh a whole list, and people may lose the thing they were going back to (Chrome docs).",
          ],
        ),
      ],
      example: [code("text", "Check, when it’s been paused", exampleCode.checkBack)],
    },
  ),

  // ----- Scenario: works on my computer ---------------------------------------------------------
  "fine-here": step(
    "It’s fine here",
    "Today, Kai is one of the shop’s developers. The shop mends its style file, but keeps the name (“style.css, fixed”). Kai tests it with “Disable cache” ticked in DevTools (“switched off”), and it looks right (“cache off: looks right ✓”). Then Kai closes DevTools, and sees what everybody else sees. The disk still has the old one (“old style.css: HIT”, “the old style ✗”).",
    {
      body: [
        p(
          "The library has a new book of sums, because the old one had a mistake. You go to the library every single time, so yours is right. But everyone else has the old one at home on the shelf, mistake and all!",
        ),
      ],
      example: [p("A cook who only ever tastes the soup while it’s hot.")],
    },
    {
      body: [
        leadInList(
          [
            "“Disable cache” shows you a first visit",
            "(Chrome docs), so nobody has tested a second one. Over three visits, the server was asked three times. Without it, once (tried out).",
          ],
          [
            "No Cache-Control doesn’t mean no caching.",
            "The browser guessed, because the file hadn’t changed for 100 days.",
          ],
          ["Your logs won’t show it:", "a browser that doesn’t ask leaves no trace (general)."],
        ),
      ],
      example: [code("text", "The same three visits", exampleCode.fineHere)],
    },
  ),

  "like-visitor": step(
    "Test like a visitor",
    "Now the file’s name changes when it does (“style.8c1d.css”). Kai leaves the cache on, and opens the old version first, as a visitor would have. Then Kai opens the new one. The disk doesn’t have that name (“new name: MISS”), so it’s fetched (“the new style ✓”).",
    {
      body: [
        p(
          "Try it the way everyone else does. Put the old book on your shelf first, and then see which one you end up with. And if the new book has a new name on the cover, nobody will mix them up!",
        ),
      ],
      example: [p("Trying your key from the outside, before you shut the door.")],
    },
    {
      body: [
        leadInList(
          [
            "Always send Cache-Control",
            "(MDN): no-cache for the page, and a hash in the names of its files (HTTP Cache-Control, step 7).",
          ],
          ["Test twice:", "once with the cache off, and once with the old version already in it."],
          [
            "The second time, use a link,",
            "not a hard reload, which skips the very thing you’re testing (step 4).",
          ],
        ),
      ],
      example: [code("text", "A returning visitor’s test", exampleCode.likeVisitor)],
    },
  ),
};
