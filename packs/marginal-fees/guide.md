# Calculating a marginal fee across billing thresholds

A marketplace can advertise a lower rate after a seller reaches a billing milestone. The word “after” matters. Under a marginal schedule, each part of an invoice uses the rate attached to that slice of cumulative billing. Under a whole-invoice schedule, the platform might use the rate at the start of the invoice for the entire amount. Confirm the actual policy before modeling it. The fictional schedule below demonstrates marginal pricing.

## Set up the bands

Assume that cumulative eligible billing resets for each buyer and seller pair. The first 100.00 is charged at 20%, the next 200.00 at 10%, and everything above 300.00 at 5%. These thresholds are cumulative gross billings before service fees. Ignore taxes, minimum charges and withdrawal costs for this exercise. Keep currencies separate and compute in integer cents.

An existing buyer has already been billed 80.00. The next invoice is 250.00, so lifetime billing rises to 330.00. The remaining room in the first band is 20.00. That produces a fee of 4.00. The second band consumes 200.00 and contributes 20.00. The final 30.00 contributes 1.50. The total fee is 25.50 and the invoice yields 224.50. Applying the final 5% rate to the whole invoice would incorrectly produce a fee of 12.50 under this schedule.

## Use interval overlap

For a finite band that starts at L and ends at U, let P be previous eligible billing and N be the new invoice amount. The amount allocated to that band is `MAX(0,MIN(P+N,U)-MAX(P,L))`. In the last band, replace the first MIN term with P+N. This also works when P is exactly a threshold. The lower band receives no additional cents at that boundary. Check that all allocated amounts sum to N before multiplying them by their rates.

In a spreadsheet, give P and N separate input cells with absolute references. Put the lower threshold, upper threshold and rate in three columns. Copy the overlap formula down for the finite bands and use the unbounded formula on the last row. Show each band contribution next to it so a customer can see why the effective rate differs from the headline rate.

## Control rounding and history

Suppose fees are rounded to the nearest cent once per invoice, with ties rounded up for nonnegative charges. At 20%, two separate invoices of 0.02 produce fees of 0.004 each, both rounded to zero. A combined 0.04 invoice produces 0.008, rounded to one cent. Splitting preserves unrounded contributions while changing the rounded settlement.

Store the previous cumulative base, band version and rounding policy with each fee entry. Sort events by the platform’s settlement sequence. A refund might reverse the original fee or adjust future eligibility under a different policy. Keep refunds outside this positive-invoice formula until that behavior is specified.
