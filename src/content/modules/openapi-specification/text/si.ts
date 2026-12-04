import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * OpenAPI Specification module, Sinhala. SERVER ONLY.
 * Source: docs/modules/openapi-specification.md (approved 2026-12-04).
 */
export const si: LocaleText = {
  chapters: {
    description: "එක description එකක්",
    tools: "එක file එකක්, tools ගොඩක්",
    "keeping-true": "ඒක ඇත්තක් විදිහට තියාගන්න",
  },
  scenarios: {
    "happy-path": {
      title: "Mocks පෙන්නන්නේ හොඳ පැත්ත විතරයි",
      summary:
        "App එක හැදුවේ example එකට හැමවෙලේම note එකක් තියෙන mock එකකට. පළවෙනි ඇත්ත order එකේ note එකක් නැහැ, app එක crash වෙනවා.",
    },
    drift: {
      title: "Docs API එකෙන් ඈත් වෙනවා",
      summary:
        "Code එකේ field එකක නම වෙනස් වෙනවා, file එකේ නෙවෙයි: docs සහ app එකේ types වැරදියි, contract test එකක් check කරනකම් මුකුත් fail වෙන්නේ නැහැ.",
    },
  },
  steps: siSteps,
  messages: {
    "get-order": "Order 1042 කියවන්න",
    "order-1042": "Order 1042, Order schema එකේ හැඩයට",
    "patch-note": "Order 1042 එකේ note එක වෙනස් කරන්න",
    "order-patched": "වෙනස් කරපු order එක: ආයෙත් Order එකක්",
    "list-orders": "ගෙවපු orders list කරන්න",
    "order-list": "හැම item එකක්ම Order එකක් වෙන list එකක්",
    "try-it": "Docs page එකේ ඉඳන් “Try it”",
    "mock-get": "Mock server එකෙන් order 1042 ඉල්ලන්න",
    "mock-order": "openapi.yaml එකේ example order එක",
    "patch-lost": "Order 1042 එකේ status එක “lost” කරන්න",
    "invalid-422": "422: status එක paid, shipped හරි delivered හරි වෙන්න ඕනේ",
    "patch-shipped": "Order 1042 එකේ status එක “shipped” කරන්න",
    "order-shipped": "Save වුණා: order 1042 shipped",
    "generated-spec": "Code එකෙන් generate කරපු description එක",
    "contract-get": "Generate කරපු test එක: order 1042 කියවන්න",
    "contract-odd": "Generate කරපු test එක: අමුතු id එකක්, −1",
    "contract-bad": "Generate කරපු test එක: හිස් status එකක්",
    "not-found-404": "404, description එකේ කියන විදිහටම",
    "invalid-status-422": "422, description එකේ කියන විදිහටම",
    "get-1043": "ඇත්ත API එකෙන් order 1043 කියවන්න",
    "order-1043": "Order 1043: ඒකේ note එක null",
    "order-grand": "total වෙනුවට grandTotal එක්ක order 1042",
  },
  components: {
    spec: {
      name: "openapi.yaml",
      kind: "API description",
      beginner: {
        summary:
          "ඔයාට ඉල්ලන්න පුළුවන් හැම දෙයක්ම, ආපහු ලැබෙන දේත් එක්ක, තියෙන කඩේ list එක. මිනිස්සුන්ටයි computers වලටයි දෙගොල්ලන්ටම කියවන්න පුළුවන් විදිහට ලියලා.",
        analogy: "Restaurant menu එකක් වගේ: හැම කෑමක්ම, ඒකේ තියෙන දේ, ගාණ.",
        jobs: ["ඉල්ලන්න පුළුවන් දේ කියනවා", "උත්තර පේන්නේ කොහොමද කියනවා"],
      },
      advanced: {
        summary:
          "API description එක (OpenAPI 3.1): paths, operations, parameters, schemas, responses, security. Docs, types, mocks, validation, checks වලට එකම source එක.",
        howItWorks:
          "YAML හරි JSON හරි document එකක්: info සහ servers, එක method එකකට එක operation එක බැගින් paths, $ref වලින් point කරන ආයෙ ආයෙ පාවිච්චි කරන schemas (JSON Schema 2020-12) තියෙන components. Tools ඒක කියවනවා; ඒවට source code එක ඕනේ නැහැ.",
        responsibilities: [
          "හැම operation, parameter, response එකක්ම විස්තර කරන එක",
          "හැම data හැඩයක්ම components වල එක පාරක් define කරන එක",
          "Clients ලයි server එකයි එකඟ වෙන contract එක වෙන එක",
        ],
        inputs: ["අතින් ලියපු (design-first) හරි code එකෙන් generate කරපු (code-first) හරි"],
        outputs: ["Docs, typed clients, mocks, validators, contract tests, diffs"],
        technologies: ["OpenAPI 3.0, 3.1, 3.2", "YAML හරි JSON හරි", "Spectral (linting)"],
        examples: ["path 1 · GET · 200, 404", "Order · පාවිච්චි × 3"],
        advantages: ["එක description එකකින් tools ගොඩක් වැඩ කරනවා", "Source code එක නැතුව කියවන්න පුළුවන්"],
        limitations: [
          "ඒක ඇත්ත වෙන්නේ ඒක check කරන checks තරමටයි",
          "විස්තර කරන්නේ හැඩ, business rules නෙවෙයි",
        ],
      },
      talksTo: [
        "API docs",
        "Shop web app",
        "Mock server",
        "API gateway",
        "Orders API",
        "CI checks",
      ],
    },
    web: {
      name: "Shop web app",
      kind: "Client",
      beginner: {
        summary: "Shoppers ලා තමන්ගේ orders බලන කඩේ website එක.",
        analogy: "Menu එක කටපාඩම් තියෙන waiter කෙනෙක් වගේ.",
        jobs: ["Orders ඉල්ලනවා", "ඒවා shoppers ලට පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Description එකෙන් generate කරපු types එක්ක API එකට call කරනවා, ඒ නිසා field එකක නම වෙනස් වුණොත් ඒකේ build එක fail වෙනවා.",
        howItWorks:
          "Build step එකක් openapi.yaml එකෙන් TypeScript types generate කරනවා; පොඩි typed fetch client එකක් ඒවා පාවිච්චි කරනවා, ඒ නිසා paths, parameters, response fields compiler එක check කරනවා.",
        responsibilities: [
          "Generate කරපු types එක්ක API එකට call කරන එක",
          "Description එකේ තියෙන හැම response එකක්ම handle කරන එක",
        ],
        inputs: ["Generate කරපු types", "API responses"],
        outputs: ["Typed requests", "Shoppers ලට screens"],
        technologies: ["openapi-typescript", "openapi-fetch", "OpenAPI Generator", "Orval"],
        examples: ["types generate කළා · 18", "build fail · total නම වෙනස්"],
        advantages: ["වැරදි build time එකේදීම පේනවා", "අතින් ලියපු request types නැහැ"],
        limitations: ["Types check කරන්නේ build time එකේ විතරයි; server එකට තාමත් වෙන දෙයක් එවන්න පුළුවන්"],
      },
      talksTo: ["API gateway", "Mock server", "openapi.yaml"],
    },
    docs: {
      name: "API docs",
      kind: "Documentation",
      beginner: {
        summary: "List එකෙන් හදපු ලස්සන පොතක්, හැම ප්‍රශ්නයක්ම try කරන්න button එකක් එක්ක.",
        analogy: "Cookbook එකෙන් කෙලින්ම print කරපු recipe card එකක් වගේ.",
        jobs: ["අහන්න පුළුවන් හැම ප්‍රශ්නයක්ම පෙන්නනවා", "එකක් try කරන්න දෙනවා"],
      },
      advanced: {
        summary: "Document එකෙන් render කරපු reference docs, “Try it” එක්ක.",
        howItWorks:
          "Renderer එකක් openapi.yaml කියවලා හැම operation, schema, example එකක්ම අඳිනවා; “Try it” browser එකේ ඉඳන් ඇත්ත requests යවනවා.",
        responsibilities: ["Reference docs render කරන එක", "“Try it” requests යවන එක"],
        inputs: ["openapi.yaml"],
        outputs: ["Docs site එකක්", "Test requests"],
        technologies: ["Swagger UI", "ReDoc"],
        examples: ["render කළා · operations 12"],
        advantages: ["File එකෙන් ඈත් වෙන්න බැහැ", "අතින් ලියන්න docs නැහැ"],
        limitations: ["ඇත්ත වෙන්නේ file එක තරමටයි", "“Try it” එකට CORS සහ auth හදන්න ඕනේ"],
      },
      talksTo: ["openapi.yaml", "API gateway"],
    },
    mock: {
      name: "Mock server",
      kind: "Mock",
      beginner: {
        summary: "ඇත්ත ඒවා වගේමයි පේන බොරු උත්තර දෙන helper කෙනෙක්.",
        analogy: "කුස්සිය open වෙන්න කලින් waiters ලට පුහුණු වෙන්න දෙන බොරු පිඟන් වගේ.",
        jobs: ["List එකේ examples වලින් උත්තර දෙනවා", "App එක කලින්ම හදන්න දෙනවා"],
      },
      advanced: {
        summary:
          "Document එකේ examples වලින් හරි schemas වලින් හරි උත්තර දෙනවා, ඒ නිසා backend එක තියෙන්න කලින්ම front end එක පටන් ගන්න පුළුවන්.",
        howItWorks:
          "ඒක openapi.yaml කියවලා, හැම request එකක්ම operation එකකට ගළපලා ඒකේ example එක දෙනවා, නැත්නම් schema එකෙන් generate කරපු data (dynamic mode).",
        responsibilities: ["Description එක කියන විදිහට උත්තර දෙන එක", "Teams වලට එකටම වැඩ කරන්න දෙන එක"],
        inputs: ["openapi.yaml", "App එකෙන් requests"],
        outputs: ["Example උත්තර"],
        technologies: ["Prism", "Front-end tests වල Mock Service Worker"],
        examples: ["mock එකට හැදුවා", "example: note එක පුරවලා"],
        advantages: ["Front end එක කලින් පටන් ගන්නවා", "Tests වලත් එම examples"],
        limitations: [
          "දන්නේ හැඩය, හැසිරීම නෙවෙයි: business rules නැහැ, state නැහැ",
          "Examples පෙන්නන cases විතරයි",
        ],
      },
      talksTo: ["Shop web app", "openapi.yaml"],
    },
    gateway: {
      name: "API gateway",
      kind: "Edge component",
      beginner: {
        summary: "ඇතුළට ගන්න කලින් හැම request එකක්ම list එකත් එක්ක check කරන දොර.",
        analogy: "නගින්න කලින් ticket එක check කරන ticket inspector කෙනෙක් වගේ.",
        jobs: ["Requests check කරනවා", "හොඳ ඒවා කුස්සියට යවනවා"],
      },
      advanced: {
        summary: "Route කරන්න කලින් requests document එකේ schemas එක්ක validate කරනවා.",
        howItWorks:
          "ඒක openapi.yaml import කරලා හැම request එකකම path, query, headers, body ගැළපෙන operation එකත් එක්ක check කරනවා; නොගැළපෙන request එකකට 400 හරි 422 හරි, ඉතුරු ඒවා route කරනවා.",
        responsibilities: ["Requests schemas එක්ක validate කරන එක", "හරි ඒවා route කරන එක"],
        inputs: ["Clients ලගෙන් requests", "openapi.yaml"],
        outputs: ["Route කරපු requests", "400 හරි 422 හරි errors"],
        technologies: [
          "Kong",
          "AWS API Gateway",
          "Azure API Management",
          "express-openapi-validator",
        ],
        examples: ["422 · status enum එකේ නැහැ"],
        advantages: ["නරක requests දොරකඩදීම නවතිනවා", "නීති වලට එකම source එකක්"],
        limitations: [
          "Check කරන්නේ හැඩ, business rules නෙවෙයි",
          "Response checks හැම call එකකටම කාලය ගන්නවා",
        ],
      },
      talksTo: ["Shop web app", "API docs", "Orders API", "openapi.yaml"],
    },
    orders: {
      name: "Orders API",
      kind: "Backend service",
      beginner: {
        summary: "කුස්සිය: orders බලාගන්න ඇත්ත දේ.",
        analogy: "Menu එකේ පොරොන්දු වෙන දේ උයන කුස්සිය වගේ.",
        jobs: ["Orders කියවලා වෙනස් කරනවා", "List එක කියන විදිහට උත්තර දෙනවා"],
      },
      advanced: {
        summary: "Implementation එක; code-first වලදී document එක generate වෙන්නේ මේකෙන්.",
        howItWorks:
          "Description එකේ තියෙන operations serve කරනවා. Design-first නම්, file එකට ගැළපෙන්න ලියලා contract tests වලින් check කරනවා; code-first නම්, ඒකේ routes සහ types වලින් file එක හැදෙනවා.",
        responsibilities: [
          "හැම operation එකක්ම implement කරන එක",
          "Description එක කියන විදිහට උත්තර දෙන එක",
        ],
        inputs: ["Validate කරපු requests"],
        outputs: ["Responses", "Generate කරපු description එකක් (code-first)"],
        technologies: ["FastAPI", "NestJS", "Spring Boot (springdoc)"],
        examples: ["200 · file එකේ විදිහටම", "code එකෙන් generate කළා"],
        advantages: ["ලැබෙන්නේ description එකට ගැළපෙන requests විතරයි"],
        limitations: ["මොකක් හරි check කරන්නේ නැත්නම් අතින් ලියපු file එකෙන් ඈත් වෙන්න පුළුවන්"],
      },
      talksTo: ["API gateway", "CI checks", "openapi.yaml"],
    },
    ci: {
      name: "CI checks",
      kind: "Build pipeline",
      beginner: {
        summary: "මොනවා හරි එළියට යන්න කලින් හැම දෙයක්ම check කරන robot.",
        analogy: "ගොඩනැගිල්ල plan එකට ගැළපෙනවද බලන safety inspector කෙනෙක් වගේ.",
        jobs: ["ගොඩක් ප්‍රශ්න try කරනවා", "මොනවා හරි කැඩුණොත් “නවත්තන්න” කියනවා"],
      },
      advanced: {
        summary:
          "Document එක lint කරනවා, API එකට contract tests run කරනවා, pull requests වල breaking changes නවත්තනවා.",
        howItWorks:
          "හැම pull request එකකම: ඔයාගේ rules වලට openapi.yaml lint කරනවා, schemas වලින් generate කරපු requests API එකට යවලා හැම උත්තරයක්ම check කරනවා, breaking changes හොයන්න file එක main එකත් එක්ක diff කරනවා.",
        responsibilities: [
          "Description එක lint කරන එක",
          "API එක ඒකට ගැළපෙනවද check කරන එක",
          "Breaking changes නවත්තන එක",
        ],
        inputs: ["openapi.yaml (main එකේ සහ pull request එකේ)", "Run වෙන API එක"],
        outputs: ["Pass වෙන හරි fail වෙන හරි build එකක්", "Changelog එකක්"],
        technologies: ["Spectral", "Schemathesis", "oasdiff", "Prism (validation proxy)"],
        examples: ["requests 120 · වෙනස්කම් 0", "breaking: note අයින් කළා"],
        advantages: ["ඈත් වීම fail වෙන build එකක් කරනවා", "Release එකට කලින් breaking changes අල්ලනවා"],
        limitations: ["Check කරන්නේ description එක කියන දේ විතරයි", "Test කරන්න run වෙන API එකක් ඕනේ"],
      },
      talksTo: ["Orders API", "openapi.yaml"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    described: "path 1 · GET · 200, 404",
    "as-described": "200 · file එකේ විදිහටම",
    used: "Order · පාවිච්චි × {count}",
    rendered: "render කළා · operations 12",
    types: "types generate කළා · {count}",
    renamed: "total → amount",
    "build-fails": "build fail · total නම වෙනස්",
    "not-built": "තාම හදලා නැහැ",
    "against-mock": "mock එකට හැදුවා",
    rejected: "422 · status enum එකේ නැහැ",
    "valid-passed": "200 · හරි එක ගියා",
    reviewed: "pull request එකක review කළා",
    "lint-ok": "lint · errors 0",
    generated: "code එකෙන් generate කළා",
    "contract-ok": "requests {count} · වෙනස්කම් 0",
    "pr-note": "pull request · note අයින් කළා",
    breaking: "breaking: note අයින් කළා",
    "example-note": "example: note එක පුරවලා",
    crash: "crash: note එක null",
    "returns-grand": "grandTotal එවනවා",
    "docs-total": "docs: total",
    nan: "total: undefined",
    blocked: "response ≠ file · build නැවතුණා",
  },
  glossary: {
    "openapi-document": {
      term: "OpenAPI document",
      definition: "HTTP API එකක් මිනිස්සුන්ටයි machines වලටයි විස්තර කරන YAML හරි JSON හරි file එකක්.",
    },
    operation: {
      term: "Operation",
      definition: "එක path එකක එක method එකක්, GET /orders/{orderId} වගේ.",
    },
    "operation-id": {
      term: "operationId",
      definition: "Operation එකකට තියෙන unique නමක්, getOrder වගේ; code generators ඒක පාවිච්චි කරනවා.",
    },
    schema: {
      term: "Schema",
      definition: "Data හැඩයක විස්තරය: ඒකේ fields, ඒවගේ types, required මොනවද කියලා.",
    },
    ref: {
      term: "$ref",
      definition: "වෙන තැනක define කරපු දෙයකට point එකක්, #/components/schemas/Order වගේ.",
    },
    "json-schema": {
      term: "JSON Schema",
      definition: "OpenAPI 3.1 schemas වලට පාවිච්චි කරන standard එක (draft 2020-12).",
    },
    "reference-docs": {
      term: "Reference docs",
      definition: "File එකෙන් render කරපු, හැම operation, parameter, response එකක්ම තියෙන docs.",
    },
    "code-generation": {
      term: "Code generation",
      definition: "Description එකෙන් types හරි client code හරි automatic ලියන එක.",
    },
    "typed-client": {
      term: "Typed client",
      definition: "Description එකේ types එක්ක compiler එක check කරන API calls.",
    },
    "mock-server": {
      term: "Mock server",
      definition: "Description එකේ examples හරි schemas හරි වලින් උත්තර දෙන ආදේශක API එකක්.",
    },
    example: {
      term: "Example",
      definition: "Description එකේ තියෙන sample value එකක්, docs සහ mocks පාවිච්චි කරනවා.",
    },
    "request-validation": {
      term: "Request validation",
      definition: "Service එක run වෙන්න කලින් request එකක් description එකත් එක්ක check කරන එක.",
    },
    "design-first": {
      term: "Design-first",
      definition: "Code එකට කලින් description එක ලියලා review කරන එක.",
    },
    "code-first": {
      term: "Code-first",
      definition: "මුලින් code එක ලියලා ඒකෙන් description එක generate කරන එක.",
    },
    "api-linting": {
      term: "API linting",
      definition: "Naming, error හැඩ වගේ style rules වලට description එකක් check කරන එක.",
    },
    "contract-test": {
      term: "Contract test",
      definition: "ඇත්ත API එක ඒකේ description එක කියන විදිහට උත්තර දෙනවද check කරන test එකක්.",
    },
    "breaking-change-check": {
      term: "Breaking-change check",
      definition: "Clients කඩන වෙනස්කම් හොයන්න description එකක versions දෙකක් සසඳන එක.",
    },
  },
};
