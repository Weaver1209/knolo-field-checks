# Combine variance across batches without raw observations

A sensor exports one row per hour containing count, mean and standard deviation. The daily average is easy to recover if you retain counts. The daily spread needs one more term. It is possible for each hour to have zero spread while the full day has substantial variation.

## Keep the units straight

Use a running record consisting of n, the number of observations, m, the arithmetic mean, and M2, the sum of squared deviations from the mean. M2 has squared measurement units. Convert a population variance to M2 by multiplying by n. For an unbiased sample variance multiply by n minus one. Square standard deviations first. Confirm which convention the exporter uses. A singleton has M2 equal to zero, even when its sample standard deviation is reported as unavailable. An empty record contributes nothing.

Two readings of 10 followed by three readings of 14 give two perfectly constant batches. The overall mean is 12.4. Each earlier reading lies 2.4 below it. Each later reading lies 1.6 above it. The sum of squared deviations is 19.2. Dividing by five yields the population variance 3.84. Dividing by four yields the sample variance 4.8. Averaging the two reported hourly variances would give zero.

## Merge the records

Let delta be the second batch mean minus the first. Add the counts to obtain n. Advance the first mean by delta times the second count divided by n. Add both M2 values and the correction delta squared times the first count times the second count divided by n. This last term accounts for shifting both groups to the combined mean. It follows by expanding each squared deviation around its old group mean. The cross terms vanish because deviations inside a group sum to zero.

Use this merge only with disjoint records. A cumulative counter must be converted into separate intervals first. Do not substitute an estimated count for missing samples without labeling the estimate. Round the final result for presentation. Rounding each hourly mean makes exact recovery impossible.

## Check your implementation

The included checks enumerate every cut of a small dataset, including empty partitions, and compare the merged result with a two-pass reference. They repeat the calculation with a large constant offset. Computing mean of squares minus squared mean can discard small variations at that scale. The centered calculation still uses floating point arithmetic, so compare with tolerances and consider balanced reductions for many groups. The example assumes finite, ordinary measurement ranges with counts exactly representable as JavaScript numbers.
