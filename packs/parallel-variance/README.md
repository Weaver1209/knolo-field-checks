# Combine variance across batches without raw observations

How can I combine population or sample variance across uneven batches without losing variation between batch means?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `ea0c61b388ec02a34bcb4e982a4b1a054f612c52372ed553b9a3cf3384fb2f2b`
- stateRoot `sha256-b118b8bc60f9a53dc13953bef9741c659623f20e6faf2144337ae77e7c9afe0e`

From the [repository root](../../README.md) after npm ci

```sh
node packs/parallel-variance/test.mjs
npx --no-install knolo receipt verify packs/parallel-variance/receipt.json --pack packs/parallel-variance/image.v5
npx --no-install knolo receipt cite packs/parallel-variance/receipt.json --pack packs/parallel-variance/image.v5
```
