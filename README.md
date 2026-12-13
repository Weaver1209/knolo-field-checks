# Knolo field checks

Seventeen independent, locally searchable knowledge images for errors that can slip through a plausible spreadsheet, map or dashboard. Each folder has one original guide, an executable example, a query, a V5 image, the resulting redacted MCP receipt, and the CLI verification and citation outputs.

For a quick falsification test, try the attendance guide. It distinguishes the ratio of totals from the mean of individual rates. The test changes the denominator and checks that the two results actually differ. In the spatial collection, the bounding-box test compares the proposed interval against an exhaustive reference. The ISO week example compares two algorithms over an entire 400-year cycle.

## Reproduce offline after installation

Use Linux or macOS with Node.js 22 or later and npm. Tested on Linux with Node 26.14.0. The install step needs package registry access.

```sh
npm ci --ignore-scripts
npm test
```

The verifier reruns each domain test, checks its query and image digest, replays the receipt, compares the citation with the shipped output and tries a different image as a negative control. Wrong-image verification must fail. A receipt verifies the retrieval record against pinned bytes. It cannot establish whether the guide's claims are true.

## Rebuild one entry

```sh
node build.mjs interval-coverage
npm test
```

Rebuilding replaces generated artifacts for the selected folder. With no argument it rebuilds all entries. Receipts contain run-specific identifiers and timestamps. Each invocation uses an isolated temporary home, copies only the selected guide, runs the box export checks, mounts the pinned image, searches over MCP stdio, then exports, verifies and cites the receipt. No account, LLM, Hub upload, memory or transcript is needed. The pipeline follows the upstream [mount](https://github.com/HiveForensics-AI/knolo-core/blob/main/docs/guides/pack-share-mount.md) and [receipt](https://github.com/HiveForensics-AI/knolo-core/blob/main/docs/guides/receipt-bundle.md) guides.

## Choose a check

### [Bound a cluster of points across the antimeridian](packs/antimeridian-bounds/)

How do I compute the smallest longitude bounding box across the antimeridian and split it for a database query?

[Run the example](packs/antimeridian-bounds/test.mjs) · [Verify](packs/antimeridian-bounds/verify.txt) · [Cite](packs/antimeridian-bounds/cite.json)

### [Attendance dashboards with unequal schedules](packs/attendance-denominators/)

How should an attendance dashboard calculate the class attendance rate and mean engagement when schedules differ and some present pupils have missing scores?

[Run the example](packs/attendance-denominators/test.mjs) · [Verify](packs/attendance-denominators/verify.txt) · [Cite](packs/attendance-denominators/cite.json)

### [Preserving account identifiers during a CSV import](packs/csv-identifiers/)

How can I import CSV account identifiers into Excel without losing leading zeros, converting scientific-looking text, or splitting names containing quoted commas and line breaks?

[Run the example](packs/csv-identifiers/test.mjs) · [Verify](packs/csv-identifiers/verify.txt) · [Cite](packs/csv-identifiers/cite.json)

### [Format decimal coordinates as degrees, minutes and seconds](packs/dms-rounding/)

Why does 12.1 degrees display as 12°05′59″, and how should a DMS formatter carry seconds and preserve the hemisphere?

[Run the example](packs/dms-rounding/test.mjs) · [Verify](packs/dms-rounding/verify.txt) · [Cite](packs/dms-rounding/cite.json)

### [Resolve a local meeting time through a daylight saving transition](packs/dst-wall-times/)

How can I detect a skipped or repeated local time before scheduling a meeting across a daylight saving transition?

[Run the example](packs/dst-wall-times/test.mjs) · [Verify](packs/dst-wall-times/verify.txt) · [Cite](packs/dst-wall-times/cite.json)

### [Validate Gregorian dates before normalizing them](packs/gregorian-validation/)

How do I reject invalid Gregorian leap days in a strict YYYY-MM-DD field without silently rolling them into March?

[Run the example](packs/gregorian-validation/test.mjs) · [Verify](packs/gregorian-validation/verify.txt) · [Cite](packs/gregorian-validation/cite.json)

### [Measure outage coverage and concurrency without double counting](packs/interval-coverage/)

How do I compute total outage minutes and peak incident concurrency when timestamps overlap, abut or cross a reporting boundary?

[Run the example](packs/interval-coverage/test.mjs) · [Verify](packs/interval-coverage/verify.txt) · [Cite](packs/interval-coverage/cite.json)

### [Reproducing a one-cent invoice difference](packs/invoice-rounding/)

Why can three 0.05 invoice lines at a 10% rate differ by one cent between line rounding and invoice rounding, and how can a credit note reverse the exact charge?

[Run the example](packs/invoice-rounding/test.mjs) · [Verify](packs/invoice-rounding/verify.txt) · [Cite](packs/invoice-rounding/cite.json)

### [Assign weekly reports to the correct ISO week-year](packs/iso-week-year/)

Why does January 1 sometimes belong to ISO week 53 of the previous year, and how do I compute the correct weekly report key?

[Run the example](packs/iso-week-year/test.mjs) · [Verify](packs/iso-week-year/verify.txt) · [Cite](packs/iso-week-year/cite.json)

### [Reconciling a bank export against an invoice ledger](packs/ledger-reconciliation/)

How do I reconcile duplicated bank references, equal amounts and a single net-of-fee receipt without double counting transactions?

[Run the example](packs/ledger-reconciliation/test.mjs) · [Verify](packs/ledger-reconciliation/verify.txt) · [Cite](packs/ledger-reconciliation/cite.json)

### [Calculating a marginal fee across billing thresholds](packs/marginal-fees/)

How do you calculate a marginal platform fee for an invoice that crosses multiple lifetime billing thresholds, and when does splitting an invoice change the fee?

[Run the example](packs/marginal-fees/test.mjs) · [Verify](packs/marginal-fees/verify.txt) · [Cite](packs/marginal-fees/cite.json)

### [Combine variance across batches without raw observations](packs/parallel-variance/)

How can I combine population or sample variance across uneven batches without losing variation between batch means?

[Run the example](packs/parallel-variance/test.mjs) · [Verify](packs/parallel-variance/verify.txt) · [Cite](packs/parallel-variance/cite.json)

### [Recover a fleet percentile from compatible latency histograms](packs/percentile-aggregation/)

How can I compute a fleet p95 from nonuniform request volumes when one server has a very slow tail?

[Run the example](packs/percentile-aggregation/test.mjs) · [Verify](packs/percentile-aggregation/verify.txt) · [Cite](packs/percentile-aggregation/cite.json)

### [Classify route input before placing a map marker](packs/route-input/)

How can a directions form distinguish a decimal latitude and longitude pair from an address with numeric prefixes?

[Run the example](packs/route-input/test.mjs) · [Verify](packs/route-input/verify.txt) · [Cite](packs/route-input/cite.json)

### [Measure great-circle distance with an explicit Earth model](packs/spherical-distance/)

How do I calculate great-circle distance in metres for nearby, antimeridian-crossing and nearly antipodal points?

[Run the example](packs/spherical-distance/test.mjs) · [Verify](packs/spherical-distance/verify.txt) · [Cite](packs/spherical-distance/cite.json)

### [Keep incompatible vectors out of cosine search](packs/vector-ranking/)

How should a vector search rank negative cosine matches when embedding dimensions change or a document has zero norm?

[Run the example](packs/vector-ranking/test.mjs) · [Verify](packs/vector-ranking/verify.txt) · [Cite](packs/vector-ranking/cite.json)

### [Convert geographic points to XYZ tile addresses](packs/xyz-map-tiles/)

How do I compute an XYZ Web Mercator tile at the date line or the polar cutoff without requesting an out-of-range tile?

[Run the example](packs/xyz-map-tiles/test.mjs) · [Verify](packs/xyz-map-tiles/verify.txt) · [Cite](packs/xyz-map-tiles/cite.json)

## License

[Apache-2.0](LICENSE). OpenAI Codex assisted with authoring, code and testing. All scenarios and fixtures are illustrative.
