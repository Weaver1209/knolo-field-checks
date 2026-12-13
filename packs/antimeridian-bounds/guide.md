# Bound a cluster of points across the antimeridian

Imagine two buoys at 179° E and 179° W. A dashboard should frame both around the International Date Line. Taking the minimum and maximum longitudes produces a rectangle 358 degrees wide, covering almost the entire planet and leaving the small gap between the buoys outside the rectangle. For a point cloud on a sphere, choose a cut on the longitude circle before taking a range.

## Find the largest empty gap

Normalize each longitude into the interval from −180 inclusive to 180 exclusive. Treat positive 180 as another spelling of negative 180. Sort the unique values. Measure the differences between consecutive longitudes and also the gap from the last longitude to the first longitude plus 360 degrees. Every gap is an arc containing no input points in its interior.

Remove the widest empty arc. Its complement is the shortest connected longitude interval covering all the samples. The reason is that any shorter covering interval would leave a wider unused gap than the widest one you measured. Sorting dominates the cost at O(n log n), with linear storage for the sorted values. Keep the smallest and largest latitudes independently.

For the buoys, sorting yields −179 and 179. The direct gap is 358 degrees and the closing gap is two degrees. The complement starts at west 179 and ends at east −179. The ordering west greater than east explicitly signals an antimeridian crossing, as described in [RFC 7946 section 5.2](https://www.rfc-editor.org/rfc/rfc7946#section-5.2). Use named fields to preserve that ordering through downstream transformations.

## Adapt the result to a planar database

A rectangle index often requires its lower x coordinate first. Split a wrapped interval at the seam. For this example, query the longitude ranges [179,180] and [−180,−179] using the same latitude limits. Combine the results by stable feature ID, since a feature intersecting both rectangles can appear twice. Normalize stored point longitudes consistently, especially if an exact seam point can be stored as positive 180.

A single distinct longitude has width zero. A whole-world search needs a separate flag or an explicit pair of world edges. Equal endpoints cannot express both cases unambiguously. Antipodal samples can leave two equally large gaps. This implementation consistently keeps the first maximum encountered after sorting, which makes the result independent of input ordering.

## Scope and verification

Use this operation for markers and other finite point sets. A polygon boundary can deliberately take the long way around the world. Looking only at its vertices loses that intent. For paths, first decide which arcs the edges follow and how the renderer handles wraparound.

Run `node test.mjs` offline. It checks seam coordinates, antipodal ties, conventional boxes and invalid input. A separate exhaustive check enumerates small point sets and compares the chosen width with every possible choice of a starting sample.
