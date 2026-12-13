# Reconciling a bank export against an invoice ledger

How do I reconcile duplicated bank references, equal amounts and a single net-of-fee receipt without double counting transactions?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `11826bfb31d9b90ca04c8e7025e19ef9854a29606f7bd3b55a8fc59216be685b`
- stateRoot `sha256-a852f28e0fbfd261566e78131d27d57b63dcc9f1a69917821f2c1c6a6e76614f`

From the [repository root](../../README.md) after npm ci

```sh
node packs/ledger-reconciliation/test.mjs
npx --no-install knolo receipt verify packs/ledger-reconciliation/receipt.json --pack packs/ledger-reconciliation/image.v5
npx --no-install knolo receipt cite packs/ledger-reconciliation/receipt.json --pack packs/ledger-reconciliation/image.v5
```
