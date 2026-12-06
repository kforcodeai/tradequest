## 52. Young EPs: screenshot fields and scan reproducibility

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Bonde's 2025 young-EP scan is a discovery list built on US-dollar and share-count fields with truncated date boundaries and a prose-versus-screenshot mismatch, so reproduce it in Indian units with both readings tested rather than translating its numbers.

**Q805. Are incorporation date and IPO date separate scan fields?**
*Taught.* Yes. The notes say separate screens use incorporation date and IPO date (SB-YOUNG2025-R3). The displayed endpoints are truncated, so the exact date windows can't be read. For India, use the NSE/BSE listing date. Chirag's IPO window is ~5 years, or two bull cycles, applied loosely (MC P2-R46, P2-R47). For a stock that moved to NSE from BSE, the earlier BSE history still counts (MC P4-R26).

**Q806. Does the two-quarter average test require each quarter individually to pass?**
*Taught + Inferred + Default (test).* The screenshot's two-quarter average condition does **not** require each quarter individually to pass. Latest-quarter growth ≥39% plus the two-quarter average ≥39% permits a weaker previous quarter, depending on the vendor's average definition (SB-YOUNG2025-R2). The prose suggests a different reading. Reproduce the displayed fields as one version and an each-quarter conjunction as another; document the provider's calculation and compare coverage. The ambiguity concerns author intent, not the mathematical difference.

**Q807. How are annual revenue and average-volume floors translated into Indian units?**
*Taught + Default (test).* Bonde's floors are:
- annual revenue ≥US$25m;
- 50-day average volume ≥100,000 shares;
- price ≥US$1 (SB-YOUNG2025-R2).

The blog README says no Indian threshold should be inferred by converting dollar figures. Use local measures instead. Measure liquidity as ₹ turnover, not shares (DD P3-R14), with Chirag's ≥₹5 cr daily turnover and ≥₹1,000 cr market cap (DD P2-R37). For revenue, set the floor by testing, e.g. trailing-twelve-month revenue ≥₹100 cr against ≥₹250 cr.

**Q808. Which exact date endpoints are unreadable in the screenshots?**
*Taught.* The endpoints of both date fields, incorporation date and IPO date, are truncated in the displayed scans (SB-YOUNG2025-R3). The source register lists "exact date boundaries for the young-company scans" as evidence still needed. The notes don't record which characters are cut off, so the actual windows are unknown and should not be guessed.

**Q809. Which market-cap boundary is being tested when prose and screenshots differ?**
*Taught.* The prose says below US$10bn; the screenshot shows ≤US$11bn (SB-YOUNG2025-R2, R4). The notes don't say which one Bonde actually tests. For India, the question is moot: Chirag's band is ₹1,000 cr–₹2 lakh cr (DD P2-R37). Test the upper boundary within that band rather than translating either dollar figure.

**Q810. Is the resulting growth watchlist a discovery universe or an entry signal?**
*Taught.* It is a discovery universe. The notes say the list supports discovery and delayed-reaction research but specifies no executable entry (SB-YOUNG2025-R5). Its thesis is that neglect after listing can come before business adoption and fast revenue growth, while many young companies never succeed (SB-YOUNG2025-R1). Locally, new IPOs that have never been in Stage 2 are "the biggest neglected stocks" to watch (MC P3-R14). The entry still comes from the gap and the 1-minute trigger.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** listing and incorporation dates, vendor growth definitions, raw periods, monetary units, and screenshot-field completeness.
- **Decision:** Reproduce the actual average-growth filter and a per-quarter conjunction as separate versions. A discovery watchlist does not imply a tradable breakout.
- **Acceptance check:** Keep truncated endpoints unknown. Historical capitalisation and currency conversions must be as-of the event; an equivalent US dollar cap is not an established Indian liquidity filter.
