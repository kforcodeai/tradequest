# EP workflow

For a daily routine drawn from the broader collection, use the [small-account trading workflow](small-account-trading-workflow.md) and its [cross-trader source comparison](cross-trader-study.md).

Start with the [operating guide](operating-guide.md), then use the [session checklist](session-checklist.md) for replay and the [236-question walkthrough](ep-workflow.md) for source detail. The workflow remains a research specification; the [parameter register](../answers/policy-parameters.json) is incomplete and authorises no live execution.

The [review](review.md) records the trading and engineering findings, corrections, source checks and remaining limits.

| File | Purpose |
|---|---|
| [operating-guide.md](operating-guide.md) | Entry/management variants, decision order, information timing, one proposed ranker, sizing, order handling, carry and research criteria |
| [session-checklist.md](session-checklist.md) | Generated checklist from all fifteen stage cards; edit the stage sources |
| [ep-workflow.md](ep-workflow.md) | Generated source walkthrough: 15 stages, 236 stable question IDs, source conflicts and research gaps; questions have anchors such as `#w10-14` |
| [build/head.md](build/head.md) | Front matter, timing map, flow diagram and contract-state map |
| [build/stages/](build/stages/) | Editable stage sources, `stage-00.md` through `stage-14.md` |
| [build/brief.md](build/brief.md) | Authoring and attribution conventions |
| [build/assemble.py](build/assemble.py) | Validation, deterministic assembly, atomic replacement of each generated file and freshness checks |
| [build/check_quotes.py](build/check_quotes.py) | Advisory normalised phrase search within individual cleaned transcript parts |
| [build/test_workflow.py](build/test_workflow.py) | Regression tests for invalid builds, preserved output, reference checks and phrase-search limits |

## Rebuild and verify

Run from the repository root with Python 3.9+; no third-party packages are needed.

```sh
python3 -I workflow/build/assemble.py          # lint; no writes
python3 -I workflow/build/assemble.py --write  # validate, then regenerate both documents
python3 -I workflow/build/assemble.py --check  # lint and fail if either generated file is stale
python3 -I -m unittest discover -s workflow/build -p 'test_*.py' -q
python3 -I workflow/build/check_quotes.py      # advisory findings
```

Validation checks missing/extra stages, nonempty required sections, unique sequential question IDs, exact allowed labels, basic citation presence in taught answers, MC/DD rule ranges, explicit blog IDs/ranges, answer/workflow references, and local links/anchors. Any validation error returns a nonzero exit code and leaves both generated documents unchanged. External links are not fetched during a build. Passing lint establishes structural integrity and reference existence, not factual support or trading validity.

The quote checker normalises case, punctuation, number ranges and editorial brackets, skips fragments shorter than four words, and reports unmatched quotation marks. `normalised_match` does **not** mean word-for-word, source-correct or speaker-correct. Near matches use four-word overlap within one transcript part. Use `--all` to inspect near matches and `--strict` to return nonzero for near, missing or unbalanced findings. Labels and nested quotes can create false positives. The earlier “1,176 verbatim” summary overstated what this algorithm could establish; this review does not claim a new exhaustive audio/quotation audit.

## Sources

- Spine: [masterclass](../videos/ep-masterclass/), including notes, cleaned transcripts, raw captions and uncertainty registers.
- Supplements: [deep dive](../videos/ep-unfiltered-deep-dive/) and [blog source cards](../blogs/README.md). Preserve source/date and strategy differences.
- Cross-references: [answers](../answers/), [agent contract](../answers/agent-contract.md), [Indian-market mechanics](../answers/india-market-reference.md).

Current policy and operational checks take precedence over historical examples and unselected defaults. Changing a research number in prose does not promote it to an executable policy.
