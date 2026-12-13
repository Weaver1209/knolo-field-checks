# Resolve a local meeting time through a daylight saving transition

A booking form accepts a date, a clock time and a time zone. Two people request 01:30 in New York on November 3, 2024. One means the first 01:30, when the UTC offset is −04:00. The other means the second 01:30, after the offset changed to −05:00. Their meetings start an hour apart. On March 10 of the same year, 02:30 in New York never occurs. A calendar that silently repairs both inputs can send the wrong reminder.

## Start from the user's intent

Collect a local wall time and an IANA time zone identifier such as America/New_York. A three-letter abbreviation is often ambiguous. A numeric offset can identify one instant for a given wall time, but it cannot tell you the rules for next month's recurrence. Keep the chosen zone when the user intends a series of local appointments.

For the November meeting, offer both choices with offsets. The first maps to 05:30 UTC, the second to 06:30 UTC. For the March gap, ask for a different time or apply an explicitly documented rescheduling policy. Moving forward by the size of the gap and moving to the first valid clock reading are different operations. In New York the former gives 03:30 and the latter 03:00.

## Verify a resolver by round trip

The included offline test implements a deliberately simple reference search using Intl.DateTimeFormat. Treat the requested fields as UTC to obtain a numeric anchor. The anchor is just arithmetic scaffolding. Enumerate offsets from −14 to +14 hours in whole minutes. For each, subtract that offset from the anchor to produce a candidate instant. Format the instant in the requested zone using a Gregorian calendar, Latin digits and a 00–23 clock. Keep only candidates whose local year, month, day, hour and minute match all requested fields. Sort the results by instant.

This search makes 1,681 formatter calls per input. Use it as a test oracle for modern minute-resolution dates in the advertised range, with a timezone database that supports the zones under test. It deliberately excludes historical sub-minute offsets and leap seconds. In production prefer a timezone-aware library that exposes disambiguation, such as Temporal.ZonedDateTime with an explicit disambiguation option. The [Temporal timezone guide](https://tc39.es/proposal-temporal/docs/timezone.html) explains why converting a wall time can have multiple answers.

## Test policies beyond one-hour shifts

Australia/Lord_Howe moves its clocks by thirty minutes. A resolver that checks only plus or minus one hour misses a valid occurrence there. Pacific/Apia skipped December 30, 2011 during a change of civil time zone. A missing local time can therefore reflect a political change independent of a seasonal clock rule.

Run `node test.mjs` with Node and full ICU data. It checks ordinary times, transition boundaries, two kinds of fold, two kinds of gap and a quarter-hour offset. For an accepted booking store the resolved instant, zone and selection policy. For recurring meetings generate each new local date and resolve it again, so a 09:00 meeting stays at 09:00 across offset changes.
