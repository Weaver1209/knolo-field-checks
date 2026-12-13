# Recover a fleet percentile from compatible latency histograms

How can I compute a fleet p95 from nonuniform request volumes when one server has a very slow tail?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `72a9fad3be3ddc9270dc2e6971fa0f691fbd88e896c59864a06553e44da4cbf3`
- stateRoot `sha256-2c4af323549f13d7ca42c1210646c542e08e62ce98ad219cedf58cf786c9052a`

From the [repository root](../../README.md) after npm ci

```sh
node packs/percentile-aggregation/test.mjs
npx --no-install knolo receipt verify packs/percentile-aggregation/receipt.json --pack packs/percentile-aggregation/image.v5
npx --no-install knolo receipt cite packs/percentile-aggregation/receipt.json --pack packs/percentile-aggregation/image.v5
```
