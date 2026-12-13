# Smart Marketplace Search and Real-Time Analytics System

*Algorithm Engineering for Data Systems · 26CS5206E · Sessions 1–36 · M1–M6*

Smart Marketplace Search and Real-Time Analytics System is a browser-based marketplace catalogue and algorithm workbench. It combines catalogue management, exact product filtering, reproducible algorithm experiments and performance evaluation in one dashboard. This release extends the original baseline with exact structures, approximate summaries, vector retrieval, streaming analytics and hybrid search.

## Dashboard

The application opens locally at `index.html`; `OPEN_DASHBOARD.bat` provides a Windows shortcut. There are no external API calls, hosted services, libraries or package installations. The interface also works when hosted as a static website.

The navigation includes the overview, a catalogue manager, 36 interactive algorithm sessions, and an evidence/export area. Every experiment uses the shared product schema and deterministic input data. Experimental timings are measured in the current browser rather than copied from static examples.

## Implemented modules

| Session | Component | Observable result |
| --- | --- | --- |
| 01 | Exact linear scan, correctness oracle, RAM/I/O/parallel models | Matching IDs, 20-record trace, block transfers, three-size experiment |
| 02 | Contiguous vs scattered memory, branch forms, hardware reasoning | Measured medians, equal-count check, cache/SIMD notes, modelled NUMA/GPU trace |
| 03 | Doubling event buffer and amortised analysis | Capacity/copy timeline, accounting credits, potential and amortised cost |
| 04 | Seeded fingerprints and exact duplicate verification | Forced collisions, confirmed duplicate pairs, candidate vs all-pairs work |
| 05 | Profile-guided text normalization | Baseline stage profile, cache-build overhead, repeated before/after timings |
| 06 | Scan vs sorted category/price index and batch comparison | Fifteen scenarios, exact ID-set checks, build/query cost and crossover analysis |

## Catalogue and evaluation data

Product records contain `id`, `title`, `description`, `category`, `price`, `stock` and `version`. Events contain `id`, ISO timestamp, activity type, anonymous user ID, product ID and optional query text. The reference set consists of 20 manually traceable products; a seeded generator supplies the 1,000-item catalogue and larger evaluation sets. Corresponding CSV snapshots are in `data/`.

The reference query is **in-stock laptops costing at most ₹60,000**. On the 20-product fixture its manually verified IDs are:

`P00001`, `P00003`, `P00006`, `P00007`, `P00008`

The catalogue manager supports exact filters, editable stock, CSV export, validated imports and duplicate-review approval. Imported IDs are checked for uniqueness; candidate descriptions must pass exact verification. Stock edits increment product and catalogue versions. Data changes stay in the open browser session; exports persist them outside it.

## Evaluation design

Measured durations use a clock-calibrated batch of repeated calls and medians over several trials. The layout experiment preserves visited-record counts and predicates across access patterns. Profiling compares identical queries and record sets before and after precomputing normalized product text. The milestone benchmark includes index construction time as well as query time and checks sorted product-ID sets against the full scan.

Analytical counts and hardware assumptions are kept separate from timings. RAM operations, block I/O and parallel span are models; the NUMA/GPU figures are a worked calculation, not device telemetry. Index memory is an estimated entry-size model. All timings depend on browser, runtime and machine load.

The `artifacts/` directory contains L01_T01 through L06_T06 engineering records and an example benchmark capture with its measurement environment. The **Evidence & Exports** area can run the six experiments, record individual explanations and export a fresh structured M1 evaluation as JSON. Browser measurements are preferable for a live demonstration on the presentation machine.

## Repository map

```text
Smart_Marketplace_Search_and_Real_Time_Analytics_System_M1/
├── index.html                 # Dashboard entry point
├── OPEN_DASHBOARD.bat         # Windows launcher
├── assets/styles.css         # Dashboard layout and responsive styles
├── src/data.js               # Reference fixture, seeded catalogue and events
├── src/engine.js             # Search, cost models, buffers, hashing and benchmarks
├── src/app.js                # Dashboard screens and event handling
├── data/                     # CSV fixtures and data contract
├── artifacts/                # Six session records and reference measurements
├── examples/layout_profile.cpp
└── tests/engine.test.js       # Deterministic algorithm tests
```

## Verification

The implementation requires no JavaScript dependencies. The standalone algorithm tests can also be run with an installed Node.js runtime:

```bash
npm test
```

The tests cover the hand-checked reference query, model arithmetic, exact index agreement at multiple sizes, layout-result equality, amortised bounds, forced collisions, import validation, profiling correctness and milestone correctness.

**Release scope:** Milestone M1 covers sessions 1–6. Persistent data structures, vector search, probabilistic analytics, live streaming services and distributed retrieval belong to subsequent course milestones and are not represented as implemented here.


## Milestone M2 — Sessions 7–12

The same dashboard now includes exact range queries (Fenwick and lazy segment trees), persistent snapshots, suffix arrays and LCP with guided DC3, suffix automata, HLD and link-cut trees, and Mo/sorted-block analytics. M2 uses the current in-memory catalogue version and the original seed with an extended 1,440-event replay. Open M2 Evidence to execute all six acceptance checks and export M2 or combined M1/M2 evidence. Sessions 1–6 retain their original implementation and reference artifacts. Individual explanations can be entered in each new workspace.


## Final release — Modules 3–6

The existing M1/M2 engine, fixtures and design system are preserved. `src/advanced-engine.js`, `src/advanced-sessions.js` and `src/advanced-ui.js` implement the new experiments. The dashboard opens offline and all 36 sessions are available in the same navigation.

| Milestone | Sessions | Capabilities |
|---|---|---|
| M3 | 13–18 | Bloom filters, HLL, CMS, centroid t-digest, LSH duplicates, heavy hitters |
| M4 | 19–24 | Fixed hashed vectors, metrics, projection hashing, KD and ball trees, simplified layered graph ANN, IVF/PQ, filtered vector retrieval |
| M5 | 25–30 | Iterator replay, window boundaries, reservoir, FM/HLL, sketch joins, online caching, drift and fault-policy pipeline |
| M6 | 31–36 | Postings, gap codec, BM25, RRF, deterministic reranking, version-aware cache, local shard failover and integrated demonstration |

### Evidence and evaluation

Each new session has a generated `artifacts/Lxx_Txx.json` record containing inputs, expected and observed outputs, timings and interpretation. Reference evidence is grouped into six milestone files. The application allows students to save individual explanations and export live evidence. `data/product_vectors_24.json` contains the deterministic default catalogue vectors; `data/judged_queries.json` contains separate development and held-out fixtures. `npm test` runs the original and additional automated checks (Node.js is optional for browser use).

### Scope and limitations

This is an educational, browser-local prototype. DC3, cuckoo/scalable alternatives, NSG, DiskANN, OPQ/residual and skip-list topics are covered by guided examples or traces as indicated in their experiments. The graph index is a simplified HNSW-inspired implementation, not a production HNSW library; vector representations are hashed lexical features, not trained semantic embeddings. The replay and replica failure are simulated; there is no real distributed service, customer data or external API. The final integrated demonstration uses temporary catalogue copies, and catalogue changes are not persisted across page reloads. The relevance fixture is small and partial; scores are not evidence of production search quality. Local execution times vary by browser/hardware; memory metrics describe algorithm payloads rather than measured JS heap. Individual viva explanations must be supplied by the student.
