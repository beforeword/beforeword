# Directory packages and publication history

## Text Mode 1.5.0

The [build manifest](packages/manifest.json) identifies the prepared archives by SHA-256. Both contain the full English Text Mode instruction inside the same skill. The [custom GPT draft](gpt-store/) uses a separate medium edition in English or Russian.

| Destination | Prepared files |
| --- | --- |
| Claude directory source | [plugins/claude/beforeword](../plugins/claude/beforeword/) |
| Claude package | [beforeword_claude_directory_1.5.0.zip](packages/beforeword_claude_directory_1.5.0.zip) |
| OpenAI directory package | [beforeword_openai_directory_1.5.0.zip](packages/beforeword_openai_directory_1.5.0.zip) |

The [submission record](submission-status.json) covers earlier versions. It does not document a 1.5.0 submission, approval, publication or host installation. Before uploading, compare the archive or source revision with the intended release and check eligibility in the publisher’s account. Record any new portal outcome with its date, version and supporting evidence.

## OpenAI observations on 13 October 2026

After a manual upload, the owner supplied a screenshot showing two findings: “Terms of service URL is required.” and “We are not accepting more skills-only submissions at this time.” It also shows the skill as Checking, with 0 of 1 skills checked. The screenshot does not display the package version or completed submission.

The corrected 1.3.4 ZIP included `extensions.com.openai.interface.termsOfServiceURL`, pointing to the public [terms of use](TERMS.md). The correction left the instruction unchanged. The corrected archive had not been uploaded at that observation. Its digest is recorded in [submission-status.json](submission-status.json).

The correction addressed the missing URL. The recorded intake restriction remained unresolved. The screenshot does not establish current submission eligibility.

## Earlier portal observations

OpenAI version 1.2.4 was submitted for review on 4 October 2026 (Asia/Bangkok). After submission, the portal listed beforeword as **In review**, with Publication marked **Not published**. Claude version 1.2.4 was also submitted on 4 October 2026. Its security scan passed and publication was requested; the request was waiting for an Anthropic reviewer. At that time Claude showed **Nothing published yet**. See the [status record](submission-status.json) and [recorded trials](validation/README.md).

A separate portal read on 9 October 2026 showed Claude serving 1.2.4, a pending publication request for 1.3.1 at `c8954c5`, and 1.3.2 at `dfacdd2` marked Approved. The newer publication button was disabled and the icon was waiting for review. OpenAI required sign-in. These observations do not establish submission or publication of 1.3.4.

The eight [recorded tasks](validation/README.md) used the 1.2.4 instruction in Codex without installing either plugin in a host app. The earlier unsupported addition in the Russian label case remains in the record.

## Claude — observations recorded 4 October 2026

- Repository: `beforeword/beforeword`.
- Plugin path: `plugins/claude/beforeword`.
- Branch: `main`. The source selection tracks this branch; the validation record identifies the revision observed at that step, not an immutable release pin.
- Portal: [claude.ai/directory/manage](https://claude.ai/directory/manage).
- Type: Plugin bundle.
- Contents: one instruction skill, bilingual README, project icon, MIT license notice.
- License: MIT approved by the owner on 4 October 2026; applied to the package contents.
- Source checks: after GitHub authorization, validation at `6df13fef64a039466918b8d3ef9e6ee1a3c52968` reported seven checks passed, and the GitHub connection blocker disappeared. The directory-only warnings for `documentationUrl`, `privacyPolicyUrl`, `supportUrl`, and `icon` each said **No action needed**.
- Privacy: the listing displayed the [package privacy policy](PRIVACY.md) supplied by `privacyPolicyUrl` in the Claude manifest.
- Submitted: 4 October 2026 (Asia/Bangkok), after all four owner-confirmed attestations were selected. The portal displayed **Plugin submitted for review**.
- Observed after submission: **Scan passed**. Submitted and Security scan are complete, In review is current, and Live has not yet been reached. The latest version is `v1.2.4`, marked **Scan passed**. Version checks show **Security scan passed**. Validation and directory policy show warnings; the findings contain only the four directory-only metadata warnings listed above.
- Publication requested: after **Publish** was selected on 4 October 2026, the portal confirmed **Publish requested. Your request is waiting for an Anthropic reviewer.** Publication still shows **Nothing published yet**. A request to publish is not publication.
- Pending: Anthropic reviewer approval and publication. Automatic publication is disabled.

The submission used the publisher’s account. Check contact details and permissions there before any new submission.

## OpenAI — observations recorded 4 October 2026

- Archive: `catalog/packages/beforeword_openai_directory_1.2.4.zip`.
- Format: root `plugin.json` with the Agent Plugins schema.
- Type: Skills only.
- Submission entry: follow the dashboard link in [OpenAI's submission guide](https://developers.openai.com/plugins/deploy/submission).
- English base metadata, Russian translation fields, three English starter prompts.
- License: MIT approved by the owner on 4 October 2026; applied to the package contents.
- Checks: verified publishing identity; successful ZIP import as a 1.2.4 draft; metadata marked No Issues and bundled skill marked Checks passed.
- Submitted: 4 October 2026 (Asia/Bangkok), after the owner confirmed all six attestations and they were selected in the form.
- Observed after submission: beforeword, version 1.2.4, In review; Publication: Not published.
- Privacy: [package privacy policy](PRIVACY.md) linked from the updated OpenAI manifest. This describes the instruction package and distinguishes host-provider processing and public GitHub support.
- Pending: OpenAI review and, if approved, publication.

The package includes the public project name, Russian listing metadata and a separate Russian README. Those files cannot show which language a directory displays.

## Custom GPT

The [draft](gpt-store/draft.json) records both medium editions, their source paths and their character counts. Use one complete file. Creating a GPT, sharing a link and publishing to the Store are separate actions. The package build performs none of them.

## Documentation consulted

- [Claude plugin checklist](https://claude.com/docs/plugins/pre-submission-checklist)
- [Claude submission](https://claude.com/docs/plugins/submit)
- [Claude directory eligibility](https://claude.com/docs/directory/publish)
- [Claude manifest fields](https://code.claude.com/docs/en/plugins-reference)
- [OpenAI packaging](https://developers.openai.com/plugins/build/plugins)
- [OpenAI submission and metadata](https://developers.openai.com/plugins/deploy/submission)
- [OpenAI submission errors and final limits](https://developers.openai.com/plugins/deploy/submission-errors)
- [OpenAI plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines)
