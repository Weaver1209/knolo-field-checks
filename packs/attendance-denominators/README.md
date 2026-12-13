# Attendance dashboards with unequal schedules

How should an attendance dashboard calculate the class attendance rate and mean engagement when schedules differ and some present pupils have missing scores?

[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)

Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.

- SHA-256 `b556b809b267d7cd3e4dfcbb7444af2102bef7470a1b262d2d168e2dbb926be5`
- stateRoot `sha256-1c6fc42a11dc1349dd06e3cc1f54eaa79ca07cd85ea015f22261692d946b58e7`

From the [repository root](../../README.md) after npm ci

```sh
node packs/attendance-denominators/test.mjs
npx --no-install knolo receipt verify packs/attendance-denominators/receipt.json --pack packs/attendance-denominators/image.v5
npx --no-install knolo receipt cite packs/attendance-denominators/receipt.json --pack packs/attendance-denominators/image.v5
```
