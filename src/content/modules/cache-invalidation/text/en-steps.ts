import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Cache Invalidation module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/cache-invalidation.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Copies everywhere -----------------------------------------------------------
  "where-copies": step(
    "Where are the copies?",
    "The shop manager lowers the price (“price 100 → 80”), and the app server saves it (“80: the real price”). But three copies don’t know: the shared cache (“still 100”), the CDN (“100 here too”) and the page’s own memory (“and 100 here”).",
    {
      body: [
        p(
          "The restaurant makes the Kettle soup cheaper. The owner writes the new price in the big price book. Job done? No! The cooks have a note with the old price. The board outside has the old price. And Kai is holding a menu with the old price. One change, and three places that are now wrong.",
        ),
      ],
      example: [
        p(
          "You move house. You tell the post office, but all your friends still have your old address.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A cache is a copy,",
            "and the database is the source of truth. When it changes, every copy is wrong until it’s removed, replaced, or runs out (general).",
          ],
          [
            "This one page has three copies:",
            "in the shared cache, in the CDN, and in the memory of Kai’s open page. Real systems often have more, such as the browser’s HTTP cache and each app server’s own cache (general; HTTP Cache-Control, Application Cache).",
          ],
          [
            "Clearing a copy is easy. Finding them all is hard.",
            "So draw the path from the database to the screen first (general).",
          ],
          [
            "It’s famously hard:",
            "“There are only two hard things in Computer Science: cache invalidation and naming things” (Phil Karlton, quoted by Martin Fowler).",
          ],
        ),
      ],
      example: [code("text", "One change, three wrong copies", exampleCode.whereCopies)],
    },
  ),

  "wait-ask-tell": step(
    "Wait, ask or tell",
    "There are three ways to fix a copy. The shared cache waits for its copy to run out (“wait: up to 5 min”). The CDN asks the app server whether its copy is still right (“ask: still the same?”). Kai’s page is told that it has changed (“told: get it again”).",
    {
      body: [
        p(
          "How can an old price get fixed? Three ways. Wait: the note says “good until Friday”, and on Friday it goes in the bin. Ask: before reading out the price, the waiter checks the book every time. Tell: the owner runs round shouting “New price!”, and everyone throws the old one away.",
        ),
      ],
      example: [
        p(
          "Milk in the fridge. You can wait for the date on the bottle, sniff it every time, or have the shop ring you when there’s a problem.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Wait (expiration):",
            "give each copy a lifetime. It’s simple, but the copy can be wrong for that long. More in Cache Expiration.",
          ],
          [
            "Ask (revalidation):",
            "check with the source before using the copy. It’s right every time, but every time costs a trip (ETag, HTTP Cache-Control).",
          ],
          [
            "Tell (invalidation):",
            "clear the copy when the data changes. It’s right almost at once, but you have to know where every copy is, and the message can get lost (general).",
          ],
          [
            "Most systems tell, and also wait.",
            "AWS says to always set a lifetime, because it “catches application bugs, where you forget to update or delete a given cache key” (AWS).",
          ],
          ["Stale-While-Revalidate", "mixes waiting and asking."],
        ),
      ],
      example: [code("text", "Three ways, and how wrong each can be", exampleCode.waitAskTell)],
    },
  ),

  "change-or-delete": step(
    "Change it, or throw it away?",
    "The price changes twice, quickly: first to 90, then to 80 (“90, then 80”). The database ends up right (“price = 80”). But the two updates to the shared cache cross on the way, and the older one lands last (“left with 90 ✗”). Deleting instead can’t go wrong like that (“deleted, twice ✓”): the next read loads the real price (“loads 80”).",
    {
      body: [
        p(
          "Two helpers run to the kitchen with new notes. One note says 90, and a newer one says 80. But the helper with 90 is slow, gets there last, and sticks 90 on top of 80! Wrong price. So here’s a better plan: both helpers just tear the old note down. Whoever needs the price next looks in the price book.",
        ),
      ],
      example: [
        p(
          "Instead of texting everyone the new plan three times, you text “ignore the plan, check the calendar”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Updates can cross.",
            "Two changes can reach the database in one order and the cache in the other, and the copy stays wrong. The database had 80 and the cache 90 (tried out).",
          ],
          [
            "Deletes can’t.",
            "Facebook wrote: “We choose to delete cached data instead of updating it because deletes are idempotent” (Facebook). Doing it twice, or in any order, gives the same result.",
          ],
          [
            "Deleting is also less work:",
            "updating fills the cache with things nobody may ask for (AWS).",
          ],
          [
            "Updating (write-through) is right sometimes,",
            "for data that will certainly be read, like a leaderboard. It saves the miss (AWS).",
          ],
        ),
      ],
      example: [code("text", "Delete it, don’t update it", exampleCode.changeOrDelete)],
    },
  ),

  // ----- Chapter 2: Getting it right ------------------------------------------------------------
  "slow-reader": step(
    "The slow reader",
    "Kai’s request misses, and the app server reads the old price, slowly (“read 100, slowly…”). Meanwhile the manager changes it (“price = 80”) and the copy is deleted (“deleted”). Then the slow read finishes, and stores what it had (“100 is back ✗”). With a ticket, it can’t (“ticket torn up”, “100 refused ✓”).",
    {
      body: [
        p(
          "A waiter looks in the price book: 100. On the way back, the waiter stops to tie a shoelace. Meanwhile, the owner changes the price to 80 and tears down the old note. Then the waiter arrives, and pins up… 100! The old price is back. The fix: every waiter takes a ticket before looking. When the owner changes a price, the tickets are torn up. No ticket, no pinning.",
        ),
      ],
      example: [
        p(
          "A text message with no signal. “See you at 5” arrives an hour late, after everyone agreed on 6.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "“Write, then delete” has one gap.",
            "A reader that missed before the change can store its old value after the delete. Facebook calls that a stale set (Facebook).",
          ],
          [
            "It’s rare, but it lasts:",
            "until the copy’s lifetime ends. That’s one more reason to set one (general).",
          ],
          [
            "The fix is a lease.",
            "On a miss, the cache hands out a token. A delete cancels it, and storing with a cancelled token is refused (Facebook).",
          ],
          [
            "In Redis 8.4 and later,",
            "SET … IFEQ can do it: leave a ticket on a miss, and store the value only if the ticket is still there. If the key was deleted, nothing is stored (Redis docs). Other readers treat a ticket as a miss. The old price was refused (tried out, without Redis).",
          ],
          ["Or compare versions,", "and keep the newer one (general)."],
        ),
      ],
      example: [code("text", "A ticket, in Redis", exampleCode.slowReader)],
    },
  ),

  "what-else": step(
    "What else shows the price?",
    "The Kettle’s own copy is cleared (“product:42 gone ✓”), but the sale list is a separate copy, and it still has the old price (“sale list: still 100”). So the app server labels every answer with the products in it (“tag: product-42”), and one purge clears them all (“both gone ✓”).",
    {
      body: [
        p(
          "The owner fixes the Kettle soup on the menu. But it’s also on the “Today’s specials” poster, and on the kids’ menu, and on the leaflet by the door! Here’s a trick: put a red sticker on everything that mentions Kettle soup. When the price changes, just shout, “Take down everything with a red sticker!”",
        ),
      ],
      example: [
        p("You change your phone number, and need to find every form you ever wrote it on."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "One change, many copies:",
            "the product’s page, the lists it’s in, search results, totals (general).",
          ],
          [
            "Tags:",
            "label each copy with what it’s made from, and clear by label. Cloudflare uses Cache-Tag and Fastly uses Surrogate-Key (CDN Caching); Next.js has cacheTag with revalidateTag or updateTag (Next.js docs).",
          ],
          [
            "Keys in levels do the same job in the page.",
            'Clearing ["products"] in TanStack Query clears every key that starts with it (TanStack docs). The detail and the sale list were refreshed, and the cart was left alone (tried out).',
          ],
          [
            "Lists are the tricky part.",
            "At 80, the Kettle may now belong in “under 90”, a list that never mentioned it. So clear all the product lists (general).",
          ],
          ["When in doubt,", "AWS says, “just delete a cache key” (AWS)."],
        ),
      ],
      example: [code("text", "One tag, one purge", exampleCode.whatElse)],
    },
  ),

  "what-order": step(
    "In what order?",
    "The app server works from the inside out. It saves the price (“1. price = 80”), deletes the shared copy (“2. deleted”) and purges the CDN (“3. purged”). Then Kai’s page asks again, and every layer fills up with the new price (“4. asks again: 80 ✓”).",
    {
      body: [
        p(
          "Where do you start? At the price book, and then work outwards: first the book, then the cooks’ note, then the board outside, then the menus. If you wiped the board first, a waiter might copy the old price onto it from the cooks’ note!",
        ),
      ],
      example: [
        p(
          "Sweeping the stairs. Start at the top, or the dust just falls on the ones you’ve already cleaned.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Source first, then outwards.",
            "Each layer refills from the one behind it, so clear the one behind first (general).",
          ],
          [
            "Database before cache:",
            "clear the cache first, and a read in between puts the old value back (Azure). It did (tried out).",
          ],
          [
            "You can’t purge everyone’s browser.",
            "Give those copies no-cache or a short lifetime (HTTP Cache-Control). In HTTP, a successful POST, PUT or DELETE clears the copies of that URL, but only in the caches it passes through (RFC 9111).",
          ],
          ["If a step fails, try it again.", "Deleting twice does no harm (step 3)."],
        ),
      ],
      example: [code("text", "From the inside out", exampleCode.whatOrder)],
    },
  ),

  // ----- Chapter 3: All the way to the screen ---------------------------------------------------
  "own-screen": step(
    "Tell your own screen",
    "Kai posts a review (“posts a review”). The app server saves it and clears its copies (“saved and cleared”). But the copy in Kai’s own page doesn’t know, so the page marks it as out of date (“now out of date”) and gets it again (“1 review ✓”).",
    {
      body: [
        p(
          "Kai writes “Yummy!” in the restaurant’s guest book. But the page in Kai’s hand is a copy from before, so it doesn’t show up! Kai knows it has changed, because Kai changed it. So Kai asks for a fresh page straight away.",
        ),
      ],
      example: [p("You post a photo, and pull down to refresh, to see it there.")],
    },
    {
      body: [
        leadInList(
          [
            "The page has its own cache.",
            "Libraries like TanStack Query keep answers in the page’s memory. They can’t know about a change unless you tell them (general).",
          ],
          [
            "invalidateQueries",
            "marks the matching answers as stale, even if their staleTime says they’re fresh, and refetches the ones on screen (TanStack docs). One that has left the screen is refetched when it comes back (tried out).",
          ],
          [
            "Do it in onSuccess,",
            "and return the promise, so the button stays busy until the new data is in (TanStack docs).",
          ],
          [
            "Or use the answer.",
            "If the server sends back the new product, setQueryData puts it straight in, with no extra request (TanStack docs). The lists still need invalidating (tried out).",
          ],
          [
            "On the server,",
            "Next.js’s updateTag makes the next request wait for fresh data, so people see their own changes; revalidateTag may show the old data first (Next.js docs). Showing the change before the server confirms it is Optimistic Updates.",
          ],
        ),
      ],
      example: [code("text", "Post the review, then refresh the copy", exampleCode.ownScreen)],
    },
  ),

  "other-screens": step(
    "Tell everyone else’s",
    "The manager changes the price again (“price 80 → 70”), and Kai’s page has been open for an hour (“old price: 80”). The app server sends a small message to every open page (“live: 42 changed”), Kai’s page gets the product again (“70 ✓”), and a lifetime covers any message that gets lost (“lifetime: 1 min”).",
    {
      body: [
        p(
          "Kai has been sitting with the same menu for an hour. How will Kai hear about the new price? Kai could look again after coming back to the table. Or ask the waiter every few minutes. Or the waiter could walk over and say, “New price!” That’s the quickest. And if Kai misses it, the date on the menu still helps.",
        ),
      ],
      example: [p("A football score. You can check now and then, or turn on notifications.")],
    },
    {
      body: [
        leadInList(
          [
            "Refetch on focus:",
            "by default, TanStack Query refetches stale data when the tab is focused, a component mounts or the network comes back (TanStack docs).",
          ],
          [
            "Polling:",
            "refetchInterval asks again every few seconds (TanStack docs). It’s simple, but it asks even when nothing has changed (general).",
          ],
          [
            "Push:",
            "send “42 changed” over a WebSocket or Server-Sent Events, and let the page invalidate it. Sending the id instead of the data means one way to load it, with the same permission checks (general).",
          ],
          [
            "Messages get lost.",
            "Redis Pub/Sub is “fire and forget”: anything sent while you’re disconnected is gone (Redis docs). So refetch after reconnecting, and keep a lifetime (general).",
          ],
          [
            "Decide how wrong is all right.",
            "A list can be a minute old. A checkout reads the database (Application Cache, step 7). More in State Synchronization.",
          ],
        ),
      ],
      example: [code("text", "A message says what to refresh", exampleCode.otherScreens)],
    },
  ),

  // ----- Scenario: the wrong order --------------------------------------------------------------
  "outside-first": step(
    "The outside first",
    "The app server saves the price and purges the CDN first (“purged first”). Kai asks straight away. The shared cache hasn’t been cleared yet (“not cleared yet: 100”), so the CDN is filled with the old price again (“100 again ✗”), and Kai sees it (“sees 100 ✗”). Then the shared cache is cleared (“cleared, too late”).",
    {
      body: [
        p(
          "The owner wipes the board outside first. Quick as a flash, a waiter fills it in again, from the cooks’ note that nobody has changed yet. So the board says 100 again! Then the owner fixes the note. But nobody looks at the board again.",
        ),
      ],
      example: [p("Mopping the floor while the tap is still dripping.")],
    },
    {
      body: [
        leadInList(
          [
            "The CDN refills from behind.",
            "Its first miss goes to the app server, which answers from the shared cache, and that copy is still old. The CDN kept 100 (tried out).",
          ],
          [
            "And it stays,",
            "because nothing purges it again. It’s wrong until its lifetime ends (general).",
          ],
          [
            "Clearing both at the same time isn’t safe either:",
            "either one can finish first (general).",
          ],
        ),
      ],
      example: [code("text", "The old price comes back", exampleCode.outsideFirst)],
    },
  ),

  "inside-first": step(
    "The inside first",
    "Now the shared cache is cleared first (“1st: deleted”), and the CDN after it (“2nd: purged”). Kai’s request misses both, and loads the new price from the database (“loaded: 80”, “80 ✓”).",
    {
      body: [
        p(
          "This time the owner fixes the cooks’ note first, and then wipes the board. Now, when the waiter fills the board in, there’s only the new price to copy.",
        ),
      ],
      example: [p("Turning off the tap, then mopping the floor.")],
    },
    {
      body: [
        leadInList(
          [
            "Wait for each step to finish",
            "before starting the next: await them in order (general).",
          ],
          [
            "A tiny gap is left:",
            "a request already on its way can still carry the old price to the CDN. A short CDN lifetime covers it, or a second purge a few seconds later (general).",
          ],
        ),
      ],
      example: [code("text", "One after the other", exampleCode.insideFirst)],
    },
  ),

  // ----- Scenario: the back door ----------------------------------------------------------------
  "nobody-told": step(
    "Nobody told the app",
    "The manager changes the price directly in the database (“UPDATE, by hand”, “price = 80”). The app server’s code never runs (“nobody told me”), so nothing is cleared (“still 100, for now”), and Kai sees the old price (“sees 100 ✗”).",
    {
      body: [
        p(
          "Late at night, the owner sneaks in through the back door and changes the price book. No waiter sees it. So nobody takes the old note down, and in the morning everyone is still saying 100.",
        ),
      ],
      example: [p("Someone moves the meeting in the office calendar, but doesn’t tell anybody.")],
    },
    {
      body: [
        leadInList(
          [
            "The clearing happens in the app’s code.",
            "Anything that goes round it is invisible: a script, a migration, another service, someone at a database console (Debezium; general).",
          ],
          ["Only the lifetime saves you here.", "That’s why to always set one (AWS)."],
        ),
      ],
      example: [code("text", "A change the app never sees", exampleCode.nobodyTold)],
    },
  ),

  "listen-db": step(
    "Listen to the database",
    "Now a small listener watches the database’s own list of changes (“log: 42 changed”). It tells the app server (“heard it: clear 42”), the copies go (“cleared ✓”, “purged ✓”), and Kai gets the new price (“80 at last ✓”).",
    {
      body: [
        p(
          "Now the price book has a bell. Whenever anyone writes in it, at any hour, through any door, the bell rings, and the waiters know to take the old notes down.",
        ),
      ],
      example: [p("A calendar that sends everyone a message when anything in it changes.")],
    },
    {
      body: [
        leadInList(
          [
            "Change data capture (CDC)",
            "reads the database’s own transaction log, so it sees every change, whoever made it (Debezium).",
          ],
          [
            "Facebook did it too:",
            "a program on every database watched what was committed, and sent out the deletes (Facebook).",
          ],
          ["It’s a moment late,", "so the copies are right eventually, not instantly (Debezium)."],
          [
            "The simpler rule:",
            "let every change go through the app, and keep the lifetimes (general).",
          ],
        ),
      ],
      example: [code("text", "From the log to the caches", exampleCode.listenDb)],
    },
  ),
};
