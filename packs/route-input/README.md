# Classify route input before placing a map marker

How can a directions form distinguish a decimal latitude and longitude pair from an address with numeric prefixes?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `0174738660f9c73d5d3ca1f3de5adffafde59de6cb4198f88f359bbe8d99817c`
- stateRoot `sha256-3708db6105222e7dbe5bd62867d211a893fffca8b71d6a2f30487e7e2af4d94b`

From the [repository root](../../README.md) after npm ci

```sh
node packs/route-input/test.mjs
npx --no-install knolo receipt verify packs/route-input/receipt.json --pack packs/route-input/image.v5
npx --no-install knolo receipt cite packs/route-input/receipt.json --pack packs/route-input/image.v5
```
