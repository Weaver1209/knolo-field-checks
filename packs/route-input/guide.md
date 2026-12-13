# Classify route input before placing a map marker

A directions form accepts street addresses and decimal coordinates in one input. A traveler opens a link containing “34 West 34th Street, 12th Floor”. The app divides the text at the comma and calls parseFloat on both pieces. That function reads leading numbers and stops at the first character it cannot consume. The app places the start marker at latitude 34 and longitude 12. If the routing service trusts a supplied location, the normal address lookup never runs.

## Write a narrow contract

Choose exactly one display order for unlabelled coordinate pairs. This example accepts latitude first, longitude second. It returns an object with named fields. Convert to the GeoJSON order of longitude then latitude only where you build the geometry. Range checks cannot infer order. For example, both 48.8566, 2.3522 and 2.3522, 48.8566 satisfy the bounds. If the UI offers a copy button, round-trip a copied point through the directions parser in a test.

The parser recognizes two decimal tokens separated by one comma. Each can have a sign. An integer, a fraction with a leading zero, and a fraction without that zero are all acceptable. This example also accepts an exponent because its links may be generated from JavaScript numbers. Whitespace is allowed around tokens. The policy rejects internal spaces, grouping separators, hexadecimal literals and trailing letters. A value consisting only of spaces must never become zero through Number coercion.

## Keep three outcomes

When both tokens are complete numeric strings, convert them and check finite values. Latitude must lie between −90 and 90 inclusive. Longitude must lie between −180 and 180 inclusive. Distinguish an out-of-range numeric pair from an address so the form can explain what went wrong. Text that fails the numeric grammar remains an unresolved query. Pass the original spelling to the geocoder or ask for clarification. An empty input clears the endpoint.

Consider “33.86 S, 151.20 E”. Discarding the suffixes puts Sydney north of the equator. Leave that input unresolved unless a dedicated hemisphere parser understands both suffixes and signs. Similarly, a string such as “12,5, 45,2” is ambiguous when the comma can be the decimal mark or separator. A localized form can use separate labeled fields or explicitly document another delimiter.

## Test the integration seam

Cache a resolved location against the exact query it describes. If a user edits a coordinate into an address, drop the old location immediately. During submission, attach the stored point only if the stored query still matches the current input. Otherwise the request must contain just the new text. Apply this rule when loading URLs, editing the form and reversing endpoints.

Run `node test.mjs`. The tests include address prefixes, a southern hemisphere example, malformed exponents, valid numeric endpoints, a GeoJSON round trip and an edit that would otherwise send an obsolete marker. All tests run without network requests.

Reference for positional ordering: [RFC 7946 section 3.1.1](https://www.rfc-editor.org/rfc/rfc7946#section-3.1.1).
