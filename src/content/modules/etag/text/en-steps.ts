import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * ETag module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/etag.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: A label for each version ------------------------------------------------------
  "sticker-on-every-version": step(
    "A sticker on every version",
    'Kai opens the Kettle’s page. The request goes through the browser cache and the CDN to the Shop server, which reads the row (“Kettle · version 7”). The server labels its answer (“ETag: "v7" · strong”), and the browser cache keeps the copy with its label (“kept, labelled "v7"”). A weak label would carry a W/ (“W/ = same meaning only”). The CDN passes the request on; step 5 shows its side.',
    {
      body: [
        p(
          "The teacher hangs drawings on the classroom wall, and every drawing has a little sticker with a number. When she draws a picture again, it gets a new sticker. You take a photo of drawing number 7, and you remember the number. Sometimes the teacher uses a special sticker with a “W” on it. It means “this looks the same, even if I traced it again”.",
        ),
      ],
      example: [p("The version number on a printed timetable: “Edition 7”.")],
    },
    {
      body: [
        list(
          [
            "An opaque label",
            "the server picks a quoted string. Clients store it and send it back, and never read anything into it (RFC 9110 §8.8.3).",
          ],
          [
            "Strong, the default",
            "it changes whenever the bytes of a 200 body would change (§8.8.1).",
          ],
          [
            'Weak, W/"v7"',
            "it may stay the same for changes the server counts as equivalent. A server MUST mark a label W/ if it isn’t strong (§8.8.3).",
          ],
          [
            "Two ways to compare",
            "strong comparison needs two strong labels with the same text, weak comparison only the same text (§8.8.3.2). Cache checks use weak, edits use strong (steps 2 and 7).",
          ],
          [
            "Recap",
            "HTTP Protocol introduced ETag, and HTTP Cache-Control (step 3) showed the check. This module goes into the details.",
          ],
        ),
      ],
      example: [code("text", "Strong and weak comparison", exampleCode.stickerOnEveryVersion)],
    },
  ),

  "still-the-same": step(
    "Still the same?",
    'Ten minutes later the copy is stale (“10 min later · stale”). The browser cache asks with its label (“If-None-Match: "v7"”). The server compares (“"v7" matches → 304”), and only headers come back (“304 · no body · fresh”). Then the price changes (“price changed → v8”). At the next check the labels differ (“"v7" ≠ "v8" → 200”), and the whole new copy comes back (“new copy, "v8"”).',
    {
      body: [
        p(
          "The next day you show the teacher your photo: “Is drawing 7 still the newest?” She looks at the wall: still sticker 7. “Yes, keep your photo!” That’s a very short answer. A week later she has drawn it again, with sticker 8. So you take a new photo.",
        ),
      ],
      example: [
        p(
          "Asking the bus driver “Is this still the 7 o’clock timetable?” instead of picking up a new one.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            'If-None-Match with "v7"',
            "asks “send it only if it isn’t v7”. If it is, the server MUST answer 304 Not Modified for a GET (RFC 9110 §13.1.2), with headers only (§15.4.5).",
          ],
          ["No match", "a normal 200, with the new body and the new label."],
          [
            "What a 304 carries",
            "the ETag, Cache-Control, Date and Vary the 200 would have had (§15.4.5). The cache updates its stored headers with them (RFC 9111 §4.3.4).",
          ],
          [
            "Weak labels work here",
            'If-None-Match uses weak comparison, so W/"v7" still gets a 304 (§13.1.2).',
          ],
          [
            "Last-Modified and If-Modified-Since",
            "the same check with a date, to the second. When a request carries both, the server MUST ignore the date (§13.1.3). Chromium sends both if it stored both (tried out).",
          ],
        ),
      ],
      example: [code("http", "A check that matches", exampleCode.stillTheSame)],
    },
  ),

  "making-the-label": step(
    "Making the label",
    'The Shop server can make its label in different ways. From the database (“version column: 8”, “from DB: "v8"”). From the answer itself (“or hash of body: "3f9a"”). Or, for plain files, from the file’s time and size (“or file time + size”).',
    {
      body: [
        p(
          "How does the teacher pick the number? She can count: drawing 7, drawing 8. Or she can look at the drawing very closely and write a code that only that exact drawing gets. Or she can write when she finished it and how big it is. The important thing: the same drawing always gets the same sticker, and a changed drawing always gets a new one.",
        ),
      ],
      example: [p("A book’s edition number, or its ISBN.")],
    },
    {
      body: [
        list(
          [
            "The server decides how",
            "a revision number, a hash of the content, file attributes, or a fine-grained timestamp (RFC 9110 §8.8.3.1).",
          ],
          [
            "A version column",
            "cheap, and the server can answer 304 without building the body (general).",
          ],
          [
            "A hash of the body",
            "always right, but the body has to be built first, so it saves bandwidth, not server work. The etag npm package makes strong labels from strings and weak ones from file stats (its README). Next.js makes ETags for every page by default (generateEtags).",
          ],
          [
            "File time and size",
            "what Apache (FileETag MTime Size, its default) and nginx use for files on disk. Cheap, but two copies of a file can get different labels (scenario “Two servers, two labels”).",
          ],
          [
            "The rule",
            "the same content gets the same label, changed content a new one. A label that changes too often wastes downloads. One that doesn’t change shows old data (general).",
          ],
        ),
      ],
      example: [code("text", "Three ways to make a label", exampleCode.makingTheLabel)],
    },
  ),

  // ----- Chapter 2: Labels on the way ----------------------------------------------------------------
  "compressed-copies": step(
    "Compressed copies",
    'Kai’s browser accepts compressed answers (“accepts br, gzip”). The server sends brotli bytes, which differ from the plain ones, so they get their own label (“br body: "v8-br"”). A browser that asks for plain text gets the other one (“plain body: "v8"”). The browser cache knows to keep the two apart (“Vary: Accept-Encoding”). Some servers mark the label weak instead (“gzip by nginx: W/"v8"”).',
    {
      body: [
        p(
          "The teacher makes a tiny folded copy of drawing 8 for your pocket. It’s the same picture, but folded, so it isn’t exactly the same paper. She gives it its own sticker, “8-folded”. Or she uses a “W” sticker that means “same picture”.",
        ),
      ],
      example: [p("The same film on a DVD and as a download. Same film, different files.")],
    },
    {
      body: [
        list(
          [
            "A strong label means exact bytes",
            'compressed bytes differ, so each encoding needs its own strong label (RFC 9110 §8.8.1, and the example in §8.8.3.3 with "123-a" and "123-b").',
          ],
          [
            "Or call it weak",
            "a label shared by the gzip and the plain copy is weak by definition (§8.8.1). nginx changes strong labels to weak when it changes a response, for example with gzip (nginx 1.7.3).",
          ],
          [
            "The Vary header",
            "Vary: Accept-Encoding tells caches to keep the copies apart (HTTP Cache-Control, step 4).",
          ],
          [
            "Weak breaks edits",
            "If-Match uses strong comparison, so a weak label never matches and every edit gets 412 (§13.1.1). Compressing a response can break safe saves without anyone noticing (general).",
          ],
        ),
      ],
      example: [code("http", "A label for the brotli copy", exampleCode.compressedCopies)],
    },
  ),

  "cdn-checks-too": step(
    "The CDN checks too",
    'The shop now lets the CDN keep product 42 too (“CDN may keep: s-maxage”). Mia opens the page (“asks for product 42”). The CDN’s copy is stale, so it asks the server with its label (“stale · asks with "v8"”, “"v8" matches → 304”). It gives Mia the whole copy (“fresh again → Mia: 200”, “200 from the CDN”). Then Kai’s browser cache checks its own copy (“If-None-Match: "v8"”), and the CDN answers that itself (“answers 304 itself”).',
    {
      body: [
        p(
          "Now there’s a helper with a big photo album in the hallway. When Mia wants drawing 8, the helper first asks the teacher “Is 8 still the newest?”, then shows Mia the whole photo. When you ask the helper about your own photo, he can say “Yes, 8 is still the newest” himself, without walking to the classroom.",
        ),
      ],
      example: [
        p(
          "A library that checks with the publisher for a new edition, so you only have to ask the library.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Shared caches check too",
            "with a stale copy, the CDN sends its own If-None-Match to the server (RFC 9111 §4.3.1). nginx’s proxy cache does this since 1.7.3.",
          ],
          [
            "A cache answers checks itself",
            "with a fresh copy, it compares the browser’s If-None-Match with its own label and can answer 304 (RFC 9111 §4.3.2).",
          ],
          ["If-Match isn’t for caches", "a cache passes it on to the origin server (§4.3.2)."],
          [
            "One label for everyone",
            "the CDN passes the server’s label on unchanged, so every server behind it must make the same label for the same content (scenario “Two servers, two labels”).",
          ],
        ),
      ],
      example: [code("text", "Two checks, one CDN", exampleCode.cdnChecksToo)],
    },
  ),

  "what-the-front-end-sees": step(
    "What the front end sees",
    'Kai’s code calls fetch(). The browser cache’s copy is stale, so it checks and gets a 304 (“304 on the wire”), but the code sees an ordinary answer (“fetch() saw 200 + body”). When the code sends If-None-Match itself, it sees the real thing (“own If-None-Match → 304”). From another origin the label is hidden (“cross-origin: etag null”) until the server allows it (“Expose-Headers: ETag”, “etag: "v8" ✓”).',
    {
      body: [
        p(
          "When your mum checks the photo for you and the teacher says “still the same”, your mum just hands you the photo. You never hear about the check. If you want to hear the teacher’s answer yourself, you have to ask her yourself. And the teacher at another school only tells you the sticker number if she says that’s allowed.",
        ),
      ],
      example: [
        p(
          "A parent who renews your library book online. You just see the book stay on your shelf.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The browser hides its own 304",
            "when it checks a stale copy, fetch() gets the stored body with status 200 (Fetch Standard, HTTP-cache fetch; tried out).",
          ],
          [
            "Send If-None-Match yourself",
            "the request switches to no-store, so the code sees the real 304, with an empty body. It must keep its own copy (Fetch Standard; tried out).",
          ],
          [
            "Cross-origin, ETag is hidden",
            "unless the server sends Access-Control-Expose-Headers: ETag. Last-Modified is readable without it (MDN; tried out).",
          ],
          [
            "Your own If-None-Match or If-Match, cross-origin",
            "it triggers a preflight, and the server must list it in Access-Control-Allow-Headers (tried out).",
          ],
          [
            "Data libraries",
            "SWR and TanStack Query refetch with plain fetch(), so the browser turns a refetch of a stale copy into a check (general; the fetch() part tried out).",
          ],
        ),
      ],
      example: [code("text", "What the code sees", exampleCode.whatTheFrontEndSees)],
    },
  ),

  // ----- Chapter 3: Writing safely -------------------------------------------------------------------
  "two-editors": step(
    "Two editors",
    'Kai and Mia both open the Kettle’s edit form (“editing Kettle, "v8"”). Kai saves the price with his label (“PUT · If-Match: "v8"”). It matches (“"v8" matches → saved”, “price 3500 · version 9”). Then Mia saves her new name with the same old label. Now it doesn’t match (“"v8" ≠ "v9" → 412”), and her save is stopped (“412: changed by someone”).',
    {
      body: [
        p(
          "You and your friend both want to colour drawing 8. You say “I’m colouring number 8”, finish first, and the teacher puts on sticker 9. Then your friend says “I’m colouring number 8”. The teacher says “Stop! That’s not number 8 any more. Look at the new one first.” Nobody’s colouring gets lost.",
        ),
      ],
      example: [
        p(
          "Two people editing the same shared document, where the app says “Someone changed this. Reload?”.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            'If-Match with "v8"',
            "asks “only do this if it’s still v8”. If it isn’t, the server MUST NOT apply the change, and can answer 412 Precondition Failed (RFC 9110 §13.1.1, §15.5.13).",
          ],
          ["Strong comparison", "a weak label never matches If-Match (§13.1.1)."],
          ["Checked first", "If-Match comes before every other condition (§13.2.2)."],
          [
            "Optimistic concurrency",
            "no locks while people edit. The second save finds the clash (general).",
          ],
          [
            "Check and write in one go",
            "for example UPDATE … WHERE version = 8. Otherwise two saves can both pass the check (general).",
          ],
          ["Caches drop their copy", "after a successful PUT to that address (RFC 9111 §4.4)."],
        ),
      ],
      example: [code("text", "The second save is stopped", exampleCode.twoEditors)],
    },
  ),

  "rules-for-writers": step(
    "Rules for writers",
    'An old admin script tries to save without a label (“PUT · no If-Match”), and the server refuses (“no If-Match → 428”). Mia’s screen shows the clash. She reloads the latest copy and puts her name change on top (“reloads "v9", reapplies”), then saves with the new label (“PUT · If-Match: "v9"”, “"v9" matches → saved”). Both changes are in (“Steel kettle · v10”, “saved ✓ "v10"”).',
    {
      body: [
        p(
          "The teacher makes a new rule: “Tell me the sticker number before you colour, or you can’t colour at all.” And when your friend hears “Stop! It changed”, she looks at the new drawing, adds her colours to it, and says the new number. Now both of you have coloured it.",
        ),
      ],
      example: [
        p(
          "A shared calendar that says “This event was changed. Here’s the new version. Save your changes on top?”.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Require the check",
            "answer 428 Precondition Required to a write without If-Match, and explain how to retry (RFC 6585 §3). A 428 MUST NOT be cached.",
          ],
          [
            "Create safely",
            "If-None-Match: * on a PUT means “only if nothing is there yet” (RFC 9110 §13.1.2). If something is, 412.",
          ],
          [
            "The conflict screen",
            "on a 412, fetch the latest copy, show what changed, and let the person merge, overwrite or cancel. Then save with the new label (general).",
          ],
          [
            "Already done?",
            "if the same change was already applied, the server MAY answer with a success instead of 412 (§13.1.1).",
          ],
          [
            "Keep the label with the form’s data",
            "for example in the query cache, and send it back on save (general).",
          ],
        ),
      ],
      example: [code("text", "Saving with the label", exampleCode.rulesForWriters)],
    },
  ),

  // ----- Scenario: two servers, two labels -------------------------------------------------------------
  "different-labels": step(
    "Different labels",
    'The shop adds Shop server 2 behind the CDN, and the CDN takes turns between them. The Kettle’s photo /img/kettle.jpg was copied to each server at a different moment, so the file times differ (“time + size: "5f2-a1"”, “time + size: "5f2-c7"”). Kai’s browser cache checks with the first label (“If-None-Match: "5f2-a1"”), and the check lands on Shop server 2 (“no match → 200 again”). Every check means a full download (“full download ×3”).',
    {
      body: [
        p(
          "Two teachers hang the same drawing in two classrooms. But they write the time they hung it on the sticker, and they hung it at different times. When you ask the other teacher “Is it still 10:00?”, she says “No, mine says 10:02!” and gives you a whole new photo, every time.",
        ),
      ],
      example: [
        p(
          "Two shops that write the date they put an item on the shelf on its price tag. The same kettle has two different tags.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A label from file time and size",
            "it belongs to one copy of the file, not to the content. Two servers with copies made at different moments give two labels, and a check that lands on the other server never matches: 200 and a full download each time (general, from RFC 9110 §8.8.1).",
          ],
          [
            "Apache’s default used to include the inode",
            "“INode MTime Size” in 2.3.14 and earlier; 2.4 uses MTime Size. An inode number is different on every machine (general).",
          ],
          [
            "Even one server can disagree with itself",
            "the etag package warns that Node can round file times differently, so the same file can get different labels (its README).",
          ],
          [
            "Fixes",
            "label by content (FileETag Digest, or a hash), copy files with the same times, or use hashed file names with a long max-age (HTTP Cache-Control, step 7).",
          ],
        ),
      ],
      example: [code("text", "A check that can’t match", exampleCode.differentLabels)],
    },
  ),

  "label-by-content": step(
    "Label by content",
    'Both servers now make the label from the file’s content (“hash: "3f9a"”). The next check lands on Shop server 2 again (“"3f9a" matches → 304”), and nothing is downloaded (“304 · nothing downloaded”).',
    {
      body: [
        p(
          "Now both teachers write a code that comes from the drawing itself. Same drawing, same code, in both classrooms. “Still the same!”",
        ),
      ],
      example: [p("A barcode. The same product has the same barcode in every shop.")],
    },
    {
      body: [
        list(
          ["Same bytes, same hash", "whichever server answers."],
          [
            "For files and for APIs",
            "Apache’s FileETag Digest hashes the file; for API answers, use a version column or a hash of the body (step 3).",
          ],
          [
            "Check after each deploy",
            "two servers should give the same label for the same address (general).",
          ],
        ),
      ],
      example: [code("text", "The same label everywhere", exampleCode.labelByContent)],
    },
  ),

  // ----- Scenario: last write wins ---------------------------------------------------------------
  "nobody-checks": step(
    "Nobody checks",
    "The shop’s editor doesn’t send labels. Kai saves his new price (“PUT price 3500, no check”, “price 3500 · saved”). Mia, still looking at the old copy, saves her new name, and her form sends the whole product, old price included (“PUT old copy, no check”). The server takes it (“price 3700 again ✗”). Kai’s change is gone, and nobody was told (“Kai’s change: lost”).",
    {
      body: [
        p(
          "You colour the drawing red. Then your friend, who still has an old copy, glues her copy right over yours. Your red is gone, and nobody even noticed!",
        ),
      ],
      example: [
        p(
          "Two people saving the same spreadsheet file from email attachments. The second one saved wins.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The lost update",
            "a client reads, changes, and writes back, while someone else changed it in between (RFC 6585 §3). Without a condition, the last PUT wins and silently replaces the first.",
          ],
          ["Fix", "If-Match (step 7), and 428 for writes without it (step 8)."],
          [
            "PATCH with only the changed fields",
            "makes clashes rarer, but two changes to the same field still clash (general).",
          ],
        ),
      ],
      example: [code("text", "The last save wins", exampleCode.nobodyChecks)],
    },
  ),
};
