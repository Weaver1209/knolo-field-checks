# Assign weekly reports to the correct ISO week-year

Why does January 1 sometimes belong to ISO week 53 of the previous year, and how do I compute the correct weekly report key?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `5dc9ea75ce07dc85d104a95870e9ea72e724c0e7d11ccd177e1169820981ee9b`
- stateRoot `sha256-d2f6636f99d320f1000c29b4123f97b168da466addbca622db221c25aacbcdef`

From the [repository root](../../README.md) after npm ci

```sh
node packs/iso-week-year/test.mjs
npx --no-install knolo receipt verify packs/iso-week-year/receipt.json --pack packs/iso-week-year/image.v5
npx --no-install knolo receipt cite packs/iso-week-year/receipt.json --pack packs/iso-week-year/image.v5
```
