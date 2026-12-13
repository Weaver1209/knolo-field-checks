# Reconciling a bank export against an invoice ledger

A bank reference can occur more than once even when every payment is legitimate. A successful lookup proves only that a candidate exists. A reconciliation must additionally show that each accepted bank row and ledger row was used exactly once, and that every difference has an explanation.

## Prepare two independent inventories

Keep the raw files and assign stable row identifiers before sorting. Use the source transaction ID when present. Otherwise record a file identifier and original line number together. Preserve reference strings, including leading zeros. Store a separate normalized key using only transformations the issuer documents. An uppercase conversion can erase a meaningful distinction in a case-sensitive reference.

Choose a sign convention. In this example, deposits and expected customer receipts are positive. Express each amount in minor units, retain the currency, and keep the bank account or merchant account in scope. Set the cut-off using the statement's booking dates. An invoice due on Friday may appear on the bank statement the following Monday. Keep such timing differences visible rather than extending the window until totals happen to match.

## Match a concrete batch

The ledger expects four USD receipts. L1 and L2 each have reference SHOP and amount 2500 cents. L3 has reference INV7 and amount 5000 cents. L4 has reference INV8 and amount 2000 cents. The statement contains B1 with SHOP for 2500, B2 with INV7 for 5000, and B3 with INV8 for 1940.

Group both sides by account, currency, reference and signed amount. INV7 has one candidate on each side and can be matched. SHOP has two ledger candidates for one deposit. Place all three rows in the review queue. Matching B1 against both invoices would turn one real receipt into two apparent receipts. Even choosing the first invoice without evidence can misstate which customer still owes money.

The provider's settlement advice for B3 reports a gross receipt of 2000 and a processing fee of 60. Link the advice to B3 and L4, verify that 2000 minus 60 equals 1940, and retain the fee as its own accounting component. Without that advice, leave the difference unresolved. A blanket tolerance of 60 cents could hide an actual short payment.

## Prove the close

The original ledger total is 12000 cents. The bank total is 9440. The difference of 2560 consists of the 60-cent documented fee and 2500 cents of unmatched net exposure. The unresolved inventory still includes two ledger rows totaling 5000 and one bank row totaling 2500. Report both inventories as well as the net number. The same net can conceal several offsetting problems.

Reject repeated row identifiers before matching. Re-run with the source rows reversed to check that ordering never breaks a tie. Reconcile each account and currency independently. For split transfers or combined settlements, use an explicit match group with all member identifiers and settlement evidence. Require each identifier to belong to at most one accepted group.
