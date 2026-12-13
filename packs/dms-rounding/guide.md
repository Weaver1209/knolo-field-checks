# Format decimal coordinates as degrees, minutes and seconds

A surveying export gives you a latitude of 12.1 degrees and a longitude of −77.1 degrees. Your map menu displays 12°05′59″N 77°05′59″W. Both axes lost one second. At the equator, a second of latitude spans about 31 metres, enough to identify the wrong side of a street.

## Reproduce the lost second

A decimal tenth of a degree equals exactly six angular minutes. JavaScript stores 12.1 as a binary floating point number. Subtract 12 and multiply by 60 and you get 5.999999999999979. If the formatter truncates minutes and then truncates the leftover seconds, both integers end up below the intended value. Printing extra decimal digits on the final string cannot recover the missing carry.

Choose the display precision before breaking the angle into components. For whole seconds use 3,600 units per degree. For hundredths of a second use 360,000 units per degree. Work on the absolute value so that a negative latitude rounds by the same rule as its positive counterpart. Multiply once, round once to an integer, then divide that integer into degrees, minutes and seconds using integer quotients and remainders. Choose N or S for latitude and E or W for longitude from the input sign.

## Check rollover and sign

Take 10.999999 degrees. Multiplication by 3,600 gives 39,599.9964 seconds. The nearest integer is 39,600. Dividing by 3,600 yields eleven degrees with zero remainder, so display 11°00′00″. Rounding just the seconds component might produce 10°59′60″, which breaks parsers that require seconds below 60.

For this display contract the equator is N and the prime meridian is E, including JavaScript negative zero. A nonzero southern value that rounds to zero still gets S. If your product uses unsigned zero, specify that separately and test the two policies independently. Keep the unrounded numeric coordinates for routing, sorting and export. A copied display string only promises the chosen angular resolution.

## Production boundaries

Reject invalid axes, nonfinite numbers, latitude outside ±90 and longitude outside ±180 before rounding. Otherwise an out-of-range coordinate can appear valid. A north or south pole still has a valid latitude even if a particular map projection cannot show it. Geographic validity belongs in this formatter. Projection clipping belongs in the map renderer.

The included implementation accepts zero through three fractional digits and uses the JavaScript nearest-integer rule on positive magnitudes. Decimal values extremely close to half a tick can arrive slightly above or below that threshold. If a contract requires exact decimal tie handling, keep the original decimal text and round a scaled rational with integer arithmetic. For example, represent 12.125 as 12125 divided by 1000 and multiply its numerator by the tick count per degree before division.

## Verify offline

Run `node test.mjs`. It checks the two lost seconds, rollover into a new minute or degree, invalid input, endpoint values and formatting precision. A deterministic sweep reconstructs the magnitude from the display and bounds the error by half a tick, with a small tolerance for floating point comparison.
