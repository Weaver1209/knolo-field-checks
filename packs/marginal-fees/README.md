# Calculating a marginal fee across billing thresholds

How do you calculate a marginal platform fee for an invoice that crosses multiple lifetime billing thresholds, and when does splitting an invoice change the fee?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `ed4fe61e508bd5be1e3ba80ddd863f2ee9f6355bc4128d17773245b6083335e9`
- stateRoot `sha256-26c45be01831efd18cec84072c39b721993b69d8fcaeadcf9b934989a1ba9bd3`

From the [repository root](../../README.md) after npm ci

```sh
node packs/marginal-fees/test.mjs
npx --no-install knolo receipt verify packs/marginal-fees/receipt.json --pack packs/marginal-fees/image.v5
npx --no-install knolo receipt cite packs/marginal-fees/receipt.json --pack packs/marginal-fees/image.v5
```
