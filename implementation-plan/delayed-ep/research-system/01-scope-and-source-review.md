# Scope, source reconciliation and unanswered questions

**10 November scope update:** there are now [two implementation versions](README.md): a small [POC](poc/README.md) to execute existing rules and research one change at a time, and a [full system](full/README.md) that expands the same loop as evidence/workload justify it. Both use the [shared failure analysis and running log](08-research-loop-and-logs.md). The discussion below records the original source reconciliation; the POC does not inherit the full deployment prerequisites.

The latest request sets the scope: design an entire research system that can repeatedly challenge and improve the delayed-EP mental model. The supplied documents are inputs, not instructions to start an unbounded trading experiment during this planning task.

## What the two drafts contribute

The [master prompt archive](sources/master-prompt.original.md.txt) covers setup definitions, full-population data, event-driven simulation, hypothesis loops, exploration, holdouts and outputs. It already recognizes that a profitable result cannot be manufactured. Its main gap is enforcement: it describes what an agent should remember without specifying the persistent contracts, access boundaries and transaction rules that make those obligations reliable.

The [single-agent discussion archive](sources/single-agent-discussion.original.md.txt) recommends one researcher and four files, warns against spending all effort on infrastructure, and preserves a useful research-first principle. Its single-agent-only scope conflicts with the user's latest system request. We retain thin vertical delivery and reject neither negative results nor inconclusive findings; we replace the four-file state model with durable, typed research records.

Both originals are preserved byte-for-byte and hashed in [source-study.json](sources/source-study.json). The existing [research-agent prompt](../research-database/07-research-agent-prompt.md) becomes a worker brief subordinate to the platform's data, budget, evaluation and permission contracts.

| Concern | Already answered in the drafts | System addition |
|---|---|---|
| Delayed-EP families | Initial reaction, later formation, pullback/reset and quiet response differ | Versioned ontology; separate cohorts/profiles; no silent family merging |
| Definition before optimization | Baseline and rule grammar must be explicit | Compiler refuses unresolved fields; source-to-rule decisions have owners and versions |
| Full cases | Keep wins, losses, non-triggers, blocks and missing data | Population manifests, discovery coverage, denominator reconciliation and deduplication |
| Availability | Use information knowable at the decision | Original/revision clocks, causal feature contracts, historical reference and prefix tests |
| Research loop | Diagnose, propose, test, retain/reject | Typed hypotheses, all-trial ledger, immutable results, bounded scheduler and ancestry |
| Explore/exploit | Search adjacent improvements and broader mechanisms | Explicit queue allocation, information/cost priorities, controls and no hidden budget resets |
| Honest evaluation | Chronological splits, uncertainty and final holdout | Actual evaluator permissions, exposure accounting, one-use receipts and independent promotion |
| Robustness | Different times, regimes, costs and issuers | Frozen conditional meta-policy, funded cash competition and declared support boundaries |
| Persistence | Logs and resumable memory | Transactional reservations, content-addressed artifacts, leases, retries and recovery |
| Feasibility | Modular implementation and real data needed | Data qualification gates, reuse decisions, phased engineering work and operational acceptance |

## What exists in this workspace

The [delayed-EP plan](../README.md) and source notes provide a rich teaching model, sixty earlier questions and many planned scenarios. The current priority is V04 post-reaction continuation; V05 pullbacks, V06 resets and V09 quiet responses remain distinct. The [source-informed profile](../source-informed-profile.json) is intentionally incomplete and cannot yet compile into the final mechanical strategy. No numeric thresholds from the older DR comparator are promoted implicitly.

The [research database](../research-database/README.md) is a functioning restricted daily pilot. Its latest release is `pilot-5347e7dc0a9eae1dca21`, containing 44 sourced earnings episodes across nine stocks, two separate data audits and 3,842 normalized NSE daily bars. It retains raw source objects and hypothetical decision/fill ledgers. The ten published cases were selected by outcome. The pilot is useful for regression, provenance design and exposing failure modes; all of it is development-exposed evidence.

Its independent episode sizing, proxy fees, narrow event set and daily execution assumptions cannot establish funded portfolio edge or historical fill quality. Existing positive examples include a near-breakeven result sensitive to charges. That is a reason to improve the research process, not to fit thresholds to turn these examples into convincing wins.

Nine repositories are cloned and commit-pinned. The [prior repository study](../research-database/01-repository-review.md) inspected 39 selected files. This plan extends the study to four additional context/decision helper files, for 43 hashed paths in total. This is a targeted source review, not a full audit or reproduction of third-party backtests. None of those applications was run for this planning task.

## What must be answered before credible experiments

| Question | Current answer | Required resolution |
|---|---|---|
| What exact mental model is the baseline? | FT continuation priority is clear; structure/trigger/management grammar remains open | RS01/RS09: explicit decisions and a complete immutable baseline; alternatives are separately registered |
| Which stocks/events belong in the study? | NSE cash long is the initial executable scope | Historical universe, calendar span, event categories, eligibility, delistings and coverage manifest |
| What does a correct setup label mean? | Source lessons exist; reproducible annotation grammar does not | Blind rubric, dual reviews, disagreement and adjudication; separate semantic accuracy from P&L |
| When was each fact knowable? | Pilot event dates are authenticated, many clocks reconstructed | Historical publication precision and revisions; prospective original receipts; no fabricated intraday precision |
| Are fundamentals/expectations usable? | Not yet broadly qualified | Original filings with period/scope reconciliation; historical consensus only with rights and snapshots |
| Can the proposed entries be filled? | Pilot uses explicit assumptions | Historical restrictions and finer data where needed; uncertain fill bounds and capacity stress |
| What is funded portfolio performance? | Not established | Frozen research capital, cash/settlement, fees, actions, simultaneous signals and risk allocation |
| Is there unseen evidence? | Existing cases and charts are exposed | Exposure audit; new untouched partitions under isolation, or genuinely new forward data |
| What counts as success? | Consistent profitable rules are desired | Preregistered economic/risk/coverage/uncertainty criteria before selection; thresholds are research-policy decisions |
| Can the system trade live? | No; actual account policy unset | Outside this research release; future account and execution qualification remain separate |

## Scope and non-negotiable invariants

Initial research execution is long ordinary NSE cash equities. BSE coverage, shorts/borrow, derivatives, options and same-day late EP are extensions requiring their own data and execution contracts. The model accepts daily, weekly and intraday features only when their clocks and coverage qualify; a daily-only experiment cannot claim one-minute trigger assurance.

Integrity requirements are fixed: no future observations, survivorship rewriting, fabricated fills, hidden failed trials, final-holdout reuse as new evidence, or dropping inconvenient unknowns. Trading hypotheses are tunable: base geometry, relative volume, trigger, stop, trail, add, exit and market eligibility. The platform must keep these categories distinct.

“Works across situations” means testing a frozen policy across declared situations, reporting where it is supported and where it abstains. A rule selected separately after seeing each regime and stitched into one equity curve is an invalid test of an adaptive strategy. Small unsupported subgroups remain inconclusive; the objective does not require positive returns in every tiny historical bucket.

The entire model must remain challengeable. If event-linked continuation adds no value over a simpler price/volume setup after costs and exposure matching, the system should report that and preserve the simpler comparator.
