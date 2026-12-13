# Bound a cluster of points across the antimeridian

How do I compute the smallest longitude bounding box across the antimeridian and split it for a database query?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `65b7121894d965fb78407ed733662fd5b0f0c95808d9b8f7d8f57dffc04c244a`
- stateRoot `sha256-e661749e0936f8d8662a4b2a962b991e589241692fd56da089def9e6e2f846ec`

From the [repository root](../../README.md) after npm ci

```sh
node packs/antimeridian-bounds/test.mjs
npx --no-install knolo receipt verify packs/antimeridian-bounds/receipt.json --pack packs/antimeridian-bounds/image.v5
npx --no-install knolo receipt cite packs/antimeridian-bounds/receipt.json --pack packs/antimeridian-bounds/image.v5
```
