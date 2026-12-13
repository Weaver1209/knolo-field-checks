# Recover a fleet percentile from compatible latency histograms

A latency alert says the fleet p95 doubled. One dashboard averages the machines’ p95 values. Another computes a percentile over all requests. Which should drive an objective promising that 95% of requests finish within 200 ms? The request population determines the answer. Each request gets one vote. A quiet worker gets fewer votes than a busy worker.

## Pin the definition

Use the nearest-rank definition for this report. Sort N observations ascending. For p in (0,1], use the value at one-based index ceil(p times N). Specify the observation window, route group and units. Include timeouts under a documented rule. Dropping all failed observations can make performance look better as the service degrades. A window with no requests has no percentile.

Consider worker A with 100 requests at 20 ms and worker B with four at 900 ms. The arithmetic mean of the worker percentiles is 460 ms. Weighting those two percentiles by request count gives about 53.85 ms. The actual 95th percentile is the 99th value among 104, which is 20 ms. If B serves six requests at 900 ms, the 101st value among 106 is 900 ms. The two individual p95 values never changed.

## Merge the measurements

When raw data is unavailable, ask for cumulative counts at identical upper bounds. Use the same time interval on every worker. Subtract successive counter samples per worker before combining workers, accounting for counter resets. Retain a final bucket that includes all requests. Add counts at each matching boundary across workers. The counts must remain nondecreasing.

Find the first combined cumulative count that reaches the target rank. If the count at 10 ms is zero and the count at 25 ms is 100, rank 99 is greater than 10 ms and at most 25 ms. Publishing 25 ms as an upper bound is defensible. Publishing it as the exact p95 loses the distinction between observations and the bucket boundary. If the rank falls in the unbounded final bucket, report only the lower bound. Avoid interpolation unless its distribution assumption is documented.

## Test the objective directly

For an objective at 200 ms include a bucket at exactly 200 ms. Compare twenty times its count with nineteen times the total to avoid floating point threshold drift. For 100 fast and six slow requests the comparison fails. If all you have is the two percentiles and traffic totals, request finer evidence before declaring compliance.
