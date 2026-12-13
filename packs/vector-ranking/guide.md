# Keep incompatible vectors out of cosine search

A document search returns a stale result after a model migration. Its score is exactly zero. A current document with a valid negative similarity is missing. Before tuning the ranking, inspect how the system represents a comparison it cannot perform.

## Choose a comparison domain

Store a model identifier, revision and preprocessing version alongside the vector. Use those fields as a space identifier and check equality before scoring. Two models can both produce 384 numbers yet describe unrelated axes. A different vector length is a clear mismatch. The same length alone establishes very little. Re-embed documents for the new model or keep separate indexes during a migration.

A cosine comparison divides the dot product by the product of the vector lengths. Both vectors must have at least one component, finite numeric values, equal dimensions and positive lengths. Decide what to do when those requirements fail. Rejecting an invalid query makes a broken embedding service easy to detect. Skipping incompatible records lets a partially migrated index keep serving requests. Count the excluded records separately so operators can see migration progress.

## Preserve valid negatives

Take the query [1, 0]. A current document [-1, 0] has cosine -1. A legacy [1, 0, 0] has no cosine with that query. Assigning it zero and sorting descending selects the legacy document. Exclude it before forming the candidate set. A genuine [0, 1] has score zero and should outrank the negative document. This separates the mathematics from any product rule that suppresses results below a relevance threshold.

The result of a search over no comparable documents is an empty list. A text search fallback may be useful if it is labeled separately. Quietly mixing text-match counts and cosine similarities makes the displayed order impossible to interpret.

## Avoid overflow in normalization

For vectors with unusually large or small finite components, squaring directly can produce infinity or underflow to zero. Divide every component of each vector by its own maximum absolute component first. A positive scaling cancels out of cosine. A maximum of zero identifies an invalid vector before division. After normalizing, clamp tiny rounding excursions at the endpoints of the interval from minus one to one. Reject nonfinite values before scaling.

Test three outcomes separately. An invalid query raises a clear error. A bad document never appears. An orthogonal document remains available. For ties use a stable secondary key such as the document ID so pagination and citations agree across runs.
