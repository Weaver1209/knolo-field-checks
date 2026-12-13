# Reproducing a one-cent invoice difference

Why can three 0.05 invoice lines at a 10% rate differ by one cent between line rounding and invoice rounding, and how can a credit note reverse the exact charge?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `0a94fcfedf2cd0fbd170b4f924fa18cddeb1a809967e47faacf53509b285b95f`
- stateRoot `sha256-cfc756c78d290a811bde4e2d1d91b5aaf22b5a0a056cb2d8f119110a2a570654`

From the [repository root](../../README.md) after npm ci

```sh
node packs/invoice-rounding/test.mjs
npx --no-install knolo receipt verify packs/invoice-rounding/receipt.json --pack packs/invoice-rounding/image.v5
npx --no-install knolo receipt cite packs/invoice-rounding/receipt.json --pack packs/invoice-rounding/image.v5
```
