# Measure great-circle distance with an explicit Earth model

How do I calculate great-circle distance in metres for nearby, antimeridian-crossing and nearly antipodal points?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `db473c55a06bbec87b9dda66f8d45535b029b954207e963d699b3b21f0635eb6`
- stateRoot `sha256-c541a81d0718fd3ac88fde7f45d9c47823f85bc56d90370351dabf96a6373bae`

From the [repository root](../../README.md) after npm ci

```sh
node packs/spherical-distance/test.mjs
npx --no-install knolo receipt verify packs/spherical-distance/receipt.json --pack packs/spherical-distance/image.v5
npx --no-install knolo receipt cite packs/spherical-distance/receipt.json --pack packs/spherical-distance/image.v5
```
