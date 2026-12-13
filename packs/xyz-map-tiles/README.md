# Convert geographic points to XYZ tile addresses

How do I compute an XYZ Web Mercator tile at the date line or the polar cutoff without requesting an out-of-range tile?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `162a7bb8f757497a1967d25c559b79c0dd5147f23e990c8acea47683ad69888b`
- stateRoot `sha256-15ba6770f16fe6d4e48fe2cee729dfc92eb36fcd3f7a3ddddea3ed8e4c54719b`

From the [repository root](../../README.md) after npm ci

```sh
node packs/xyz-map-tiles/test.mjs
npx --no-install knolo receipt verify packs/xyz-map-tiles/receipt.json --pack packs/xyz-map-tiles/image.v5
npx --no-install knolo receipt cite packs/xyz-map-tiles/receipt.json --pack packs/xyz-map-tiles/image.v5
```
