# Measure outage coverage and concurrency without double counting

How do I compute total outage minutes and peak incident concurrency when timestamps overlap, abut or cross a reporting boundary?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `23f1c2bd1356cac36e0b8036c2405a0153edbf724f8417b9502794b2a0bb3d7a`
- stateRoot `sha256-f4214c1f6c07a3e7dbf92e8534efe19a2f5b2efc6944730c348956bb0e5efa94`

From the [repository root](../../README.md) after npm ci

```sh
node packs/interval-coverage/test.mjs
npx --no-install knolo receipt verify packs/interval-coverage/receipt.json --pack packs/interval-coverage/image.v5
npx --no-install knolo receipt cite packs/interval-coverage/receipt.json --pack packs/interval-coverage/image.v5
```
