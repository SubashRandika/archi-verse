import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Disaster Recovery module, English. SERVER ONLY.
 * Source: docs/modules/disaster-recovery.md (approved 2026-12-27).
 */
export const en: LocaleText = {
  chapters: {
    "what-can-be-lost": "What can be lost",
    "backups-to-trust": "Backups you can trust",
    "going-again": "Getting going again",
  },
  scenarios: {
    "locked-files": {
      title: "The locked files",
      summary: "A stranger locks up the orders and wants money. Which copy is still safe?",
    },
    "unnoticed-mistake": {
      title: "The mistake nobody noticed",
      summary: "The prices have been wrong for three weeks, and so are all the newer copies.",
    },
  },
  steps: enSteps,
  messages: {
    order: "One lamp, please",
    ordered: "Ordered!",
    "where-is-it": "Where’s my lamp?",
    "on-its-way": "It’s on its way",
    unknown: "I don’t know anything about a lamp",
    "not-found": "Nobody’s answering",
    "show-lamp": "Please show me the lamp",
    "lamp-4": "A lamp, for 4",
    "lamp-40": "A lamp, for 40",
    "save-order": "Please write down this order",
    saved: "It’s written down",
    copy: "A copy of all the orders",
    restore: "All the orders from the copy",
    "carry-home": "The new orders, on their way home",
    "old-prices": "Only the right prices",
    "locked-files": "Nobody can read this any more",
    "delete-copies": "Delete all the copies!",
    refused: "No. This copy is locked",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "The knight who wants to go home. Is there a castle, or isn’t there?",
        analogy: "Like somebody who rings the bell, and waits to see if anybody opens.",
        jobs: ["Sends Kai’s order", "Shows if the shop’s open"],
      },
      advanced: {
        summary:
          "The shop’s page on Kai’s phone. It only knows an address, and not which site answers.",
        howItWorks:
          "It sends each order to the shop’s address. After a switch, the same address leads to the other site, so nothing has to change on the phone.",
        responsibilities: [
          "Send the order, with its order number",
          "Say honestly if the shop can’t be reached",
        ],
        inputs: ["Kai’s taps", "Answers from the shop"],
        outputs: ["Orders to the Front door"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["shop not found ✗", "lamp: on its way ✓"],
        advantages: ["Needs no change when the shop moves"],
        limitations: ["Can’t tell a short break from a disaster"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "DNS",
      beginner: {
        summary: "The signpost. It shows everybody the way to the castle that’s standing.",
        analogy: "Like a sign at the old shop: “We’ve moved, two streets on.”",
        jobs: ["Knows where the shop is right now", "Sends everybody there"],
      },
      advanced: {
        summary:
          "The shop’s address, which can point to either site. Some devices remember an old address for a while, so switching over isn’t instant for everybody.",
        howItWorks:
          "The shop’s name leads to one of the two sites. To switch over, somebody changes where it leads. How long the old answer is remembered depends on its TTL.",
        responsibilities: [
          "Send everybody to one site",
          "Switch over when it’s decided",
          "Work even if the Main site is gone",
        ],
        inputs: ["Orders from browsers", "The decision to switch over"],
        outputs: ["Orders to one of the sites"],
        technologies: ["DNS", "A global load balancer", "A CDN"],
        examples: ["now to the second site", "Mia says: switch! ✓"],
        advantages: ["One place to switch over for everybody"],
        limitations: ["Old answers are remembered for a while"],
      },
      talksTo: ["Kai’s page", "Main site", "Second site"],
    },
    main: {
      name: "Main site",
      kind: "Region 1",
      beginner: {
        summary: "The castle where everybody normally plays.",
        analogy: "Like your own bedroom, with all your things in it.",
        jobs: ["Sells lamps, day after day", "Has spares for small breakdowns"],
      },
      advanced: {
        summary:
          "A data centre or a cloud region with the whole shop in it, including its spares. In a disaster, all of that is gone at once.",
        howItWorks:
          "It answers the orders and saves them in the Orders DB. Its spares help if a machine breaks. They don’t help if the building, the power or the account is gone.",
        responsibilities: [
          "Run the shop on normal days",
          "Send copies away regularly",
          "Only be able to add copies, and not to delete them",
        ],
        inputs: ["Orders from the Front door"],
        outputs: ["Answers for Kai", "Saved orders"],
        technologies: ["Containers", "Virtual machines", "A cloud region"],
        examples: ["the spare took over ✓", "under water ✗"],
        advantages: ["Everything’s close together, so it’s quick"],
        limitations: ["Everything’s close together, so it can all go at once"],
      },
      talksTo: ["Front door", "Orders DB"],
    },
    second: {
      name: "Second site",
      kind: "Region 2",
      beginner: {
        summary: "The corner at Grandma’s where a castle can stand, too.",
        analogy: "Like a guest bed. You hardly need it, but one night you’re glad of it.",
        jobs: ["Tries out the copies", "Takes over if the Main site is gone"],
      },
      advanced: {
        summary:
          "Another region, with a database of its own. How much is already running there decides how quickly it can take over, and what it costs.",
        howItWorks:
          "It gets its data from the Backup store. Depending on the way that was chosen, it’s empty, switched off, running small, or as big as the Main site.",
        responsibilities: [
          "Restore copies regularly, and check them",
          "Take over within the RTO",
          "Hand the new orders back afterwards",
        ],
        inputs: ["Copies from the Backup store", "Orders after a switch"],
        outputs: ["Answers for Kai", "New orders, to carry home"],
        technologies: ["Another cloud region", "Infrastructure as code"],
        examples: ["back at work after 4 h ✓", "practice: 40 minutes ✓"],
        advantages: ["The same flood doesn’t reach it"],
        limitations: ["Costs money every day, even when nothing happens"],
      },
      talksTo: ["Front door", "Backup store"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "The big book with all the orders. There’s only one of it.",
        analogy: "Like a diary. You can buy a new one, but not what you wrote in it.",
        jobs: ["Keeps every order", "Lets itself be copied"],
      },
      advanced: {
        summary: "The only part that can’t be made again. So its copies decide how much is lost.",
        howItWorks:
          "It saves every order, and makes a clean copy of itself for the Backup store, even while orders are coming in. A simple copy of its file can be damaged.",
        responsibilities: ["Keep the orders safe", "Make copies as often as the RPO needs"],
        inputs: ["Orders to save"],
        outputs: ["A yes for each saved order", "Copies for the Backup store"],
        technologies: ["PostgreSQL", "MySQL", "SQLite"],
        examples: ["Kai’s lamp: saved ✓", "I stop at order 300"],
        advantages: ["One place that knows every order"],
        limitations: ["What isn’t copied yet is lost with it"],
      },
      talksTo: ["Main site", "Backup store"],
    },
    store: {
      name: "Backup store",
      kind: "Region 3",
      beginner: {
        summary: "Grandma’s photo album, far away from any paddling pool.",
        analogy: "Like an album where you can add photos, but can’t tear any out.",
        jobs: ["Keeps copies from many days", "Hands one out when it’s needed"],
      },
      advanced: {
        summary:
          "Keeps copies from different days, in another place and under another account. Nobody should be able to change or delete them before their time is up.",
        howItWorks:
          "The shop may only add copies. Each one is locked for a set time, and after that, old ones are thinned out: many from the last days, a few from the months before.",
        responsibilities: [
          "Keep copies away from the Main site",
          "Refuse to change or delete them",
          "Keep some that go back far enough",
        ],
        inputs: ["Copies from the Orders DB"],
        outputs: ["A copy to restore at the Second site"],
        technologies: ["Object storage with a lock", "Tape", "pgBackRest"],
        examples: ["far away and dry ✓", "not for 30 days ✓"],
        advantages: ["Cheap, compared with a second shop"],
        limitations: ["A copy that nobody has restored is only a hope"],
      },
      talksTo: ["Orders DB", "Second site"],
    },
  },
  badges: {
    "one-broke": "one machine broke…",
    "spare-took-over": "the spare took over ✓",
    "under-water": "under water ✗",
    "gone-too": "gone, too ✗",
    "not-found": "shop not found ✗",
    "last-night": "last night’s copy ✓",
    "empty-dry": "empty, but dry",
    "from-midnight": "copy from midnight",
    "lamp-saved": "Kai’s lamp: saved ✓",
    gone: "gone ✗",
    "18-missing": "18 hours missing",
    "what-lamp": "what lamp? ✗",
    "5-at-most": "5 minutes, no more",
    "every-5": "copy every 5 min ✓",
    "on-its-way": "lamp: on its way ✓",
    "how-long": "closed. How long?",
    "30-what-now": "30 min: what now?",
    "2h-fetching": "2 h: fetching it all",
    "1h-building": "1 h: building it up",
    "30-checking": "30 min: checking it",
    "back-4h": "back at work after 4 h ✓",
    ordered: "ordered ✓",
    "in-the-cellar": "backup: in the cellar",
    "wet-too": "backup: wet, too ✗",
    "far-and-dry": "far away and dry ✓",
    "all-orders-here": "all orders are here ✓",
    "backup-done": "backup done ✓",
    "0-inside": "0 orders inside ✗",
    trying: "trying it out…",
    "9214-orders": "9,214 orders ✓",
    "newest-5": "newest: 5 min old ✓",
    "only-copy": "only a copy: hours",
    "data-ready": "data ready: 30 minutes",
    "small-on": "small, but on: minutes",
    "both-open": "both open: seconds",
    "paying-for-two": "paying for two shops",
    "to-second": "now to the second site",
    "im-ready": "I’m ready…",
    "who-may": "who may switch over?",
    "plan-in-here": "the plan was in here ✗",
    "still-closed": "still closed…",
    "plan-here": "the plan’s here, too ✓",
    "3-wrong": "practice: 3 steps wrong",
    "practice-40": "practice: 40 minutes ✓",
    "mia-switch": "Mia says: switch! ✓",
    "since-yesterday": "selling since yesterday",
    "power-back": "power’s back!",
    "stop-at-300": "I stop at order 300",
    "two-301": "two orders are 301 ✗",
    "mine-b": "mine start with B ✓",
    carrying: "carrying them home…",
    "to-main": "to the main site again",
    stranger: "a stranger’s in here ✗",
    locked: "locked. Pay up! ✗",
    "all-deleted": "all copies deleted ✗",
    "shop-closed": "shop’s closed ✗",
    "cut-off": "cut off from the rest",
    "add-only": "adding: yes. Delete: no",
    "not-30-days": "not for 30 days ✓",
    "clean-new": "clean and new ✓",
    "new-passwords": "new passwords ✓",
    "4-instead-of-40": "lamp: 4 instead of 40",
    "copy-done": "copy done ✓",
    "only-4": "a lamp for only 4?!",
    "7-wrong": "7 copies, all wrong ✗",
    "old-copy-40": "4 weeks old: lamp 40 ✓",
    "5000-gone": "5,000 orders gone? ✗",
    "just-looking": "just looking…",
    "40-repaired": "40 prices repaired ✓",
    "thats-fair": "lamp: 40. That’s fair ✓",
  },
  glossary: {
    disaster: {
      term: "Disaster",
      definition: "Something that takes a whole place at once, together with its spares.",
    },
    "disaster-recovery": {
      term: "Disaster recovery (DR)",
      definition: "Everything it takes to work again after a disaster, and the plan for it.",
    },
    backup: {
      term: "Backup",
      definition: "A copy of the data from earlier, kept so that you can go back to it.",
    },
    rpo: {
      term: "RPO (recovery point objective)",
      definition: "The goal for how much may be lost at most, given as time since the last copy.",
    },
    rto: {
      term: "RTO (recovery time objective)",
      definition: "The goal for how long it may take, at most, until it works again.",
    },
    restore: {
      term: "Restore",
      definition: "Making usable data out of a backup again.",
    },
    "3-2-1-rule": {
      term: "3-2-1 rule",
      definition: "Three copies, on two kinds of storage, and one of them somewhere else.",
    },
    "offsite-backup": {
      term: "Offsite backup",
      definition: "A backup in another place, so that the same disaster can’t reach it.",
    },
    "encryption-at-rest": {
      term: "Encryption at rest",
      definition: "Stored data can’t be read without the right key.",
    },
    "restore-test": {
      term: "Restore test",
      definition: "Restoring a backup just to see if it works, and how long it takes.",
    },
    "integrity-check": {
      term: "Integrity check",
      definition:
        "The database checks if its file is damaged. It doesn’t know if anything’s missing.",
    },
    "backup-and-restore": {
      term: "Backup and restore",
      definition: "Only the data is somewhere else. The rest is built up after the disaster.",
    },
    "pilot-light": {
      term: "Pilot light",
      definition: "The data is ready at the second site, but the shop there is switched off.",
    },
    "warm-standby": {
      term: "Warm standby",
      definition: "A small shop is always running at the second site, and gets bigger if needed.",
    },
    "multi-site": {
      term: "Multi-site active/active",
      definition: "Several sites serve customers all the time, so one can fail.",
    },
    runbook: {
      term: "Runbook",
      definition: "Instructions with every step in order, for work that has to go right.",
    },
    failover: {
      term: "Failover",
      definition: "Switching over from a site or part that’s failed to one that works.",
    },
    "dr-drill": {
      term: "Disaster recovery drill",
      definition: "Practising the plan on a normal day, the way you’d really do it.",
    },
    failback: {
      term: "Failback",
      definition: "Going back to the main site when it works again.",
    },
    "split-brain": {
      term: "Split brain",
      definition: "Two sites both think that they’re in charge, and take orders separately.",
    },
    ransomware: {
      term: "Ransomware",
      definition:
        "Harmful software that makes files unreadable, so that somebody can demand money.",
    },
    containment: {
      term: "Containment",
      definition: "Cutting off what’s affected, so that the damage doesn’t spread.",
    },
    "immutable-backup": {
      term: "Immutable backup",
      definition: "A copy that nobody can change or delete until its time is up.",
    },
    "offline-backup": {
      term: "Offline backup",
      definition: "A copy that isn’t connected to anything, so nobody can reach it from outside.",
    },
    retention: {
      term: "Retention",
      definition: "How long backups are kept before they’re deleted.",
    },
    "data-corruption": {
      term: "Data corruption",
      definition: "The data’s still there, but it’s wrong or damaged.",
    },
    "soft-delete": {
      term: "Soft delete",
      definition: "Only marking something as deleted at first, and really deleting it later.",
    },
    "data-validation": {
      term: "Data validation",
      definition: "A job that checks regularly if the stored data makes sense.",
    },
  },
};
