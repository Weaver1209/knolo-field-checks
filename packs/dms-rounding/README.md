# Format decimal coordinates as degrees, minutes and seconds

Why does 12.1 degrees display as 12°05′59″, and how should a DMS formatter carry seconds and preserve the hemisphere?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `8bde2c3e004e3e7067d99b98b29b87378048a094b4d72e8b3e1adc773f0dc19a`
- stateRoot `sha256-62c3a9f282ae8f529c7a6355b88f78ee47c57c5b3c65e275a077ba48922f7fc9`

From the [repository root](../../README.md) after npm ci

```sh
node packs/dms-rounding/test.mjs
npx --no-install knolo receipt verify packs/dms-rounding/receipt.json --pack packs/dms-rounding/image.v5
npx --no-install knolo receipt cite packs/dms-rounding/receipt.json --pack packs/dms-rounding/image.v5
```
