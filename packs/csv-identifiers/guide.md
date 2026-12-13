# Preserving account identifiers during a CSV import

A customer ID is a label, even if every character happens to be a digit. Changing 000731 to 731 can merge two different accounts. A long numeric ID can also lose digits when converted to a spreadsheet number. Excel documents a precision limit of 15 significant digits for numbers. Formatting a damaged numeric cell as text later cannot reconstruct the original ID. Keep the original export so the import can be repeated.

## Make a test fixture before touching the full export

Build a tiny UTF-8 file with the same headers, delimiter, quoting rules and line endings as the source. Include identifiers 000731, 731, 12345678901234567890 and 1E10. Include the name Chen, Li in one quoted field, a name containing a literal double quote in another, and a note that spans two physical lines. Preserve an empty final field in at least one record. A correct import yields four data records, four distinct identifiers and the original number of columns on every row.

The test catches two different failure modes. A parser that splits the file at every newline treats a multiline note as two records. A parser that splits a record at every comma treats Chen, Li as two columns. In the common CSV dialect used here, a double quote starts a quoted field and two adjacent double quotes inside it represent a single literal quote. Use a CSV-aware reader. Quoting a number alone does not instruct a spreadsheet to keep it as text.

## Set types before loading

In desktop Excel with Power Query, choose Data, Get Data, From Text/CSV. Select the file, check UTF-8 and the comma delimiter, and use Transform Data. Inspect Applied Steps. If an automatic Changed Type step has already converted the ID column to numbers, delete or edit that step before assigning types. Choose Text for identifiers, postal codes and references. Type dates and monetary columns separately according to the documented locale. Load the resulting table only after verifying the preview.

Use a second column for any business-approved normalization. Keep the original ID unchanged, including case and significant spaces. Decide how to treat blank identifiers and duplicates before joining to a customer table. A count of distinct strings helps, but it cannot reveal a change that happens to leave the count unchanged. Compare the actual ID strings to a trusted extract, preferably keyed by a separate immutable row reference.

## Repeat the checks after export

Save the working copy in a workbook format that retains the column types. When CSV delivery is required, read the exported bytes back through a CSV-aware parser using the same dialect and compare the resulting field values. Physical line endings or quoting choices may change without changing the logical rows. Reopening the CSV by double-clicking may trigger conversion all over again. Give the next recipient the column schema along with the file.

See [RFC 4180 section 2](https://www.rfc-editor.org/rfc/rfc4180#section-2) for the quoted-field convention used in this example.
