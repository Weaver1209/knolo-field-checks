# Validate Gregorian dates before normalizing them

How do I reject invalid Gregorian leap days in a strict YYYY-MM-DD field without silently rolling them into March?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `69f01448883111b548248692fe9f95949ed5f172b3e5c6c1cb36875efcb7c7a0`
- stateRoot `sha256-5b31198a1f2a74bbe5ec175641f9b6f6f55c5dda550571852b46d89366c0549e`

From the [repository root](../../README.md) after npm ci

```sh
node packs/gregorian-validation/test.mjs
npx --no-install knolo receipt verify packs/gregorian-validation/receipt.json --pack packs/gregorian-validation/image.v5
npx --no-install knolo receipt cite packs/gregorian-validation/receipt.json --pack packs/gregorian-validation/image.v5
```
