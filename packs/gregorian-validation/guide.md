# Validate Gregorian dates before normalizing them

A payroll import receives a hire date of 2023-02-29. A date constructor that accepts overflow can convert that to March 1 and let it pass. The spreadsheet now contains a plausible but invented hire date. Treat parsing as a sequence of explicit checks, and keep the original text alongside a validation error so the person who supplied the file can correct the row.

## Specify the accepted language

This field accepts four ASCII year digits, a hyphen, two month digits, a second hyphen and two day digits. The supported years are 0001 through 9999. The calendar is proleptic Gregorian, meaning that you apply the Gregorian rules even to dates before their historical adoption. Historical archives may need another convention. Year zero is deliberately outside this field's contract even though some date libraries support astronomical year numbering.

Validate the entire string first. Reject leading and trailing whitespace, variable-width integers, time suffixes and alternate delimiters. If the surrounding file format permits padding, remove it at the file boundary with an explicit rule. Keeping that rule separate avoids quietly accepting damaged input in other callers. After the shape check, parse the three groups as decimal integers.

## Determine the last legal day

A year divisible by four is a leap year unless it is divisible by 100 and fails the 400-year exception. In integer arithmetic test divisibility by 400 first, then accept other multiples of four only if they are not multiples of 100. Thus 1900 and 2100 have 28 days in February. Both 2000 and 2400 have 29. The [US Naval Observatory's leap-year overview](https://aa.usno.navy.mil/faq/leap_years) gives the calendar rule.

Check the month before indexing a month-length table. Reject day zero even if a date constructor would interpret it as the final day of the preceding month. Test the upper limit against the selected month and year. For a valid date, return its calendar fields or canonical text. A date-only value has no inherent time zone. Converting it to midnight UTC and then displaying local time can shift the day for users west of Greenwich.

## Verify a complete calendar cycle

Every 400 consecutive Gregorian years contain 100 multiples of four, four multiples of 100 and one multiple of 400. The result is 97 leap days and 146,097 calendar days. The tests enumerate candidate days zero through 32 for every month in a full 400-year cycle. An independent UTC calendar walk supplies the set of accepted strings. It advances by one day from a known valid date and never asks a constructor to decide whether an unknown date is valid.

Run `node test.mjs`. It checks the cycle totals, common formatting mistakes, dates near the minimum year and century transitions. The test also demonstrates how JavaScript normalizes an invalid February date when you construct a timestamp from numeric components. Avoid relying on Date.UTC for small years, since numeric inputs 0 through 99 receive a legacy 1900 offset.
