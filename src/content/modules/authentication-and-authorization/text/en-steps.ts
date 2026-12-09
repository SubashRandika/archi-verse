import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, oldPass, resetRecord, waits } from "./shared";

/**
 * Authentication and Authorization module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/authentication-and-authorization.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Who are you? ---------------------------------------------------------------------
  "two-guards": step(
    "Two guards",
    "Ana signs in. The sign-in service compares with the Users DB (“it’s Ana ✓”) and gives her a pass (“has a pass”). Now she asks the API for her orders. It looks in the rule book (“own orders: yes”) and sends them. Then she tries to change a price (“prices: no”), and the answer is no (“403: not allowed”).",
    {
      body: [
        p(
          "A castle has two kinds of guards. The one at the gate asks: “Who are you?” Ana says the secret word, and gets a ribbon for her arm. Inside, there’s a guard at every door. He asks something else: “Are you allowed in here?” Kitchen: yes. Treasure room: no! But she’s still Ana.",
        ),
      ],
      example: [
        p(
          "At the swimming pool. The ticket gets you in. But for the big slide, you must be tall enough.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Authentication (authn)", "who are you? Signing in answers this, and only this."],
          ["Authorization (authz)", "may you do this?"],
          ["How often", "authn once per session, and authz with every single request."],
          [
            "401 and 403",
            "401 means “I don’t know who you are”, although it’s called Unauthorized. 403 means “I know you, and no” (OWASP). Some answer 404, so that nobody learns that the thing exists.",
          ],
          [
            "After a 401, signing in helps",
            "after a 403, it doesn’t. So a front end should treat them differently.",
          ],
          [
            "“Not signed in” is a case for the rules, too",
            "such a visitor may see the lamps, but no orders.",
          ],
          [
            "Broken access control is number 1",
            "in OWASP’s Top 10 of 2025. Authentication failures are number 7.",
          ],
        ),
      ],
      example: [code("text", "Two questions, in this order", exampleCode.twoGuards)],
    },
  ),

  "not-written-down": step(
    "Nobody writes it down",
    "The Users DB keeps the passwords as they are (“ana: banana”). The attacker steals a copy, and can sign in as anyone (“knows every password”). The shop changes that (“ana: d1ff8…”). The attacker steals a copy again. Now they’d have to guess (“must guess, slowly”).",
    {
      body: [
        p(
          "Where does the guard keep the secret words? If he writes them on a list, a thief can steal it! So he has a magic mixer. “Banana” goes in, and purple mush comes out. He only keeps the mush. When Ana says her word, he mixes it again: same mush? Come in! And nobody can turn mush back into a banana.",
        ),
      ],
      example: [p("You can’t take the egg back out of the cake.")],
    },
    {
      body: [
        list(
          [
            "A hash goes one way only",
            "not even the shop knows Ana’s password. A site that can e-mail you yours is doing it wrong.",
          ],
          [
            "A salt",
            "a random value for each account, stored next to the hash. So two people with the same password have different hashes, and a thief has to guess for each one separately.",
          ],
          [
            "Slow on purpose",
            "in a test, one core made about 450,000 guesses a second with SHA-256, and two with scrypt. An attacker’s machines are far faster, but they’re slowed down too.",
          ],
          [
            "Use a proven scheme for passwords",
            "Argon2id, scrypt or bcrypt. Never a plain SHA-256, and never your own.",
          ],
          ["Store the cost as well", "then you can raise it over the years (NIST)."],
          ["It doesn’t save bad passwords", "“banana” is among the first guesses."],
          [
            "Or keep no passwords at all",
            "and let an identity provider do it (the OpenID Connect module).",
          ],
        ),
      ],
      example: [code("text", "Both chose “banana”", exampleCode.notWrittenDown)],
    },
  ),

  "guessing-game": step(
    "The guessing game",
    "The attacker has a list of passwords that leaked from another site. They try one after the other (“wrong”). Nobody stops them, and one is right (“I’m Ana now!”). Ana changes her password, and the shop adds a limit (“5 tries, then wait”). The next guesses are turned away (“has to wait”).",
    {
      body: [
        p(
          "The thief stands at the gate: “Is it Apple?” No. “Pear?” No. “Banana?” Yes! He only had to keep trying. So the guard makes a rule: after five wrong words, go and sit on the bench. First for a minute, then for an hour. Guessing is no fun any more.",
        ),
      ],
      example: [
        p("A bicycle lock with four numbers. Anyone can open it, if they may try all night."),
      ],
    },
    {
      body: [
        list(
          [
            "Credential stuffing",
            "many people use one password everywhere. If another site leaks it, it’s tried at yours.",
          ],
          [
            "Limit wrong tries for each account",
            "at most 100 in a row, says NIST, and fewer is fine. Waiting times that grow are kinder than a lock. Otherwise, anyone could lock Ana out.",
          ],
          [
            "Don’t say what was wrong",
            "only “name or password is wrong”. Otherwise, an attacker learns who has an account.",
          ],
          [
            "The time can tell, too",
            "in a test, the answer came after 0.03 ms for an unknown name, instead of 500, because there was nothing to hash. So hash something anyway.",
          ],
          [
            "Good rules for passwords (NIST)",
            "at least 15 characters if it’s the only proof, no “one digit and one symbol”, no regular changes. Refuse known leaked ones, and allow pasting.",
          ],
          ["A second proof stops most of this", "that’s MFA, a concept of its own."],
        ),
      ],
      example: [
        code(
          "text",
          "Wrong tries, and how long to wait",
          waits({ tries: "tries", seconds: "seconds", minutes: "minutes", hour: "hour" }),
        ),
      ],
    },
  ),

  // ----- Chapter 2: May you come in? -----------------------------------------------------------------
  "every-door": step(
    "A guard at every door",
    "Ana’s page doesn’t show the button for changing prices (“button: hidden”). She sends the request anyway. The API doesn’t check, and does it (“lamp now costs 1”). The shop puts the price back, and the API now looks in the rule book each time (“prices: helpers only”). Ana tries again (“403: not allowed”).",
    {
      body: [
        p(
          "The king hangs a curtain in front of the treasure room. “Now nobody can see the door!” But there’s no guard. Ana lifts the curtain, and walks in. A curtain isn’t a guard! So now somebody stands at each door, and asks every time.",
        ),
      ],
      example: [p("Hiding the biscuits on the top shelf. You know where the chair is.")],
    },
    {
      body: [
        list(
          [
            "The browser belongs to the visitor",
            "hidden buttons, protected routes and checks in JavaScript can all be got around. They’re for comfort.",
          ],
          [
            "So the server checks, with every request",
            "the session says who it is. Whether they may is asked again each time.",
          ],
          [
            "As close to the data as possible",
            "in Next.js, that’s a data access layer: every function in it checks first.",
          ],
          ["Not in a layout", "it isn’t rendered again when you move between pages (Next.js)."],
          [
            "Not only in proxy.ts",
            "it’s good for quick redirects, but shouldn’t ask the database (Next.js).",
          ],
          ["Do hide the button, too", "it’s friendlier. Let the page ask the same rules."],
        ),
      ],
      example: [code("text", "In the data access layer", exampleCode.everyDoor)],
    },
  ),

  "shut-unless-opened": step(
    "Shut unless opened",
    "The shop gets a new page: all sales of the year. Nobody thought of a rule for it. Ana asks for it. The rule book lists what’s forbidden, and this isn’t in it (“not forbidden: yes”). She sees everything (“all sales!”). The shop turns the book around: now it lists what’s allowed (“not allowed: no”). Ana asks again (“403: not allowed”).",
    {
      body: [
        p(
          "The castle gets a new room. The guard has a list: “These doors are forbidden.” The new room isn’t on it. “Then I suppose you may go in!” Oh dear. So he gets another list: “These doors are allowed.” The new room isn’t on that one either. So it stays shut, until somebody writes it down.",
        ),
      ],
      example: [p("At a friend’s house, you only open the cupboards they’ve shown you.")],
    },
    {
      body: [
        list(
          ["Deny by default", "whatever has no rule is forbidden."],
          [
            "It’s about which mistake you notice",
            "forget a rule in an “allowed” list, and someone complains within the hour. Forget one in a “forbidden” list, and nobody says a word.",
          ],
          ["Fail closed", "if the rules can’t be read, or the check crashes, the answer is no."],
          ["For paths", "list the public ones, not the protected ones."],
          ["For fields", "list what may be sent or changed (the Secure API Communication module)."],
          [
            "Test it",
            "call every route without signing in, and expect a 401. A new route then fails the test by itself.",
          ],
        ),
      ],
      example: [code("text", "No rule? Then no", exampleCode.shutUnlessOpened)],
    },
  ),

  "rule-book": step(
    "The rule book",
    "Ana wants to cancel order 1042. The API asks the rule book three things at once: who, what and which (“Ana, cancel, 1042?”). The rule book answers (“her own: yes”), and the order is cancelled (“1042 cancelled ✓”). Then the same with 1043 (“Ana, cancel, 1043?”). It’s Ben’s (“Ben’s: no”), so it stays (“403: not allowed”).",
    {
      body: [
        p(
          "Every guard had his own idea. “Children may come in.” “No, only with a hat!” So the king writes one big book for all of them. Now each guard asks the book three things: Who is it? What do they want? And with which thing? Ana wants to eat an apple, and it’s hers: yes. It’s Ben’s: no.",
        ),
      ],
      example: [p("A board game. If you argue, you look at the rules, and not at who’s loudest.")],
    },
    {
      body: [
        list(
          [
            "Rules that are scattered drift apart",
            "the page allows what the API forbids, and nobody knows what’s true.",
          ],
          ["So one function answers everywhere", "may this user do this action with this thing?"],
          [
            "Deciding and enforcing are separate",
            "the rule book decides. The API asks, and keeps to the answer.",
          ],
          [
            "It needs the thing itself, not just its number",
            "otherwise, it can’t know whose it is (BOLA, in the Secure API Communication module).",
          ],
          [
            "How to write the rules",
            "by role (RBAC), or by properties such as “owner” or “department” (ABAC). Each is a concept of its own.",
          ],
          ["Easy to test", "with a table of users, actions and expected answers."],
          ["Ready-made rule books", "CASL, Cedar, OpenFGA or Open Policy Agent."],
        ),
      ],
      example: [code("text", "Who, what, which?", exampleCode.ruleBook)],
    },
  ),

  // ----- Chapter 3: Things change --------------------------------------------------------------------
  "christmas-is-over": step(
    "Christmas is over",
    "Ana was a helper in December, and her pass says so (“pass: helper”). Now it’s January. The shop changes the rule book (“Ana: customer”). But the API believes the pass (“pass says: helper”), and Ana can still change prices. Then the API stops believing it, and looks in the book (“looks it up”). Ana tries again (“403: not allowed”).",
    {
      body: [
        p(
          "At Christmas, Ana helped in the castle kitchen. She got a red ribbon: “Helper”. Now Christmas is over, but she still wears it! The guard sees red, and lets her in to the biscuits. So from now on, the ribbon only says “Ana”. For everything else, the guard looks in the book. And there it says: not a helper any more.",
        ),
      ],
      example: [
        p(
          "A library card from your old town. It still looks nice, but you can’t borrow books with it any more.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Rights in a token are a photo",
            "they were true when it was issued, and stay in it until it expires (the JWT module).",
          ],
          [
            "The usual answer",
            "the pass says who, and the rights are looked up when they’re needed.",
          ],
          [
            "The trade-off",
            "a lookup costs time, and a token doesn’t. For showing a menu, the token will do. For changing something, look it up. Next.js calls these checks optimistic and secure.",
          ],
          ["When somebody leaves or changes jobs", "end their sessions, too."],
          [
            "Rights pile up",
            "every job adds some, and nobody takes any away. So go through them regularly, and give temporary ones an end date.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Which one is right?",
          oldPass("the pass, from December", "the rule book, today"),
        ),
      ],
    },
  ),

  "ask-again": step(
    "Ask again",
    "Ana has gone to get some juice, and left her laptop open. Someone else sits down and wants to change her e-mail address. The API isn’t satisfied with the pass (“who’s there, really?”). They’d have to sign in again, and don’t know the password (“wrong”). Ana comes back and does it herself (“it’s Ana ✓”, “e-mail changed ✓”).",
    {
      body: [
        p(
          "Ana takes off her ribbon and goes swimming. A rascal finds it, and puts it on! With it, he can walk through the garden. But at the treasure room, the guard says: “I see the ribbon. But tell me the secret word again.” The rascal goes red, and runs away.",
        ),
      ],
      example: [p("Mum’s phone is unlocked. But to pay with it, it wants to see her face again.")],
    },
    {
      body: [
        list(
          [
            "A session proves that Ana was here this morning",
            "not that she’s sitting there now. It may also have been stolen.",
          ],
          [
            "So ask again before something important (OWASP)",
            "a new password, a new e-mail address, a payment, deleting the account. That’s called reauthentication, or step-up if a stronger proof is asked for.",
          ],
          [
            "Remember when the last proof was",
            "if it’s a few minutes old, don’t ask again. In OpenID Connect, that’s auth_time.",
          ],
          [
            "Not all the time",
            "those who always have to type their password stop looking where they type it.",
          ],
          [
            "Sessions need an end as well",
            "at its lowest level, NIST wants a new sign-in after 30 days at most. For sensitive data, after 24 hours, or one hour of doing nothing.",
          ],
          ["Send a message about the change", "and to the old address."],
        ),
      ],
      example: [code("text", "How fresh is the proof?", exampleCode.askAgain)],
    },
  ),

  // ----- Scenario: forgot the secret word ------------------------------------------------------------
  "other-way-in": step(
    "The other way in",
    "The attacker doesn’t guess Ana’s password. They click “Forgot your password?”. The sign-in service asks for the name of her first pet (“first pet?”). Ana has posted about Milo many times, so they know it (“new password!”). The shop drops that question, and sends a link to Ana instead (“link: works once”). The attacker waits in vain (“gets no link”).",
    {
      body: [
        p(
          "The thief says: “I’m Ana, but I’ve forgotten the secret word!” The guard asks: “Then what’s your cat called?” Everybody knows that! So the guard has a better idea. He sends a pigeon to Ana’s window, with a new word. The thief can wait at the gate for as long as he likes.",
        ),
      ],
      example: [p("A strong front door, and the key under the flowerpot.")],
    },
    {
      body: [
        list(
          ["It’s a second way to sign in", "so it must be as strong as the first."],
          ["No security questions (NIST)", "the answers can be looked up."],
          [
            "A link or a code",
            "random, once only, and short-lived. NIST allows 24 hours at most by e-mail, and 10 minutes by text message.",
          ],
          ["Store only its hash", "like a password."],
          ["Always the same answer", "“If there’s an account, we’ve sent an e-mail.”"],
          ["Afterwards", "end the other sessions, and tell Ana."],
        ),
      ],
      example: [
        code(
          "text",
          "What’s stored for the link",
          resetRecord({ hash: "hash", until: "until", used: "used: no" }),
        ),
      ],
    },
  ),

  // ----- Scenario: the unguarded side door -----------------------------------------------------------
  "two-doors": step(
    "Two doors, one guard",
    "The page for changing prices is well guarded (“page: helpers only”). Ana asks for it, and doesn’t get it (“403: not allowed”). But the button on that page calls a Server Action, and that’s an entrance of its own. Ana calls it directly (“action: no guard!”), and the lamp costs 1. The team adds a check there as well (“action: checks too”). Ana tries again, and the answer is no.",
    {
      body: [
        p(
          "At the kitchen’s front door stands a big guard. Nobody gets past him! But the kitchen also has a little door, where the plates go out. Nobody’s standing there. Ana is small. Guess which door she takes?",
        ),
      ],
      example: [p("The front door is locked, and the cellar window is open.")],
    },
    {
      body: [
        list(
          [
            "A Server Action is an entrance of its own",
            "in Next.js, anyone can send it a POST request, whether or not they can see the page.",
          ],
          [
            "The page’s check doesn’t cover it (Next.js)",
            "so check inside each action, just like in a public API.",
          ],
          [
            "Its secret-looking ID doesn’t protect it",
            "it’s sent to every browser that shows the button.",
          ],
          ["The same goes for Route Handlers", "each one needs its own check."],
          [
            "Best of all",
            "the action calls the data access layer (step 4), and the check is there. Then no door can be forgotten.",
          ],
        ),
      ],
      example: [code("text", "Check inside the action", exampleCode.twoDoors)],
    },
  ),
};
