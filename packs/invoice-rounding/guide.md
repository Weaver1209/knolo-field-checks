# Reproducing a one-cent invoice difference

Suppose an invoice has three eligible lines priced at 0.05 each. A 10% surcharge applies to all three. The supplier charges 0.18, while your import calculates 0.17. Before flagging an overcharge, identify which amount the contract says to round and how to resolve exact ties. Two internally consistent calculation policies can produce these totals.

## Name the rounding point

Assume a currency with 100 minor units per major unit. Express each line as five cents and the rate as 1,000 basis points. One basis point is one ten-thousandth of the base. Each unrounded surcharge is 5 × 1,000 / 10,000 cents, exactly half a cent.

With ties rounded away from zero on each line, all three surcharges become one cent. The total is fifteen cents of principal plus three cents of surcharge. Rounding once for the invoice instead gives 15 × 1,000 / 10,000 cents, or one and a half cents. That rounds to two cents, making the total seventeen cents. Neither policy justifies a silent one-cent adjustment. Preserve the supplier’s original figures and record the reconciliation reason.

A third policy rounds ties to the nearest even integer. Applied per line, each half-cent becomes zero. Applied to the combined amount, one and a half becomes two. Test positive and negative examples because some rounding functions resolve negative ties toward positive infinity. For instance, JavaScript Math.round(-1.5) returns -1. A symmetric reversal policy requires -2 here.

## Keep precision until the chosen step

Read the amount as decimal text. For a two-decimal input, split off the sign, validate the whole and fractional digits, pad the fractional part on the right to two digits, then combine them into an integer. Treat additional decimal places as a validation event unless your input contract explicitly permits sub-cent prices. Currency conversion and unit prices with longer fractions need a separate scale. Keep currency codes on every row and group compatible lines before applying rates.

For exact integer arithmetic, multiply cents by the basis-point rate. Divide the absolute product by 10,000 to get a quotient and remainder. Increase the quotient by one when twice the remainder is at least 10,000. Restore the original sign. This implements ties away from zero without binary decimal input or intermediate floating-point rounding. Use a wide integer type for large batches.

## Reverse a settled invoice

Store the signed rounded surcharge, the policy identifier, and the eligible base alongside the original invoice ID. Reverse the stored signed amounts on a full credit note. Recomputing with today's rate can leave a balance even when the calculation code is correct. For partial credits, document how any residual cents are assigned and check that total credits never exceed the original charge. Reconcile each currency independently. The example demonstrates arithmetic policies only. The actual charge and reversal rules must come from the applicable agreement and invoicing requirements.
