/* Subject: Introduction to Cloud Infrastructure */
StudyHub.add({
  id: "cloud",
  title: "Intro to Cloud Infrastructure",
  code: "COMP6825001",
  icon: "☁️",
  color: "#2f7fef",
  tagline: "Security, scheduling, logical clocks, big data & streaming — plus the full VlogVerse exam worked out.",
  intro: "Based on Marinescu, Cloud Computing: Theory and Practice (3rd ed.). The final closely mirrors the VlogVerse scenario quiz — security & privacy, scheduling/balancing/logical clocks, and the big-data lifecycle. Worked model answers are in the last topic.",
  examInfo: "VlogVerse scenario",
  blueprint: [
    { area: "Part I — Security & Data Privacy (S8)", weight: "30%" },
    { area: "Part II — Scheduling, Balancing, Logical Clocks (S9/S10)", weight: "30%" },
    { area: "Part III — Big Data & Streaming (S12/S13)", weight: "40%" }
  ],
  topics: [
    /* 1 Security */
    {
      id: "security",
      title: "Cloud Security & Data Privacy (Session 8)",
      summary: "Three security risk classes, encryption (homomorphic, OPE, SSE), VM/hypervisor threats, AWS security tools.",
      body:
`:::exam Exam focus
VlogVerse Part I lives here: (1) why perimeter security fails for **data in use**, (2) **homomorphic encryption**, (3) three strategies to absorb **DDoS / availability** threats. Know the three risk classes cold.
:::

## Three classes of cloud security risk

- **Traditional security threats** — begin at the user site; the user must protect infrastructure that connects to the cloud, parts of which sit **outside the firewall**. Authentication/authorisation that works for one person doesn't scale to an enterprise. Favourite attacks: **DDoS**, phishing, **SQL injection**, cross-site scripting (XSS).
- **System availability threats** — failures, power outages, catastrophic events; **data lock-in**; phase-transition effects in complex systems; and the worry that a hosted app may not return **correct** results.
- **Third-party data control** — lack of transparency and limited user control. The provider may subcontract resources of questionable trust; **provider-insider espionage** is a real danger; contracts usually push all data-security responsibility onto the **user**.

Top threats (CSA 2016): data breaches, compromised credentials / broken authentication, hacked interfaces & APIs, exploited vulnerabilities, account hijacking, **malicious insiders**.

## Cloud data encryption

Data at rest is safe **if** strongly encrypted — but it **must be decrypted for processing**, which opens a **window of vulnerability**. Three schemes address this:

- **Homomorphic encryption** — based on a structure-preserving map (homomorphism). You can perform **arithmetic/logic operations directly on ciphertext**; decrypting the result equals doing the operation on plaintext. So data **never has to be decrypted to be processed**, closing the window of vulnerability. Perfect for letting a recommendation algorithm run over sensitive data the provider can't read.
- **Order-Preserving Encryption (OPE)** — for numeric data; maps values into a larger, sparse range while **preserving order**, so range queries work on ciphertext.
- **Searchable Symmetric Encryption (SSE)** — for an encrypted database outsourced to a cloud. The client keeps only the key, encrypts the query, and gets encrypted results. Leakage is confined to **query/access patterns**; plaintext values stay hidden.

## Virtualization & VM security

NIST splits VM threats into two groups:

- **Hypervisor-based** — resource starvation / DoS for some VMs; **VM side-channel attacks** (a rogue VM attacks neighbours under the same hypervisor due to poor isolation); buffer-overflow attacks.
- **VM-based** — deployment of **rogue/insecure VMs**; insecure or **tampered VM images** in the repository (no access control / no integrity check / no signed images).

Virtualization also creates the **rollback** vulnerability: rolling a VM back can replay old one-time passwords or reuse a "fresh" random number, and undermines MAC-address-based trust.

## AWS security tools (recognise these)

| Tool | Purpose |
|---|---|
| **CloudTrail** | Governance/audit: logs all account & API activity |
| **Inspector** | Automated vulnerability assessment of apps/EC2 |
| **WAF** | Web Application Firewall — blocks SQLi, XSS, bots |
| **Cognito** | Identity management; detects brute-force/fraud logins |
| **CloudHSM / KMS** | Hardware-backed key generation & management |
| **CloudFront + Shield + Route 53** | CDN with built-in **DDoS** protection, field-level encryption, HTTPS |

Most consequential AWS principles: fine-grained identity & continuous monitoring; **automation to reduce human config errors**; pervasive encryption (data encrypted at the physical layer before leaving facilities).

:::tip Availability / DDoS answer template
Absorb availability threats with: (1) a **CDN + edge caching** (CloudFront) to spread load, (2) **auto-scaling + elastic load balancing** to add capacity and isolate the web tier from the DB, and (3) a dedicated **DDoS-mitigation/WAF layer** (Shield + WAF) that detects and filters malicious traffic at the edge before it reaches the backend.
:::`,
      flashcards: [
        { q: "Name the three broad classes of cloud security risk.", a: "Traditional security threats, system availability threats, and third-party data control." },
        { q: "Why does encryption-at-rest leave a vulnerability window?", a: "Data must be decrypted for processing; while it's in memory as plaintext it's exposed. Perimeter controls don't protect data in use." },
        { q: "What does homomorphic encryption allow?", a: "Performing arithmetic/logic operations directly on ciphertext; decrypting the result equals operating on plaintext — data is never decrypted during processing." },
        { q: "OPE vs SSE?", a: "OPE = order-preserving encryption for numeric range queries on ciphertext. SSE = searchable symmetric encryption for querying an outsourced encrypted database, leaking only query patterns." },
        { q: "Two NIST groups of VM threats?", a: "Hypervisor-based (resource starvation/DoS, VM side-channel, buffer overflow) and VM-based (rogue/insecure VMs, tampered VM images)." },
        { q: "Three strategies to absorb DDoS/availability threats?", a: "CDN + edge caching, auto-scaling + elastic load balancing, and a DDoS-mitigation/WAF layer (e.g. Shield + WAF + CloudFront) filtering at the edge." },
        { q: "Which AWS tool is a content delivery network with DDoS protection?", a: "CloudFront (integrated with Shield, WAF, Route 53)." }
      ],
      quiz: [
        { q: "Why does traditional perimeter security fail to protect data being processed?", options: ["Firewalls are too slow", "Data must be decrypted in memory to be processed, exposing plaintext", "Encryption is illegal in the cloud", "It only protects backups"], answer: 1, explain: "Perimeter controls guard the boundary, but data in use is decrypted plaintext in memory — that's the gap homomorphic encryption closes." },
        { q: "Homomorphic encryption's key property is that it lets you:", options: ["Compress ciphertext", "Compute on ciphertext without decrypting", "Preserve numeric order", "Hash passwords"], answer: 1, explain: "Operations on ciphertext map to operations on plaintext after decryption." },
        { q: "A rogue VM attacking another VM under the same hypervisor is a:", options: ["VM-based threat", "Hypervisor-based side-channel threat", "Traditional phishing threat", "Data lock-in"], answer: 1, explain: "Side-channel attacks between co-resident VMs are hypervisor-based, caused by poor inter-VM isolation." },
        { q: "Which AWS service primarily mitigates SQL injection and XSS at the web layer?", options: ["CloudTrail", "WAF", "Cognito", "CloudHSM"], answer: 1, explain: "The Web Application Firewall blocks common web exploits like SQLi and XSS." }
      ]
    },

    /* 2 Scheduling */
    {
      id: "scheduling",
      title: "Resource Management & Scheduling (Session 9)",
      summary: "Policies vs mechanisms, scheduling algorithms, round-robin on heterogeneous farms, elasticity & energy.",
      body:
`:::exam Exam focus
VlogVerse Part II.1: why **pure round-robin fails on a heterogeneous** transcoding farm, and a better algorithm. Know the five policy classes and the scheduler goals.
:::

## Policies vs mechanisms

A **policy** is the principle guiding decisions; a **mechanism** is how it's implemented. Cloud resource-management **policies** fall into five classes:

- **Admission control** — don't accept work that violates system policy (e.g. would starve work in progress).
- **Capacity allocation** — assign resources to individual service instances.
- **Load balancing** — distribute work evenly.
- **Energy optimization** — minimise power/cost (correlated with load balancing).
- **QoS guarantees** — hardest and most critical.

Four implementation **mechanisms**: **control theory** (feedback/stability, local only), **machine learning** (no performance model needed), **utility-based** (needs a performance model + cost mapping), and **market/economic** (e.g. combinatorial auctions, no model needed).

## Scheduling algorithms

A good scheduler is **efficient, fair, and starvation-free**. Batch goals: maximise **throughput**, minimise **turnaround time**. Real-time goals: meet **deadlines**, be **predictable**. Two dimensions: **how much** resource and **when** access is granted. Schedulers can be **preemptive** or **non-preemptive**.

| Class | Algorithms |
|---|---|
| Best-effort | Round-Robin, FCFS, Shortest-Job-First (SJF), Priority |
| Real-time | Earliest Deadline First (EDF), Rate Monotonic (RMA) |
| Integrated | Resource Allocation/Dispatching (RAD), Rate-Based Earliest Deadline (RBED) |

## Why pure round-robin fails on heterogeneous nodes

**Round-robin** gives each node the next job in turn, **ignoring capacity**. On a **heterogeneous** farm (very different CPU/RAM) with heavy transcoding jobs, low-spec nodes receive the **same share** as high-spec nodes. Result: low-spec nodes hit **resource exhaustion / long queues**, while high-spec nodes sit **underutilised**. Throughput drops and some jobs starve.

**Better choices:**

- **Weighted Round-Robin** — assign each node a weight proportional to its capacity so stronger nodes get proportionally more jobs.
- **Least-Connections / Least-Loaded** — send each job to the node with the fewest active jobs or lowest current load — adapts dynamically to real-time load (ideal for variable transcoding workloads).
- **Resource-aware / capacity-based scheduling** — match each job's CPU/memory demand to nodes that can satisfy it.

## Elasticity, over-provisioning & energy

- **Elasticity** — resources are added when needed and released when not; you pay only for what you use. It relies on **over-provisioning** plus effective admission control and the assumption that not all apps spike at once.
- **Over-provisioning** — providers buy more capacity than typical load needs, so average **server utilisation is low**, which hurts energy efficiency (performance/watt).
- **Energy-proportional system** — ideally consumes **no power when idle** and scales power with load. Real servers use **>50%** of peak power even when idle, so the fix is **energy-aware load balancing + dynamic power management** (consolidate load, put idle servers to sleep). Energy-saving techniques include **replication** (sliding-window, beats LRU/MRU/LFU, ~31% power cut) and **data migration**.

:::tip Heterogeneous answer template
"Pure round-robin is capacity-blind, so it overloads weak nodes and underuses strong ones. Replace it with **weighted round-robin** (weights ∝ capacity) or a **least-loaded / resource-aware** scheduler that routes each transcoding job to the node best able to handle it, adapting to real-time load."
:::`,
      flashcards: [
        { q: "Policy vs mechanism?", a: "A policy is the principle guiding decisions; a mechanism is the implementation that enforces it." },
        { q: "The five cloud resource-management policy classes?", a: "Admission control, capacity allocation, load balancing, energy optimization, QoS guarantees." },
        { q: "Why does pure round-robin fail on a heterogeneous farm?", a: "It's capacity-blind — gives weak and strong nodes equal shares, so weak nodes exhaust/queue while strong nodes are underused." },
        { q: "Best alternatives to round-robin for heterogeneous nodes?", a: "Weighted round-robin (weights ∝ capacity), least-connections/least-loaded, or resource-aware scheduling." },
        { q: "Three goals of any good scheduler?", a: "Efficient, fair, and starvation-free. (Batch: max throughput, min turnaround. Real-time: meet deadlines, predictable.)" },
        { q: "What is an energy-proportional system?", a: "One that uses no power when idle and scales power consumption with load; real servers use >50% of peak power even idle." },
        { q: "Elasticity vs over-provisioning?", a: "Elasticity: add/release resources on demand, pay per use. Over-provisioning: keep spare capacity, causing low average utilisation and poor energy efficiency." }
      ],
      quiz: [
        { q: "Pure unweighted round-robin on heterogeneous nodes causes:", options: ["Perfectly even utilisation", "Weak nodes exhausted while strong nodes idle", "Deadlock", "Higher security"], answer: 1, explain: "Round-robin ignores capacity, overloading low-spec nodes and underusing high-spec ones." },
        { q: "Which algorithm best adapts to volatile transcoding load on mixed hardware?", options: ["FCFS", "Pure round-robin", "Least-loaded / resource-aware", "Random with no feedback"], answer: 2, explain: "Least-loaded/resource-aware routing sends jobs to the node best able to handle them right now." },
        { q: "An energy-proportional system ideally consumes:", options: ["Full power always", "No power when idle, scaling with load", "Half power always", "Power only at night"], answer: 1, explain: "Energy proportionality means power tracks load, ideally zero at idle." },
        { q: "Elasticity depends on which assumption?", options: ["All apps spike simultaneously", "Unlimited budget", "Not all applications spike at the same time", "No admission control"], answer: 2, explain: "It assumes the chance of all apps spiking together is very low, plus over-provisioning and admission control." }
      ]
    },

    /* 3 Concurrency / logical clocks / load balancing */
    {
      id: "logical-clocks",
      title: "Logical Clocks & Load Balancing (Session 10)",
      summary: "Why physical clocks can't order distributed events, Lamport timestamps, causal delivery, balls-and-bins.",
      body:
`:::exam Exam focus
VlogVerse Part II.2: why you **can't trust physical clocks** across regions, and how **Lamport logical clocks** order events without synchronised time. Also: load balancing & the **power of two choices**.
:::

## Why physical clocks fail for ordering

Processes on **distant systems** have physical clocks that **cannot be perfectly synchronised** (communication latency, clock drift). Worse, messages travel different paths at different speeds, so they can be **delivered in a different order than sent**. Therefore a single, fair, absolute chronological order of events across regions is **not feasible** from hardware clocks. For VlogVerse, comments and gifts hitting different regional gateways can't be ordered by wall-clock time.

## Lamport logical clocks

A **logical clock (LC)** assigns each event a positive integer so the **clock condition** holds (if event a *happens-before* b, then LC(a) < LC(b)). The rules:

- Each process **increments** its counter before each local event.
- A sender **timestamps** each message with its clock: TS(m) = LC(send(m)).
- On receipt, the receiver sets its clock to **max(local, TS(m)) + 1**.

This yields a consistent ordering of **causally related** events **without** any synchronised physical time. (Concurrent, unrelated events may tie — broken arbitrarily.)

## Message delivery rules

The channel makes **no ordering guarantees** — a real network can reorder. **Receiving** a message and **delivering** it are distinct events (delivery can be delayed to enforce an order).

- **FIFO delivery** — messages from one sender are delivered in send order.
- **Causal delivery** — extends FIFO to multiple senders: if send(m) → send(m′), then m is delivered before m′ everywhere. With ≥3 processes, delivery can be FIFO yet **violate causal order**.

## Load balancing & the balls-and-bins model

Load balancing distributes **N objects to P places** (or **m balls into n bins**). Key results:

- **Random placement** (one random bin per ball) gives roughly even load if there are enough tasks with a narrow execution-time spread.
- **Power of two choices** — pick **two** bins at random, place the ball in the **less full** one. This gives an **exponential improvement** in the maximum load (max load ≈ log log n / log 2). Extending to **d** choices improves it further.
- Applies to **hashing**: using two hash functions and storing in the shorter chain cuts the longest-chain (worst lookup) time to **O(log log n)**.

:::tip Logical-clock answer template
"Regional servers' physical clocks drift and can't be perfectly synchronised, and network paths reorder messages, so wall-clock time can't give a fair global order. A **Lamport logical clock** timestamps each event with an integer and, on message receipt, sets clock = max(local, received) + 1, preserving the **happens-before** ordering of causally related interactions without synchronised physical time."
:::`,
      flashcards: [
        { q: "Why can't physical hardware clocks order distributed events fairly?", a: "They can't be perfectly synchronised (latency, drift), and networks deliver messages out of order, so no reliable absolute global ordering exists." },
        { q: "State the Lamport clock update rule on receiving a message.", a: "Set local clock = max(local clock, message timestamp) + 1; increment before each local event; timestamp sent messages with the current clock." },
        { q: "What ordering does a Lamport clock preserve?", a: "The happens-before (causal) ordering: if a → b then LC(a) < LC(b). Concurrent events may tie." },
        { q: "FIFO vs causal delivery?", a: "FIFO: messages from one sender arrive in send order. Causal: if send(m)→send(m′) then m is delivered before m′ at all processes, even across multiple senders." },
        { q: "What is the 'power of two choices'?", a: "Pick two random bins and place the ball in the less-full one — exponentially improves max load vs a single random choice." },
        { q: "Power-of-two-choices effect on hashing?", a: "Two hash functions + store in the shorter chain reduces the longest chain (worst-case lookup) to O(log log n)." }
      ],
      quiz: [
        { q: "Across regions, why is wall-clock ordering of events unreliable?", options: ["Clocks are too fast", "Clocks can't be perfectly synchronised and messages reorder", "Servers have no clocks", "Time zones differ"], answer: 1, explain: "Latency/drift prevent perfect sync and networks reorder messages — no fair absolute order." },
        { q: "On receiving a message with timestamp 7 while its clock is 4, a Lamport process sets its clock to:", options: ["7", "8", "11", "4"], answer: 1, explain: "max(4,7)+1 = 8." },
        { q: "The power of two choices improves maximum load by:", options: ["A constant factor", "An exponential factor", "Nothing", "Making it worse"], answer: 1, explain: "Choosing the less-full of two random bins yields an exponential reduction in max load." },
        { q: "Causal delivery is an extension of:", options: ["LIFO delivery", "FIFO delivery to multiple senders", "Round-robin", "Random delivery"], answer: 1, explain: "Causal delivery generalises FIFO ordering across messages from different sources." }
      ]
    },

    /* 4 Cloud applications */
    {
      id: "cloud-apps",
      title: "Cloud Applications & Architecture (Session 11)",
      summary: "Client–server, stateless servers, REST vs SOAP/CORBA, workflow patterns, application categories.",
      body:
`:::exam Exam focus
Know **why stateless servers scale**, the REST/SOAP/CORBA comparison, the **basic workflow patterns**, and the three application categories.
:::

## Architectural styles

Cloud apps use the **client–server** paradigm, mostly **request–response** to **stateless servers**. A **stateless server** treats each request as an independent transaction — no prior connection needed. Stateless systems are **simpler, more robust, and scalable**: the client needn't track server state; a response means the server is up, otherwise resend later.

Three considerations when choosing a style: **neutrality** (works over TCP/UDP & different stacks), **extensibility** (can add functions like security), **independence** (accommodates different programming styles).

## Middleware & communication protocols

| Tech | Note |
|---|---|
| **ORB** | Object Request Broker — marshals data structures to bytes across the network and back |
| **CORBA** (1990s) | Language/architecture-neutral via **IDL**; pass objects by reference, data by value |
| **SOAP** (1998) | XML message format; over HTTP/SMTP/etc.; underlies Web Services |
| **WSDL** (2001) | XML grammar describing service endpoints (types, operations, ports, bindings) |
| **REST** | Stateless, uses **HTTP** verbs for CRUD (GET/PUT/POST/DELETE); cacheable, firewall-friendly; simpler than RPC/SOAP |

## Workflow patterns

A **workflow pattern** describes temporal relationships among tasks. Basic patterns: **Sequence**, **AND-split** (parallel start), **Synchronization** (AND-join, wait for all), **XOR-split** (decision/choose one), **XOR-join** (merge), **OR-split**, **Multiple merge**, **Discriminator**, **N-out-of-M join** (barrier), **Deferred choice**.

Cloud workflows differ from DB transactions: **best-effort** (no guaranteed success), state is hard to define (open system), tasks are **long-lived**, the process can **change** during a case, and tasks may be **reversible or irreversible** (sometimes paying a rollback penalty beats continuing on a wrong path).

## Application categories

- **Processing pipelines** — data/compute-intensive: indexing, data mining, image processing, **video transcoding**, document processing.
- **Batch processing** — periodic reports, transaction aggregation, billing/payroll, inventory, nightly builds & automated testing; often deadline-bound.
- **Web applications** — periodic/seasonal sites (events, tax season), auto-scaling day/night.

New opportunities: **MapReduce**-style parallel batch, mobile interactive apps, **mashups**, and science/engineering (eScience).`,
      flashcards: [
        { q: "Why do stateless servers scale better?", a: "Each request is independent — the server keeps no per-client state, so it's simpler, more robust, and easy to replicate/scale." },
        { q: "What does REST use for CRUD operations?", a: "HTTP verbs: GET (read), POST/PUT (create/update), DELETE (delete). It's stateless, cacheable, and firewall-friendly." },
        { q: "REST vs SOAP — one key difference?", a: "REST is a lightweight, stateless style over plain HTTP; SOAP is a heavier XML-message protocol (with WSDL) that underlies formal Web Services." },
        { q: "What is an AND-split vs Synchronization in workflow patterns?", a: "AND-split starts several tasks concurrently; Synchronization (AND-join) waits for all concurrent tasks to finish before continuing." },
        { q: "Name the three categories of current cloud applications.", a: "Processing pipelines, batch processing systems, and web applications." },
        { q: "How do cloud workflows differ from DB transactions?", a: "Best-effort (no guaranteed success), long-lived tasks, mutable process during execution, reversible/irreversible tasks, and hard-to-define global state." }
      ],
      quiz: [
        { q: "A stateless server is advantageous mainly because it is:", options: ["Always faster", "Simpler, more robust and scalable", "Encrypted by default", "Free"], answer: 1, explain: "No per-client state to track makes it robust and easy to scale/replicate." },
        { q: "REST performs CRUD using:", options: ["IDL stubs", "HTTP verbs (GET/POST/PUT/DELETE)", "RPC only", "SMTP"], answer: 1, explain: "REST maps CRUD to HTTP methods over the web." },
        { q: "Which workflow pattern waits for ALL concurrent branches before proceeding?", options: ["XOR-split", "Synchronization (AND-join)", "Deferred choice", "Sequence"], answer: 1, explain: "Synchronization/AND-join requires all parallel tasks to finish first." },
        { q: "Video transcoding is an example of which application category?", options: ["Batch report", "Processing pipeline", "Web season site", "Database transaction"], answer: 1, explain: "Transcoding is a data/compute-intensive processing pipeline." }
      ]
    },

    /* 5 Big data */
    {
      id: "big-data",
      title: "Big Data, Streaming & Mobile Cloud (Session 12)",
      summary: "The 3 Vs, Data Lake vs Warehouse (schema-on-read/write), streaming vs batch, caching consistency.",
      body:
`:::exam Exam focus
VlogVerse Part III lives here: map data to the **3 Vs**, contrast **Data Lake vs Data Warehouse** (schema-on-read vs schema-on-write), explain **cache-cloud consistency** and the **cache stampede / thundering herd** on node failure.
:::

## The 3 Vs of Big Data (+ persistency)

- **Volume** — sheer quantity of data (e.g. petabytes of stored 4K video blocks).
- **Velocity** — speed of arrival & required response (e.g. millions of engagement events/sec needing real-time analysis).
- **Variety** — range of sources/formats: structured (payment records), semi-structured (logs/JSON), unstructured (raw video, comments).
- **Persistency** — the data has lasting value; it isn't ephemeral.

Common Big-Data workload traits: data is **immutable** (HDFS only appends); jobs (MapReduce) are **deterministic** (fault tolerance via recomputation); the same op runs on different data segments (replicate programs, not data); a hot **working set** can be cached in memory (Spark/Tachyon); **locality** (data near computation) is critical.

## Data Lake vs Data Warehouse

| | Data Lake | Data Warehouse |
|---|---|---|
| Schema applied | **Schema-on-Read** (structure imposed when queried) | **Schema-on-Write** (structure enforced on ingest) |
| Data type | Raw, any format | Cleaned, structured, modelled |
| Stores | **Raw .mp4 video files**, logs, sensor data | **Monthly corporate ad-revenue reporting tables** |
| Use | Flexible, exploratory, ML | Business intelligence, predictive analysis |

So in VlogVerse: **raw .mp4 files → Data Lake** (schema-on-read); **formatted ad-revenue reporting tables → Data Warehouse** (schema-on-write). A warehouse (e.g. Google **Mesa**, **Spanner**, **F1**) supports BI; **Spanner** adds globally consistent, geo-replicated transactions.

## Streaming vs batch processing

**Data streaming** = transfer at a steady high rate, low controlled latency, decisions in real time. Differences from batch:

- Processes **individual records / micro-batches**, not large batches.
- Operates on the **most recent data / a rolling window**, not the whole dataset.
- Needs **millisecond** latency, not minutes/hours.
- Provides simple aggregates/rolling metrics, not complex analytics.
- **Global state is hard** to reason about (nodes process data from different times); batch state is well-defined and checkpointable.

Platforms: **Apache Kafka, Flume, Spark Streaming, Storm**. **Spark Streaming / D-Streams** use **RDDs** to rebuild lost data via **lineage** (parallel recovery, no replication). **Google MillWheel** adds persistent state, exactly-once delivery, out-of-order handling, low watermarks.

## Cache consistency & the failure domino effect

Stream pipelines use an in-memory cache tier (e.g. **Redis**) for hot video metadata. Two exam points:

- **Cache–Cloud Consistency (CCC)** is punishing when popularity metrics update **every millisecond**: the cache and the backing store constantly diverge; keeping them consistent at that rate adds huge write/invalidate traffic and risks serving stale data. Cache replacement policies (LRU, LFU, sLRFU) trade freshness vs hit rate.
- **Cache stampede / thundering herd:** if a primary cache node **crashes** at peak, all the requests it served now **miss** and hit the **relational database simultaneously**. The DB is overwhelmed (connection exhaustion, latency spikes, possible cascade failure). **Mitigation:** cache **replication / clustering** (replicas/failover so a replica serves the keys), plus request **coalescing**, **staggered TTLs**, and warm standbys — so a single node loss doesn't redirect the whole load onto the DB.

:::tip Lake/Warehouse one-liner
**Lake = schema-on-read, raw, store the .mp4s. Warehouse = schema-on-write, structured, store the ad-revenue tables.**
:::`,
      flashcards: [
        { q: "The 3 Vs of Big Data (+ the 4th trait)?", a: "Volume (quantity), Velocity (speed of arrival/response), Variety (formats/sources) — plus Persistency (lasting value)." },
        { q: "Data Lake vs Data Warehouse on schema?", a: "Lake = schema-on-read (structure at query time, raw data). Warehouse = schema-on-write (structure enforced on ingest, cleaned data)." },
        { q: "Where do raw .mp4 files and ad-revenue tables belong?", a: "Raw .mp4 files → Data Lake (schema-on-read). Formatted ad-revenue reporting tables → Data Warehouse (schema-on-write)." },
        { q: "Four ways streaming differs from batch processing?", a: "Records/micro-batches not big batches; most-recent/rolling-window data; millisecond latency; simple aggregates not complex analytics (and global state is hard)." },
        { q: "Why is Cache-Cloud Consistency hard with millisecond updates?", a: "Cache and store constantly diverge; maintaining consistency at that rate floods the system with invalidations/writes and risks stale reads." },
        { q: "What is a cache stampede / thundering herd on node crash?", a: "When a cache node dies, all its requests miss and hit the database at once, overwhelming it. Mitigate with replication/clustering + failover, request coalescing, staggered TTLs." },
        { q: "How does Spark Streaming recover lost data without replication?", a: "RDDs track lineage (a dependency graph), so lost partitions are recomputed in parallel across the cluster." }
      ],
      quiz: [
        { q: "Millions of engagement events per second needing real-time response maps to which V?", options: ["Volume", "Velocity", "Variety", "Veracity"], answer: 1, explain: "Velocity is about the speed of data arrival and the required response time." },
        { q: "Raw .mp4 video files should be stored in a:", options: ["Data Warehouse (schema-on-write)", "Data Lake (schema-on-read)", "Relational index", "Message queue"], answer: 1, explain: "Raw, unstructured files belong in a schema-on-read Data Lake." },
        { q: "When a primary cache node crashes at peak, the immediate danger is:", options: ["Slower DNS", "All its requests hit the database at once (stampede)", "Loss of encryption", "Higher cache hit rate"], answer: 1, explain: "Cache misses flood the backing DB simultaneously — the thundering herd." },
        { q: "Best mitigation for a cache stampede?", options: ["Disable the cache", "Replication/clustering with failover (+ coalescing, staggered TTLs)", "Add more clients", "Use schema-on-write"], answer: 1, explain: "Replicas/failover keep serving keys so the DB isn't hit by the full load at once." }
      ]
    },

    /* 6 Emerging clouds */
    {
      id: "emerging",
      title: "Emerging Clouds (Session 13)",
      summary: "Heterogeneity trends, ML on clouds, quantum computing basics, vehicular clouds.",
      body:
`:::exam Exam focus
Lighter conceptual topic. Know the three **ML types**, the **NN types**, why clouds went **heterogeneous**, basic **qubit/quantum parallelism**, and what makes **vehicular clouds** unusual.
:::

## Short-term forecast

Clouds must balance contradictory requirements: **resource sharing vs strict isolation**, **max utilisation vs spare capacity for spikes**, **cheap commodity hardware vs flawless reliability**. The big shift: clouds became **heterogeneous** — adding **GPUs, TPUs**, and SSDs because users demanded it for real-time and ML workloads.

## Machine learning on clouds

Three kinds of ML:

- **Supervised** — learn input→output rules from labelled examples.
- **Unsupervised** — discover hidden patterns / feature learning from unlabelled data.
- **Reinforcement** — learn a task via feedback from an environment, maximising a reward.

Neural-network types: **MLP** (fully connected), **CNN** (spatially-local, image-oriented), **RNN** (sequence/state), **LSTM** (gated RNN, best for long dependencies). A **perceptron** can implement a NAND gate → perceptrons are universal. AWS ML services to recognise: **SageMaker, Rekognition, Comprehend, Lex, Polly, Forecast, Kendra**.

## Quantum computing

- A **qubit** is the quantum analogue of a bit: a vector in a 2-D Hilbert space, |φ⟩ = α0|0⟩ + α1|1⟩ — it can be in **superposition**.
- **Quantum parallelism:** evaluating f(x) on a superposition explores the whole domain at once; most useful when you need the function over its **entire domain** (e.g. FFT-based algorithms).
- **DiVincenzo criteria** for a useful quantum computer: scalable well-characterised qubits, ability to initialise, long decoherence times, a universal gate set, qubit-specific measurement.
- Cloud access: **IBM Q Experience**, **Microsoft Q# / Quantum Development Kit** (Azure).

## Vehicular clouds (VCs)

A VC pools the compute/sensing/communication resources of **vehicles** as a dynamic data centre. Distinguishing trait: the amount of compute **changes dynamically** as vehicles join/leave (mobility + distributed ownership), and resources are pooled **spontaneously** near unplanned events. Resource management must estimate vehicle counts, residency times, feasibility, VM migration, and job assignment.`,
      flashcards: [
        { q: "The three types of machine learning?", a: "Supervised (labelled examples), unsupervised (hidden patterns, unlabelled), reinforcement (feedback/reward from an environment)." },
        { q: "MLP vs CNN vs RNN vs LSTM?", a: "MLP fully connected; CNN spatially-local (images); RNN sequence/state; LSTM gated RNN handling long-term dependencies." },
        { q: "Why did clouds become heterogeneous?", a: "Users needed GPUs/TPUs and SSDs for ML and real-time workloads; one architecture couldn't serve all demands." },
        { q: "What is a qubit and quantum parallelism?", a: "A qubit is a 2-state quantum system that can be in superposition; evaluating a function on a superposition explores the whole input domain at once." },
        { q: "What makes a vehicular cloud distinctive?", a: "Its available compute changes dynamically as vehicles join/leave, and resources pool spontaneously near unplanned events." }
      ],
      quiz: [
        { q: "Learning from labelled input→output examples is:", options: ["Unsupervised", "Reinforcement", "Supervised", "Federated"], answer: 2, explain: "Supervised learning uses labelled examples to learn input-output mappings." },
        { q: "Which NN type is best suited to long-range sequence dependencies?", options: ["MLP", "CNN", "LSTM", "Perceptron"], answer: 2, explain: "LSTM, a gated RNN, handles long-term dependencies." },
        { q: "A qubit differs from a bit because it can be in:", options: ["Two files", "Superposition of 0 and 1", "Three classical states", "Only state 1"], answer: 1, explain: "Superposition lets a qubit represent a combination of |0⟩ and |1⟩." }
      ]
    },

    /* 7 VlogVerse worked answers */
    {
      id: "vlogverse",
      title: "★ VlogVerse — Full Worked Exam Answers",
      summary: "Model answers to every part of the VlogVerse scenario quiz the final mirrors.",
      body:
`:::exam How to use this
These are **model answers** showing the depth expected. Study the structure (define → analyse → apply to VlogVerse), then practise writing them from memory. Cross-reference the topic guides for the underlying theory.
:::

# Part I — Advanced Security & Data Privacy (30 pts)

## I.1 Essay (15) — Perimeter security & Homomorphic Encryption

**(a) Why traditional perimeter security fails for data in use.** Firewalls, network isolation, and VPNs protect data **at the boundary** and **in transit/at rest** — they assume threats come from *outside*. But on third-party public cloud, the financial records must be **decrypted into cloud memory to be processed** by the recommendation/billing algorithms. At that moment the plaintext is exposed **inside the provider's trust boundary**, where the perimeter offers no protection. The real risks here — a **malicious provider insider** with host/hypervisor access, or a **cross-border legal subpoena** compelling the provider — operate *behind* the firewall. Perimeter controls cannot stop someone who already sits inside the perimeter, so they cannot protect **data while it is actively being processed**.

**(b) How Homomorphic Encryption helps.** Homomorphic encryption is built on a **homomorphism** — a structure-preserving map where an operation on ciphertext corresponds to the operation on plaintext: decrypt(f(E(a), E(b))) = a □ b. VlogVerse encrypts creators' sensitive data **client-side**, and the recommendation algorithm performs its arithmetic/logic operations **directly on the ciphertext** in the cloud. The provider never holds the key and never sees plaintext; only VlogVerse decrypts the final result. This **eliminates the window of vulnerability** that normally opens when data is decrypted for processing, defeating both the insider-access and subpoena risks because there is no plaintext on the host to seize.

## I.2 Short answer (15) — Three strategies to absorb availability/DDoS threats

1. **Edge CDN + caching (e.g. CloudFront/Edge Nodes).** Absorb and serve traffic at globally distributed edge nodes so a viral spike or volumetric DDoS is soaked up near its source, far from the core database.
2. **Auto-scaling + Elastic Load Balancing on the web tier.** Automatically add frontend capacity during spikes and spread load across healthy instances, isolating the stateless web layer so it — not the database — absorbs the surge.
3. **Dedicated DDoS-mitigation / WAF layer (e.g. Shield + WAF + Route 53).** Detect and filter attack patterns (SYN floods, SQLi, bot traffic) at the edge and reroute via DNS, dropping malicious requests **before** they reach the backend.

---

# Part II — Scheduling, Balancing & Synchronization (30 pts)

## II.1 Essay (15) — Round-robin on a heterogeneous farm

**(a) Why pure round-robin causes exhaustion.** Pure unweighted round-robin assigns each incoming transcoding job to the **next VM in rotation**, completely **ignoring each node's capacity**. On a heterogeneous farm, a small 2-core VM receives the **same number** of heavy 4K transcode jobs as a 32-core VM. The low-spec nodes' queues grow without bound → CPU/memory **exhaustion**, timeouts, and dropped jobs, while the high-spec nodes finish quickly and sit **underutilised**. The mismatch wastes capacity and tanks throughput.

**(b) Better algorithm.** Use **Weighted Round-Robin** (assign each node a weight proportional to its CPU/RAM so stronger nodes receive proportionally more jobs) or, better for volatile load, a **Least-Loaded / Least-Connections (resource-aware)** scheduler that dynamically routes each job to the node with the most available capacity right now. This adapts to the heavy, uneven transcoding workload and keeps all nodes near optimal utilisation.

## II.2 Short answer (15) — Logical clocks

**(a) Why physical clocks are unreliable.** The regional gateway servers have **independent hardware clocks** that drift and **cannot be perfectly synchronised** (network latency makes synchronisation imprecise). Additionally, comment/gift messages traverse **different network paths at different speeds**, so they can arrive out of send-order. Therefore wall-clock timestamps can't establish a **fair, absolute** global order of interactions.

**(b) How Lamport timestamps fix it.** Each gateway keeps an integer **logical clock**, incremented on every event. Every message (comment/gift) carries its sender's clock value. On receipt, a node sets **clock = max(local, received) + 1**. This guarantees the **happens-before** relation (if event a causally precedes b, LC(a) < LC(b)), giving a consistent causal ordering of interactions **without** any synchronised physical time.

---

# Part III — Big Data Lifecycle & Streaming (40 pts)

## III.1 Essay (20) — 3 Vs + Lake vs Warehouse

**(a) The 3 Vs in VlogVerse.**

- **Volume** — the massive quantity of stored data, e.g. **petabytes of raw 4K media blocks**.
- **Velocity** — the speed of arrival/response, e.g. **millions of real-time engagement events (likes, gifts) per second** needing instant processing.
- **Variety** — the range of formats: structured **financial/payment records**, semi-structured **logs/JSON metrics**, and unstructured **raw video & comment text**. (Concrete example per V as above.)

**(b) Lake vs Warehouse (schema-on-read vs schema-on-write).** A **Data Lake** stores raw data and applies **schema-on-read** — structure is imposed only when the data is queried, so it ingests anything cheaply and flexibly. A **Data Warehouse** enforces **schema-on-write** — data is cleaned and modelled on ingest into fixed tables, optimised for fast, reliable business-intelligence queries. Therefore the **raw .mp4 video files belong in the Data Lake** (schema-on-read, unstructured), while the **formatted monthly corporate ad-revenue reporting tables must reside in the Data Warehouse** (schema-on-write, structured for BI).

## III.2 Essay (20) — Cache consistency & component failure

**(a) Why CCC is punishing at millisecond updates.** Popular video metadata is cached in Redis for low latency, but popularity metrics change **every millisecond**. Each update means the cached value and the authoritative store **immediately diverge**. Maintaining Cache–Cloud Consistency requires constant **write-through / invalidation** traffic at that same millisecond rate, which is expensive and can itself become a bottleneck; relax it and viewers get **stale** rankings. This is the fundamental freshness-vs-performance tension at extreme velocity.

**(b) Component failure — cache stampede / thundering herd.** If a primary cache node **crashes at peak**, every key it served now **misses**. All those requests fall through to the **relational database simultaneously** (the *thundering herd*). The DB sees a sudden flood: connection pool exhaustion, soaring latency, lock contention — and may **cascade-fail**, taking down dependent services. **Mitigation via replication/clustering:** keep **replicas** of each cache shard with **automatic failover** so a replica immediately serves the dead node's keys; combine with **request coalescing** (collapse duplicate misses into one DB read), **staggered/jittered TTLs** (avoid synchronized expiry), and **warm standbys**. The database is then shielded from the full miss load when any single node fails.`,
      flashcards: [
        { q: "VlogVerse I.1a: one sentence on why perimeter security fails for data in use.", a: "Processing requires decrypting data into cloud memory inside the provider's trust boundary, where insiders/subpoenas operate — the firewall protects only the boundary, not plaintext in use." },
        { q: "VlogVerse I.1b: the core property of homomorphic encryption you must state.", a: "Operations on ciphertext correspond to operations on plaintext, so the cloud computes on encrypted data without ever decrypting it or holding the key — closing the processing vulnerability window." },
        { q: "VlogVerse I.2: three availability/DDoS strategies.", a: "Edge CDN + caching, auto-scaling + elastic load balancing on the web tier, and a dedicated DDoS/WAF layer filtering at the edge before the backend." },
        { q: "VlogVerse II.1: the fix for round-robin on heterogeneous nodes.", a: "Weighted round-robin (weights ∝ capacity) or least-loaded/resource-aware scheduling that routes each job to the node with most free capacity." },
        { q: "VlogVerse II.2: the Lamport receive rule.", a: "clock = max(local clock, received timestamp) + 1, preserving the happens-before causal order without synchronized physical clocks." },
        { q: "VlogVerse III.1: map each V to a concrete VlogVerse asset.", a: "Volume = petabytes of raw 4K media; Velocity = millions of engagement events/sec; Variety = structured payments + semi-structured logs + unstructured video/comments." },
        { q: "VlogVerse III.2b: name the failure and its mitigation.", a: "Cache stampede / thundering herd — a crashed cache node sends all its misses to the DB at once; mitigate with replication/clustering + failover, request coalescing, and staggered TTLs." }
      ],
      quiz: [
        { q: "VlogVerse: where must the monthly ad-revenue reporting tables reside?", options: ["Data Lake (schema-on-read)", "Data Warehouse (schema-on-write)", "Redis cache", "Edge CDN"], answer: 1, explain: "Structured BI tables use schema-on-write in the Data Warehouse." },
        { q: "VlogVerse: the recommendation engine can process sensitive data the provider can't read using:", options: ["TLS", "Homomorphic encryption", "A firewall", "Round-robin"], answer: 1, explain: "Homomorphic encryption computes on ciphertext without decryption." },
        { q: "VlogVerse: heavy transcoding on mixed-spec VMs should NOT use:", options: ["Weighted round-robin", "Least-loaded scheduling", "Pure unweighted round-robin", "Resource-aware scheduling"], answer: 2, explain: "Pure round-robin ignores capacity and overloads weak nodes." },
        { q: "VlogVerse: a crashed Redis primary at peak primarily endangers the:", options: ["CDN", "Relational database (stampede)", "DNS", "Client browsers"], answer: 1, explain: "All cache misses flood the backing relational database at once." }
      ]
    }
  ]
});
