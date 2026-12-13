# Preserving account identifiers during a CSV import

How can I import CSV account identifiers into Excel without losing leading zeros, converting scientific-looking text, or splitting names containing quoted commas and line breaks?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `dd024b1daa7426bf7668c9dbbcf902fc9c61033bcf72546f55a4bdb5553f1286`
- stateRoot `sha256-3cb781455624f7149b9c53e2003b1616898d3c4d2c1e78e14d22841f438887f3`

From the [repository root](../../README.md) after npm ci

```sh
node packs/csv-identifiers/test.mjs
npx --no-install knolo receipt verify packs/csv-identifiers/receipt.json --pack packs/csv-identifiers/image.v5
npx --no-install knolo receipt cite packs/csv-identifiers/receipt.json --pack packs/csv-identifiers/image.v5
```
