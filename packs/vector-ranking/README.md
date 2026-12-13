# Keep incompatible vectors out of cosine search

How should a vector search rank negative cosine matches when embedding dimensions change or a document has zero norm?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `f14cb3030c9a6e43a9064f6d5e0fec63551b17e639c218320afeeb213cd36370`
- stateRoot `sha256-49c67d44da6b8c54e4ed5cc38ed3a1e9567fc625c3ae476d61019ff679f90305`

From the [repository root](../../README.md) after npm ci

```sh
node packs/vector-ranking/test.mjs
npx --no-install knolo receipt verify packs/vector-ranking/receipt.json --pack packs/vector-ranking/image.v5
npx --no-install knolo receipt cite packs/vector-ranking/receipt.json --pack packs/vector-ranking/image.v5
```
