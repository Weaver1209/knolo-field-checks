# Convert geographic points to XYZ tile addresses

A tile service stores a square world pyramid. At zoom zero, the entire projected world fits into one tile. Each step doubles the row count and column count. At zoom z there are n = 2^z columns and n rows. Both indices run from zero through n − 1. The XYZ origin lies at the northwest corner. Moving east raises x and moving south raises y.

## Normalize at the world edges

First validate geographic input. Latitude must lie within ±90 degrees. This implementation accepts longitudes within ±180 degrees and maps positive 180 to negative 180. They are the same meridian. Wrapping the east edge avoids the invalid x index n, while points just west of that edge remain in column n − 1. For an interactive map that tracks multiple world copies, normalize longitudes before calling this function and preserve the copy number separately.

Web Mercator cannot represent a pole at finite height. The square map reaches a latitude of atan(sinh(π)) radians, approximately 85.05112878 degrees. Clip latitude to that limit before projection when you want an edge tile for a polar point. If your application must indicate coverage gaps, return a separate flag for a clipped location. In either case, keep the original latitude in your source data.

## Project and index

With longitude in degrees, the horizontal fraction is (longitude + 180) / 360. Convert the clipped latitude to radians, call it φ, and compute the vertical fraction as (1 − asinh(tan(φ)) / π) / 2. Multiply each fraction by n, take the floor and clamp the integer to the legal range. The final clamp matters even when the input is valid. At the southern edge the exact fraction is one. At the northern edge floating point error can produce a tiny negative number.

At zoom two the origin of geographic coordinates, longitude zero and latitude zero, has fractions 0.5 and 0.5. Both tile indices equal two. This assigns an exact interior grid intersection to the tile east and south of it. At zoom two the northeast corner with longitude 180 and latitude 90 maps to column zero and row zero under the seam policy above.

## Translate between XYZ and TMS

Some tile archives use a southwest origin. Reverse the row index by computing n − 1 − y, leaving x and z unchanged. At zoom two the XYZ row two corresponds to TMS row one. Applying this conversion twice recovers the original row. Pixel dimensions such as 256 or 512 affect the resolution inside a tile and leave this coordinate calculation unchanged at a fixed matrix zoom.

Use `node test.mjs` to verify the corner rules and inverse projection at every tile center through zoom six. The [OpenStreetMap tile naming reference](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames) describes the same north-origin square grid.
