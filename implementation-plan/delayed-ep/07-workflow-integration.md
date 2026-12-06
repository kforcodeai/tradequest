# Integration with the full EP workflow

[Index](README.md). This extension changes the first research priority; it reuses the original [236-question plan](../stages/README.md) for shared engineering controls. It does not claim that every Day-0-specific question has the same answer for a daily delayed setup.

**Source update:** the table below retains the earlier DR comparator's question mapping. For current V04 post-reaction priority, apply the [source-informed Indian adaptation](10-indian-market-adaptation.md): strong initial reactions are allowed, structure/entry/management need explicit closure, and no quiet-first, five-bar or SMA10 rule is inherited automatically. Shared data/risk/execution controls continue to apply.

## All fifteen stages

| Stage | Delayed-EP implementation / inherited or changed behaviour | Detailed questions |
|---|---|---|
| S0 | Discover all actual earnings, not only qualifying gap days. Preserve no-gap, adverse, late and missing events | DEP-Q01–DEP-Q10 |
| S1 | Measure mature outcomes by DR cohort. Keep market/season permission explicit; do not import Day-0 success as a proven DR gate | DEP-Q07, DEP-Q49–DEP-Q54 |
| S2 | Evening results ingestion/review seeds a multi-session event watch ledger | DEP-Q04–DEP-Q08, DEP-Q11 |
| S3 | Morning refresh reconciles events, reference, account and the next-session entry proposals | DEP-Q11, DEP-Q17–DEP-Q24 |
| S4 | Gap screen becomes an auxiliary diagnostic. Core discovery does not require an initial gap | DEP-Q02, DEP-Q05, DEP-Q08 |
| S5 | Apply deterministic base/trend/extension checks to available daily bars, with evidence-backed optional context | DEP-Q13–DEP-Q16, DEP-Q18 |
| S6 | Authenticate catalyst and materiality; preserve unit/period/sign/consensus unknowns and review timing | DEP-Q06–DEP-Q07, DEP-Q46, DEP-Q49 |
| S7 | Common ranking/account allocation; one issuer's manual/other-variant risk is included | DEP-Q09, DEP-Q23, DEP-Q28, DEP-Q35 |
| S8 | Lock entry/stop/expiry/management profile and capability evidence before risk reservation | DEP-Q15, DEP-Q22–DEP-Q24, DEP-Q30 |
| S9 | Replace opening one-minute signal with completed daily confirmation, then bounded next-session execution | DEP-Q16–DEP-Q20 |
| S10 | Shared constrained sizing, event INR allowance, costs, cash, joint stress and reservations | DEP-Q25–DEP-Q29, DEP-Q41 |
| S11 | Shared fill/protection coordinator; specific daily management replaces the fast Day-0 cost trail | DEP-Q30–DEP-Q31, DEP-Q33, DEP-Q43 |
| S12 | Planned swing carry with funded/sellable exposure; scheduled-result cutoff and blocked-exit handling | DEP-Q32–DEP-Q33, DEP-Q44 |
| S13 | DR is V09. FT/PB/FR remain distinct V04/V05/V06 extensions; no baseline add or re-entry | DEP-Q01–DEP-Q03, DEP-Q12, DEP-Q34–DEP-Q36 |
| S14 | Reconstruct all gates, costs, skips, actual/simulated fills and outcomes; compare at event/portfolio level | DEP-Q47, DEP-Q49–DEP-Q60 |

Original source-card/requirement counts remain 15/118/236. This extension adds 60 scoped questions and 32 planned scenarios; it does not overwrite the original W identifiers or add them to the original count.

## All 29 account-policy fields

The source [account register](../../answers/policy-parameters.json) remains unchanged, with null values. Research thresholds in [the profile](research-profile.json) do not populate an account policy. A compiler must map selected profile versions plus resolved account/capability values before claiming executable completeness.

| Parameter ID | Delayed-EP resolution requirement |
|---|---|
| entry_variant | Proposed `DEP-DR-BASE-1` / V09; DP04 must freeze the research version |
| holding_objective_and_management | Proposed `DEP-DAILY-HOLD-1`; full daily/carry package in DEP-Q30–DEP-Q33; DP07 |
| risk_base_definition | Reconciled account/research equity basis; DP06 |
| attempt_risk_fraction | Account or declared simulation allowance; no value inferred from strategy; DP06 |
| event_loss_budget | Frozen INR parent budget including earlier Day-0/manual attempts, costs and reservations; DP06 |
| event_attempt_and_add_limits | One baseline opportunity, no re-entry/add; inherited earlier attempts still count; DP04/DP06 |
| issuer_notional_cap | Aggregate holdings, entries and manual exposure; DP06 |
| portfolio_planned_loss_cap | Sum costs/allowances plus working risk; DP06 |
| portfolio_stress_loss_cap | Current-mark joint overnight/circuit/no-buyer scenarios; DP06 |
| sector_and_theme_caps | Dated group memberships and joint exposure, not independent scanner budgets; DP06 |
| drawdown_and_session_loss_actions | Explicit new-risk inhibition and risk-reduction rules; DP06/DP12 |
| cash_and_charge_reserves | Delivery funding, actual/reserved charges and settlement availability; DP06/DP10 |
| universe_eligibility_policy | Proposed NSE ordinary mainboard scope; dated actual eligibility/product rules; DP02/DP06 |
| event_authenticity_and_materiality | Original results plus reviewed materiality rubric and revisions; DP01/DP03 |
| market_context_permission | Explicit DR research/account regime rule or declared no-filter choice; DP06 |
| gap_discovery_threshold | Core discovery has no minimum gap; response bucket g0 is a separate proposed classification feature; DP04 |
| earnings_feature_thresholds | Materiality rubric and comparable facts; no invented mandatory growth/surprise threshold; DP03 |
| volume_and_RVOL_policy | Proposed full-session share volume / prior-20 median; exact phase basis, price-only comparator; DP02/DP04 |
| breadth_and_VIX_policy | Optional descriptors unless the selected market-permission policy requires them; DP06 |
| trigger_and_invalidation | T, base-derived S, pre-entry signal-low breach, expiry and daily exits; DP04/DP07 |
| entry_slippage_and_max_fill | Frozen Emax plus actual quote spread/depth and bounded order; DP04/DP05 |
| exit_allowance_and_gap_stress | Adverse per-share exit allowance and multi-session stress; not capped by S; DP06 |
| cost_model_version | Actual effective-dated quantity/product/venue cost function; DP10 |
| liquidity_and_exit_capacity | Quantity-sensitive entry/exit participation, spread and blocked-exit horizon; DP05 |
| quote_and_feature_freshness | Daily finality plus measured live/reference/review/quote validity; DP09 |
| order_expiry_and_unknown_state_actions | One next-session window, proposed 30-second remainder timeout and reconcile-before-release; DP08/DP09 |
| protective_order_capability | Actual residual coverage across intraday/overnight phases and delivery authorization; DP08 |
| incident_and_new_risk_kill_policy | Feed/order/account/protection uncertainty, fencing, operator and recovery; DP08/DP12 |
| readiness_evidence_and_review | DP-G0–DP-G4 and shared G0–G4, economic and operational evidence; DP11/DP12 |

## Changes to the shared plan

The main README and D11 proposal now prioritize source-informed V04 research. WP07 freezes and implements its complete profile; WP12 supplies the chosen management; WP13 expands into distinct family variants. The existing V09 profile and the table's detailed DR rules remain a comparator. V01/V02/V03 remain documented alternatives. No live source-policy field is changed by this planning-priority update.
