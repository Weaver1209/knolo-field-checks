# Assign weekly reports to the correct ISO week-year

A shop totals sales from Monday through Sunday. The week beginning Monday, December 28, 2020 ends on Sunday, January 3, 2021. Its seven dates share one ISO reporting key, 2020-W53. If you combine the ordinary calendar year with an ISO week number, Friday's sales on January 1 get the misleading key 2021-W53. The ISO year 2021 only has 52 weeks.

## Let Thursday identify the year

ISO weeks run from Monday, day one, through Sunday, day seven. The first week of a year contains January 4. Equivalently, it contains the first Thursday. In a week that straddles two calendar years, Thursday always falls in the year holding at least four of its days. That gives a direct computation of the week-year.

Start with the reporting date. Compute its weekday with Monday as one. JavaScript getUTCDay returns zero on Sunday, so change that zero to seven. Move by four minus the weekday in days to find the Thursday of the same week. Take the Gregorian year of this Thursday as the ISO week-year. Find January 4 in that year and move to its Thursday by the same procedure. The whole number of seven-day intervals between the two Thursdays, plus one, is the ISO week number.

For January 1, 2021, the weekday is five. Subtract one day to get Thursday, December 31, 2020. The Thursday of the week containing January 4, 2020 was January 2. Exactly 364 days separate the Thursdays. Divide by seven and add one to get week 53. The opposite transition occurs on December 30, 2024, a Monday that belongs to 2025-W01.

## Decide the reporting date first

Before grouping events, convert every timestamp to the calendar date in the business time zone. An event at 00:30 UTC on Monday can still be a Sunday sale in Los Angeles. The implementation uses UTC only as a stable arithmetic space for the chosen date. It never divides the elapsed local milliseconds between two midnights by a fixed day length. A daylight saving transition can make such an interval shorter or longer than 24 hours.

Use a zero-padded week number so sorting text keys preserves chronology. Store the weekday separately when you need reversible dates or weekday summaries. In PostgreSQL use ISOYEAR and WEEK together, as documented in [date and time functions](https://www.postgresql.org/docs/current/functions-datetime.html#FUNCTIONS-DATETIME-EXTRACT).

## Verify the boundary conditions

Run `node test.mjs`. It compares the Thursday method against a second computation based on the Monday of the week containing January 4. The comparison covers every day from 2000 through 2399, a complete Gregorian cycle. Counting the intervals between those Mondays gives 71 years with 53 weeks in the cycle. This count also follows from 146,097 days divided by seven, less 400 ordinary 52-week years.
