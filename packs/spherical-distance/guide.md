# Measure great-circle distance with an explicit Earth model

A courier dashboard needs an approximate straight-line distance between two positions on Earth. On the equator, a move from longitude 179.9 degrees to longitude −179.9 degrees spans only 0.2 degrees across the antimeridian. A subtraction followed by an absolute value reports 359.8 degrees. A second trap appears near the poles, where the physical length of one degree of longitude becomes much smaller. Use the central angle between two positions to handle both cases.

## Declare units and purpose

For a spherical estimate choose a radius in metres and record the value alongside your result. The example uses 6,371,008.8 metres, a rounded mean Earth radius. A central angle of π/2 radians then gives about 10,007,557 metres along the surface. For the equatorial crossing, multiply the radius by 0.2 × π / 180 to obtain about 22,239 metres.

A sphere is an approximation. If you need a distance measured on a reference ellipsoid, use a geodesic library with the required datum. If you need travel distance or journey duration, use a routing model that knows about the road network, barriers and permitted movements. Altitude and terrain are outside this calculation.

## Choose a stable angle formula

Let φ1 and φ2 be the input latitudes in radians. Let L be the difference in longitudes converted to radians. Reduce the difference to the interval from −180 to 180 degrees first. To preserve a tiny difference, perform this adjustment only when the difference exceeds that interval.

Use these three quantities for the central angle:

- East component E = cos(φ2) sin(L).
- North component N = cos(φ1) sin(φ2) − sin(φ1) cos(φ2) cos(L).
- Dot product D = sin(φ1) sin(φ2) + cos(φ1) cos(φ2) cos(L).

The magnitude hypot(E, N) equals the sine of the central angle. D equals its cosine. The expression atan2(hypot(E, N), D) gives an angle from zero to π. This keeps the small sine component near coincident or opposite points, even when floating point rounding sends D to exactly 1 or −1. An implementation using acos(D) alone loses that information. The spherical form of this approach is discussed in the [great-circle distance reference](https://en.wikipedia.org/wiki/Great-circle_distance#Computational_formulas).

## Exercise the awkward cases

At an exact pole every longitude represents the same location. The implementation assigns zero longitude there before evaluation to avoid a tiny numerical residue when comparing two representations of that pole. It rejects malformed coordinates instead of inferring an axis order or silently clamping them.

Run `node test.mjs`. The examples test identical inputs, poles, the date line and a point one microdegree short of the antipode. The final sweep checks symmetry, range and the triangle inequality with a floating point tolerance in metres.
