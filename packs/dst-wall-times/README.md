# Resolve a local meeting time through a daylight saving transition

How can I detect a skipped or repeated local time before scheduling a meeting across a daylight saving transition?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `d9c6de906a9115ac5cb7c1f1736a74d21f81db0e4a9236f6367271db21d25443`
- stateRoot `sha256-fc8693b15fbe2078fa87b8f3b5b11942b031c59453fcbfc19f73fd130bc94894`

From the [repository root](../../README.md) after npm ci

```sh
node packs/dst-wall-times/test.mjs
npx --no-install knolo receipt verify packs/dst-wall-times/receipt.json --pack packs/dst-wall-times/image.v5
npx --no-install knolo receipt cite packs/dst-wall-times/receipt.json --pack packs/dst-wall-times/image.v5
```
