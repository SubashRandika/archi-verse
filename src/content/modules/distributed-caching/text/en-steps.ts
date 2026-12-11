import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Distributed Caching module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/distributed-caching.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Splitting the fridge ------------------------------------------------------------
  "not-enough": step(
    "One fridge isn’t enough",
    "Every read goes to one cache server, and it’s overwhelmed (“full, and busy”). Then the keys are split over three servers (“1/3 of the keys”, “another 1/3”, “the last 1/3”).",
    {
      body: [
        p(
          "The restaurant got famous! The one big walk-in fridge is packed full, and there’s a queue of cooks at its door. So the restaurant builds two more. Now there are three fridges, and each one holds some of the boxes. More room, and three doors instead of one.",
        ),
      ],
      example: [p("A supermarket that opens more checkouts when the queue gets too long.")],
    },
    {
      body: [
        list(
          [
            "One server runs out of three things",
            "memory, the traffic it can answer, and luck. It’s a single point of failure (general).",
          ],
          [
            "A distributed cache",
            "splits the keys over several servers. Each key lives on one of them, which is called sharding (Redis docs). More in Sharding.",
          ],
          [
            "It adds up",
            "a Redis Cluster with N servers can be expected to perform like one server “multiplied by N” (Redis Cluster spec).",
          ],
          [
            "A bigger server helps for a while",
            "it’s still one server, and one day the biggest isn’t big enough (general).",
          ],
        ),
      ],
      example: [code("text", "Too big for one", exampleCode.notEnough)],
    },
  ),

  "which-one": step(
    "Which fridge?",
    "Kai asks for the Kettle. The app server does a small sum on the key (“hash(product:42) → C”) and goes straight to Cache C (“the Kettle: HIT”). Another page needs the Toaster, and the same sum points somewhere else (“the Toaster: HIT”).",
    {
      body: [
        p(
          "Three fridges! How does a cook know which one to open? There’s a secret rule: do a little sum with the letters on the label. The sum for “Kettle” always comes out as fridge C. Every cook knows the rule, so nobody ever has to ask, and nobody has to look in all three.",
        ),
      ],
      example: [
        p(
          "School lockers given out by the first letter of your name. Anyone who knows your name can find your locker.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A hash function",
            "turns a key into a number, and always the same number for the same key (general).",
          ],
          ["The simplest rule", "hash(key) mod n, where n is the number of servers (AWS)."],
          [
            "Nobody keeps a list",
            "every app server does the same sum and gets the same answer (general). That’s why this scene draws only one.",
          ],
          [
            "With Memcached, this is all there is",
            "the client picks the server, and the servers “are unaware of each other” (Memcached docs).",
          ],
          [
            "The keys spread evenly",
            "100,000 product keys over three servers came out as 33.3%, 33.4% and 33.3% (tried out, with Redis’s own hash).",
          ],
        ),
      ],
      example: [code("text", "Picking a server", exampleCode.whichOne)],
    },
  ),

  "adding-one": step(
    "Adding a fridge",
    "The sale is coming, so a fourth server joins (“new, and empty”). With the simple rule, almost every key now belongs somewhere else (“% 4: 75% of keys move”), and the database gets the misses (“a flood of misses”). A better rule moves only what it must (“better: only 25% move”, “takes its 1/4”).",
    {
      body: [
        p(
          "The restaurant buys a fourth fridge. But now the secret sum comes out different for almost everything! The cooks open fridge A for the soup, and it isn’t there any more, so back to the storeroom they run. What a mess. A better rule: the new fridge takes a few boxes from each of the others, and everything else stays where it was.",
        ),
      ],
      example: [
        p(
          "When a new pupil joins the class, you don’t make everyone change seats. A few people shuffle up, and that’s it.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "hash(key) mod n breaks when n changes",
            "(n − 1)/n of the keys move, so 75% when going from three servers to four (AWS). It came out as 75.0% (tried out).",
          ],
          [
            "It hurts at the worst time",
            "you add servers because you’re busy, and the misses land on a database “which is already overloaded” (AWS).",
          ],
          [
            "Consistent hashing",
            "moves only about 1/n of the keys (AWS). Servers and keys sit around a ring, and each key belongs to the next server along, so a new server only takes keys from its neighbours (general). 24.5% moved, all of them to Cache D (tried out).",
          ],
          [
            "Check your client",
            "AWS recommends consistent hashing for Memcached, and some clients have it off by default (AWS).",
          ],
        ),
      ],
      example: [code("text", "How many keys move", exampleCode.addingOne)],
    },
  ),

  // ----- Chapter 2: How Redis Cluster does it -------------------------------------------------------
  slots: step(
    "16,384 slots",
    "Back to three servers, this time as a Redis Cluster. Each one owns a range of numbered slots (“slots 0–5460”, “slots 5461–10922”, “slots 10923–16383”). The app server works out the Kettle’s slot (“product:42 → slot 12456”), sees on its map that Cache C has it, and asks there.",
    {
      body: [
        p(
          "Now imagine 16,384 tiny numbered shelves, shared out between the fridges. The sum on the label gives a shelf number, and that never changes: the Kettle is always shelf 12456. A chart on the wall says which fridge has which shelves. If a new fridge comes, you move some shelves over, and fix the chart.",
        ),
      ],
      example: [
        p(
          "House numbers and post vans. Your house number never changes, even when a different van takes over your street.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Two steps instead of one",
            "key → slot never changes, and slot → server can. Adding a server moves some slots to it, with no downtime (Redis docs).",
          ],
          [
            "The sum",
            "CRC16(key) mod 16384 (Redis Cluster spec). It isn’t consistent hashing, “but a different form of sharding” (Redis docs).",
          ],
          [
            "The client keeps the map",
            "it knows which server has which slots, so it normally asks the right one first time. There’s no proxy in between (Redis Cluster spec).",
          ],
          [
            "Real slots",
            "42 is in 12456, 43 in 8329 and 44 in 4206, so these three live on three different servers (tried out). Step 6 needs that.",
          ],
        ),
      ],
      example: [code("text", "From key to server", exampleCode.slots)],
    },
  ),

  "wrong-one": step(
    "Asking the wrong one",
    "Some of Cache B’s slots move to Cache D, and the Mug’s slot is one of them (“slot 8329 lives here”). The app server’s map is out of date, so it asks Cache B, which points the way (“MOVED 8329 → D”). The app server fixes its map (“map updated”) and asks Cache D (“the Mug: HIT”).",
    {
      body: [
        p(
          "A cook opens fridge B for the Mug’s box. “Not here any more,” says a note on the shelf. “Shelf 8329 moved to fridge D!” The cook goes to fridge D, and fixes their copy of the chart, so next time they’ll go straight there.",
        ),
      ],
      example: [p("A sign on a shop door that says “We’ve moved to number 12!”")],
    },
    {
      body: [
        list(
          [
            "MOVED is a signpost",
            "the server doesn’t fetch the key for you. It answers with the slot and the right server, and the client asks again (Redis Cluster spec).",
          ],
          [
            "Then the client refreshes its whole map",
            "usually several slots moved at once (Redis Cluster spec).",
          ],
          [
            "node-redis does this for you",
            "createCluster finds every server from a few rootNodes, and follows up to 16 redirects (node-redis docs).",
          ],
          [
            "Nothing is lost",
            "moving a slot moves its keys too. While a slot is still on its way, a server may answer ASK, which means “ask there, just this once” (Redis Cluster spec).",
          ],
        ),
      ],
      example: [code("text", "A client for a whole cluster", exampleCode.wrongOne)],
    },
  ),

  together: step(
    "Keys that belong together",
    "A page needs three products, so the app server asks for all three at once (“MGET 42, 43, 44”). They live on three different servers, so Cache C refuses (“CROSSSLOT ✗”). Three separate requests, sent together, work fine (“3 GETs, side by side”). Keys that share a tag do stay together (“{42}: one slot ✓”).",
    {
      body: [
        p(
          "A cook wants the Kettle, the Mug and the Toaster boxes in one trip. But they’re in three different fridges, so one trip to one fridge can’t work! Instead, three helpers go at the same time. And for things that always go together, like a pot and its lid, you put the same sticker on both, so they’re always in the same fridge.",
        ),
      ],
      example: [
        p(
          "Asking for shoes, bread and stamps in one shop. You can’t, but three friends can each go to one.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "One command, one slot",
            "if the keys are in different slots, Redis answers “CROSSSLOT Keys in request don’t hash to the same slot” (Redis source). node-redis sends an MGET to the server of its first key (node-redis docs).",
          ],
          [
            "For unrelated keys",
            "send one GET each, all at once. It takes about as long as one trip (general).",
          ],
          [
            "Hash tags keep related keys together",
            "if a key has {…}, only that part is hashed (Redis Cluster spec). product:{42}:info and product:{42}:reviews are both in slot 8000 (tried out).",
          ],
          [
            "Don’t tag everything the same",
            "it would all land on one server, which undoes the whole point (general).",
          ],
        ),
      ],
      example: [code("text", "Many keys at once", exampleCode.together)],
    },
  ),

  // ----- Chapter 3: When a fridge breaks ------------------------------------------------------------
  "spare-copy": step(
    "A spare copy",
    "A replica keeps a copy of everything in Cache C (“copies Cache C”). Cache C stops (“stopped ✗”). The other servers agree that it’s gone (“C is gone: agreed”), and the replica takes over (“in charge now ✓”). Kai’s Kettle comes from there.",
    {
      body: [
        p(
          "Next to fridge C stands a spare fridge, and a helper copies every box from C into it. One day fridge C breaks! The other fridges take a vote: “Is C really broken?” “Yes!” So the spare takes over, and the cooks hardly notice.",
        ),
      ],
      example: [
        p(
          "An understudy in a play, who has learnt all the lines and steps in when the actor is ill.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A replica",
            "copies its primary all the time. The Redis docs call the primary the “master” (Redis docs).",
          ],
          [
            "Failover",
            "when most of the primaries can’t reach one for the node timeout (15 seconds by default), one of its replicas is elected to replace it, usually within another second or two (redis.conf; Redis Cluster spec).",
          ],
          [
            "Until then, those keys can’t be read",
            "by default, the other servers may refuse for a moment too (redis.conf; the scenario “No spare fridge”). Treat it like any cache failure, with a fallback to the database (In-Memory Caching).",
          ],
          [
            "It takes a vote",
            "you need at least three primaries. Redis recommends six servers, three primaries with a replica each (Redis docs).",
          ],
          [
            "Without Redis Cluster",
            "Redis Sentinel does the same job (Redis docs). More in Replication.",
          ],
        ),
      ],
      example: [code("text", "Three primaries, three replicas", exampleCode.spareCopy)],
    },
  ),

  "still-lose": step(
    "What you can still lose",
    "The sale starts. The app server writes the new price (“price = 80”) and deletes the old copy (“DEL: OK”). Then Cache C stops before its replica hears about it (“stopped ✗”). The replica takes over with the old copy (“still has 100”), and Kai sees it (“100, until TTL ends”).",
    {
      body: [
        p(
          "A cook throws the old soup out of fridge C. But before the helper can throw it out of the spare fridge too, fridge C breaks! The spare takes over, and it still has the old soup. Luckily every box has a “use by” sticker, so the old soup doesn’t stay for long.",
        ),
      ],
      example: [
        p(
          "Taking a photo of the whiteboard just before someone corrects it. Your photo still shows the mistake.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Copying happens afterwards",
            "the primary says OK first, and tells its replicas next. If it crashes in between, the change is gone, even though it was confirmed (Redis docs).",
          ],
          [
            "For a cache, that’s usually fine",
            "the real data is in the database, and the lifetime limits how long an old copy lasts (general). So always set one.",
          ],
          [
            "WAIT",
            "makes a loss less likely, by waiting for replicas to confirm. It doesn’t make it impossible (Redis docs).",
          ],
          [
            "A network split can lose changes too",
            "a primary that’s cut off from the rest may keep saying OK until the node timeout (Redis Cluster spec). More in CAP Theorem and Eventual Consistency.",
          ],
        ),
      ],
      example: [code("text", "Confirmed, and still lost", exampleCode.stillLose)],
    },
  ),

  // ----- Scenario: the hot key ----------------------------------------------------------------------
  "one-key-rush": step(
    "Everyone wants the Kettle",
    "The Kettle is on TV, and every request is for the same key (“the Kettle’s on TV!”). They all go to Cache C (“all for product:42”), while the other servers have nothing to do (“idle”, “idle too”).",
    {
      body: [
        p(
          "Suddenly everybody wants Kettle soup. There are four fridges, but the Kettle box is only in fridge C! So there’s a huge queue at C, and nobody at the others. Buying a fifth fridge won’t help one bit.",
        ),
      ],
      example: [p("A theme park with ten rides, and everyone queuing for the new one.")],
    },
    {
      body: [
        list(
          ["One key lives on one server", "all of its traffic goes there (Redis Cluster spec)."],
          ["Adding servers doesn’t help", "splitting the keys can’t split one key (general)."],
          [
            "How to spot one",
            "Redis 8.6 and later have HOTKEYS, which tracks keys by CPU time and network use (Redis docs). On any version, one busy server next to idle ones is the clue (general).",
          ],
        ),
      ],
      example: [code("text", "One key, one server", exampleCode.oneKeyRush)],
    },
  ),

  "share-rush": step(
    "Share the rush",
    "Each app server now keeps its own copy of the Kettle for one second (“own copy, for 1 s”), so Cache C is hardly asked (“calm again ✓”). Its replica can answer some reads too (“answers reads too”).",
    {
      body: [
        p(
          "Each cook now keeps a little pot of Kettle soup at their own station. They only go to fridge C when the pot is empty, so the queue disappears. And the spare fridge opens its door too.",
        ),
      ],
      example: [
        p(
          "A teacher who hands out copies of the page, instead of everyone crowding round one book.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A tiny local cache",
            "in each app, checked first, with a lifetime of a second or so (Azure; general). It’s the small fridge from Application Cache, back again.",
          ],
          [
            "Read from replicas",
            "useReplicas: true spreads reads over replicas too (node-redis docs), if slightly old data is all right (Redis Cluster spec).",
          ],
          [
            "Or keep several copies",
            "under different keys, and read one at random. product:42:1, :2 and :3 land on Caches C, A and B (tried out). A change must then delete every copy (general).",
          ],
        ),
      ],
      example: [code("text", "Two ways to share", exampleCode.shareRush)],
    },
  ),

  // ----- Scenario: no spare fridge ------------------------------------------------------------------
  "all-stop": step(
    "One breaks, and all of them stop",
    "This cluster was set up with no replicas. Cache C stops (“stopped, no replica”). The app server asks Cache A for the Toaster, which is still there, but Cache A refuses (“CLUSTERDOWN ✗”). So does Cache B (“CLUSTERDOWN too ✗”), and Kai’s page fails (“page failed ✗”).",
    {
      body: [
        p(
          "Fridge C breaks, and there’s no spare. But then something silly happens: fridges A and B lock their doors too! “If one of us is broken, nobody gets anything!” The Toaster box is right there, and no one can have it.",
        ),
      ],
      example: [
        p("One broken light on an old string of fairy lights, and the whole string goes dark."),
      ],
    },
    {
      body: [
        list(
          [
            "It’s the default",
            "if even one slot has no server, the whole Redis Cluster stops accepting queries (redis.conf, cluster-require-full-coverage yes). The error is “CLUSTERDOWN The cluster is down” (Redis source).",
          ],
          [
            "It makes sense for a database",
            "half an answer can be worse than none. For a cache, it’s harsh (general).",
          ],
          [
            "Memcached is different",
            "its servers don’t know about each other, so the rest carry on (Memcached docs; general).",
          ],
        ),
      ],
      example: [code("text", "The right server, and still an error", exampleCode.allStop)],
    },
  ),

  "keep-going": step(
    "Keep going with what’s left",
    "The setting is changed, so the other servers keep answering (“still answering ✓”, “here too ✓”). Only Cache C’s keys go to the database (“1/3 of the reads”). Kai’s page loads (“page loads ✓”).",
    {
      body: [
        p(
          "New rule: if one fridge breaks, the others stay open. For the boxes that were in C, the cooks walk to the storeroom. It’s slower for some soups, but everyone gets to eat.",
        ),
      ],
      example: [
        p("Modern fairy lights, where one broken bulb goes dark and the rest keep shining."),
      ],
    },
    {
      body: [
        list(
          ["cluster-require-full-coverage no", "keeps the covered slots working (redis.conf)."],
          [
            "Or just for reads",
            "cluster-allow-reads-when-down yes, where redis.conf gives a cache as an example (redis.conf).",
          ],
          [
            "In the app, treat the error as a miss",
            "read the database instead (Azure; In-Memory Caching). Cache C held 33.3% of the keys, so the database must cope with that share (tried out).",
          ],
          ["Better still, add replicas", "it then rarely comes to this (Redis docs)."],
        ),
      ],
      example: [code("text", "Serve what you can", exampleCode.keepGoing)],
    },
  ),
};
