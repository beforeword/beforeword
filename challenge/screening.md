[Archive](README.md) · [Русский](screening.ru.md) · [Research plan](protocol.md)

# Which claims enter the first series?

[Screening log](screening.csv) · [Blank case worksheet](case.md) · [Submit a work](https://github.com/beforeword/beforeword/issues/new?template=challenge_en.yml)

The log records decisions about inclusion. The worksheet records what a particular claim rests on. The first row, `start`, marks the opening of the series.

1. **Check the start time.** The series began when [OSF made the plan public](https://osf.io/4bgud/). The log uses the [DataCite DOI registration time](https://api.datacite.org/dois/10.17605/osf.io/4bgud), 14 December 2026 at 19:29:32 UTC, as a public marker. The [OSF record](https://api.osf.io/v2/registrations/4bgud/) gives 19:28:15 UTC for registration. Its public log gives no separate release time. A check of open and closed GitHub issues found no submissions between those timestamps. The earlier registration and the clock example fall outside this series.
2. **Read the form.** Check new public GitHub issues with `[Challenge]` in the title. Only **Submit a work** or **Предложить работу** opens a candidate case. Look for a public source and exact location, a short original passage or formula and one inference. Grounds are optional. Retain the first complete claim if several appear.
3. **Order the claims.** Use the first public time at which all required material was available. Check edits and comments. For ties, use the lower issue number first. Keep later evidence with its case. Count each passage and inference pair once.
4. **Keep the history.** Append a row for each decision, including a new row if a deferred issue becomes eligible. Link related issues to the original. Once ten distinct cases qualify, keep later submissions separate. For an interim report, give the cutoff and actual count.

## Reading a row

| Column | What to enter |
| --- | --- |
| `event_utc` | Time of the decision or start, in UTC. Use ISO 8601 with a final `Z` for both time columns. |
| `issue_number`, `first_complete_utc` | GitHub issue number and first verifiable time the submission was complete. Leave unknown values empty. |
| `decision`, `reason` | Use a code below and a brief reason. Omit personal details, private contents and offensive excerpts. |
| `related_issue_number`, `case_number` | Original issue for linked entries. Keep the same case number if the source later disappears. |
| `record_path`, `registration_doi` | Case file relative to this folder once published. Record the new DOI on the start row. |

Use `include` for an eligible new case, `defer` for incomplete or inaccessible material and `exclude` for ineligible material. Use `duplicate` for the same passage and inference, `related` for replies, objections or corrections and `later` for a new claim beyond the series. Use `publish` to add a case file without counting the same claim twice.

Keep unused cells empty. Enter reasons as plain text. Before publishing a case, follow the contributor review and credit procedure in the [plan](protocol.md). Document changes to the plan separately with the date, reason and affected cases.
