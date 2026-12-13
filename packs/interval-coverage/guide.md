# Measure outage coverage and concurrency without double counting

Three alerts arrived for a single service. One lasted from 08:55 to 09:15, another from 09:10 to 09:25, and the final one from 09:25 to 09:40. The report covers 09:00 through 10:00. The question is how long at least one incident was active within that hour.

## Set the reporting contract

Translate timestamps to the same UTC timeline before subtraction. Treat each interval as including its start and excluding its end. Clip starts to the later of the alert start and report start. Clip ends to the earlier of the alert end and report end. Drop empty intersections. Reject reversed input before clipping, since dropping it as empty can conceal a recording error. For an unresolved incident choose a declared observation cutoff and report that the interval is still provisional.

Deduplicate retry deliveries by stable incident ID if the source can resend an alert. Two different alerts with the same times are allowed to affect concurrency. For multi-service reports, group by service before applying this algorithm unless the requested measure is time with any service affected.

## Sweep the changes

Record a positive one at every clipped start and a negative one at every clipped end. Combine all changes at the same timestamp. Sort timestamps and carry the active count across successive gaps. For each gap with a positive count, add the duration once to coverage. Multiply the gap duration by the count for incident-minutes. Track the largest count carried across a positive-length gap for peak concurrency.

The example gives ten minutes with a single incident, five minutes with two, another ten minutes with one, and fifteen minutes with one. The combined coverage is 40 minutes. Incident-minutes total 45. Peak concurrency is two. At 09:25 one alert ends and another begins. They never overlap. Processing a start before an equal-time end and immediately recording a peak could manufacture an overlap.

## Check the meaning before publishing

An alert can describe degradation or an internal retry while customers continue to receive service. Use these figures as downtime only when incident status directly represents customer unavailability. If that condition holds for the example, twenty of sixty minutes were available. Do not extrapolate that proportion to a month. Multiple regions serving different customer populations need an explicit weighting policy.

The reference implementation uses integer minute offsets. It also works with integer epoch milliseconds within safe arithmetic ranges. The test enumerates pairs of small intervals, including zero-length and out-of-window records, and compares every result with an independent minute-by-minute tally.
