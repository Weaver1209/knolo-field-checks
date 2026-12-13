# Attendance dashboards with unequal schedules

A weekly register can give two reasonable answers to “What was attendance?” Ask whether the reader wants the proportion of scheduled seats occupied or the average pupil’s attendance rate. Unequal schedules make those numbers differ. Publish both under separate names if both decisions matter.

## Define one row

Build a long table with one row for each scheduled pupil and lesson pair. Keep a stable pupil identifier, lesson identifier, state, and optional score. Generate the eligible pairs from the roster using enrolment dates before joining the register. A pupil who enrolled on Wednesday has no missing Monday record. A pupil who was absent on Thursday needs a Thursday row. Deduplicate on both identifiers together and stop if two records disagree. A repeated import must never count a lesson twice.

Use four states in a closed week. Present and Absent contribute to the schedule. Cancelled and Excused contribute to neither side of the rate under this particular policy. A different institution may count excused absences, so record this choice in the report. Keep pending marks out of a closed report by flagging the period as incomplete until someone resolves them. When generating a live view, disclose the pending count alongside a provisional rate.

## Work through a small register

Asha attended three of four eligible lessons. Her scores were 4, blank, and 2 on a scale from zero to five. Ben attended one of one and scored zero. Chen had one excused lesson and no eligible lessons.

* Four seats were occupied out of five eligible seats. The seat-weighted class attendance rate is 80%.
* Asha's rate is 75% and Ben's is 100%. The equally weighted pupil mean is 87.5%. Chen has an undefined rate, so leave Chen out of that mean and show a dash on the pupil row.
* Three observed engagement scores total six. The observed mean is 2.0 and the scoring coverage is three out of four attended lessons, or 75%. Zero is a valid observed score. The blank is an uncollected observation.

## Implement the summary

In Excel, name the source table Register. Use a helper column Eligible with `=--OR([@State]="Present",[@State]="Absent")` and a column Here with `=--([@State]="Present")`. Calculate seat attendance with `=IF(SUM(Register[Eligible])=0,"",SUM(Register[Here])/SUM(Register[Eligible]))`. Repeat the sums with SUMIFS against each pupil ID for the individual rates. An AVERAGE of the resulting numeric rates excludes the empty strings. Guard the all-empty case with COUNT first.

For engagement, create a Scored column with `=--AND([@State]="Present",ISNUMBER([@Score]))`. Validate the score range separately. Divide the sum of scores where Scored equals one by the sum of Scored. Divide that count by the sum of Here for coverage. Leave either quotient blank when its denominator is zero. Retain full precision until formatting. Before sharing, compare the totals with the register by hand for one closed week and check that scored lessons never exceed attended lessons.
