# First populated delayed-EP research casebook

Built 9 November 2026. **Ten real historical examples: two per requested outcome/data category.** [Research index](README.md).

The persistent [SQLite database](data/delayed_ep.sqlite) contains **44 earnings episodes**, **3,842 NSE daily bars**, two separate data audits and ten selected case studies. Original company/filing dates were checked; all records retain source hashes and the frozen release.

The cases use a small, explicit research hypothesis. They are not practitioner-certified delayed EPs, actual brokerage trades or an independently validated trading edge. The source-informed strategy draft and actual account policy remain unchanged.

| Case | Earnings date | Category | Net P&L proxy | Net R |
|---|---|---|---|---|
| [01 · TRENT](cases/01-winner-trent-2023-08-09.md) | 2023-08-09 | WINNER | ₹2.47 | +0.0050R |
| [02 · COCHINSHIP](cases/02-winner-cochinship-2024-05-24.md) | 2024-05-24 | WINNER | ₹268.30 | +0.6215R |
| [03 · PERSISTENT](cases/03-loser-persistent-2023-01-18.md) | 2023-01-18 | LOSER | ₹-118.63 | -0.3522R |
| [04 · TCS](cases/04-loser-tcs-2023-07-12.md) | 2023-07-12 | LOSER | ₹-94.42 | -0.2081R |
| [05 · ZOMATO](cases/05-non-trigger-zomato-2024-08-01.md) | 2024-08-01 | NON_TRIGGER | — | — |
| [06 · TCS](cases/06-non-trigger-tcs-2025-01-09.md) | 2025-01-09 | NON_TRIGGER | — | — |
| [07 · KPITTECH](cases/07-blocked-kpittech-2024-01-30.md) | 2024-01-30 | BLOCKED | — | — |
| [08 · PERSISTENT](cases/08-blocked-persistent-2024-10-22.md) | 2024-10-22 | BLOCKED | — | — |
| [09 · PERSISTENT](cases/09-data-missing-persistent-2023-10-18.md) | 2023-10-18 | DATA_MISSING | — | — |
| [10 · TCS](cases/10-data-missing-tcs-2025-04-10.md) | 2025-04-10 | DATA_MISSING | — | — |

## What these examples establish

- A case database can preserve authentic earnings evidence, contemporary raw prices, causal snapshots, simulated orders/fills and non-trading outcomes together.
- The blocked cases are research-policy exclusions. The missing-data cases are actual failed intraday requests with unknown outcomes under a stricter audit.
- At least one positive example is close to breakeven and cost-sensitive. Category counts alone say little about economic usefulness.

## Full retained seed cohort

Daily-profile counts: BLOCKED: 2, LOSER: 14, NON_TRIGGER: 4, NO_SETUP: 22, WINNER: 2. All episodes remain in [the cohort export](data/all-cohort-members.csv), including initial-gate failures. The two data audits use a separate profile and are not added to daily-profile performance statistics.

The initial seeds were manually sourced, and the cohort was expanded after an initial vendor screen to obtain examples in the requested categories. The ten displayed cases were then selected by category. These are explicit selection biases; this collection is a demonstration dataset, not an unbiased validation population.

## Reproduce and inspect

[Commands, SQL, database fields and limitations](06-running-the-pilot.md). [Daily profile](pilot-profile.json). [Data-audit profile](pilot-data-audit-profile.json). [Selected-case CSV](data/selected-cases.csv).
