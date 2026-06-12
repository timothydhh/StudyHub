/* Subject: Software Engineering */
StudyHub.add({
  id: "softeng",
  title: "Software Engineering",
  code: "COMP6100001",
  icon: "🛠️",
  color: "#0ea5a4",
  tagline: "SCM, version control, security, reliability, testing, TDD, maintenance, process, metrics, DevOps & ethics.",
  intro: "Sessions 15-26. The back half of the SE course: configuration & version control, secure development, reliability/fault tolerance, the testing stack (fundamentals → TDD), maintenance & technical debt, process improvement (CMM), metrics, DevOps, ethics/legal, and emerging trends.",
  examInfo: "12 topics",
  blueprint: [
    { area: "Config, version control & secure dev (S15-17)", weight: "25%" },
    { area: "Reliability & testing (S18-20)", weight: "30%" },
    { area: "Maintenance, process & metrics (S21-23)", weight: "25%" },
    { area: "DevOps, ethics & trends (S24-26)", weight: "20%" }
  ],
  topics: [
    {
      id: "scm",
      title: "Software Configuration Management",
      summary: "SCIs, baselines, versions, change control, the CCB, and SCM activities across the SDLC.",
      body:
`:::exam Exam focus
Define SCM, know the four core **activities**, and explain **baselines** and the **Change Control Board**.
:::

## What SCM is

**Software Configuration Management** is the discipline of **identifying, organising and controlling changes** to software artefacts throughout the lifecycle, so a project stays consistent and traceable as it evolves.

- **Software Configuration Item (SCI)** — any artefact under control: code, docs, designs, test plans, build scripts.
- **Baseline** — a formally reviewed, agreed snapshot of SCIs that serves as a stable basis for further work; changes after a baseline go through formal change control.
- **Version** — an identified instance of an SCI as it changes over time.

## The four SCM activities

1. **Configuration identification** — define which artefacts are SCIs and label them.
2. **Configuration control (change control)** — manage changes via requests, evaluation, approval.
3. **Configuration status accounting** — record and report the state/history of SCIs.
4. **Configuration audits & reviews** — verify the configuration matches its records and requirements.

## Change Control Board (CCB)

The **CCB** reviews change requests and decides approve/reject based on impact, cost and risk. SCM is integrated into the **SDLC** and supported by **build management**, **release management**, and **issue/defect tracking** tools.`,
      flashcards: [
        { q: "What is Software Configuration Management?", a: "The discipline of identifying, organising and controlling changes to software artefacts throughout the lifecycle to keep the project consistent and traceable." },
        { q: "What is a baseline in SCM?", a: "A formally reviewed, agreed snapshot of configuration items; after it, changes go through formal change control." },
        { q: "Name the four core SCM activities.", a: "Configuration identification, configuration control, status accounting, and audits/reviews." },
        { q: "What does a Change Control Board do?", a: "Reviews change requests and approves/rejects them based on impact, cost and risk." },
        { q: "What is a Software Configuration Item (SCI)?", a: "Any controlled artefact — code, documents, designs, test plans, build scripts." }
      ],
      quiz: [
        { q: "A formally agreed snapshot of artefacts that anchors further work is a:", options: ["Branch", "Baseline", "Patch", "Sprint"], answer: 1, explain: "A baseline is the controlled reference snapshot." },
        { q: "Approving or rejecting change requests is the job of the:", options: ["CCB", "QA team", "End users", "Compiler"], answer: 0, explain: "The Change Control Board governs changes." },
        { q: "Which is NOT a core SCM activity?", options: ["Configuration identification", "Status accounting", "Configuration audits", "Pair programming"], answer: 3, explain: "Pair programming is a development practice, not an SCM activity." }
      ]
    },
    {
      id: "vcs",
      title: "Version Control & Dependency Management",
      summary: "Centralized vs distributed VCS, Git fundamentals & workflows, and dependency risks (the left-pad lesson).",
      body:
`:::exam Exam focus
**CVCS vs DVCS**, Git basics (repo/commit/branch/merge), the **workflows**, and why **dependency management** matters (left-pad).
:::

## Why version control

A **Version Control System (VCS)** tracks changes to files over time, enabling collaboration, history, and rollback.

- **Centralized (CVCS)** — one central server holds the repository (e.g. SVN). Simple, but a single point of failure and needs connectivity.
- **Distributed (DVCS)** — every clone is a full repository with history (e.g. **Git**). Works offline, resilient, supports flexible workflows.

## Git fundamentals

- **Repository** — the project + its full history.
- **Commit** — a snapshot of changes with a message and ID.
- **Branch** — an independent line of development.
- **Merge** — combine branches; **rebase** rewrites history onto a new base for a linear log.

## Collaborative workflows

- **Forking workflow** — contributors work in their own server-side fork (common in open source).
- **Feature-branch workflow** — each feature on its own branch, merged via pull request.
- **Gitflow** — structured branches: main, develop, feature, release, hotfix.

## Dependency management — the left-pad lesson

In **March 2016**, the author un-published the tiny **left-pad** npm package; thousands of projects (and big build systems) **broke instantly** because they depended on it transitively. Lessons: pin/lock versions, vet dependencies, prefer fewer/well-maintained packages, and understand your **transitive dependency** tree.`,
      flashcards: [
        { q: "Centralized vs distributed VCS?", a: "CVCS (e.g. SVN): one central repo, single point of failure, needs connectivity. DVCS (e.g. Git): every clone has full history, works offline, more resilient." },
        { q: "Define commit, branch and merge in Git.", a: "Commit = a snapshot of changes with an ID/message; branch = an independent line of development; merge = combining branches." },
        { q: "Merge vs rebase?", a: "Merge combines branches preserving history (creating a merge commit); rebase rewrites commits onto a new base for a linear history." },
        { q: "What lesson does the left-pad incident teach?", a: "Tiny transitive dependencies can break many projects; pin/lock versions, vet dependencies, and understand your dependency tree." },
        { q: "Name three Git collaboration workflows.", a: "Forking workflow, feature-branch workflow, and Gitflow." }
      ],
      quiz: [
        { q: "Git is an example of a:", options: ["Centralized VCS", "Distributed VCS", "Build tool", "Issue tracker"], answer: 1, explain: "Every Git clone holds the full repository — distributed." },
        { q: "Rebasing is used to:", options: ["Delete history", "Produce a linear history by replaying commits onto a new base", "Encrypt commits", "Fork a repo"], answer: 1, explain: "Rebase replays commits to give a clean, linear log." },
        { q: "The left-pad incident highlighted risks in:", options: ["Compilers", "Transitive dependency management", "Encryption", "UI design"], answer: 1, explain: "Removing a tiny dependency cascaded failures across many projects." }
      ]
    },
    {
      id: "secure-dev",
      title: "Secure Software Development",
      summary: "Secure SDLC, common attacks, the CIA triad, crypto basics (hashing, symmetric, asymmetric, CA), and security testing.",
      body:
`:::exam Exam focus
The **CIA triad** ("big three"), the crypto categories (**hashing vs symmetric vs asymmetric**, CAs), common attacks, and **security testing** types.
:::

## Secure SDLC

Security must be built in at **every SDLC stage** (requirements → design → implementation → testing → deployment → maintenance), not bolted on. Attacks are **expensive** (breaches cost money and reputation), so "shift left".

## Common attacks

- **Person-in-the-middle (MITM)** — intercepting/altering traffic between parties.
- **Sniffing/eavesdropping** — capturing traffic.
- **Spoofing** — impersonating a trusted entity/address.
- Plus injection (SQLi), XSS, broken authentication.

## The CIA triad ("big three")

- **Confidentiality** — only authorised parties can read data.
- **Integrity** — data isn't altered undetectably.
- **Availability** — systems/data are accessible when needed.

## Cryptography essentials

- **Hashing (message digests)** — one-way; verifies integrity (you can't reverse it). e.g. SHA-256.
- **Symmetric (secret-key)** — one shared key encrypts & decrypts; fast, but key distribution is hard.
- **Asymmetric (public-key)** — a public/private key pair; encrypt with public, decrypt with private (and sign with private, verify with public).
- **Certificate Authority (CA)** — a trusted third party that issues certificates binding identities to public keys.

## Security testing

Types include **SAST** (static analysis), **DAST** (dynamic), **penetration testing**, and **fuzz testing** (feeding malformed/random input to find crashes/vulnerabilities). Follow **secure-coding best practices** and coding standards (validate input, least privilege, fail securely).`,
      flashcards: [
        { q: "What is the CIA triad?", a: "Confidentiality (only authorised read), Integrity (no undetected alteration), Availability (accessible when needed)." },
        { q: "Hashing vs symmetric vs asymmetric crypto?", a: "Hashing = one-way digest for integrity. Symmetric = one shared key, fast, hard key distribution. Asymmetric = public/private key pair for encryption and signatures." },
        { q: "What does a Certificate Authority do?", a: "Acts as a trusted third party that issues certificates binding an identity to a public key." },
        { q: "What is fuzz testing?", a: "Feeding malformed or random input to a program to discover crashes and security vulnerabilities." },
        { q: "Why integrate security throughout the SDLC?", a: "Bolting it on late is costly and ineffective; building it into every stage ('shift left') prevents expensive breaches." }
      ],
      quiz: [
        { q: "Encrypting with a recipient's public key and decrypting with their private key is:", options: ["Hashing", "Symmetric crypto", "Asymmetric (public-key) crypto", "Steganography"], answer: 2, explain: "Public-key crypto uses a key pair." },
        { q: "Which property ensures data hasn't been altered undetectably?", options: ["Confidentiality", "Integrity", "Availability", "Anonymity"], answer: 1, explain: "Integrity is about detecting unauthorised modification." },
        { q: "Feeding random/malformed input to find vulnerabilities is:", options: ["Unit testing", "Fuzz testing", "Regression testing", "Smoke testing"], answer: 1, explain: "Fuzzing probes for crashes and security holes via bad input." }
      ]
    },
    {
      id: "reliability",
      title: "Reliability Engineering & Fault Tolerance",
      summary: "Reliability metrics (MTBF/MTTR), redundancy, graceful degradation, recovery, and chaos engineering.",
      body:
`:::exam Exam focus
Reliability **metrics** (MTBF, MTTR, availability), the **fault-tolerance techniques**, and **chaos engineering / game days** (Chaos Monkey).
:::

## Reliability definitions & metrics

**Software reliability** = the probability of failure-free operation for a specified time in a specified environment. Key metrics:

- **MTBF** — Mean Time Between Failures.
- **MTTR** — Mean Time To Repair/Recover.
- **MTTF** — Mean Time To Failure.
- **Availability** = MTBF / (MTBF + MTTR) — the fraction of time the system is usable.

## Fault-tolerance techniques

- **Redundancy** — duplicate components (hardware/software/data) so a backup takes over.
- **Graceful degradation** — keep core functions working at reduced capability when parts fail.
- **Recovery mechanisms** — checkpoint/rollback, retries, failover.

## Designing for reliability

Principles: avoid single points of failure, isolate failures (bulkheads), use **reliability patterns** (retry, **circuit breaker**, timeout, failover, replication).

## Practices: chaos engineering

- **Game days** — planned exercises that inject failures to test resilience (used by Amazon, Google).
- **Chaos Monkey / Simian Army** (Netflix) — randomly kills production instances to force teams to build for failure.
- Real example: the **Disney+ launch** overload showed why load/chaos testing matters.`,
      flashcards: [
        { q: "Define software reliability.", a: "The probability of failure-free operation for a specified time in a specified environment." },
        { q: "What is the availability formula?", a: "Availability = MTBF / (MTBF + MTTR)." },
        { q: "MTBF vs MTTR?", a: "MTBF = mean time between failures; MTTR = mean time to repair/recover." },
        { q: "Name three fault-tolerance techniques.", a: "Redundancy, graceful degradation, and recovery mechanisms (checkpoint/rollback, retry, failover)." },
        { q: "What is Chaos Monkey / a game day?", a: "Deliberately injecting failures (e.g. killing production instances) to verify resilience and force fault-tolerant design." },
        { q: "Name two reliability patterns.", a: "Circuit breaker and retry (also timeout, failover, replication, bulkhead)." }
      ],
      quiz: [
        { q: "Availability is calculated as:", options: ["MTTR / MTBF", "MTBF / (MTBF + MTTR)", "MTBF × MTTR", "1 / MTTF"], answer: 1, explain: "Availability = uptime fraction = MTBF / (MTBF + MTTR)." },
        { q: "Keeping core features working at reduced capability during failures is:", options: ["Redundancy", "Graceful degradation", "Replication", "Sharding"], answer: 1, explain: "Graceful degradation maintains essential function under partial failure." },
        { q: "Randomly terminating production instances to test resilience is:", options: ["Unit testing", "Chaos engineering (Chaos Monkey)", "Static analysis", "Load balancing"], answer: 1, explain: "Chaos Monkey injects failures to force fault tolerance." }
      ]
    },
    {
      id: "testing",
      title: "Fundamentals of Software Testing",
      summary: "Quality, the 7 testing principles, levels (unit→acceptance), types, and black/white/grey-box techniques.",
      body:
`:::exam Exam focus
The **testing principles**, the **levels** (unit, integration, system, acceptance), the **types**, and **black- vs white- vs grey-box** techniques.
:::

## Quality & testing

**Internal quality** = how well the code is built (maintainability); **external quality** = how it behaves for users (correctness, performance). **Testing** finds defects to raise confidence — it shows the **presence** of defects, never their absence.

## Seven testing principles (ISTQB)

1. Testing shows the **presence of defects**, not their absence.
2. **Exhaustive testing is impossible** — prioritise.
3. **Early testing** saves time and money (shift left).
4. **Defect clustering** — most defects sit in a few modules.
5. **Pesticide paradox** — repeating the same tests stops finding new bugs; vary them.
6. Testing is **context-dependent**.
7. **Absence-of-errors fallacy** — a bug-free product that doesn't meet user needs is still a failure.

## Levels of testing

- **Unit** — individual components/functions in isolation.
- **Integration** — interactions between components.
- **System** — the complete integrated system against requirements.
- **Acceptance** — validation by the customer/user (meets needs / contractual criteria).

## Types & techniques

**Types:** functional, non-functional, **regression** (re-test after changes), performance, usability.

**Techniques:**

- **Black-box** — test against specifications without seeing code (e.g. equivalence partitioning, boundary-value analysis).
- **White-box** — test using internal structure (e.g. statement/branch coverage).
- **Grey-box** — a mix; some internal knowledge.`,
      flashcards: [
        { q: "What does testing prove about defects?", a: "It can show the presence of defects but never prove their absence." },
        { q: "Name the four levels of testing in order.", a: "Unit → Integration → System → Acceptance." },
        { q: "Black-box vs white-box vs grey-box testing?", a: "Black-box: against specs, no code view. White-box: uses internal structure/coverage. Grey-box: partial internal knowledge." },
        { q: "What is the pesticide paradox?", a: "Repeating the same tests stops finding new defects; you must revise/vary tests over time." },
        { q: "What is regression testing?", a: "Re-running existing tests after changes to ensure new code hasn't broken previously working functionality." },
        { q: "What is defect clustering?", a: "The principle that most defects are concentrated in a small number of modules." }
      ],
      quiz: [
        { q: "Testing individual functions in isolation is:", options: ["Integration testing", "Unit testing", "System testing", "Acceptance testing"], answer: 1, explain: "Unit testing targets individual components." },
        { q: "Testing against specifications without viewing the code is:", options: ["White-box", "Black-box", "Grey-box", "Glass-box"], answer: 1, explain: "Black-box testing ignores internal structure." },
        { q: "Re-testing after a change to catch newly introduced breakage is:", options: ["Smoke testing", "Regression testing", "Fuzz testing", "Load testing"], answer: 1, explain: "Regression testing guards against new defects from changes." },
        { q: "'A bug-free product that doesn't meet user needs is still a failure' is the:", options: ["Pesticide paradox", "Absence-of-errors fallacy", "Defect clustering", "Exhaustive testing rule"], answer: 1, explain: "That's the absence-of-errors fallacy." }
      ]
    },
    {
      id: "tdd",
      title: "Automated Testing & TDD",
      summary: "Test automation benefits/challenges, frameworks, the Red-Green-Refactor cycle, and CI integration.",
      body:
`:::exam Exam focus
The **TDD Red-Green-Refactor** cycle and its principles, plus the **benefits/challenges** of automation and **CI**.
:::

## Automated testing

Automated tests run without manual effort, giving **fast feedback** and enabling frequent change.

- **Benefits:** speed, repeatability, regression safety, supports CI/CD, frees humans for exploratory testing.
- **Challenges:** upfront cost, maintenance of brittle tests, flaky tests, false confidence if poorly written.
- **Types:** unit, integration, end-to-end (the **test pyramid**: many unit, fewer integration, fewest E2E).

A **test automation framework** provides structure, reusable utilities and reporting (e.g. JUnit, pytest, Selenium).

## Test-Driven Development (TDD)

**TDD** writes the test **before** the code. The cycle:

1. **Red** — write a failing test for the next small behaviour.
2. **Green** — write the **minimum** code to make it pass.
3. **Refactor** — clean up the code while keeping tests green.

**Key principles:** write only enough code to pass; keep steps tiny; refactor continuously; tests act as living **documentation** and a safety net. TDD pairs naturally with **Continuous Integration** — every commit runs the automated test suite.

## Best practices

Use descriptive test names, keep tests independent and fast, organise them logically; but **be careful** not to over-test trivial code or couple tests to implementation details.`,
      flashcards: [
        { q: "Describe the TDD cycle.", a: "Red (write a failing test) → Green (write minimum code to pass) → Refactor (clean up while keeping tests green); repeat in tiny steps." },
        { q: "In TDD, how much production code do you write per step?", a: "Only the minimum needed to make the current failing test pass." },
        { q: "Two benefits and two challenges of test automation?", a: "Benefits: fast repeatable feedback, regression safety. Challenges: upfront cost and maintenance of brittle/flaky tests." },
        { q: "What is the test pyramid?", a: "Many fast unit tests, fewer integration tests, fewest slow end-to-end tests." },
        { q: "How does TDD relate to CI?", a: "TDD's automated tests run on every commit in Continuous Integration, catching regressions immediately." }
      ],
      quiz: [
        { q: "The correct order of the TDD cycle is:", options: ["Green-Red-Refactor", "Red-Green-Refactor", "Refactor-Red-Green", "Red-Refactor-Green"], answer: 1, explain: "Write a failing test (Red), make it pass (Green), then Refactor." },
        { q: "The test pyramid recommends the MOST tests at which level?", options: ["End-to-end", "Integration", "Unit", "Manual"], answer: 2, explain: "Most tests should be fast unit tests at the base." },
        { q: "In the Green step you write:", options: ["All future features", "The minimum code to pass the test", "Only documentation", "A new failing test"], answer: 1, explain: "Just enough code to turn the test green." }
      ]
    },
    {
      id: "maintenance",
      title: "Maintenance, Legacy Systems & Technical Debt",
      summary: "Deployment strategies, the four maintenance types, challenges of legacy code, and managing technical debt.",
      body:
`:::exam Exam focus
The **four maintenance types**, **deployment strategies**, and **technical debt** (what it is, how it accrues, how to manage it).
:::

## Deployment → maintenance

Once deployed, software enters the longest phase: **maintenance** (often the majority of total cost). Deployment strategies (blue-green, canary, rolling) and decisions made at deploy time affect how maintainable the system is.

## The four types of maintenance

- **Corrective** — fixing defects/bugs found in operation.
- **Adaptive** — adjusting to a changed environment (new OS, hardware, regulations).
- **Perfective** — improving performance or adding enhancements requested by users.
- **Preventive** — restructuring/refactoring to prevent future problems (improve maintainability).

## Maintainability & supportability

**Maintainable** software is easy to understand, change and test. **Supportability** is the ease of keeping it running in production (logging, monitoring, docs).

## Legacy systems & technical debt

You'll **never fully understand the entire system**, especially a large legacy "big pile of code". Approach: focus on the part you must change, write tests around it (characterization tests), and improve incrementally.

**Technical debt** is the implied future cost of choosing a quick/easy solution now over a better one. Like financial debt it accrues **interest** (slower future work). Manage it by tracking it, paying it down via **refactoring**, and avoiding new debt where it matters most. Metrics (defect rates, change effort) reveal maintenance health, but "reality begins when you face the code you must change."`,
      flashcards: [
        { q: "Name the four types of software maintenance.", a: "Corrective (fix bugs), Adaptive (to a changed environment), Perfective (enhancements/performance), Preventive (refactor to avoid future problems)." },
        { q: "What is technical debt?", a: "The implied future cost of choosing a quick solution now over a better one; it accrues 'interest' as slower, harder future changes." },
        { q: "How do you manage technical debt?", a: "Track it, pay it down via refactoring, and avoid accruing new debt in critical areas." },
        { q: "Maintainability vs supportability?", a: "Maintainability = ease of understanding/changing/testing the code. Supportability = ease of keeping it running in production (logging, monitoring, docs)." },
        { q: "How do you tackle a large legacy codebase?", a: "Accept you can't understand it all; focus on the part you must change, add characterization tests, and improve incrementally." }
      ],
      quiz: [
        { q: "Fixing a defect reported in production is which maintenance type?", options: ["Adaptive", "Corrective", "Perfective", "Preventive"], answer: 1, explain: "Corrective maintenance fixes defects." },
        { q: "Refactoring to make future change safer is:", options: ["Corrective", "Adaptive", "Preventive", "Emergency"], answer: 2, explain: "Preventive maintenance improves maintainability proactively." },
        { q: "Technical debt is best described as:", options: ["A licensing fee", "Future cost of quick-and-dirty choices", "A type of test", "A deployment tool"], answer: 1, explain: "It's the future cost/interest of shortcuts taken now." }
      ]
    },
    {
      id: "process-improvement",
      title: "Software Process Improvement (CMM)",
      summary: "SPI overview, the CMM maturity levels, other models (SPICE, Six Sigma) and improvement strategies.",
      body:
`:::exam Exam focus
The **five CMM maturity levels** in order are almost guaranteed. Know the SPI strategies and other models.
:::

## What SPI is

**Software Process Improvement** systematically enhances an organisation's development processes to raise quality, predictability and efficiency.

## Capability Maturity Model (CMM) — five levels

1. **Initial** — ad-hoc, chaotic; success depends on individuals.
2. **Repeatable (Managed)** — basic project management; processes repeatable on similar projects.
3. **Defined** — processes documented and standardised across the organisation.
4. **Quantitatively Managed** — processes measured and controlled with metrics.
5. **Optimizing** — continuous process improvement via feedback and innovation.

**Benefits:** predictability, quality, benchmarking. **Criticisms:** can be bureaucratic, costly, and may favour process over people/agility.

## Other models & strategies

- **ISO/IEC 15504 (SPICE)** — process-assessment standard.
- **Six Sigma** — data-driven defect reduction (DMAIC).

**Improvement strategies:** process **assessment**, process **modelling/analysis**, **change management**, and **continuous improvement**. Measure success with **KPIs**, metrics and **benchmarking**.`,
      flashcards: [
        { q: "List the five CMM maturity levels in order.", a: "1) Initial, 2) Repeatable/Managed, 3) Defined, 4) Quantitatively Managed, 5) Optimizing." },
        { q: "What characterises CMM Level 1 (Initial)?", a: "Ad-hoc, chaotic processes; success depends on individual heroics." },
        { q: "What happens at CMM Level 5 (Optimizing)?", a: "Continuous process improvement driven by quantitative feedback and innovation." },
        { q: "Name two SPI models other than CMM.", a: "ISO/IEC 15504 (SPICE) and Six Sigma (DMAIC)." },
        { q: "Common criticism of CMM?", a: "It can be bureaucratic, costly, and over-emphasise process at the expense of people and agility." }
      ],
      quiz: [
        { q: "Which CMM level has documented, standardised organisation-wide processes?", options: ["Initial", "Repeatable", "Defined", "Optimizing"], answer: 2, explain: "Level 3 (Defined) standardises processes across the organisation." },
        { q: "The highest CMM level is:", options: ["Quantitatively Managed", "Optimizing", "Defined", "Repeatable"], answer: 1, explain: "Level 5, Optimizing, focuses on continuous improvement." },
        { q: "Six Sigma is primarily a:", options: ["Version control system", "Data-driven defect-reduction method", "Testing framework", "Cloud service"], answer: 1, explain: "Six Sigma reduces defects using data (DMAIC)." }
      ]
    },
    {
      id: "metrics",
      title: "Metrics & Measurement",
      summary: "What measurement is, code complexity metrics (LOC, Halstead, cyclomatic), scales, and measurement pitfalls.",
      body:
`:::exam Exam focus
**Cyclomatic complexity**, the idea of measurement scales, and pitfalls (**McNamara fallacy**). "If you cannot measure it, you cannot improve it."
:::

## What measurement is

**Measurement** is the objective assignment of numbers to attributes of objects/events according to a rule, to describe them. A **software quality metric** (IEEE 1061) maps software data to a number reflecting a quality attribute. We care about qualities of the **software**, the **process**, and the **people**.

## Measurement scales

- **Nominal** — categories/labels (no order).
- **Ordinal** — ranked order (no fixed interval).
- **Interval** — ordered with equal intervals, no true zero.
- **Ratio** — equal intervals with a true zero (e.g. LOC, time).

## Source-code metrics

- **Lines of Code (LOC)** — simple size proxy, easily gamed.
- **Halstead software science** — derives volume, difficulty, effort from operators/operands; **Halstead Volume** estimates program size.
- **Cyclomatic complexity (McCabe)** — counts **independent paths** through code; **V(G) = E − N + 2P** (edges, nodes, connected components). Higher = harder to test/maintain; often a threshold (~10) flags risky modules.
- **Object-oriented metrics** — e.g. coupling, cohesion, depth of inheritance.

## Pitfalls

- **McNamara fallacy** — measuring only what's easily measured and ignoring the rest, then deciding it's the only thing that matters.
- Make the important measurable: "measure what is measurable, and make measurable what is not."`,
      flashcards: [
        { q: "What is cyclomatic complexity and its formula?", a: "A count of independent paths through code: V(G) = E − N + 2P (edges, nodes, connected components). Higher = harder to test/maintain." },
        { q: "Name the four measurement scales.", a: "Nominal, ordinal, interval, ratio." },
        { q: "What is the McNamara fallacy?", a: "Measuring only what's easy to measure and then treating that as all that matters, ignoring the unmeasured." },
        { q: "What does Halstead's software science estimate?", a: "Program volume, difficulty and effort from counts of operators and operands." },
        { q: "Why is Lines of Code a weak metric?", a: "It's a crude size proxy that's easily gamed and doesn't capture quality or complexity." }
      ],
      quiz: [
        { q: "Cyclomatic complexity measures:", options: ["Lines of code", "Number of independent paths through the code", "Memory usage", "Number of developers"], answer: 1, explain: "It counts linearly independent execution paths." },
        { q: "A scale with a true zero and equal intervals is:", options: ["Nominal", "Ordinal", "Interval", "Ratio"], answer: 3, explain: "Ratio scales have a true zero (e.g. time, LOC)." },
        { q: "Ignoring what's hard to measure and over-trusting easy numbers is the:", options: ["Pesticide paradox", "McNamara fallacy", "Brooks's law", "Pareto principle"], answer: 1, explain: "That's the McNamara fallacy." }
      ]
    },
    {
      id: "devops",
      title: "DevOps Culture & Toolchains",
      summary: "DevOps goals, the cultural shift, CI/CD/continuous deployment, and toolchain components (Docker, K8s, IaC).",
      body:
`:::exam Exam focus
The **CI vs CD vs continuous deployment** distinction, DevOps culture, and toolchain components (containers, orchestration, **IaC**).
:::

## What DevOps is

**DevOps** unites **Development** and **Operations** to deliver software faster and more reliably through collaboration, automation and shared responsibility. Goals: shorter lead time, higher deployment frequency, lower change-failure rate, faster recovery.

## Cultural shift

From siloed Dev vs Ops ("throw it over the wall") to **shared ownership**, blameless culture, feedback loops, and "you build it, you run it."

## Core principles

- **Automation** — automate build, test, deploy, infra.
- **Continuous Integration (CI)** — merge & automatically test code frequently.
- **Continuous Delivery (CD)** — keep code **always releasable**; deployment is a manual button press.
- **Continuous Deployment** — every passing change auto-deploys to production (no manual gate).

## Toolchain components

| Stage | Example tools |
|---|---|
| CI | Jenkins, Travis CI, GitHub Actions |
| CD / deployment | Spinnaker, GoCD |
| Containerization | **Docker** |
| Orchestration | **Kubernetes** |
| Infrastructure as Code (IaC) | Terraform, Ansible |

**IaC** manages infrastructure through versioned code, making environments reproducible. **Challenges:** cultural resistance, tooling complexity, skills — solved with training, incremental adoption and strong automation.`,
      flashcards: [
        { q: "Continuous Delivery vs Continuous Deployment?", a: "Delivery: code is always releasable, deploy is a manual decision. Deployment: every passing change auto-deploys to production with no manual gate." },
        { q: "What is Continuous Integration?", a: "Frequently merging code into a shared repo where it's automatically built and tested, catching integration issues early." },
        { q: "What is the DevOps cultural shift?", a: "From siloed Dev vs Ops to shared ownership, collaboration, blameless culture, and 'you build it, you run it'." },
        { q: "Docker vs Kubernetes?", a: "Docker packages apps into containers; Kubernetes orchestrates (schedules, scales, heals) many containers across machines." },
        { q: "What is Infrastructure as Code (IaC)?", a: "Managing infrastructure through versioned, declarative code so environments are reproducible (e.g. Terraform, Ansible)." }
      ],
      quiz: [
        { q: "Every passing change automatically going to production is:", options: ["Continuous Integration", "Continuous Delivery", "Continuous Deployment", "Manual release"], answer: 2, explain: "Continuous Deployment removes the manual release gate." },
        { q: "Kubernetes is primarily for:", options: ["Writing tests", "Container orchestration", "Source control", "Encryption"], answer: 1, explain: "K8s schedules, scales and heals containerised workloads." },
        { q: "Managing servers via versioned declarative files is:", options: ["IaC", "TDD", "SCM audit", "Fuzzing"], answer: 0, explain: "Infrastructure as Code defines infra in versioned code." }
      ]
    },
    {
      id: "ethics-trends",
      title: "Legal, Ethics & Emerging Trends",
      summary: "IP, licensing, privacy law (GDPR/CCPA), professional ethics & codes, plus serverless, AI/ML and blockchain trends.",
      body:
`:::exam Exam focus
**IP types**, **GDPR/CCPA**, the **ACM code of ethics** & cases (Therac-25, Cambridge Analytica), and emerging trends (serverless/FaaS, AI/ML, blockchain).
:::

## Legal aspects

- **Intellectual property:** **copyright** (expression), **patent** (inventions), **trademark** (brand identifiers).
- **Software licenses:** proprietary, permissive open source (MIT/Apache), copyleft (GPL).
- **Privacy laws:** **GDPR** (EU) and **CCPA** (California) — consent, data subject rights, breach notification.
- **Compliance/regulatory standards** apply by domain (e.g. health, finance).

## Professional ethics

Software affects **human flourishing**, so engineers carry responsibility. Landmark cases:

- **Therac-25** — a radiation machine whose software defects killed patients; a classic safety/ethics failure.
- **Cambridge Analytica** — misuse of personal data; a privacy/social-impact case.

The **ACM/IEEE Code of Ethics** sets responsibilities to the **public**, client/employer, product, judgement, profession, colleagues and self — with the public interest paramount.

## Emerging trends

- **Cloud & serverless / FaaS** — run functions without managing servers; pay per execution.
- **AI/ML in development** — code assistants, test generation, defect prediction; tools/frameworks like TensorFlow, PyTorch.
- **Blockchain** — decentralised, tamper-evident ledgers for trust without a central authority.
- Plus managing **complexity**, **open-world/ubiquitous** software, and **open source** collaboration.`,
      flashcards: [
        { q: "Copyright vs patent vs trademark?", a: "Copyright protects creative expression; patent protects inventions; trademark protects brand identifiers (names/logos)." },
        { q: "What are GDPR and CCPA?", a: "Privacy/data-protection laws (EU and California) covering consent, data-subject rights and breach notification." },
        { q: "Why is the Therac-25 case important in SE ethics?", a: "Software defects in a radiation therapy machine caused patient deaths — a landmark safety and professional-responsibility failure." },
        { q: "What does the ACM Code of Ethics prioritise?", a: "The public interest first, alongside duties to client/employer, product, judgement, profession, colleagues and self." },
        { q: "What is serverless / FaaS?", a: "Running code as functions without managing servers, billed per execution (e.g. AWS Lambda)." }
      ],
      quiz: [
        { q: "A brand name or logo is protected by:", options: ["Copyright", "Patent", "Trademark", "GDPR"], answer: 2, explain: "Trademarks protect brand identifiers." },
        { q: "The Therac-25 case is primarily about:", options: ["Open source licensing", "Software safety and professional ethics", "Cloud pricing", "Version control"], answer: 1, explain: "It's the classic software-safety ethics failure (radiation overdoses)." },
        { q: "Running functions without managing servers, paying per execution, is:", options: ["IaaS", "Serverless / FaaS", "On-premises", "Monolith"], answer: 1, explain: "Function-as-a-Service is the serverless model." }
      ]
    }
  ]
});
