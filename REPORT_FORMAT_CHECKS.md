# Event report format checks

The prepared `scripts/event-report-quality.yml.example` GitHub Actions workflow
checks event directories changed by each push or pull request. It runs without
third-party Python packages. The template is not active until a maintainer with
GitHub `workflow` permission copies it to `.github/workflows/event-report-quality.yml`. A report that is modified must have both English and Chinese pages,
the required A–D sections in order, locally available linked files, and valid
science-exploration data and any source references. A source title can be a
string or an object containing English and Chinese text. When no sources have
been assessed, leave both source lists empty; any source that is cited must exist
in the source list and use the correct pre-event or post-event phase. Empty or unavailable results
must still have an explicit textual status in their section; missing scientific
results must never be invented just to pass this check.

The check applies to `events/<event_id>/` paths changed in the Git diff. Existing
unmodified reports are not checked. A complete event deletion is skipped; a
partial deletion fails when a required file or link is missing. Changes only to
shared assets do not trigger every event's validation. A pull request that edits
an old report must bring it into compliance. The workflow must be configured as
a required status check in branch protection or a repository ruleset to block
merging; the workflow alone does not change repository policy.

Run locally:

```sh
python3 scripts/check_event_reports.py --events us7000pn9s us6000qw60
python3 scripts/check_event_reports.py --changed BASE_SHA HEAD_SHA
python3 -m unittest discover -s scripts -p 'test_check_event_reports.py'
```

The validation detects required structural elements, section content, language
variants, local file links, scientific exploration fields and source IDs/phases.
When a report contains `data/bp-alignment-all-waveforms-manifest.json`, the
checker also requires each nonempty array to have a matrix, array switch and
linked inline waveform pages on both language pages. This is a static format
check; browser operation, waveform provenance and scientific validity still
need separate tests. Reports without the manifest are not asserted to have
completed waveform preparation.
It does **not** verify the accuracy, provenance or scientific interpretation of
claims, the completeness of all underlying analyses, external link availability,
visual appearance, actual browser interactions or whether a status is an honest
representation of the computation. Those still require independent review. It
also does not check all cross-page anchors or dynamic links generated in JavaScript.
